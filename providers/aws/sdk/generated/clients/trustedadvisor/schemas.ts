// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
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
  isUnique as Schema_isUnique,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:trustedadvisor:::organization-recommendation\\/[\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:trustedadvisor::\\d{12}:recommendation\\/[\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:trustedadvisor:::check\\/[\\w-]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-\\w+)*:[\\w\\d-]+:([\\w\\d-]*)?:[\\w\\d_-]*([:/].+)*$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w-]+:trustedadvisor::\\d{12}:recommendation-resource\\/[\\w-]+\\/[\\w-]+$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ConflictException = AccessDeniedException;

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
};

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
};

export const ValidationException = AccessDeniedException;

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
};

export const GetOrganizationRecommendationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      organizationRecommendationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(200),
        schemaPattern,
      ),
    }),
  );

export type GetOrganizationRecommendationRequest = {
  readonly organizationRecommendationIdentifier: typeof Schema_String.Type;
};

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
};

export const ListOrganizationRecommendationAccountsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(10000),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(200).annotate({
              expected: "a value less than or equal to 200",
            }),
          ),
        ),
      ),
      organizationRecommendationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(200),
        schemaPattern,
      ),
      affectedAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type ListOrganizationRecommendationAccountsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly organizationRecommendationIdentifier: typeof Schema_String.Type;
  readonly affectedAccountId?: typeof Schema_String.Type;
};

export const RecommendationResourceExclusion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      isExcluded: Schema_Boolean,
    }).annotate({ identifier: "RecommendationResourceExclusion" }),
);

export type RecommendationResourceExclusion = {
  readonly arn: typeof Schema_String.Type;
  readonly isExcluded: typeof Schema_Boolean.Type;
};

export const UpdateRecommendationResourceExclusionError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
      errorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "UpdateRecommendationResourceExclusionError" }),
  );

export type UpdateRecommendationResourceExclusionError = {
  readonly arn?: typeof Schema_String.Type;
  readonly errorCode?: typeof Schema_String.Type;
  readonly errorMessage?: typeof Schema_String.Type;
};

export const RecommendationLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationLanguage" }),
);

export type RecommendationLanguage = typeof Schema_String.Type;

export const RecommendationPillar = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationPillar" }),
);

export type RecommendationPillar = typeof Schema_String.Type;

export const RecommendationSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationSource" }),
);

export type RecommendationSource = typeof Schema_String.Type;

export const ResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceStatus" }),
);

export type ResourceStatus = typeof Schema_String.Type;

export const ExclusionStatus: Schema_Codec<ExclusionStatus> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ExclusionStatus" }),
  );

export type ExclusionStatus = typeof Schema_String.Type;

export const RecommendationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationType" }),
);

export type RecommendationType = typeof Schema_String.Type;

export const RecommendationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationStatus" }),
);

export type RecommendationStatus = typeof Schema_String.Type;

export const UpdateRecommendationLifecycleStage =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "UpdateRecommendationLifecycleStage",
    }),
  );

export type UpdateRecommendationLifecycleStage = typeof Schema_String.Type;

export const UpdateRecommendationLifecycleStageReasonCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "UpdateRecommendationLifecycleStageReasonCode",
    }),
  );

export type UpdateRecommendationLifecycleStageReasonCode =
  typeof Schema_String.Type;

export const RecommendationLifecycleStage = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RecommendationLifecycleStage" }),
);

export type RecommendationLifecycleStage = typeof Schema_String.Type;

export const RecommendationResourcesAggregates =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      okCount: Schema_Number.check(Schema_isFinite()),
      warningCount: Schema_Number.check(Schema_isFinite()),
      errorCount: Schema_Number.check(Schema_isFinite()),
      excludedCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "RecommendationResourcesAggregates" }),
  );

