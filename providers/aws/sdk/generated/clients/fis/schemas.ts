// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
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
  Schema_isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+$", "u"),
  ),
);

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = ConflictException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = ConflictException;

export type ValidationException = typeof ValidationException.Type;

export const CreateTargetAccountConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
      experimentTemplateId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(48),
        schemaPattern,
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type CreateTargetAccountConfigurationRequest =
  typeof CreateTargetAccountConfigurationRequest.Type;

export const DeleteExperimentTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    }),
);

export type DeleteExperimentTemplateRequest =
  typeof DeleteExperimentTemplateRequest.Type;

export const DeleteTargetAccountConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      experimentTemplateId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(48),
        schemaPattern,
      ),
    }),
  );

export type DeleteTargetAccountConfigurationRequest =
  typeof DeleteTargetAccountConfigurationRequest.Type;

export const GetActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
  }),
);

export type GetActionRequest = typeof GetActionRequest.Type;

export const GetExperimentRequest = DeleteExperimentTemplateRequest;

export type GetExperimentRequest = typeof GetExperimentRequest.Type;

export const GetExperimentTargetAccountConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      experimentId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(48),
        schemaPattern,
      ),
    }),
  );

export type GetExperimentTargetAccountConfigurationRequest =
  typeof GetExperimentTargetAccountConfigurationRequest.Type;

export const GetExperimentTemplateRequest = DeleteExperimentTemplateRequest;

export type GetExperimentTemplateRequest =
  typeof GetExperimentTemplateRequest.Type;

export const GetSafetyLeverRequest = DeleteExperimentTemplateRequest;

export type GetSafetyLeverRequest = typeof GetSafetyLeverRequest.Type;

export const GetTargetAccountConfigurationRequest =
  DeleteTargetAccountConfigurationRequest;

export type GetTargetAccountConfigurationRequest =
  typeof GetTargetAccountConfigurationRequest.Type;

export const GetTargetResourceTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceType: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
    }),
);

export type GetTargetResourceTypeRequest =
  typeof GetTargetResourceTypeRequest.Type;

export const ListActionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListActionsRequest = typeof ListActionsRequest.Type;

export const ListExperimentResolvedTargetsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      experimentId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      maxResults: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
      targetName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListExperimentResolvedTargetsRequest =
  typeof ListExperimentResolvedTargetsRequest.Type;

export const ListExperimentTargetAccountConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      experimentId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListExperimentTargetAccountConfigurationsRequest =
  typeof ListExperimentTargetAccountConfigurationsRequest.Type;

export const ListExperimentTemplatesRequest = ListActionsRequest;

export type ListExperimentTemplatesRequest =
  typeof ListExperimentTemplatesRequest.Type;

export const ListExperimentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern,
        ),
      ),
    ),
    experimentTemplateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListExperimentsRequest = typeof ListExperimentsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTargetAccountConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      experimentTemplateId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      maxResults: Schema_optionalKey(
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListTargetAccountConfigurationsRequest =
  typeof ListTargetAccountConfigurationsRequest.Type;

export const ListTargetResourceTypesRequest = ListActionsRequest;

export type ListTargetResourceTypesRequest =
  typeof ListTargetResourceTypesRequest.Type;

export const StopExperimentRequest = DeleteExperimentTemplateRequest;

export type StopExperimentRequest = typeof StopExperimentRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    tagKeys: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateTargetAccountConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      experimentTemplateId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      accountId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(48),
        schemaPattern,
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type UpdateTargetAccountConfigurationRequest =
  typeof UpdateTargetAccountConfigurationRequest.Type;

export const CreateExperimentTemplateStopConditionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      source: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      value: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "CreateExperimentTemplateStopConditionInput" }),
  );

export type CreateExperimentTemplateStopConditionInput =
  typeof CreateExperimentTemplateStopConditionInput.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const TargetAccountConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(48),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "TargetAccountConfiguration" }),
);

export type TargetAccountConfiguration = typeof TargetAccountConfiguration.Type;

export const ExperimentTargetAccountConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      accountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(48),
            schemaPattern,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "ExperimentTargetAccountConfiguration" }),
  );

export type ExperimentTargetAccountConfiguration =
  typeof ExperimentTargetAccountConfiguration.Type;

export const ExperimentTargetAccountConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      accountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(48),
            schemaPattern,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "ExperimentTargetAccountConfigurationSummary" }),
  );

export type ExperimentTargetAccountConfigurationSummary =
  typeof ExperimentTargetAccountConfigurationSummary.Type;

export const TargetAccountConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      accountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(48),
            schemaPattern,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_3,
          ),
        ),
      ),
    }).annotate({ identifier: "TargetAccountConfigurationSummary" }),
  );

export type TargetAccountConfigurationSummary =
  typeof TargetAccountConfigurationSummary.Type;

export const TargetResourceTypeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "TargetResourceTypeSummary" }),
);

export type TargetResourceTypeSummary = typeof TargetResourceTypeSummary.Type;

export const UpdateExperimentTemplateStopConditionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      source: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      value: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "UpdateExperimentTemplateStopConditionInput" }),
  );

