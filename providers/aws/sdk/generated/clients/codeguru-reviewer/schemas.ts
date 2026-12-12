// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:association:[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[^:\\s]*:codeguru-reviewer:[^:\\s]+:[\\d]{12}:[a-z-]+:[\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S[\\w.-]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S(.*\\S)?$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-[\\w]+)*:.+:.+:[0-9]{12}:.+$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\S+\\/[a-zA-Z0-9-]+@v\\d+\\.\\d+$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ \\-A-Z_a-z]+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DescribeCodeReviewRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CodeReviewArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_4,
    ),
  }),
);

export type DescribeCodeReviewRequest = typeof DescribeCodeReviewRequest.Type;

export const DescribeRecommendationFeedbackRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CodeReviewArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      RecommendationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      UserId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }),
  );

export type DescribeRecommendationFeedbackRequest =
  typeof DescribeRecommendationFeedbackRequest.Type;

export const DescribeRepositoryAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssociationArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_3,
      ),
    }),
  );

export type DescribeRepositoryAssociationRequest =
  typeof DescribeRepositoryAssociationRequest.Type;

export const NotFoundException = AccessDeniedException;

export type NotFoundException = typeof NotFoundException.Type;

export const DisassociateRepositoryRequest =
  DescribeRepositoryAssociationRequest;

export type DisassociateRepositoryRequest =
  typeof DisassociateRepositoryRequest.Type;

export const ListRecommendationFeedbackRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      CodeReviewArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      UserIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
        ),
      ),
      RecommendationIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
        ),
      ),
    }),
  );

export type ListRecommendationFeedbackRequest =
  typeof ListRecommendationFeedbackRequest.Type;

export const ListRecommendationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
    ),
    CodeReviewArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_4,
    ),
  }),
);

export type ListRecommendationsRequest = typeof ListRecommendationsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_3,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_3,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const ProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProviderType" }),
);

export type ProviderType = typeof ProviderType.Type;

export const JobState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobState" }),
);

export type JobState = typeof JobState.Type;

export const Type = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Type" }),
);

export type Type = typeof Type.Type;

export const RepositoryAssociationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RepositoryAssociationState" }),
);

export type RepositoryAssociationState = typeof RepositoryAssociationState.Type;

export const Reaction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Reaction" }),
);

export type Reaction = typeof Reaction.Type;

export const CodeCommitRepository = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "CodeCommitRepository" }),
);

export type CodeCommitRepository = typeof CodeCommitRepository.Type;

export const ThirdPartySourceRepository = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    ConnectionArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_8,
    ),
    Owner: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_6,
    ),
  }).annotate({ identifier: "ThirdPartySourceRepository" }),
);

export type ThirdPartySourceRepository = typeof ThirdPartySourceRepository.Type;

export const S3Repository = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    BucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_6,
    ),
  }).annotate({ identifier: "S3Repository" }),
);

export type S3Repository = typeof S3Repository.Type;

export const EncryptionOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionOption" }),
);

export type EncryptionOption = typeof EncryptionOption.Type;

export const AnalysisType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnalysisType" }),
);

export type AnalysisType = typeof AnalysisType.Type;

export const Metrics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MeteredLinesOfCodeCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SuppressedLinesOfCodeCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    FindingsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Metrics" }),
);

export type Metrics = typeof Metrics.Type;

export const ConfigFileState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigFileState" }),
);

export type ConfigFileState = typeof ConfigFileState.Type;

export const MetricsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MeteredLinesOfCodeCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    SuppressedLinesOfCodeCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    FindingsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "MetricsSummary" }),
);

export type MetricsSummary = typeof MetricsSummary.Type;

export const RecommendationCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationCategory" }),
);

export type RecommendationCategory = typeof RecommendationCategory.Type;

export const RuleMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_9,
        ),
      ),
    ),
    RuleName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_6,
        ),
      ),
    ),
    ShortDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_6,
        ),
      ),
    ),
    LongDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_6,
        ),
      ),
    ),
    RuleTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_6,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "RuleMetadata" }),
);

export type RuleMetadata = typeof RuleMetadata.Type;

export const Severity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Severity" }),
);