export type RecommendationResourcesAggregates = {
  readonly okCount: typeof Schema_Number.Type;
  readonly warningCount: typeof Schema_Number.Type;
  readonly errorCount: typeof Schema_Number.Type;
  readonly excludedCount?: typeof Schema_Number.Type;
};

export const StatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StatusReason" }),
);

export type StatusReason = typeof Schema_String.Type;

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const RecommendationCostOptimizingAggregates =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      estimatedMonthlySavings: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
      estimatedPercentMonthlySavings: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
    }).annotate({ identifier: "RecommendationCostOptimizingAggregates" }),
  );

export type RecommendationCostOptimizingAggregates = {
  readonly estimatedMonthlySavings: typeof Schema_Number.Type;
  readonly estimatedPercentMonthlySavings: typeof Schema_Number.Type;
};

export const BatchUpdateRecommendationResourceExclusionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendationResourceExclusions: Schema_Array(
        RecommendationResourceExclusion,
      ).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    }),
  );

export type BatchUpdateRecommendationResourceExclusionRequest = {
  readonly recommendationResourceExclusions: ReadonlyArray<RecommendationResourceExclusion>;
};

export const BatchUpdateRecommendationResourceExclusionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      batchUpdateRecommendationResourceExclusionErrors: Schema_Array(
        UpdateRecommendationResourceExclusionError,
      ),
    }),
  );

export type BatchUpdateRecommendationResourceExclusionResponseContent = {
  readonly batchUpdateRecommendationResourceExclusionErrors: ReadonlyArray<UpdateRecommendationResourceExclusionError>;
};

export const GetRecommendationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendationIdentifier: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(200),
      schemaPattern_2,
    ),
    language: Schema_optionalKey(
      optionalRestJsonMember(RecommendationLanguage),
    ),
  }),
);

export type GetRecommendationRequest = {
  readonly recommendationIdentifier: typeof Schema_String.Type;
  readonly language?: RecommendationLanguage;
};

export const ListChecksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(10000),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    pillar: Schema_optionalKey(optionalRestJsonMember(RecommendationPillar)),
    awsService: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(30),
        ),
      ),
    ),
    source: Schema_optionalKey(optionalRestJsonMember(RecommendationSource)),
    language: Schema_optionalKey(
      optionalRestJsonMember(RecommendationLanguage),
    ),
  }),
);

export type ListChecksRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly pillar?: RecommendationPillar;
  readonly awsService?: typeof Schema_String.Type;
  readonly source?: RecommendationSource;
  readonly language?: RecommendationLanguage;
};

export const ListRecommendationsForResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(10000),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(600).annotate({
              expected: "a value less than or equal to 600",
            }),
          ),
        ),
      ),
      awsResourceArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      pillar: Schema_optionalKey(optionalRestJsonMember(RecommendationPillar)),
      status: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
      checkArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      language: Schema_optionalKey(
        optionalRestJsonMember(RecommendationLanguage),
      ),
    }),
  );

export type ListRecommendationsForResourceRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly awsResourceArn: typeof Schema_String.Type;
  readonly pillar?: RecommendationPillar;
  readonly status?: ResourceStatus;
  readonly checkArn?: typeof Schema_String.Type;
  readonly language?: RecommendationLanguage;
};

export const ListOrganizationRecommendationResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(10000),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(200).annotate({
              expected: "a value less than or equal to 200",
            }),
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
      exclusionStatus: Schema_optionalKey(
        optionalRestJsonMember(ExclusionStatus),
      ),
      regionCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      organizationRecommendationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(200),
        schemaPattern,
      ),
      affectedAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type ListOrganizationRecommendationResourcesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly status?: ResourceStatus;
  readonly exclusionStatus?: ExclusionStatus;
  readonly regionCode?: typeof Schema_String.Type;
  readonly organizationRecommendationIdentifier: typeof Schema_String.Type;
  readonly affectedAccountId?: typeof Schema_String.Type;
};