export type UpdateExperimentTemplateStopConditionInput =
  typeof UpdateExperimentTemplateStopConditionInput.Type;

export const ExperimentTemplateCloudWatchLogsLogConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      logGroupArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }).annotate({
      identifier: "ExperimentTemplateCloudWatchLogsLogConfigurationInput",
    }),
  );

export type ExperimentTemplateCloudWatchLogsLogConfigurationInput =
  typeof ExperimentTemplateCloudWatchLogsLogConfigurationInput.Type;

export const ExperimentTemplateS3LogConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bucketName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      prefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(700),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "ExperimentTemplateS3LogConfigurationInput" }),
  );

export type ExperimentTemplateS3LogConfigurationInput =
  typeof ExperimentTemplateS3LogConfigurationInput.Type;

export const AccountTargeting = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccountTargeting" }),
);

export type AccountTargeting = typeof AccountTargeting.Type;

export const EmptyTargetResolutionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EmptyTargetResolutionMode" }),
);

export type EmptyTargetResolutionMode = typeof EmptyTargetResolutionMode.Type;

export const ExperimentTemplateStopCondition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      source: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      value: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "ExperimentTemplateStopCondition" }),
);

export type ExperimentTemplateStopCondition =
  typeof ExperimentTemplateStopCondition.Type;

export const ExperimentStopCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ExperimentStopCondition" }),
);

export type ExperimentStopCondition = typeof ExperimentStopCondition.Type;

export const TargetInformationMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    ).annotate({
      identifier: "TargetInformationMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TargetInformationMap = typeof TargetInformationMap.Type;

export const ActionsMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionsMode" }),
);

export type ActionsMode = typeof ActionsMode.Type;

export const SafetyLeverStatusInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SafetyLeverStatusInput" }),
);

export type SafetyLeverStatusInput = typeof SafetyLeverStatusInput.Type;

export const ExperimentTemplateTargetInputFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      path: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      values: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    }).annotate({ identifier: "ExperimentTemplateTargetInputFilter" }),
  );

export type ExperimentTemplateTargetInputFilter =
  typeof ExperimentTemplateTargetInputFilter.Type;

export const ExperimentTemplateTargetParameterMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_4,
      ),
    ).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ).annotate({
        identifier: "ExperimentTemplateTargetParameterMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type ExperimentTemplateTargetParameterMap =
  typeof ExperimentTemplateTargetParameterMap.Type;

export const ExperimentTemplateActionParameterMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
    ).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ).annotate({
        identifier: "ExperimentTemplateActionParameterMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type ExperimentTemplateActionParameterMap =
  typeof ExperimentTemplateActionParameterMap.Type;

export const ExperimentTemplateActionTargetMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    ).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ).annotate({
        identifier: "ExperimentTemplateActionTargetMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type ExperimentTemplateActionTargetMap =
  typeof ExperimentTemplateActionTargetMap.Type;

export const ReportConfigurationS3OutputInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bucketName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
      prefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "ReportConfigurationS3OutputInput" }),
  );

export type ReportConfigurationS3OutputInput =
  typeof ReportConfigurationS3OutputInput.Type;

export const ReportConfigurationCloudWatchDashboardInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dashboardIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "ReportConfigurationCloudWatchDashboardInput" }),
  );

export type ReportConfigurationCloudWatchDashboardInput =
  typeof ReportConfigurationCloudWatchDashboardInput.Type;

export const ExperimentTemplateCloudWatchLogsLogConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      logGroupArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({
      identifier: "ExperimentTemplateCloudWatchLogsLogConfiguration",
    }),
  );

export type ExperimentTemplateCloudWatchLogsLogConfiguration =
  typeof ExperimentTemplateCloudWatchLogsLogConfiguration.Type;

export const ExperimentTemplateS3LogConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bucketName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
      prefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(700),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "ExperimentTemplateS3LogConfiguration" }),
  );

export type ExperimentTemplateS3LogConfiguration =
  typeof ExperimentTemplateS3LogConfiguration.Type;

export const ActionParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    required: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ActionParameter" }),
);

export type ActionParameter = typeof ActionParameter.Type;

export const ActionTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ActionTarget" }),
);

export type ActionTarget = typeof ActionTarget.Type;

export const ExperimentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExperimentStatus" }),
);

export type ExperimentStatus = typeof ExperimentStatus.Type;

export const ExperimentError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    code: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    location: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ExperimentError" }),
);

export type ExperimentError = typeof ExperimentError.Type;

export const ExperimentCloudWatchLogsLogConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      logGroupArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "ExperimentCloudWatchLogsLogConfiguration" }),
  );

export type ExperimentCloudWatchLogsLogConfiguration =
  typeof ExperimentCloudWatchLogsLogConfiguration.Type;

export const ExperimentS3LogConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bucketName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
      prefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(700),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "ExperimentS3LogConfiguration" }),
);

export type ExperimentS3LogConfiguration =
  typeof ExperimentS3LogConfiguration.Type;

