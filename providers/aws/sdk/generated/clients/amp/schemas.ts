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
  isUnique as Schema_isUnique,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[0-9A-Za-z][-.0-9A-Z_a-z]*", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z][-.0-9A-Z_a-z]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^ad-[0-9A-Za-z][-.0-9A-Z_a-z]*$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:aps:[-a-z0-9]+:[0-9]{12}:anomalydetector\\/ws-.+\\/ad-.+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:[0-9]{12}:log-group:[A-Za-z0-9\\.\\-_#/]{1,512}:\\*$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:kms:[-a-z0-9]+:[0-9]{12}:key\\/[-a-f0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:aps:[-a-z0-9]+:[0-9]{12}:workspace\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!__)[a-zA-Z_][a-zA-Z0-9_]*$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws[-a-z]*:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:eks:[-a-z0-9]+:[0-9]{12}:cluster\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-[0-9a-z]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[0-9a-z]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:cloudwatch:[-a-z0-9]+:[0-9]{12}:dataset\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:es:[-a-z0-9]+:[0-9]{12}:domain\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[-a-z]*:kafka:[-a-z0-9]+:[0-9]{12}:cluster\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_][a-zA-Z0-9_]*$", "u")),
);

export const CreateAlertManagerDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      data: Schema_String,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateAlertManagerDefinitionRequest =
  typeof CreateAlertManagerDefinitionRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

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

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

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

export type ThrottlingException = typeof ThrottlingException.Type;

export const CreateLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      logGroupArn: Schema_String.check(schemaPattern_6),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateLoggingConfigurationRequest =
  typeof CreateLoggingConfigurationRequest.Type;

export const DeleteAlertManagerDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type DeleteAlertManagerDefinitionRequest =
  typeof DeleteAlertManagerDefinitionRequest.Type;

export const DeleteAnomalyDetectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      anomalyDetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DeleteAnomalyDetectorRequest =
  typeof DeleteAnomalyDetectorRequest.Type;

export const DeleteLoggingConfigurationRequest =
  DeleteAlertManagerDefinitionRequest;

export type DeleteLoggingConfigurationRequest =
  typeof DeleteLoggingConfigurationRequest.Type;

export const DeleteQueryLoggingConfigurationRequest =
  DeleteAlertManagerDefinitionRequest;

export type DeleteQueryLoggingConfigurationRequest =
  typeof DeleteQueryLoggingConfigurationRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      revisionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DeleteRuleGroupsNamespaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type DeleteRuleGroupsNamespaceRequest =
  typeof DeleteRuleGroupsNamespaceRequest.Type;

export const DeleteScraperRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scraperId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteScraperRequest = typeof DeleteScraperRequest.Type;

export const DeleteScraperLoggingConfigurationRequest = DeleteScraperRequest;

export type DeleteScraperLoggingConfigurationRequest =
  typeof DeleteScraperLoggingConfigurationRequest.Type;

export const DeleteWorkspaceRequest = DeleteAlertManagerDefinitionRequest;

export type DeleteWorkspaceRequest = typeof DeleteWorkspaceRequest.Type;

export const DescribeAlertManagerDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    }),
  );

export type DescribeAlertManagerDefinitionRequest =
  typeof DescribeAlertManagerDefinitionRequest.Type;

export const DescribeAnomalyDetectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      anomalyDetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
    }),
);

export type DescribeAnomalyDetectorRequest =
  typeof DescribeAnomalyDetectorRequest.Type;

export const DescribeLoggingConfigurationRequest =
  DescribeAlertManagerDefinitionRequest;

export type DescribeLoggingConfigurationRequest =
  typeof DescribeLoggingConfigurationRequest.Type;

export const DescribeQueryLoggingConfigurationRequest =
  DescribeAlertManagerDefinitionRequest;

export type DescribeQueryLoggingConfigurationRequest =
  typeof DescribeQueryLoggingConfigurationRequest.Type;

export const DescribeResourcePolicyRequest =
  DescribeAlertManagerDefinitionRequest;

export type DescribeResourcePolicyRequest =
  typeof DescribeResourcePolicyRequest.Type;

export const DescribeRuleGroupsNamespaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
    }),
  );