export type Severity = typeof Severity.Type;

export const CodeArtifacts = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceCodeArtifactsObjectKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_6,
    ),
    BuildArtifactsObjectKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "CodeArtifacts" }),
);

export type CodeArtifacts = typeof CodeArtifacts.Type;

export const RepositoryHeadSourceCodeType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BranchName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
    }).annotate({ identifier: "RepositoryHeadSourceCodeType" }),
);

export type RepositoryHeadSourceCodeType =
  typeof RepositoryHeadSourceCodeType.Type;

export const CommitDiffSourceCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceCommit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(6),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    DestinationCommit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(6),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    MergeBaseCommit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(6),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
  }).annotate({ identifier: "CommitDiffSourceCodeType" }),
);

export type CommitDiffSourceCodeType = typeof CommitDiffSourceCodeType.Type;

export const BranchDiffSourceCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceBranchName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    DestinationBranchName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "BranchDiffSourceCodeType" }),
);

export type BranchDiffSourceCodeType = typeof BranchDiffSourceCodeType.Type;

export const EventInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_10,
        ),
      ),
    ),
    State: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "EventInfo" }),
);

export type EventInfo = typeof EventInfo.Type;

export const VendorName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VendorName" }),
);

export type VendorName = typeof VendorName.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_3,
    ),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListCodeReviewsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProviderTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ProviderType).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    States: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(JobState).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    RepositoryNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_5,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ),
    ),
    Type: Type,
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListCodeReviewsRequest = typeof ListCodeReviewsRequest.Type;

export const ListRepositoryAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProviderTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ProviderType).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(3),
          ),
        ),
      ),
      States: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RepositoryAssociationState).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      Names: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
              schemaPattern_5,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(3)),
        ),
      ),
      Owners: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(100),
              schemaPattern_6,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(3)),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListRepositoryAssociationsRequest =
  typeof ListRepositoryAssociationsRequest.Type;

export const RepositoryAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AssociationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_4,
          ),
        ),
      ),
      ConnectionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_8,
          ),
        ),
      ),
      LastUpdatedTimeStamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AssociationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_5,
          ),
        ),
      ),
      Owner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_6,
          ),
        ),
      ),
      ProviderType: Schema_optionalKey(optionalRestJsonMember(ProviderType)),
      State: Schema_optionalKey(
        optionalRestJsonMember(RepositoryAssociationState),
      ),
    }).annotate({ identifier: "RepositoryAssociationSummary" }),
);

export type RepositoryAssociationSummary =
  typeof RepositoryAssociationSummary.Type;

export const PutRecommendationFeedbackRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CodeReviewArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_4,
      ),
      RecommendationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      Reactions: Schema_Array(Reaction).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(1),
      ),
    }),
  );

export type PutRecommendationFeedbackRequest =
  typeof PutRecommendationFeedbackRequest.Type;

export const RecommendationFeedback = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CodeReviewArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
    RecommendationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Reactions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Reaction).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    UserId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    CreatedTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RecommendationFeedback" }),
);

export type RecommendationFeedback = typeof RecommendationFeedback.Type;

export const RecommendationFeedbackSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RecommendationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      Reactions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Reaction).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      UserId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
    }).annotate({ identifier: "RecommendationFeedbackSummary" }),
);

export type RecommendationFeedbackSummary =
  typeof RecommendationFeedbackSummary.Type;

export const Repository = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CodeCommit: Schema_optionalKey(
      optionalRestJsonMember(CodeCommitRepository),
    ),
    Bitbucket: Schema_optionalKey(
      optionalRestJsonMember(ThirdPartySourceRepository),
    ),
    GitHubEnterpriseServer: Schema_optionalKey(
      optionalRestJsonMember(ThirdPartySourceRepository),
    ),
    S3Bucket: Schema_optionalKey(optionalRestJsonMember(S3Repository)),
  }).annotate({ identifier: "Repository" }),
);

export type Repository = typeof Repository.Type;

export const KMSKeyDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KMSKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    EncryptionOption: Schema_optionalKey(
      optionalRestJsonMember(EncryptionOption),
    ),
  }).annotate({ identifier: "KMSKeyDetails" }),
);