export const ExperimentReportS3Report = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    reportType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }).annotate({ identifier: "ExperimentReportS3Report" }),
);

export type ExperimentReportS3Report = typeof ExperimentReportS3Report.Type;

export const SafetyLeverStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SafetyLeverStatus" }),
);

export type SafetyLeverStatus = typeof SafetyLeverStatus.Type;

export const TargetResourceTypeParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_2,
          ),
        ),
      ),
      required: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "TargetResourceTypeParameter" }),
);

export type TargetResourceTypeParameter =
  typeof TargetResourceTypeParameter.Type;

export const ExperimentTemplateTargetFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      path: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      values: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
              schemaPattern,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "ExperimentTemplateTargetFilter" }),
);

export type ExperimentTemplateTargetFilter =
  typeof ExperimentTemplateTargetFilter.Type;

export const ReportConfigurationS3Output = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bucketName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
      prefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "ReportConfigurationS3Output" }),
);

export type ReportConfigurationS3Output =
  typeof ReportConfigurationS3Output.Type;

export const ExperimentTemplateReportConfigurationCloudWatchDashboard =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dashboardIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({
      identifier: "ExperimentTemplateReportConfigurationCloudWatchDashboard",
    }),
  );

export type ExperimentTemplateReportConfigurationCloudWatchDashboard =
  typeof ExperimentTemplateReportConfigurationCloudWatchDashboard.Type;

export const ExperimentTargetFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    values: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ExperimentTargetFilter" }),
);

export type ExperimentTargetFilter = typeof ExperimentTargetFilter.Type;

export const ExperimentTargetParameterMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1024)),
    ).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ).annotate({
        identifier: "ExperimentTargetParameterMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ExperimentTargetParameterMap =
  typeof ExperimentTargetParameterMap.Type;

export const ExperimentActionParameterMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
    ).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ).annotate({
        identifier: "ExperimentActionParameterMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ExperimentActionParameterMap =
  typeof ExperimentActionParameterMap.Type;

export const ExperimentActionTargetMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    ).annotate({
      identifier: "ExperimentActionTargetMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExperimentActionTargetMap = typeof ExperimentActionTargetMap.Type;

export const ExperimentReportConfigurationOutputsS3Configuration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      bucketName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern,
          ),
        ),
      ),
      prefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({
      identifier: "ExperimentReportConfigurationOutputsS3Configuration",
    }),
  );

export type ExperimentReportConfigurationOutputsS3Configuration =
  typeof ExperimentReportConfigurationOutputsS3Configuration.Type;

export const ExperimentReportConfigurationCloudWatchDashboard =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dashboardIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({
      identifier: "ExperimentReportConfigurationCloudWatchDashboard",
    }),
  );

export type ExperimentReportConfigurationCloudWatchDashboard =
  typeof ExperimentReportConfigurationCloudWatchDashboard.Type;

export const ExperimentReportStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExperimentReportStatus" }),
);

export type ExperimentReportStatus = typeof ExperimentReportStatus.Type;

export const ExperimentReportError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ExperimentReportError" }),
);

export type ExperimentReportError = typeof ExperimentReportError.Type;

export const ExperimentActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExperimentActionStatus" }),
);

export type ExperimentActionStatus = typeof ExperimentActionStatus.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ExperimentTemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "ExperimentTemplateSummary" }),
);

export type ExperimentTemplateSummary = typeof ExperimentTemplateSummary.Type;

export const CreateTargetAccountConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetAccountConfiguration: Schema_optionalKey(
        optionalRestJsonMember(TargetAccountConfiguration),
      ),
    }),
  );

export type CreateTargetAccountConfigurationResponseContent =
  typeof CreateTargetAccountConfigurationResponseContent.Type;

export const DeleteTargetAccountConfigurationResponseContent =
  CreateTargetAccountConfigurationResponseContent;

export type DeleteTargetAccountConfigurationResponseContent =
  typeof DeleteTargetAccountConfigurationResponseContent.Type;

export const GetTargetAccountConfigurationResponseContent =
  CreateTargetAccountConfigurationResponseContent;

export type GetTargetAccountConfigurationResponseContent =
  typeof GetTargetAccountConfigurationResponseContent.Type;

export const UpdateTargetAccountConfigurationResponseContent =
  CreateTargetAccountConfigurationResponseContent;

export type UpdateTargetAccountConfigurationResponseContent =
  typeof UpdateTargetAccountConfigurationResponseContent.Type;

export const GetExperimentTargetAccountConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetAccountConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ExperimentTargetAccountConfiguration),
      ),
    }),
  );

export type GetExperimentTargetAccountConfigurationResponseContent =
  typeof GetExperimentTargetAccountConfigurationResponseContent.Type;

export const ListExperimentTargetAccountConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetAccountConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ExperimentTargetAccountConfigurationSummary),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListExperimentTargetAccountConfigurationsResponseContent =
  typeof ListExperimentTargetAccountConfigurationsResponseContent.Type;

export const ListTargetAccountConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetAccountConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TargetAccountConfigurationSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListTargetAccountConfigurationsResponseContent =
  typeof ListTargetAccountConfigurationsResponseContent.Type;