export type DescribeRuleGroupsNamespaceRequest =
  typeof DescribeRuleGroupsNamespaceRequest.Type;

export const DescribeScraperRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scraperId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
  }),
);

export type DescribeScraperRequest = typeof DescribeScraperRequest.Type;

export const DescribeScraperLoggingConfigurationRequest =
  DescribeScraperRequest;

export type DescribeScraperLoggingConfigurationRequest =
  typeof DescribeScraperLoggingConfigurationRequest.Type;

export const DescribeWorkspaceRequest = DescribeAlertManagerDefinitionRequest;

export type DescribeWorkspaceRequest = typeof DescribeWorkspaceRequest.Type;

export const DescribeWorkspaceConfigurationRequest =
  DescribeAlertManagerDefinitionRequest;

export type DescribeWorkspaceConfigurationRequest =
  typeof DescribeWorkspaceConfigurationRequest.Type;

export const GetDefaultScraperConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type GetDefaultScraperConfigurationRequest =
  typeof GetDefaultScraperConfigurationRequest.Type;

export const GetDefaultScraperConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configuration: Schema_String,
    }),
  );

export type GetDefaultScraperConfigurationResponseContent =
  typeof GetDefaultScraperConfigurationResponseContent.Type;

export const ListAnomalyDetectorsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      alias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
    }),
);

export type ListAnomalyDetectorsRequest =
  typeof ListAnomalyDetectorsRequest.Type;

export const ListRuleGroupsNamespacesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern,
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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

export type ListRuleGroupsNamespacesRequest =
  typeof ListRuleGroupsNamespacesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListWorkspacesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
    alias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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

export type ListWorkspacesRequest = typeof ListWorkspacesRequest.Type;

export const PutAlertManagerDefinitionRequest =
  CreateAlertManagerDefinitionRequest;

export type PutAlertManagerDefinitionRequest =
  typeof PutAlertManagerDefinitionRequest.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    policyDocument: Schema_String,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    revisionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutRuleGroupsNamespaceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      data: Schema_String,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type PutRuleGroupsNamespaceRequest =
  typeof PutRuleGroupsNamespaceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_9,
      ),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateLoggingConfigurationRequest =
  CreateLoggingConfigurationRequest;

export type UpdateLoggingConfigurationRequest =
  typeof UpdateLoggingConfigurationRequest.Type;

export const UpdateWorkspaceAliasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      alias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type UpdateWorkspaceAliasRequest =
  typeof UpdateWorkspaceAliasRequest.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const AnomalyDetectorMissingDataAction =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          markAsAnomaly: Schema_Boolean,
        }).annotate({ title: "markAsAnomaly" }),
        Schema_Struct({
          skip: Schema_Boolean,
        }).annotate({ title: "skip" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AnomalyDetectorMissingDataAction" }),
  );

export type AnomalyDetectorMissingDataAction =
  typeof AnomalyDetectorMissingDataAction.Type;

export const PrometheusMetricLabelMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(7168)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(7168),
        schemaPattern_10,
      ),
    ).annotate({
      identifier: "PrometheusMetricLabelMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PrometheusMetricLabelMap = typeof PrometheusMetricLabelMap.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
  ).check(
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_9,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const ScrapeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        configurationBlob: Schema_String,
      }).annotate({ title: "configurationBlob" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ScrapeConfiguration" }),
);

export type ScrapeConfiguration = typeof ScrapeConfiguration.Type;

export const RoleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
    targetRoleArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_11)),
    ),
  }).annotate({ identifier: "RoleConfiguration" }),
);

export type RoleConfiguration = typeof RoleConfiguration.Type;

export const WorkspacePolicyStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkspacePolicyStatusCode" }),
);

export type WorkspacePolicyStatusCode = typeof WorkspacePolicyStatusCode.Type;

export const ScraperFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(4).annotate({
      expected: "a value with at most 4 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ).annotate({
      identifier: "ScraperFilters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ScraperFilters = typeof ScraperFilters.Type;

export const AlertManagerDefinitionStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "AlertManagerDefinitionStatusCode" }),
  );

export type AlertManagerDefinitionStatusCode =
  typeof AlertManagerDefinitionStatusCode.Type;

export const AnomalyDetectorStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AnomalyDetectorStatusCode" }),
);