export const ListRecommendationResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(10000),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(5000).annotate({
              expected: "a value less than or equal to 5000",
            }),
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(ResourceStatus)),
      exclusionStatus: Schema_optionalKey(
        optionalRestJsonMember(ExclusionStatus),
      ),
      regionCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      recommendationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(200),
        schemaPattern_2,
      ),
      language: Schema_optionalKey(
        optionalRestJsonMember(RecommendationLanguage),
      ),
    }),
  );

export type ListRecommendationResourcesRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly status?: ResourceStatus;
  readonly exclusionStatus?: ExclusionStatus;
  readonly regionCode?: typeof Schema_String.Type;
  readonly recommendationIdentifier: typeof Schema_String.Type;
  readonly language?: RecommendationLanguage;
};

export const ListOrganizationRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(10000),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(200).annotate({
              expected: "a value less than or equal to 200",
            }),
          ),
        ),
      ),
      type: Schema_optionalKey(optionalRestJsonMember(RecommendationType)),
      status: Schema_optionalKey(optionalRestJsonMember(RecommendationStatus)),
      pillar: Schema_optionalKey(optionalRestJsonMember(RecommendationPillar)),
      awsService: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(30),
          ),
        ),
      ),
      source: Schema_optionalKey(optionalRestJsonMember(RecommendationSource)),
      checkIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
      afterLastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      beforeLastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type ListOrganizationRecommendationsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly type?: RecommendationType;
  readonly status?: RecommendationStatus;
  readonly pillar?: RecommendationPillar;
  readonly awsService?: typeof Schema_String.Type;
  readonly source?: RecommendationSource;
  readonly checkIdentifier?: typeof Schema_String.Type;
  readonly afterLastUpdatedAt?: typeof Schema_Number.Type;
  readonly beforeLastUpdatedAt?: typeof Schema_Number.Type;
};

export const ListRecommendationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(10000),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(RecommendationType)),
    status: Schema_optionalKey(optionalRestJsonMember(RecommendationStatus)),
    pillar: Schema_optionalKey(optionalRestJsonMember(RecommendationPillar)),
    awsService: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(30),
        ),
      ),
    ),
    source: Schema_optionalKey(optionalRestJsonMember(RecommendationSource)),
    checkIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    afterLastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    beforeLastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    language: Schema_optionalKey(
      optionalRestJsonMember(RecommendationLanguage),
    ),
  }),
);

export type ListRecommendationsRequest = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly type?: RecommendationType;
  readonly status?: RecommendationStatus;
  readonly pillar?: RecommendationPillar;
  readonly awsService?: typeof Schema_String.Type;
  readonly source?: RecommendationSource;
  readonly checkIdentifier?: typeof Schema_String.Type;
  readonly afterLastUpdatedAt?: typeof Schema_Number.Type;
  readonly beforeLastUpdatedAt?: typeof Schema_Number.Type;
  readonly language?: RecommendationLanguage;
};

export const UpdateOrganizationRecommendationLifecycleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lifecycleStage: UpdateRecommendationLifecycleStage,
      updateReason: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(4096),
            schemaPattern_6,
          ),
        ),
      ),
      updateReasonCode: Schema_optionalKey(
        optionalRestJsonMember(UpdateRecommendationLifecycleStageReasonCode),
      ),
      organizationRecommendationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(200),
        schemaPattern,
      ),
    }),
  );

export type UpdateOrganizationRecommendationLifecycleRequest = {
  readonly lifecycleStage: UpdateRecommendationLifecycleStage;
  readonly updateReason?: typeof Schema_String.Type;
  readonly updateReasonCode?: UpdateRecommendationLifecycleStageReasonCode;
  readonly organizationRecommendationIdentifier: typeof Schema_String.Type;
};

export const UpdateRecommendationLifecycleRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lifecycleStage: UpdateRecommendationLifecycleStage,
      updateReason: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(4096),
            schemaPattern_6,
          ),
        ),
      ),
      updateReasonCode: Schema_optionalKey(
        optionalRestJsonMember(UpdateRecommendationLifecycleStageReasonCode),
      ),
      recommendationIdentifier: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(200),
        schemaPattern_2,
      ),
    }),
  );