export const ListTargetResourceTypesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetResourceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TargetResourceTypeSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListTargetResourceTypesResponseContent =
  typeof ListTargetResourceTypesResponseContent.Type;

export const CreateExperimentTemplateLogConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudWatchLogsConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          ExperimentTemplateCloudWatchLogsLogConfigurationInput,
        ),
      ),
      s3Configuration: Schema_optionalKey(
        optionalRestJsonMember(ExperimentTemplateS3LogConfigurationInput),
      ),
      logSchemaVersion: Schema_Number.check(Schema_isFinite()),
    }).annotate({
      identifier: "CreateExperimentTemplateLogConfigurationInput",
    }),
  );

export type CreateExperimentTemplateLogConfigurationInput =
  typeof CreateExperimentTemplateLogConfigurationInput.Type;

export const UpdateExperimentTemplateLogConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudWatchLogsConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          ExperimentTemplateCloudWatchLogsLogConfigurationInput,
        ),
      ),
      s3Configuration: Schema_optionalKey(
        optionalRestJsonMember(ExperimentTemplateS3LogConfigurationInput),
      ),
      logSchemaVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({
      identifier: "UpdateExperimentTemplateLogConfigurationInput",
    }),
  );

export type UpdateExperimentTemplateLogConfigurationInput =
  typeof UpdateExperimentTemplateLogConfigurationInput.Type;

export const CreateExperimentTemplateExperimentOptionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountTargeting: Schema_optionalKey(
        optionalRestJsonMember(AccountTargeting),
      ),
      emptyTargetResolutionMode: Schema_optionalKey(
        optionalRestJsonMember(EmptyTargetResolutionMode),
      ),
    }).annotate({
      identifier: "CreateExperimentTemplateExperimentOptionsInput",
    }),
  );

export type CreateExperimentTemplateExperimentOptionsInput =
  typeof CreateExperimentTemplateExperimentOptionsInput.Type;

export const UpdateExperimentTemplateExperimentOptionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      emptyTargetResolutionMode: Schema_optionalKey(
        optionalRestJsonMember(EmptyTargetResolutionMode),
      ),
    }).annotate({
      identifier: "UpdateExperimentTemplateExperimentOptionsInput",
    }),
  );

export type UpdateExperimentTemplateExperimentOptionsInput =
  typeof UpdateExperimentTemplateExperimentOptionsInput.Type;

export const ExperimentTemplateExperimentOptions =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountTargeting: Schema_optionalKey(
        optionalRestJsonMember(AccountTargeting),
      ),
      emptyTargetResolutionMode: Schema_optionalKey(
        optionalRestJsonMember(EmptyTargetResolutionMode),
      ),
    }).annotate({ identifier: "ExperimentTemplateExperimentOptions" }),
  );

export type ExperimentTemplateExperimentOptions =
  typeof ExperimentTemplateExperimentOptions.Type;

export const ResolvedTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    targetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    targetInformation: Schema_optionalKey(
      optionalRestJsonMember(TargetInformationMap),
    ),
  }).annotate({ identifier: "ResolvedTarget" }),
);

export type ResolvedTarget = typeof ResolvedTarget.Type;

export const StartExperimentExperimentOptionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actionsMode: Schema_optionalKey(optionalRestJsonMember(ActionsMode)),
    }).annotate({ identifier: "StartExperimentExperimentOptionsInput" }),
  );

export type StartExperimentExperimentOptionsInput =
  typeof StartExperimentExperimentOptionsInput.Type;

export const ExperimentOptions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountTargeting: Schema_optionalKey(
      optionalRestJsonMember(AccountTargeting),
    ),
    emptyTargetResolutionMode: Schema_optionalKey(
      optionalRestJsonMember(EmptyTargetResolutionMode),
    ),
    actionsMode: Schema_optionalKey(optionalRestJsonMember(ActionsMode)),
  }).annotate({ identifier: "ExperimentOptions" }),
);

export type ExperimentOptions = typeof ExperimentOptions.Type;

export const UpdateSafetyLeverStateInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: SafetyLeverStatusInput,
      reason: Schema_String,
    }).annotate({ identifier: "UpdateSafetyLeverStateInput" }),
);

export type UpdateSafetyLeverStateInput =
  typeof UpdateSafetyLeverStateInput.Type;

export const CreateExperimentTemplateTargetInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceType: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      resourceArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(20),
              Schema_isMaxCodePoints(2048),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
        ),
      ),
      resourceTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ExperimentTemplateTargetInputFilter),
        ),
      ),
      selectionMode: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      parameters: Schema_optionalKey(
        optionalRestJsonMember(ExperimentTemplateTargetParameterMap),
      ),
    }).annotate({ identifier: "CreateExperimentTemplateTargetInput" }),
  );

export type CreateExperimentTemplateTargetInput =
  typeof CreateExperimentTemplateTargetInput.Type;

export const UpdateExperimentTemplateTargetInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceType: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      resourceArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(20),
              Schema_isMaxCodePoints(2048),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
        ),
      ),
      resourceTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ExperimentTemplateTargetInputFilter),
        ),
      ),
      selectionMode: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      parameters: Schema_optionalKey(
        optionalRestJsonMember(ExperimentTemplateTargetParameterMap),
      ),
    }).annotate({ identifier: "UpdateExperimentTemplateTargetInput" }),
  );

export type UpdateExperimentTemplateTargetInput =
  typeof UpdateExperimentTemplateTargetInput.Type;

export const CreateExperimentTemplateActionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actionId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_2,
          ),
        ),
      ),
      parameters: Schema_optionalKey(
        optionalRestJsonMember(ExperimentTemplateActionParameterMap),
      ),
      targets: Schema_optionalKey(
        optionalRestJsonMember(ExperimentTemplateActionTargetMap),
      ),
      startAfter: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(64),
              schemaPattern,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "CreateExperimentTemplateActionInput" }),
  );

export type CreateExperimentTemplateActionInput =
  typeof CreateExperimentTemplateActionInput.Type;

export const UpdateExperimentTemplateActionInputItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_2,
          ),
        ),
      ),
      parameters: Schema_optionalKey(
        optionalRestJsonMember(ExperimentTemplateActionParameterMap),
      ),
      targets: Schema_optionalKey(
        optionalRestJsonMember(ExperimentTemplateActionTargetMap),
      ),
      startAfter: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(64),
              schemaPattern,
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "UpdateExperimentTemplateActionInputItem" }),
  );

export type UpdateExperimentTemplateActionInputItem =
  typeof UpdateExperimentTemplateActionInputItem.Type;

export const ExperimentTemplateAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(ExperimentTemplateActionParameterMap),
    ),
    targets: Schema_optionalKey(
      optionalRestJsonMember(ExperimentTemplateActionTargetMap),
    ),
    startAfter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ExperimentTemplateAction" }),
);

export type ExperimentTemplateAction = typeof ExperimentTemplateAction.Type;

export const ExperimentTemplateReportConfigurationOutputsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      s3Configuration: Schema_optionalKey(
        optionalRestJsonMember(ReportConfigurationS3OutputInput),
      ),
    }).annotate({
      identifier: "ExperimentTemplateReportConfigurationOutputsInput",
    }),
  );

export type ExperimentTemplateReportConfigurationOutputsInput =
  typeof ExperimentTemplateReportConfigurationOutputsInput.Type;

export const ExperimentTemplateReportConfigurationDataSourcesInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudWatchDashboards: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ReportConfigurationCloudWatchDashboardInput),
        ),
      ),
    }).annotate({
      identifier: "ExperimentTemplateReportConfigurationDataSourcesInput",
    }),
  );

export type ExperimentTemplateReportConfigurationDataSourcesInput =
  typeof ExperimentTemplateReportConfigurationDataSourcesInput.Type;

export const ExperimentTemplateLogConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudWatchLogsConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          ExperimentTemplateCloudWatchLogsLogConfiguration,
        ),
      ),
      s3Configuration: Schema_optionalKey(
        optionalRestJsonMember(ExperimentTemplateS3LogConfiguration),
      ),
      logSchemaVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "ExperimentTemplateLogConfiguration" }),
  );

export type ExperimentTemplateLogConfiguration =
  typeof ExperimentTemplateLogConfiguration.Type;

export const ActionParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ActionParameter).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    ).annotate({
      identifier: "ActionParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ActionParameterMap = typeof ActionParameterMap.Type;

export const ActionTargetMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ActionTarget).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    ).annotate({
      identifier: "ActionTargetMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ActionTargetMap = typeof ActionTargetMap.Type;

export const ExperimentState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(ExperimentStatus)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    error: Schema_optionalKey(optionalRestJsonMember(ExperimentError)),
  }).annotate({ identifier: "ExperimentState" }),
);

export type ExperimentState = typeof ExperimentState.Type;

export const ExperimentLogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudWatchLogsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ExperimentCloudWatchLogsLogConfiguration),
    ),
    s3Configuration: Schema_optionalKey(
      optionalRestJsonMember(ExperimentS3LogConfiguration),
    ),
    logSchemaVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ExperimentLogConfiguration" }),
);

export type ExperimentLogConfiguration = typeof ExperimentLogConfiguration.Type;

export const SafetyLeverState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(SafetyLeverStatus)),
    reason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SafetyLeverState" }),
);

export type SafetyLeverState = typeof SafetyLeverState.Type;

export const TargetResourceTypeParameterMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, TargetResourceTypeParameter).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ).annotate({
        identifier: "TargetResourceTypeParameterMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TargetResourceTypeParameterMap =
  typeof TargetResourceTypeParameterMap.Type;

export const ExperimentTemplateTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    resourceArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
    ),
    resourceTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ExperimentTemplateTargetFilter)),
    ),
    selectionMode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(ExperimentTemplateTargetParameterMap),
    ),
  }).annotate({ identifier: "ExperimentTemplateTarget" }),
);

export type ExperimentTemplateTarget = typeof ExperimentTemplateTarget.Type;