export type AnomalyDetectorStatusCode = typeof AnomalyDetectorStatusCode.Type;

export const LoggingConfigurationStatusCode = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "LoggingConfigurationStatusCode" }),
);

export type LoggingConfigurationStatusCode =
  typeof LoggingConfigurationStatusCode.Type;

export const CloudWatchLogDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logGroupArn: Schema_String.check(schemaPattern_6),
  }).annotate({ identifier: "CloudWatchLogDestination" }),
);

export type CloudWatchLogDestination = typeof CloudWatchLogDestination.Type;

export const LoggingFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    qspThreshold: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "LoggingFilter" }),
);

export type LoggingFilter = typeof LoggingFilter.Type;

export const QueryLoggingConfigurationStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "QueryLoggingConfigurationStatusCode",
    }),
  );

export type QueryLoggingConfigurationStatusCode =
  typeof QueryLoggingConfigurationStatusCode.Type;

export const RuleGroupsNamespaceStatusCode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RuleGroupsNamespaceStatusCode" }),
);

export type RuleGroupsNamespaceStatusCode =
  typeof RuleGroupsNamespaceStatusCode.Type;

export const EksConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterArn: Schema_String.check(schemaPattern_12),
    securityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_13,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    subnetIds: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
        schemaPattern_14,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
  }).annotate({ identifier: "EksConfiguration" }),
);

export type EksConfiguration = typeof EksConfiguration.Type;

export const VpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    securityGroupIds: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
        schemaPattern_13,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
    subnetIds: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
        schemaPattern_14,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
  }).annotate({ identifier: "VpcConfiguration" }),
);

export type VpcConfiguration = typeof VpcConfiguration.Type;

export const AmpConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceArn: Schema_String.check(schemaPattern_8),
  }).annotate({ identifier: "AmpConfiguration" }),
);

export type AmpConfiguration = typeof AmpConfiguration.Type;

export const CloudWatchConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datasetArn: Schema_String.check(schemaPattern_15),
  }).annotate({ identifier: "CloudWatchConfiguration" }),
);

export type CloudWatchConfiguration = typeof CloudWatchConfiguration.Type;

export const OpenSearchExporterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domainArn: Schema_String.check(schemaPattern_16),
    }).annotate({ identifier: "OpenSearchExporterConfiguration" }),
);

export type OpenSearchExporterConfiguration =
  typeof OpenSearchExporterConfiguration.Type;

export const KafkaExporterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterArn: Schema_String.check(schemaPattern_17),
    topicFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    consumerGroupFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "KafkaExporterConfiguration" }),
);

export type KafkaExporterConfiguration = typeof KafkaExporterConfiguration.Type;

export const ScraperStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScraperStatusCode" }),
);

export type ScraperStatusCode = typeof ScraperStatusCode.Type;

export const WorkspaceStatusCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkspaceStatusCode" }),
);

export type WorkspaceStatusCode = typeof WorkspaceStatusCode.Type;

export const ScraperLoggingConfigurationStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ScraperLoggingConfigurationStatusCode",
    }),
  );

export type ScraperLoggingConfigurationStatusCode =
  typeof ScraperLoggingConfigurationStatusCode.Type;

export const ScraperComponentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScraperComponentType" }),
);

export type ScraperComponentType = typeof ScraperComponentType.Type;

export const LimitsPerLabelSetEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxSeries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "LimitsPerLabelSetEntry" }),
);

export type LimitsPerLabelSetEntry = typeof LimitsPerLabelSetEntry.Type;

export const LabelSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1)),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), schemaPattern_18),
    ).annotate({
      identifier: "LabelSet",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LabelSet = typeof LabelSet.Type;

export const WorkspaceConfigurationStatusCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "WorkspaceConfigurationStatusCode" }),
  );

export type WorkspaceConfigurationStatusCode =
  typeof WorkspaceConfigurationStatusCode.Type;