export type UpdateRecommendationLifecycleRequest = {
  readonly lifecycleStage: UpdateRecommendationLifecycleStage;
  readonly updateReason?: typeof Schema_String.Type;
  readonly updateReasonCode?: UpdateRecommendationLifecycleStageReasonCode;
  readonly recommendationIdentifier: typeof Schema_String.Type;
};

export const AccountRecommendationLifecycleSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
      accountRecommendationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      lifecycleStage: Schema_optionalKey(
        optionalRestJsonMember(RecommendationLifecycleStage),
      ),
      updatedOnBehalfOf: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      updatedOnBehalfOfJobTitle: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      updateReason: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(4096),
            schemaPattern_6,
          ),
        ),
      ),
      updateReasonCode: Schema_optionalKey(
        optionalRestJsonMember(UpdateRecommendationLifecycleStageReasonCode),
      ),
      lastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "AccountRecommendationLifecycleSummary" }),
  );

export type AccountRecommendationLifecycleSummary = {
  readonly accountId?: typeof Schema_String.Type;
  readonly accountRecommendationArn?: typeof Schema_String.Type;
  readonly lifecycleStage?: RecommendationLifecycleStage;
  readonly updatedOnBehalfOf?: typeof Schema_String.Type;
  readonly updatedOnBehalfOfJobTitle?: typeof Schema_String.Type;
  readonly updateReason?: typeof Schema_String.Type;
  readonly updateReasonCode?: UpdateRecommendationLifecycleStageReasonCode;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
};

export const CheckSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    name: Schema_String,
    description: Schema_String,
    pillars: Schema_Array(RecommendationPillar).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    awsServices: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(30),
      ),
    ).check(
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    source: RecommendationSource,
    metadata: StringMap,
    resourceArnQueryable: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    awsResourceTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).annotate({ default: [] }),
      ),
    ),
    checkGranularity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    recommendationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CheckSummary" }),
);

export type CheckSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly pillars: ReadonlyArray<RecommendationPillar>;
  readonly awsServices: ReadonlyArray<typeof Schema_String.Type>;
  readonly source: RecommendationSource;
  readonly metadata: StringMap;
  readonly resourceArnQueryable?: typeof Schema_Boolean.Type;
  readonly awsResourceTypes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly checkGranularity?: typeof Schema_String.Type;
  readonly recommendationId?: typeof Schema_String.Type;
};

export const OrganizationRecommendationResourceSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String,
      arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      awsResourceId: Schema_String,
      regionCode: Schema_String.check(
        Schema_isMinCodePoints(9),
        Schema_isMaxCodePoints(20),
      ),
      status: ResourceStatus,
      metadata: StringMap,
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      exclusionStatus: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<ExclusionStatus> => ExclusionStatus,
          ).annotate({ default: "included" }),
        ),
      ),
      accountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_3,
          ),
        ),
      ),
      recommendationArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }).annotate({ identifier: "OrganizationRecommendationResourceSummary" }),
  );

export type OrganizationRecommendationResourceSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly awsResourceId: typeof Schema_String.Type;
  readonly regionCode: typeof Schema_String.Type;
  readonly status: ResourceStatus;
  readonly metadata: StringMap;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly exclusionStatus?: ExclusionStatus;
  readonly accountId?: typeof Schema_String.Type;
  readonly recommendationArn: typeof Schema_String.Type;
};

export const RecommendationResourceSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String,
      arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      awsResourceId: Schema_String,
      regionCode: Schema_String.check(
        Schema_isMinCodePoints(9),
        Schema_isMaxCodePoints(20),
      ),
      status: ResourceStatus,
      metadata: StringMap,
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      exclusionStatus: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<ExclusionStatus> => ExclusionStatus,
          ).annotate({ default: "included" }),
        ),
      ),
      recommendationArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "RecommendationResourceSummary" }),
);