export const ExperimentTemplateReportConfigurationOutputs =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      s3Configuration: Schema_optionalKey(
        optionalRestJsonMember(ReportConfigurationS3Output),
      ),
    }).annotate({ identifier: "ExperimentTemplateReportConfigurationOutputs" }),
  );

export type ExperimentTemplateReportConfigurationOutputs =
  typeof ExperimentTemplateReportConfigurationOutputs.Type;

export const ExperimentTemplateReportConfigurationDataSources =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudWatchDashboards: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            ExperimentTemplateReportConfigurationCloudWatchDashboard,
          ),
        ),
      ),
    }).annotate({
      identifier: "ExperimentTemplateReportConfigurationDataSources",
    }),
  );

export type ExperimentTemplateReportConfigurationDataSources =
  typeof ExperimentTemplateReportConfigurationDataSources.Type;

export const ExperimentTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    resourceArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(5)),
      ),
    ),
    resourceTags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    filters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ExperimentTargetFilter)),
    ),
    selectionMode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(ExperimentTargetParameterMap),
    ),
  }).annotate({ identifier: "ExperimentTarget" }),
);

export type ExperimentTarget = typeof ExperimentTarget.Type;

export const ExperimentReportConfigurationOutputs =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      s3Configuration: Schema_optionalKey(
        optionalRestJsonMember(
          ExperimentReportConfigurationOutputsS3Configuration,
        ),
      ),
    }).annotate({ identifier: "ExperimentReportConfigurationOutputs" }),
  );

export type ExperimentReportConfigurationOutputs =
  typeof ExperimentReportConfigurationOutputs.Type;

export const ExperimentReportConfigurationDataSources =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cloudWatchDashboards: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ExperimentReportConfigurationCloudWatchDashboard),
        ),
      ),
    }).annotate({ identifier: "ExperimentReportConfigurationDataSources" }),
  );

export type ExperimentReportConfigurationDataSources =
  typeof ExperimentReportConfigurationDataSources.Type;

export const ExperimentReportState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(ExperimentReportStatus)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    error: Schema_optionalKey(optionalRestJsonMember(ExperimentReportError)),
  }).annotate({ identifier: "ExperimentReportState" }),
);

export type ExperimentReportState = typeof ExperimentReportState.Type;

export const ExperimentActionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(ExperimentActionStatus)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ExperimentActionState" }),
);

export type ExperimentActionState = typeof ExperimentActionState.Type;

export const ListExperimentTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      experimentTemplates: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ExperimentTemplateSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListExperimentTemplatesResponseContent =
  typeof ListExperimentTemplatesResponseContent.Type;

export const ListExperimentResolvedTargetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resolvedTargets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResolvedTarget)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListExperimentResolvedTargetsResponseContent =
  typeof ListExperimentResolvedTargetsResponseContent.Type;

export const StartExperimentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern,
    ),
    experimentTemplateId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    experimentOptions: Schema_optionalKey(
      optionalRestJsonMember(StartExperimentExperimentOptionsInput),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type StartExperimentRequest = typeof StartExperimentRequest.Type;

export const UpdateSafetyLeverStateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      state: UpdateSafetyLeverStateInput,
    }),
);

export type UpdateSafetyLeverStateRequest =
  typeof UpdateSafetyLeverStateRequest.Type;

export const CreateExperimentTemplateTargetInputMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, CreateExperimentTemplateTargetInput).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ).annotate({
        identifier: "CreateExperimentTemplateTargetInputMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type CreateExperimentTemplateTargetInputMap =
  typeof CreateExperimentTemplateTargetInputMap.Type;

export const UpdateExperimentTemplateTargetInputMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, UpdateExperimentTemplateTargetInput).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ).annotate({
        identifier: "UpdateExperimentTemplateTargetInputMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type UpdateExperimentTemplateTargetInputMap =
  typeof UpdateExperimentTemplateTargetInputMap.Type;

export const CreateExperimentTemplateActionInputMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, CreateExperimentTemplateActionInput).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ).annotate({
        identifier: "CreateExperimentTemplateActionInputMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type CreateExperimentTemplateActionInputMap =
  typeof CreateExperimentTemplateActionInputMap.Type;

export const UpdateExperimentTemplateActionInputMap =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, UpdateExperimentTemplateActionInputItem).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ).annotate({
        identifier: "UpdateExperimentTemplateActionInputMap",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type UpdateExperimentTemplateActionInputMap =
  typeof UpdateExperimentTemplateActionInputMap.Type;

export const ExperimentTemplateActionMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, ExperimentTemplateAction).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ).annotate({
        identifier: "ExperimentTemplateActionMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ExperimentTemplateActionMap =
  typeof ExperimentTemplateActionMap.Type;

export const CreateExperimentTemplateReportConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputs: Schema_optionalKey(
        optionalRestJsonMember(
          ExperimentTemplateReportConfigurationOutputsInput,
        ),
      ),
      dataSources: Schema_optionalKey(
        optionalRestJsonMember(
          ExperimentTemplateReportConfigurationDataSourcesInput,
        ),
      ),
      preExperimentDuration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      postExperimentDuration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({
      identifier: "CreateExperimentTemplateReportConfigurationInput",
    }),
  );

export type CreateExperimentTemplateReportConfigurationInput =
  typeof CreateExperimentTemplateReportConfigurationInput.Type;

export const UpdateExperimentTemplateReportConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputs: Schema_optionalKey(
        optionalRestJsonMember(
          ExperimentTemplateReportConfigurationOutputsInput,
        ),
      ),
      dataSources: Schema_optionalKey(
        optionalRestJsonMember(
          ExperimentTemplateReportConfigurationDataSourcesInput,
        ),
      ),
      preExperimentDuration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      postExperimentDuration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({
      identifier: "UpdateExperimentTemplateReportConfigurationInput",
    }),
  );