export const IgnoreNearExpected = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        amount: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      }).annotate({ title: "amount" }),
      Schema_Struct({
        ratio: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      }).annotate({ title: "ratio" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IgnoreNearExpected" }),
);

export type IgnoreNearExpected = typeof IgnoreNearExpected.Type;

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = typeof StringMap.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateRuleGroupsNamespaceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      data: Schema_String,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateRuleGroupsNamespaceRequest =
  typeof CreateRuleGroupsNamespaceRequest.Type;

export const CreateWorkspaceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type CreateWorkspaceRequest = typeof CreateWorkspaceRequest.Type;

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
    resourceArn: Schema_String,
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const DescribeResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyDocument: Schema_String,
      policyStatus: WorkspacePolicyStatusCode,
      revisionId: Schema_String,
    }),
  );

export type DescribeResourcePolicyResponseContent =
  typeof DescribeResourcePolicyResponseContent.Type;

export const PutResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyStatus: WorkspacePolicyStatusCode,
      revisionId: Schema_String,
    }),
  );

export type PutResourcePolicyResponseContent =
  typeof PutResourcePolicyResponseContent.Type;

export const ListScrapersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filters: Schema_optionalKey(optionalRestJsonMember(ScraperFilters)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1000))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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

export type ListScrapersRequest = typeof ListScrapersRequest.Type;

export const AlertManagerDefinitionStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      statusCode: AlertManagerDefinitionStatusCode,
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "AlertManagerDefinitionStatus" }),
);

export type AlertManagerDefinitionStatus =
  typeof AlertManagerDefinitionStatus.Type;

export const AnomalyDetectorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statusCode: AnomalyDetectorStatusCode,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AnomalyDetectorStatus" }),
);

export type AnomalyDetectorStatus = typeof AnomalyDetectorStatus.Type;

export const LoggingConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statusCode: LoggingConfigurationStatusCode,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LoggingConfigurationStatus" }),
);

export type LoggingConfigurationStatus = typeof LoggingConfigurationStatus.Type;

export const ScraperLoggingDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        cloudWatchLogs: CloudWatchLogDestination,
      }).annotate({ title: "cloudWatchLogs" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ScraperLoggingDestination" }),
);

export type ScraperLoggingDestination = typeof ScraperLoggingDestination.Type;

export const LoggingDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cloudWatchLogs: CloudWatchLogDestination,
    filters: LoggingFilter,
  }).annotate({ identifier: "LoggingDestination" }),
);

export type LoggingDestination = typeof LoggingDestination.Type;

export const QueryLoggingConfigurationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      statusCode: QueryLoggingConfigurationStatusCode,
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "QueryLoggingConfigurationStatus" }),
);

export type QueryLoggingConfigurationStatus =
  typeof QueryLoggingConfigurationStatus.Type;

export const RuleGroupsNamespaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statusCode: RuleGroupsNamespaceStatusCode,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RuleGroupsNamespaceStatus" }),
);

export type RuleGroupsNamespaceStatus = typeof RuleGroupsNamespaceStatus.Type;

export const Source = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        eksConfiguration: EksConfiguration,
      }).annotate({ title: "eksConfiguration" }),
      Schema_Struct({
        vpcConfiguration: VpcConfiguration,
      }).annotate({ title: "vpcConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Source" }),
);

export type Source = typeof Source.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        ampConfiguration: AmpConfiguration,
      }).annotate({ title: "ampConfiguration" }),
      Schema_Struct({
        cloudWatchConfiguration: CloudWatchConfiguration,
      }).annotate({ title: "cloudWatchConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const ExporterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        openSearchConfiguration: OpenSearchExporterConfiguration,
      }).annotate({ title: "openSearchConfiguration" }),
      Schema_Struct({
        kafkaConfiguration: KafkaExporterConfiguration,
      }).annotate({ title: "kafkaConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ExporterConfiguration" }),
);

export type ExporterConfiguration = typeof ExporterConfiguration.Type;

export const ScraperStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statusCode: ScraperStatusCode,
  }).annotate({ identifier: "ScraperStatus" }),
);

export type ScraperStatus = typeof ScraperStatus.Type;

export const WorkspaceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statusCode: WorkspaceStatusCode,
  }).annotate({ identifier: "WorkspaceStatus" }),
);

export type WorkspaceStatus = typeof WorkspaceStatus.Type;

export const ScraperLoggingConfigurationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      statusCode: ScraperLoggingConfigurationStatusCode,
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ScraperLoggingConfigurationStatus" }),
  );

export type ScraperLoggingConfigurationStatus =
  typeof ScraperLoggingConfigurationStatus.Type;