export type RecommendationResourceSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly awsResourceId: typeof Schema_String.Type;
  readonly regionCode: typeof Schema_String.Type;
  readonly status: ResourceStatus;
  readonly metadata: StringMap;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly exclusionStatus?: ExclusionStatus;
  readonly recommendationArn: typeof Schema_String.Type;
};

export const RecommendationForResourceSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      checkArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      recommendationArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      awsResourceArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      status: ResourceStatus,
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      exclusionStatus: ExclusionStatus,
      metadata: StringMap,
      pillars: Schema_Array(RecommendationPillar).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    }).annotate({ identifier: "RecommendationForResourceSummary" }),
  );

export type RecommendationForResourceSummary = {
  readonly checkArn: typeof Schema_String.Type;
  readonly recommendationArn: typeof Schema_String.Type;
  readonly awsResourceArn: typeof Schema_String.Type;
  readonly status: ResourceStatus;
  readonly lastUpdatedAt: typeof Schema_String.Type;
  readonly exclusionStatus: ExclusionStatus;
  readonly metadata: StringMap;
  readonly pillars: ReadonlyArray<RecommendationPillar>;
};

export const RecommendationPillarSpecificAggregates =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      costOptimizing: Schema_optionalKey(
        optionalRestJsonMember(RecommendationCostOptimizingAggregates),
      ),
    }).annotate({ identifier: "RecommendationPillarSpecificAggregates" }),
  );

export type RecommendationPillarSpecificAggregates = {
  readonly costOptimizing?: RecommendationCostOptimizingAggregates;
};

export const ListOrganizationRecommendationAccountsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(10000),
          ),
        ),
      ),
      accountRecommendationLifecycleSummaries: Schema_Array(
        AccountRecommendationLifecycleSummary,
      ),
    }),
  );

export type ListOrganizationRecommendationAccountsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly accountRecommendationLifecycleSummaries: ReadonlyArray<AccountRecommendationLifecycleSummary>;
};

export const ListChecksResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(10000),
        ),
      ),
    ),
    checkSummaries: Schema_Array(CheckSummary),
  }),
);

export type ListChecksResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly checkSummaries: ReadonlyArray<CheckSummary>;
};

export const ListOrganizationRecommendationResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(10000),
          ),
        ),
      ),
      organizationRecommendationResourceSummaries: Schema_Array(
        OrganizationRecommendationResourceSummary,
      ),
    }),
  );

export type ListOrganizationRecommendationResourcesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly organizationRecommendationResourceSummaries: ReadonlyArray<OrganizationRecommendationResourceSummary>;
};

export const ListRecommendationResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(10000),
          ),
        ),
      ),
      recommendationResourceSummaries: Schema_Array(
        RecommendationResourceSummary,
      ),
    }),
  );

export type ListRecommendationResourcesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly recommendationResourceSummaries: ReadonlyArray<RecommendationResourceSummary>;
};

export const ListRecommendationsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(10000),
          ),
        ),
      ),
      recommendationForResourceSummaries: Schema_Array(
        RecommendationForResourceSummary,
      ),
    }),
  );

export type ListRecommendationsForResourceResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly recommendationForResourceSummaries: ReadonlyArray<RecommendationForResourceSummary>;
};

export const OrganizationRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    type: RecommendationType,
    checkArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: RecommendationStatus,
    lifecycleStage: Schema_optionalKey(
      optionalRestJsonMember(RecommendationLifecycleStage),
    ),
    pillars: Schema_Array(RecommendationPillar).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    source: RecommendationSource,
    awsServices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(30),
          ),
        ).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    name: Schema_String,
    resourcesAggregates: RecommendationResourcesAggregates,
    pillarSpecificAggregates: Schema_optionalKey(
      optionalRestJsonMember(RecommendationPillarSpecificAggregates),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    description: Schema_String,
    createdBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    updatedOnBehalfOf: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    updatedOnBehalfOfJobTitle: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    updateReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(4096),
          schemaPattern_6,
        ),
      ),
    ),
    updateReasonCode: Schema_optionalKey(
      optionalRestJsonMember(UpdateRecommendationLifecycleStageReasonCode),
    ),
    resolvedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "OrganizationRecommendation" }),
);