export type KMSKeyDetails = typeof KMSKeyDetails.Type;

export const RecommendationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FilePath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    RecommendationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    StartLine: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    EndLine: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(5000),
        ),
      ),
    ),
    RecommendationCategory: Schema_optionalKey(
      optionalRestJsonMember(RecommendationCategory),
    ),
    RuleMetadata: Schema_optionalKey(optionalRestJsonMember(RuleMetadata)),
    Severity: Schema_optionalKey(optionalRestJsonMember(Severity)),
  }).annotate({ identifier: "RecommendationSummary" }),
);

export type RecommendationSummary = typeof RecommendationSummary.Type;

export const S3RepositoryDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
          schemaPattern_6,
        ),
      ),
    ),
    CodeArtifacts: Schema_optionalKey(optionalRestJsonMember(CodeArtifacts)),
  }).annotate({ identifier: "S3RepositoryDetails" }),
);

export type S3RepositoryDetails = typeof S3RepositoryDetails.Type;

export const RequestMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RequestId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Requester: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_6,
        ),
      ),
    ),
    EventInfo: Schema_optionalKey(optionalRestJsonMember(EventInfo)),
    VendorName: Schema_optionalKey(optionalRestJsonMember(VendorName)),
  }).annotate({ identifier: "RequestMetadata" }),
);

export type RequestMetadata = typeof RequestMetadata.Type;

export const ListRepositoryAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RepositoryAssociationSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RepositoryAssociationSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListRepositoryAssociationsResponseContent =
  typeof ListRepositoryAssociationsResponseContent.Type;

export const DescribeRecommendationFeedbackResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RecommendationFeedback: Schema_optionalKey(
        optionalRestJsonMember(RecommendationFeedback),
      ),
    }),
  );

export type DescribeRecommendationFeedbackResponseContent =
  typeof DescribeRecommendationFeedbackResponseContent.Type;

export const ListRecommendationFeedbackResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RecommendationFeedbackSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecommendationFeedbackSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListRecommendationFeedbackResponseContent =
  typeof ListRecommendationFeedbackResponseContent.Type;

export const AssociateRepositoryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Repository: Repository,
    ClientRequestToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    KMSKeyDetails: Schema_optionalKey(optionalRestJsonMember(KMSKeyDetails)),
  }),
);

export type AssociateRepositoryRequest = typeof AssociateRepositoryRequest.Type;

export const ListRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RecommendationSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecommendationSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type ListRecommendationsResponseContent =
  typeof ListRecommendationsResponseContent.Type;

export const RepositoryAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssociationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    AssociationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
    ConnectionArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_8,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_5,
        ),
      ),
    ),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_6,
        ),
      ),
    ),
    ProviderType: Schema_optionalKey(optionalRestJsonMember(ProviderType)),
    State: Schema_optionalKey(
      optionalRestJsonMember(RepositoryAssociationState),
    ),
    StateReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    LastUpdatedTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CreatedTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    KMSKeyDetails: Schema_optionalKey(optionalRestJsonMember(KMSKeyDetails)),
    S3RepositoryDetails: Schema_optionalKey(
      optionalRestJsonMember(S3RepositoryDetails),
    ),
  }).annotate({ identifier: "RepositoryAssociation" }),
);

export type RepositoryAssociation = typeof RepositoryAssociation.Type;

export const S3BucketRepository = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_5,
    ),
    Details: Schema_optionalKey(optionalRestJsonMember(S3RepositoryDetails)),
  }).annotate({ identifier: "S3BucketRepository" }),
);

export type S3BucketRepository = typeof S3BucketRepository.Type;