export type UpdateExperimentTemplateReportConfigurationInput =
  typeof UpdateExperimentTemplateReportConfigurationInput.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(ActionParameterMap)),
    targets: Schema_optionalKey(optionalRestJsonMember(ActionTargetMap)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const ActionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    targets: Schema_optionalKey(optionalRestJsonMember(ActionTargetMap)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "ActionSummary" }),
);

export type ActionSummary = typeof ActionSummary.Type;

export const ExperimentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    experimentTemplateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(ExperimentState)),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    experimentOptions: Schema_optionalKey(
      optionalRestJsonMember(ExperimentOptions),
    ),
  }).annotate({ identifier: "ExperimentSummary" }),
);

export type ExperimentSummary = typeof ExperimentSummary.Type;

export const SafetyLever = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(SafetyLeverState)),
  }).annotate({ identifier: "SafetyLever" }),
);

export type SafetyLever = typeof SafetyLever.Type;

export const TargetResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(TargetResourceTypeParameterMap),
    ),
  }).annotate({ identifier: "TargetResourceType" }),
);

export type TargetResourceType = typeof TargetResourceType.Type;

export const ExperimentTemplateTargetMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, ExperimentTemplateTarget).check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ).annotate({
        identifier: "ExperimentTemplateTargetMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ExperimentTemplateTargetMap =
  typeof ExperimentTemplateTargetMap.Type;

export const ExperimentTemplateReportConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputs: Schema_optionalKey(
        optionalRestJsonMember(ExperimentTemplateReportConfigurationOutputs),
      ),
      dataSources: Schema_optionalKey(
        optionalRestJsonMember(
          ExperimentTemplateReportConfigurationDataSources,
        ),
      ),
      preExperimentDuration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      postExperimentDuration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "ExperimentTemplateReportConfiguration" }),
  );

export type ExperimentTemplateReportConfiguration =
  typeof ExperimentTemplateReportConfiguration.Type;

export const ExperimentTargetMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ExperimentTarget).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    ).annotate({
      identifier: "ExperimentTargetMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExperimentTargetMap = typeof ExperimentTargetMap.Type;

export const ExperimentReportConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      outputs: Schema_optionalKey(
        optionalRestJsonMember(ExperimentReportConfigurationOutputs),
      ),
      dataSources: Schema_optionalKey(
        optionalRestJsonMember(ExperimentReportConfigurationDataSources),
      ),
      preExperimentDuration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
      postExperimentDuration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(32),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "ExperimentReportConfiguration" }),
);

export type ExperimentReportConfiguration =
  typeof ExperimentReportConfiguration.Type;

export const ExperimentReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    state: Schema_optionalKey(optionalRestJsonMember(ExperimentReportState)),
    s3Reports: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ExperimentReportS3Report)),
    ),
  }).annotate({ identifier: "ExperimentReport" }),
);

export type ExperimentReport = typeof ExperimentReport.Type;

export const ExperimentAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(ExperimentActionParameterMap),
    ),
    targets: Schema_optionalKey(
      optionalRestJsonMember(ExperimentActionTargetMap),
    ),
    startAfter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(ExperimentActionState)),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ExperimentAction" }),
);

export type ExperimentAction = typeof ExperimentAction.Type;

export const CreateExperimentTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern,
      ),
      description: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      stopConditions: Schema_Array(CreateExperimentTemplateStopConditionInput),
      targets: Schema_optionalKey(
        optionalRestJsonMember(CreateExperimentTemplateTargetInputMap),
      ),
      actions: CreateExperimentTemplateActionInputMap,
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      logConfiguration: Schema_optionalKey(
        optionalRestJsonMember(CreateExperimentTemplateLogConfigurationInput),
      ),
      experimentOptions: Schema_optionalKey(
        optionalRestJsonMember(CreateExperimentTemplateExperimentOptionsInput),
      ),
      experimentReportConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          CreateExperimentTemplateReportConfigurationInput,
        ),
      ),
    }),
);

export type CreateExperimentTemplateRequest =
  typeof CreateExperimentTemplateRequest.Type;