export type OrganizationRecommendation = {
  readonly id: typeof Schema_String.Type;
  readonly type: RecommendationType;
  readonly checkArn?: typeof Schema_String.Type;
  readonly status: RecommendationStatus;
  readonly lifecycleStage?: RecommendationLifecycleStage;
  readonly pillars: ReadonlyArray<RecommendationPillar>;
  readonly source: RecommendationSource;
  readonly awsServices?: ReadonlyArray<typeof Schema_String.Type>;
  readonly name: typeof Schema_String.Type;
  readonly resourcesAggregates: RecommendationResourcesAggregates;
  readonly pillarSpecificAggregates?: RecommendationPillarSpecificAggregates;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedOnBehalfOf?: typeof Schema_String.Type;
  readonly updatedOnBehalfOfJobTitle?: typeof Schema_String.Type;
  readonly updateReason?: typeof Schema_String.Type;
  readonly updateReasonCode?: UpdateRecommendationLifecycleStageReasonCode;
  readonly resolvedAt?: typeof Schema_String.Type;
};

export const Recommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    type: RecommendationType,
    checkArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: RecommendationStatus,
    lifecycleStage: Schema_optionalKey(
      optionalRestJsonMember(RecommendationLifecycleStage),
    ),
    pillars: Schema_Array(RecommendationPillar).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    source: RecommendationSource,
    awsServices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(30),
          ),
        ).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    name: Schema_String,
    resourcesAggregates: RecommendationResourcesAggregates,
    pillarSpecificAggregates: Schema_optionalKey(
      optionalRestJsonMember(RecommendationPillarSpecificAggregates),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    statusReason: Schema_optionalKey(optionalRestJsonMember(StatusReason)),
    description: Schema_String,
    createdBy: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    updatedOnBehalfOf: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    updatedOnBehalfOfJobTitle: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    updateReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(4096),
          schemaPattern_6,
        ),
      ),
    ),
    updateReasonCode: Schema_optionalKey(
      optionalRestJsonMember(UpdateRecommendationLifecycleStageReasonCode),
    ),
    resolvedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "Recommendation" }),
);

export type Recommendation = {
  readonly id: typeof Schema_String.Type;
  readonly type: RecommendationType;
  readonly checkArn?: typeof Schema_String.Type;
  readonly status: RecommendationStatus;
  readonly lifecycleStage?: RecommendationLifecycleStage;
  readonly pillars: ReadonlyArray<RecommendationPillar>;
  readonly source: RecommendationSource;
  readonly awsServices?: ReadonlyArray<typeof Schema_String.Type>;
  readonly name: typeof Schema_String.Type;
  readonly resourcesAggregates: RecommendationResourcesAggregates;
  readonly pillarSpecificAggregates?: RecommendationPillarSpecificAggregates;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly statusReason?: StatusReason;
  readonly description: typeof Schema_String.Type;
  readonly createdBy?: typeof Schema_String.Type;
  readonly updatedOnBehalfOf?: typeof Schema_String.Type;
  readonly updatedOnBehalfOfJobTitle?: typeof Schema_String.Type;
  readonly updateReason?: typeof Schema_String.Type;
  readonly updateReasonCode?: UpdateRecommendationLifecycleStageReasonCode;
  readonly resolvedAt?: typeof Schema_String.Type;
};