export const LimitsPerLabelSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    limits: LimitsPerLabelSetEntry,
    labelSet: LabelSet,
  }).annotate({ identifier: "LimitsPerLabelSet" }),
);

export type LimitsPerLabelSet = typeof LimitsPerLabelSet.Type;

export const WorkspaceConfigurationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      statusCode: WorkspaceConfigurationStatusCode,
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "WorkspaceConfigurationStatus" }),
);

export type WorkspaceConfigurationStatus =
  typeof WorkspaceConfigurationStatus.Type;

export const RandomCutForestConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      query: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(8192),
      ),
      shingleSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 8 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(2).annotate({
              expected: "a value greater than or equal to 2",
            }),
            Schema_isLessThanOrEqualTo(1024).annotate({
              expected: "a value less than or equal to 1024",
            }),
          ),
        ),
      ),
      sampleSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 256 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(256).annotate({
              expected: "a value greater than or equal to 256",
            }),
            Schema_isLessThanOrEqualTo(1024).annotate({
              expected: "a value less than or equal to 1024",
            }),
          ),
        ),
      ),
      ignoreNearExpectedFromAbove: Schema_optionalKey(
        optionalRestJsonMember(IgnoreNearExpected),
      ),
      ignoreNearExpectedFromBelow: Schema_optionalKey(
        optionalRestJsonMember(IgnoreNearExpected),
      ),
    }).annotate({ identifier: "RandomCutForestConfiguration" }),
);

export type RandomCutForestConfiguration =
  typeof RandomCutForestConfiguration.Type;

export const ComponentConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    options: Schema_optionalKey(optionalRestJsonMember(StringMap)),
  }).annotate({ identifier: "ComponentConfig" }),
);

export type ComponentConfig = typeof ComponentConfig.Type;

export const CreateAlertManagerDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: AlertManagerDefinitionStatus,
    }),
  );

export type CreateAlertManagerDefinitionResponseContent =
  typeof CreateAlertManagerDefinitionResponseContent.Type;

export const PutAlertManagerDefinitionResponseContent =
  CreateAlertManagerDefinitionResponseContent;

export type PutAlertManagerDefinitionResponseContent =
  typeof PutAlertManagerDefinitionResponseContent.Type;

export const AlertManagerDefinitionDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: AlertManagerDefinitionStatus,
      data: Schema_String,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      modifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "AlertManagerDefinitionDescription" }),
  );

export type AlertManagerDefinitionDescription =
  typeof AlertManagerDefinitionDescription.Type;

export const CreateAnomalyDetectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      anomalyDetectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_4,
      ),
      arn: Schema_String.check(schemaPattern_5),
      status: AnomalyDetectorStatus,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateAnomalyDetectorResponseContent =
  typeof CreateAnomalyDetectorResponseContent.Type;

export const PutAnomalyDetectorResponseContent =
  CreateAnomalyDetectorResponseContent;

export type PutAnomalyDetectorResponseContent =
  typeof PutAnomalyDetectorResponseContent.Type;

export const AnomalyDetectorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern_5),
    anomalyDetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    alias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    status: AnomalyDetectorStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    modifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "AnomalyDetectorSummary" }),
);

export type AnomalyDetectorSummary = typeof AnomalyDetectorSummary.Type;

export const CreateLoggingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: LoggingConfigurationStatus,
    }),
  );

export type CreateLoggingConfigurationResponseContent =
  typeof CreateLoggingConfigurationResponseContent.Type;

export const UpdateLoggingConfigurationResponseContent =
  CreateLoggingConfigurationResponseContent;

export type UpdateLoggingConfigurationResponseContent =
  typeof UpdateLoggingConfigurationResponseContent.Type;

export const LoggingConfigurationMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      status: LoggingConfigurationStatus,
      workspace: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      logGroupArn: Schema_String.check(schemaPattern_6),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      modifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "LoggingConfigurationMetadata" }),
);

export type LoggingConfigurationMetadata =
  typeof LoggingConfigurationMetadata.Type;

export const CreateQueryLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      destinations: Schema_Array(LoggingDestination).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateQueryLoggingConfigurationRequest =
  typeof CreateQueryLoggingConfigurationRequest.Type;