export const AssociateRepositoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RepositoryAssociation: Schema_optionalKey(
        optionalRestJsonMember(RepositoryAssociation),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type AssociateRepositoryResponseContent =
  typeof AssociateRepositoryResponseContent.Type;

export const DescribeRepositoryAssociationResponseContent =
  AssociateRepositoryResponseContent;

export type DescribeRepositoryAssociationResponseContent =
  typeof DescribeRepositoryAssociationResponseContent.Type;

export const DisassociateRepositoryResponseContent =
  AssociateRepositoryResponseContent;

export type DisassociateRepositoryResponseContent =
  typeof DisassociateRepositoryResponseContent.Type;

export const SourceCodeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CommitDiff: Schema_optionalKey(
      optionalRestJsonMember(CommitDiffSourceCodeType),
    ),
    RepositoryHead: Schema_optionalKey(
      optionalRestJsonMember(RepositoryHeadSourceCodeType),
    ),
    BranchDiff: Schema_optionalKey(
      optionalRestJsonMember(BranchDiffSourceCodeType),
    ),
    S3BucketRepository: Schema_optionalKey(
      optionalRestJsonMember(S3BucketRepository),
    ),
    RequestMetadata: Schema_optionalKey(
      optionalRestJsonMember(RequestMetadata),
    ),
  }).annotate({ identifier: "SourceCodeType" }),
);

export type SourceCodeType = typeof SourceCodeType.Type;

export const CodeReview = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_5,
        ),
      ),
    ),
    CodeReviewArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
    RepositoryName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_5,
        ),
      ),
    ),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_6,
        ),
      ),
    ),
    ProviderType: Schema_optionalKey(optionalRestJsonMember(ProviderType)),
    State: Schema_optionalKey(optionalRestJsonMember(JobState)),
    StateReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
    CreatedTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(Type)),
    PullRequestId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    SourceCodeType: Schema_optionalKey(optionalRestJsonMember(SourceCodeType)),
    AssociationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_3,
        ),
      ),
    ),
    Metrics: Schema_optionalKey(optionalRestJsonMember(Metrics)),
    AnalysisTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnalysisType)),
    ),
    ConfigFileState: Schema_optionalKey(
      optionalRestJsonMember(ConfigFileState),
    ),
  }).annotate({ identifier: "CodeReview" }),
);

export type CodeReview = typeof CodeReview.Type;

export const CodeReviewSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_5,
        ),
      ),
    ),
    CodeReviewArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
    RepositoryName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_5,
        ),
      ),
    ),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_6,
        ),
      ),
    ),
    ProviderType: Schema_optionalKey(optionalRestJsonMember(ProviderType)),
    State: Schema_optionalKey(optionalRestJsonMember(JobState)),
    CreatedTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTimeStamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(Type)),
    PullRequestId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    MetricsSummary: Schema_optionalKey(optionalRestJsonMember(MetricsSummary)),
    SourceCodeType: Schema_optionalKey(optionalRestJsonMember(SourceCodeType)),
  }).annotate({ identifier: "CodeReviewSummary" }),
);

export type CodeReviewSummary = typeof CodeReviewSummary.Type;

export const RepositoryAnalysis = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RepositoryHead: Schema_optionalKey(
      optionalRestJsonMember(RepositoryHeadSourceCodeType),
    ),
    SourceCodeType: Schema_optionalKey(optionalRestJsonMember(SourceCodeType)),
  }).annotate({ identifier: "RepositoryAnalysis" }),
);

export type RepositoryAnalysis = typeof RepositoryAnalysis.Type;

export const CreateCodeReviewResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CodeReview: Schema_optionalKey(optionalRestJsonMember(CodeReview)),
    }),
);

export type CreateCodeReviewResponseContent =
  typeof CreateCodeReviewResponseContent.Type;

export const DescribeCodeReviewResponseContent =
  CreateCodeReviewResponseContent;

export type DescribeCodeReviewResponseContent =
  typeof DescribeCodeReviewResponseContent.Type;

export const ListCodeReviewsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CodeReviewSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CodeReviewSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type ListCodeReviewsResponseContent =
  typeof ListCodeReviewsResponseContent.Type;

export const CodeReviewType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RepositoryAnalysis: RepositoryAnalysis,
    AnalysisTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AnalysisType)),
    ),
  }).annotate({ identifier: "CodeReviewType" }),
);

export type CodeReviewType = typeof CodeReviewType.Type;

export const CreateCodeReviewRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_2,
    ),
    RepositoryAssociationArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_3,
    ),
    Type: CodeReviewType,
    ClientRequestToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type CreateCodeReviewRequest = typeof CreateCodeReviewRequest.Type;