export const OrganizationRecommendationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String,
      type: RecommendationType,
      checkArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: RecommendationStatus,
      lifecycleStage: Schema_optionalKey(
        optionalRestJsonMember(RecommendationLifecycleStage),
      ),
      pillars: Schema_Array(RecommendationPillar).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      source: RecommendationSource,
      awsServices: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(2),
              Schema_isMaxCodePoints(30),
            ),
          ).check(
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
      name: Schema_String,
      resourcesAggregates: RecommendationResourcesAggregates,
      pillarSpecificAggregates: Schema_optionalKey(
        optionalRestJsonMember(RecommendationPillarSpecificAggregates),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }).annotate({ identifier: "OrganizationRecommendationSummary" }),
  );

export type OrganizationRecommendationSummary = {
  readonly id: typeof Schema_String.Type;
  readonly type: RecommendationType;
  readonly checkArn?: typeof Schema_String.Type;
  readonly status: RecommendationStatus;
  readonly lifecycleStage?: RecommendationLifecycleStage;
  readonly pillars: ReadonlyArray<RecommendationPillar>;
  readonly source: RecommendationSource;
  readonly awsServices?: ReadonlyArray<typeof Schema_String.Type>;
  readonly name: typeof Schema_String.Type;
  readonly resourcesAggregates: RecommendationResourcesAggregates;
  readonly pillarSpecificAggregates?: RecommendationPillarSpecificAggregates;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
};

export const RecommendationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    type: RecommendationType,
    checkArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: RecommendationStatus,
    lifecycleStage: Schema_optionalKey(
      optionalRestJsonMember(RecommendationLifecycleStage),
    ),
    pillars: Schema_Array(RecommendationPillar).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
    source: RecommendationSource,
    awsServices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(30),
          ),
        ).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    name: Schema_String,
    resourcesAggregates: RecommendationResourcesAggregates,
    pillarSpecificAggregates: Schema_optionalKey(
      optionalRestJsonMember(RecommendationPillarSpecificAggregates),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    statusReason: Schema_optionalKey(optionalRestJsonMember(StatusReason)),
  }).annotate({ identifier: "RecommendationSummary" }),
);

export type RecommendationSummary = {
  readonly id: typeof Schema_String.Type;
  readonly type: RecommendationType;
  readonly checkArn?: typeof Schema_String.Type;
  readonly status: RecommendationStatus;
  readonly lifecycleStage?: RecommendationLifecycleStage;
  readonly pillars: ReadonlyArray<RecommendationPillar>;
  readonly source: RecommendationSource;
  readonly awsServices?: ReadonlyArray<typeof Schema_String.Type>;
  readonly name: typeof Schema_String.Type;
  readonly resourcesAggregates: RecommendationResourcesAggregates;
  readonly pillarSpecificAggregates?: RecommendationPillarSpecificAggregates;
  readonly createdAt?: typeof Schema_String.Type;
  readonly lastUpdatedAt?: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly statusReason?: StatusReason;
};

export const GetOrganizationRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      organizationRecommendation: Schema_optionalKey(
        optionalRestJsonMember(OrganizationRecommendation),
      ),
    }),
  );

export type GetOrganizationRecommendationResponseContent = {
  readonly organizationRecommendation?: OrganizationRecommendation;
};

export const GetRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendation: Schema_optionalKey(
        optionalRestJsonMember(Recommendation),
      ),
    }),
  );

export type GetRecommendationResponseContent = {
  readonly recommendation?: Recommendation;
};

export const ListOrganizationRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(10000),
          ),
        ),
      ),
      organizationRecommendationSummaries: Schema_Array(
        OrganizationRecommendationSummary,
      ),
    }),
  );

export type ListOrganizationRecommendationsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly organizationRecommendationSummaries: ReadonlyArray<OrganizationRecommendationSummary>;
};

export const ListRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(10000),
          ),
        ),
      ),
      recommendationSummaries: Schema_Array(RecommendationSummary),
    }),
  );

export type ListRecommendationsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly recommendationSummaries: ReadonlyArray<RecommendationSummary>;
};