export const UpdateQueryLoggingConfigurationRequest =
  CreateQueryLoggingConfigurationRequest;

export type UpdateQueryLoggingConfigurationRequest =
  typeof UpdateQueryLoggingConfigurationRequest.Type;

export const CreateQueryLoggingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: QueryLoggingConfigurationStatus,
    }),
  );

export type CreateQueryLoggingConfigurationResponseContent =
  typeof CreateQueryLoggingConfigurationResponseContent.Type;

export const UpdateQueryLoggingConfigurationResponseContent =
  CreateQueryLoggingConfigurationResponseContent;

export type UpdateQueryLoggingConfigurationResponseContent =
  typeof UpdateQueryLoggingConfigurationResponseContent.Type;

export const QueryLoggingConfigurationMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: QueryLoggingConfigurationStatus,
      workspace: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      destinations: Schema_Array(LoggingDestination).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      modifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "QueryLoggingConfigurationMetadata" }),
  );

export type QueryLoggingConfigurationMetadata =
  typeof QueryLoggingConfigurationMetadata.Type;

export const CreateRuleGroupsNamespaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      arn: Schema_String,
      status: RuleGroupsNamespaceStatus,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateRuleGroupsNamespaceResponseContent =
  typeof CreateRuleGroupsNamespaceResponseContent.Type;

export const PutRuleGroupsNamespaceResponseContent =
  CreateRuleGroupsNamespaceResponseContent;

export type PutRuleGroupsNamespaceResponseContent =
  typeof PutRuleGroupsNamespaceResponseContent.Type;

export const RuleGroupsNamespaceDescription = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String,
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
      status: RuleGroupsNamespaceStatus,
      data: Schema_String,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      modifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }).annotate({ identifier: "RuleGroupsNamespaceDescription" }),
);

export type RuleGroupsNamespaceDescription =
  typeof RuleGroupsNamespaceDescription.Type;

export const RuleGroupsNamespaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern,
    ),
    status: RuleGroupsNamespaceStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    modifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "RuleGroupsNamespaceSummary" }),
);

export type RuleGroupsNamespaceSummary = typeof RuleGroupsNamespaceSummary.Type;

export const CreateScraperRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    scrapeConfiguration: ScrapeConfiguration,
    source: Source,
    destination: Destination,
    roleConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RoleConfiguration),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    exporters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ExporterConfiguration).check(Schema_isMaxLength(1)),
      ),
    ),
  }),
);

export type CreateScraperRequest = typeof CreateScraperRequest.Type;

export const UpdateScraperRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scraperId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    alias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    scrapeConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ScrapeConfiguration),
    ),
    destination: Schema_optionalKey(optionalRestJsonMember(Destination)),
    roleConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RoleConfiguration),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    exporters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ExporterConfiguration).check(Schema_isMaxLength(1)),
      ),
    ),
  }),
);

export type UpdateScraperRequest = typeof UpdateScraperRequest.Type;

export const CreateScraperResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scraperId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      arn: Schema_String,
      status: ScraperStatus,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateScraperResponseContent =
  typeof CreateScraperResponseContent.Type;

export const DeleteScraperResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scraperId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      status: ScraperStatus,
    }),
);

export type DeleteScraperResponseContent =
  typeof DeleteScraperResponseContent.Type;

export const UpdateScraperResponseContent = CreateScraperResponseContent;

export type UpdateScraperResponseContent =
  typeof UpdateScraperResponseContent.Type;

export const ScraperDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    scraperId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    arn: Schema_String,
    roleArn: Schema_String.check(schemaPattern_11),
    status: ScraperStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    statusReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    scrapeConfiguration: ScrapeConfiguration,
    source: Source,
    destination: Destination,
    roleConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RoleConfiguration),
    ),
    exporters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ExporterConfiguration).check(Schema_isMaxLength(1)),
      ),
    ),
  }).annotate({ identifier: "ScraperDescription" }),
);

export type ScraperDescription = typeof ScraperDescription.Type;