export const UpdateExperimentTemplateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_2,
          ),
        ),
      ),
      stopConditions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(UpdateExperimentTemplateStopConditionInput),
        ),
      ),
      targets: Schema_optionalKey(
        optionalRestJsonMember(UpdateExperimentTemplateTargetInputMap),
      ),
      actions: Schema_optionalKey(
        optionalRestJsonMember(UpdateExperimentTemplateActionInputMap),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      logConfiguration: Schema_optionalKey(
        optionalRestJsonMember(UpdateExperimentTemplateLogConfigurationInput),
      ),
      experimentOptions: Schema_optionalKey(
        optionalRestJsonMember(UpdateExperimentTemplateExperimentOptionsInput),
      ),
      experimentReportConfiguration: Schema_optionalKey(
        optionalRestJsonMember(
          UpdateExperimentTemplateReportConfigurationInput,
        ),
      ),
    }),
);

export type UpdateExperimentTemplateRequest =
  typeof UpdateExperimentTemplateRequest.Type;

export const GetActionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_optionalKey(optionalRestJsonMember(Action)),
  }),
);

export type GetActionResponseContent = typeof GetActionResponseContent.Type;

export const ListActionsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ActionSummary)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListActionsResponseContent = typeof ListActionsResponseContent.Type;

export const ListExperimentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      experiments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ExperimentSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type ListExperimentsResponseContent =
  typeof ListExperimentsResponseContent.Type;

export const GetSafetyLeverResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      safetyLever: Schema_optionalKey(optionalRestJsonMember(SafetyLever)),
    }),
);

export type GetSafetyLeverResponseContent =
  typeof GetSafetyLeverResponseContent.Type;

export const UpdateSafetyLeverStateResponseContent =
  GetSafetyLeverResponseContent;

export type UpdateSafetyLeverStateResponseContent =
  typeof UpdateSafetyLeverStateResponseContent.Type;

export const GetTargetResourceTypeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targetResourceType: Schema_optionalKey(
        optionalRestJsonMember(TargetResourceType),
      ),
    }),
  );

export type GetTargetResourceTypeResponseContent =
  typeof GetTargetResourceTypeResponseContent.Type;

export const ExperimentTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    targets: Schema_optionalKey(
      optionalRestJsonMember(ExperimentTemplateTargetMap),
    ),
    actions: Schema_optionalKey(
      optionalRestJsonMember(ExperimentTemplateActionMap),
    ),
    stopConditions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ExperimentTemplateStopCondition)),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdateTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    logConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ExperimentTemplateLogConfiguration),
    ),
    experimentOptions: Schema_optionalKey(
      optionalRestJsonMember(ExperimentTemplateExperimentOptions),
    ),
    targetAccountConfigurationsCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    experimentReportConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ExperimentTemplateReportConfiguration),
    ),
  }).annotate({ identifier: "ExperimentTemplate" }),
);

export type ExperimentTemplate = typeof ExperimentTemplate.Type;

export const ExperimentActionMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ExperimentAction).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    ).annotate({
      identifier: "ExperimentActionMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ExperimentActionMap = typeof ExperimentActionMap.Type;

export const CreateExperimentTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      experimentTemplate: Schema_optionalKey(
        optionalRestJsonMember(ExperimentTemplate),
      ),
    }),
  );

export type CreateExperimentTemplateResponseContent =
  typeof CreateExperimentTemplateResponseContent.Type;

export const DeleteExperimentTemplateResponseContent =
  CreateExperimentTemplateResponseContent;

export type DeleteExperimentTemplateResponseContent =
  typeof DeleteExperimentTemplateResponseContent.Type;

export const GetExperimentTemplateResponseContent =
  CreateExperimentTemplateResponseContent;

export type GetExperimentTemplateResponseContent =
  typeof GetExperimentTemplateResponseContent.Type;

export const UpdateExperimentTemplateResponseContent =
  CreateExperimentTemplateResponseContent;

export type UpdateExperimentTemplateResponseContent =
  typeof UpdateExperimentTemplateResponseContent.Type;

export const Experiment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    experimentTemplateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    state: Schema_optionalKey(optionalRestJsonMember(ExperimentState)),
    targets: Schema_optionalKey(optionalRestJsonMember(ExperimentTargetMap)),
    actions: Schema_optionalKey(optionalRestJsonMember(ExperimentActionMap)),
    stopConditions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ExperimentStopCondition)),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    logConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ExperimentLogConfiguration),
    ),
    experimentOptions: Schema_optionalKey(
      optionalRestJsonMember(ExperimentOptions),
    ),
    targetAccountConfigurationsCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    experimentReportConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ExperimentReportConfiguration),
    ),
    experimentReport: Schema_optionalKey(
      optionalRestJsonMember(ExperimentReport),
    ),
  }).annotate({ identifier: "Experiment" }),
);

export type Experiment = typeof Experiment.Type;

export const GetExperimentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      experiment: Schema_optionalKey(optionalRestJsonMember(Experiment)),
    }),
);

export type GetExperimentResponseContent =
  typeof GetExperimentResponseContent.Type;

export const StartExperimentResponseContent = GetExperimentResponseContent;

export type StartExperimentResponseContent =
  typeof StartExperimentResponseContent.Type;

export const StopExperimentResponseContent = GetExperimentResponseContent;

export type StopExperimentResponseContent =
  typeof StopExperimentResponseContent.Type;