export const ScraperSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_3,
        ),
      ),
    ),
    scraperId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    arn: Schema_String,
    roleArn: Schema_String.check(schemaPattern_11),
    status: ScraperStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    lastModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    statusReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    source: Source,
    destination: Destination,
    roleConfiguration: Schema_optionalKey(
      optionalRestJsonMember(RoleConfiguration),
    ),
    exporters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ExporterConfiguration).check(Schema_isMaxLength(1)),
      ),
    ),
  }).annotate({ identifier: "ScraperSummary" }),
);

export type ScraperSummary = typeof ScraperSummary.Type;

export const CreateWorkspaceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      arn: Schema_String.check(schemaPattern_8),
      status: WorkspaceStatus,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type CreateWorkspaceResponseContent =
  typeof CreateWorkspaceResponseContent.Type;

export const WorkspaceDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    alias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    arn: Schema_String.check(schemaPattern_8),
    status: WorkspaceStatus,
    prometheusEndpoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "WorkspaceDescription" }),
);

export type WorkspaceDescription = typeof WorkspaceDescription.Type;

export const WorkspaceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    alias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
      ),
    ),
    arn: Schema_String.check(schemaPattern_8),
    status: WorkspaceStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    kmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "WorkspaceSummary" }),
);

export type WorkspaceSummary = typeof WorkspaceSummary.Type;

export const UpdateScraperLoggingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: ScraperLoggingConfigurationStatus,
    }),
  );

export type UpdateScraperLoggingConfigurationResponseContent =
  typeof UpdateScraperLoggingConfigurationResponseContent.Type;

export const UpdateWorkspaceConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      limitsPerLabelSet: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LimitsPerLabelSet)),
      ),
      retentionPeriodInDays: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      outOfOrderTimeWindowInSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      ruleQueryOffsetInSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }),
  );

export type UpdateWorkspaceConfigurationRequest =
  typeof UpdateWorkspaceConfigurationRequest.Type;

export const UpdateWorkspaceConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: WorkspaceConfigurationStatus,
    }),
  );

export type UpdateWorkspaceConfigurationResponseContent =
  typeof UpdateWorkspaceConfigurationResponseContent.Type;

export const WorkspaceConfigurationDescription =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: WorkspaceConfigurationStatus,
      limitsPerLabelSet: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LimitsPerLabelSet)),
      ),
      retentionPeriodInDays: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      outOfOrderTimeWindowInSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      ruleQueryOffsetInSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "WorkspaceConfigurationDescription" }),
  );

export type WorkspaceConfigurationDescription =
  typeof WorkspaceConfigurationDescription.Type;

export const AnomalyDetectorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          randomCutForest: RandomCutForestConfiguration,
        }).annotate({ title: "randomCutForest" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "AnomalyDetectorConfiguration" }),
);

export type AnomalyDetectorConfiguration =
  typeof AnomalyDetectorConfiguration.Type;

export const ScraperComponent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: ScraperComponentType,
    config: Schema_optionalKey(optionalRestJsonMember(ComponentConfig)),
  }).annotate({ identifier: "ScraperComponent" }),
);

export type ScraperComponent = typeof ScraperComponent.Type;

export const DescribeAlertManagerDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      alertManagerDefinition: AlertManagerDefinitionDescription,
    }),
  );

export type DescribeAlertManagerDefinitionResponseContent =
  typeof DescribeAlertManagerDefinitionResponseContent.Type;

export const ListAnomalyDetectorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      anomalyDetectors: Schema_Array(AnomalyDetectorSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
    }),
  );

export type ListAnomalyDetectorsResponseContent =
  typeof ListAnomalyDetectorsResponseContent.Type;

export const DescribeLoggingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      loggingConfiguration: LoggingConfigurationMetadata,
    }),
  );

export type DescribeLoggingConfigurationResponseContent =
  typeof DescribeLoggingConfigurationResponseContent.Type;

export const DescribeQueryLoggingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      queryLoggingConfiguration: QueryLoggingConfigurationMetadata,
    }),
  );

export type DescribeQueryLoggingConfigurationResponseContent =
  typeof DescribeQueryLoggingConfigurationResponseContent.Type;

export const DescribeRuleGroupsNamespaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ruleGroupsNamespace: RuleGroupsNamespaceDescription,
    }),
  );

export type DescribeRuleGroupsNamespaceResponseContent =
  typeof DescribeRuleGroupsNamespaceResponseContent.Type;

export const ListRuleGroupsNamespacesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ruleGroupsNamespaces: Schema_Array(RuleGroupsNamespaceSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
    }),
  );

export type ListRuleGroupsNamespacesResponseContent =
  typeof ListRuleGroupsNamespacesResponseContent.Type;

export const DescribeScraperResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scraper: ScraperDescription,
    }),
);

export type DescribeScraperResponseContent =
  typeof DescribeScraperResponseContent.Type;

export const ListScrapersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scrapers: Schema_Array(ScraperSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
    }),
);

export type ListScrapersResponseContent =
  typeof ListScrapersResponseContent.Type;

export const DescribeWorkspaceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspace: WorkspaceDescription,
    }),
  );

export type DescribeWorkspaceResponseContent =
  typeof DescribeWorkspaceResponseContent.Type;

export const ListWorkspacesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaces: Schema_Array(WorkspaceSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1000)),
        ),
      ),
    }),
);

export type ListWorkspacesResponseContent =
  typeof ListWorkspacesResponseContent.Type;

export const DescribeWorkspaceConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      workspaceConfiguration: WorkspaceConfigurationDescription,
    }),
  );

export type DescribeWorkspaceConfigurationResponseContent =
  typeof DescribeWorkspaceConfigurationResponseContent.Type;

export const CreateAnomalyDetectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      workspaceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      alias: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      evaluationIntervalInSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 60 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(30).annotate({
              expected: "a value greater than or equal to 30",
            }),
            Schema_isLessThanOrEqualTo(86400).annotate({
              expected: "a value less than or equal to 86400",
            }),
          ),
        ),
      ),
      missingDataAction: Schema_optionalKey(
        optionalRestJsonMember(AnomalyDetectorMissingDataAction),
      ),
      configuration: AnomalyDetectorConfiguration,
      labels: Schema_optionalKey(
        optionalRestJsonMember(PrometheusMetricLabelMap),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateAnomalyDetectorRequest =
  typeof CreateAnomalyDetectorRequest.Type;

export const PutAnomalyDetectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    workspaceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    anomalyDetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    evaluationIntervalInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 60 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(30).annotate({
            expected: "a value greater than or equal to 30",
          }),
          Schema_isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    missingDataAction: Schema_optionalKey(
      optionalRestJsonMember(AnomalyDetectorMissingDataAction),
    ),
    configuration: AnomalyDetectorConfiguration,
    labels: Schema_optionalKey(
      optionalRestJsonMember(PrometheusMetricLabelMap),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type PutAnomalyDetectorRequest = typeof PutAnomalyDetectorRequest.Type;

export const AnomalyDetectorDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern_5),
    anomalyDetectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_4,
    ),
    alias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    evaluationIntervalInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(30).annotate({
            expected: "a value greater than or equal to 30",
          }),
          Schema_isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    missingDataAction: Schema_optionalKey(
      optionalRestJsonMember(AnomalyDetectorMissingDataAction),
    ),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(AnomalyDetectorConfiguration),
    ),
    labels: Schema_optionalKey(
      optionalRestJsonMember(PrometheusMetricLabelMap),
    ),
    status: AnomalyDetectorStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    modifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "AnomalyDetectorDescription" }),
);

export type AnomalyDetectorDescription = typeof AnomalyDetectorDescription.Type;

export const DescribeScraperLoggingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: ScraperLoggingConfigurationStatus,
      scraperId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      loggingDestination: ScraperLoggingDestination,
      scraperComponents: Schema_Array(ScraperComponent).check(
        Schema_isMinLength(1),
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
      modifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type DescribeScraperLoggingConfigurationResponseContent =
  typeof DescribeScraperLoggingConfigurationResponseContent.Type;

export const UpdateScraperLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scraperId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      loggingDestination: ScraperLoggingDestination,
      scraperComponents: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ScraperComponent).check(
            Schema_isMinLength(1),
            Schema_isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }),
  );

export type UpdateScraperLoggingConfigurationRequest =
  typeof UpdateScraperLoggingConfigurationRequest.Type;

export const DescribeAnomalyDetectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      anomalyDetector: AnomalyDetectorDescription,
    }),
  );

export type DescribeAnomalyDetectorResponseContent =
  typeof DescribeAnomalyDetectorResponseContent.Type;
