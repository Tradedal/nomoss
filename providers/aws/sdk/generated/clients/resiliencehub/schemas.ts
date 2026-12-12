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
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]):[0-9]{12}:[A-Za-z0-9/][A-Za-z0-9:_/+.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{1,50}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_\\-]{1,59}$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_.-]{0,63}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\w\\s:,-\\.'\\/{}\\[\\]:\"\\\\]+$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{1,2000}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00-\\x1f\\x22]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_\\-]{0,254}$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00-\\x1f\\x22]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([^/]([!-~]+\\/){1,511})?[A-Za-z0-9_+=,.@-]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):iam::[0-9]{12}:role\\/(([^/][!-~]+\\/){1,511})?[A-Za-z0-9_+=,.@-]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{1,128}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((https:\\/\\/([^/]+)\\.s3((-|\\.)[^/]+)?\\.amazonaws\\.com(.cn)?)|(s3:\\/\\/([^/]+)))\\/\\S{1,2000}$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9]([-a-z0-9]*[a-z0-9])?$", "u"),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{1,255}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    resourceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    resourceType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const ConflictException = ResourceNotFoundException;

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DeleteAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appArn: Schema_String.check(schemaPattern),
    forceDelete: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type DeleteAppRequest = typeof DeleteAppRequest.Type;

export const DeleteAppResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appArn: Schema_String.check(schemaPattern),
  }),
);

export type DeleteAppResponseContent = typeof DeleteAppResponseContent.Type;

export const DeleteAppAssessmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentArn: Schema_String.check(schemaPattern),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type DeleteAppAssessmentRequest = typeof DeleteAppAssessmentRequest.Type;

export const DeleteAppVersionAppComponentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type DeleteAppVersionAppComponentRequest =
  typeof DeleteAppVersionAppComponentRequest.Type;

export const DeleteRecommendationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendationTemplateArn: Schema_String.check(schemaPattern),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type DeleteRecommendationTemplateRequest =
  typeof DeleteRecommendationTemplateRequest.Type;

export const DeleteResiliencyPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyArn: Schema_String.check(schemaPattern),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type DeleteResiliencyPolicyRequest =
  typeof DeleteResiliencyPolicyRequest.Type;

export const DeleteResiliencyPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyArn: Schema_String.check(schemaPattern),
    }),
  );

export type DeleteResiliencyPolicyResponseContent =
  typeof DeleteResiliencyPolicyResponseContent.Type;

export const DescribeAppRequest = DeleteAppResponseContent;

export type DescribeAppRequest = typeof DescribeAppRequest.Type;

export const DescribeAppAssessmentRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentArn: Schema_String.check(schemaPattern),
    }),
);

export type DescribeAppAssessmentRequest =
  typeof DescribeAppAssessmentRequest.Type;

export const DescribeAppVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appArn: Schema_String.check(schemaPattern),
    appVersion: Schema_String.check(schemaPattern_3),
  }),
);

export type DescribeAppVersionRequest = typeof DescribeAppVersionRequest.Type;

export const DescribeAppVersionAppComponentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      appVersion: Schema_String.check(schemaPattern_3),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
    }),
  );

export type DescribeAppVersionAppComponentRequest =
  typeof DescribeAppVersionAppComponentRequest.Type;

export const DescribeAppVersionResourcesResolutionStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      appVersion: Schema_String.check(schemaPattern_3),
      resolutionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
    }),
  );

export type DescribeAppVersionResourcesResolutionStatusRequest =
  typeof DescribeAppVersionResourcesResolutionStatusRequest.Type;

export const DescribeAppVersionTemplateRequest = DescribeAppVersionRequest;

export type DescribeAppVersionTemplateRequest =
  typeof DescribeAppVersionTemplateRequest.Type;

export const DescribeAppVersionTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      appVersion: Schema_String.check(schemaPattern_3),
      appTemplateBody: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(409600),
        schemaPattern_9,
      ),
    }),
  );

export type DescribeAppVersionTemplateResponseContent =
  typeof DescribeAppVersionTemplateResponseContent.Type;

export const DescribeDraftAppVersionResourcesImportStatusRequest =
  DeleteAppResponseContent;

export type DescribeDraftAppVersionResourcesImportStatusRequest =
  typeof DescribeDraftAppVersionResourcesImportStatusRequest.Type;

export const DescribeMetricsExportRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      metricsExportId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
    }),
);

export type DescribeMetricsExportRequest =
  typeof DescribeMetricsExportRequest.Type;

export const DescribeResiliencyPolicyRequest =
  DeleteResiliencyPolicyResponseContent;

export type DescribeResiliencyPolicyRequest =
  typeof DescribeResiliencyPolicyRequest.Type;

export const DescribeResourceGroupingRecommendationTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      groupingId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
    }),
  );

export type DescribeResourceGroupingRecommendationTaskRequest =
  typeof DescribeResourceGroupingRecommendationTaskRequest.Type;

export const ListAlarmRecommendationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assessmentArn: Schema_String.check(schemaPattern),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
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
    }),
);

export type ListAlarmRecommendationsRequest =
  typeof ListAlarmRecommendationsRequest.Type;

export const ListAppAssessmentComplianceDriftsRequest =
  ListAlarmRecommendationsRequest;

export type ListAppAssessmentComplianceDriftsRequest =
  typeof ListAppAssessmentComplianceDriftsRequest.Type;

export const ListAppAssessmentResourceDriftsRequest =
  ListAlarmRecommendationsRequest;

export type ListAppAssessmentResourceDriftsRequest =
  typeof ListAppAssessmentResourceDriftsRequest.Type;

export const ListAppComponentCompliancesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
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
      assessmentArn: Schema_String.check(schemaPattern),
    }),
  );

export type ListAppComponentCompliancesRequest =
  typeof ListAppComponentCompliancesRequest.Type;

export const ListAppComponentRecommendationsRequest =
  ListAlarmRecommendationsRequest;

export type ListAppComponentRecommendationsRequest =
  typeof ListAppComponentRecommendationsRequest.Type;

export const ListAppInputSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appArn: Schema_String.check(schemaPattern),
    appVersion: Schema_String.check(schemaPattern_3),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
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
  }),
);

export type ListAppInputSourcesRequest = typeof ListAppInputSourcesRequest.Type;

export const ListAppVersionAppComponentsRequest = ListAppInputSourcesRequest;

export type ListAppVersionAppComponentsRequest =
  typeof ListAppVersionAppComponentsRequest.Type;

export const ListAppVersionResourceMappingsRequest = ListAppInputSourcesRequest;

export type ListAppVersionResourceMappingsRequest =
  typeof ListAppVersionResourceMappingsRequest.Type;

export const ListAppVersionResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      appVersion: Schema_String.check(schemaPattern_3),
      resolutionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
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
    }),
);

export type ListAppVersionResourcesRequest =
  typeof ListAppVersionResourcesRequest.Type;

export const ListAppVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appArn: Schema_String.check(schemaPattern),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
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
  }),
);

export type ListAppVersionsRequest = typeof ListAppVersionsRequest.Type;

export const ListAppsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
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
    name: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    appArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    fromLastAssessmentTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    toLastAssessmentTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    reverseOrder: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    awsApplicationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type ListAppsRequest = typeof ListAppsRequest.Type;

export const ListMetricsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rows: Schema_Array(
      Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
  }),
);

export type ListMetricsResponseContent = typeof ListMetricsResponseContent.Type;

export const ListResiliencyPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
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
    }),
);

export type ListResiliencyPoliciesRequest =
  typeof ListResiliencyPoliciesRequest.Type;

export const ListResourceGroupingRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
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
    }),
  );

export type ListResourceGroupingRecommendationsRequest =
  typeof ListResourceGroupingRecommendationsRequest.Type;

export const ListSopRecommendationsRequest = ListAppComponentCompliancesRequest;

export type ListSopRecommendationsRequest =
  typeof ListSopRecommendationsRequest.Type;

export const ListSuggestedResiliencyPoliciesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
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
    }),
  );

export type ListSuggestedResiliencyPoliciesRequest =
  typeof ListSuggestedResiliencyPoliciesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTestRecommendationsRequest =
  ListAppComponentCompliancesRequest;

export type ListTestRecommendationsRequest =
  typeof ListTestRecommendationsRequest.Type;

export const ListUnsupportedAppVersionResourcesRequest =
  ListAppVersionResourcesRequest;

export type ListUnsupportedAppVersionResourcesRequest =
  typeof ListUnsupportedAppVersionResourcesRequest.Type;

export const PublishAppVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appArn: Schema_String.check(schemaPattern),
    versionName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }),
);

export type PublishAppVersionRequest = typeof PublishAppVersionRequest.Type;

export const PublishAppVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      appVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
      identifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      versionName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
  );

export type PublishAppVersionResponseContent =
  typeof PublishAppVersionResponseContent.Type;

export const PutDraftAppVersionTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      appTemplateBody: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(409600),
        schemaPattern_9,
      ),
    }),
  );

export type PutDraftAppVersionTemplateRequest =
  typeof PutDraftAppVersionTemplateRequest.Type;

export const PutDraftAppVersionTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      appVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
      ),
    }),
  );

export type PutDraftAppVersionTemplateResponseContent =
  typeof PutDraftAppVersionTemplateResponseContent.Type;

export const RemoveDraftAppVersionResourceMappingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      resourceNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_4)),
        ),
      ),
      logicalStackNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ),
        ),
      ),
      appRegistryAppNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_4)),
        ),
      ),
      resourceGroupNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_4)),
        ),
      ),
      terraformSourceNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ),
        ),
      ),
      eksSourceNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ),
        ),
      ),
    }),
  );

export type RemoveDraftAppVersionResourceMappingsRequest =
  typeof RemoveDraftAppVersionResourceMappingsRequest.Type;

export const RemoveDraftAppVersionResourceMappingsResponseContent =
  PutDraftAppVersionTemplateResponseContent;

export type RemoveDraftAppVersionResourceMappingsResponseContent =
  typeof RemoveDraftAppVersionResourceMappingsResponseContent.Type;

export const ResolveAppVersionResourcesRequest = DescribeAppVersionRequest;

export type ResolveAppVersionResourcesRequest =
  typeof ResolveAppVersionResourcesRequest.Type;

export const StartMetricsExportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type StartMetricsExportRequest = typeof StartMetricsExportRequest.Type;

export const StartResourceGroupingRecommendationTaskRequest =
  DeleteAppResponseContent;

export type StartResourceGroupingRecommendationTaskRequest =
  typeof StartResourceGroupingRecommendationTaskRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_11,
      ),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const AcceptGroupingRecommendationEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      groupingRecommendationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
    }).annotate({ identifier: "AcceptGroupingRecommendationEntry" }),
  );

export type AcceptGroupingRecommendationEntry =
  typeof AcceptGroupingRecommendationEntry.Type;

export const FailedGroupingRecommendationEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      groupingRecommendationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      errorMessage: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
    }).annotate({ identifier: "FailedGroupingRecommendationEntry" }),
  );

export type FailedGroupingRecommendationEntry =
  typeof FailedGroupingRecommendationEntry.Type;

export const BatchUpdateRecommendationStatusFailedEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      errorMessage: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(500),
      ),
    }).annotate({ identifier: "BatchUpdateRecommendationStatusFailedEntry" }),
  );

export type BatchUpdateRecommendationStatusFailedEntry =
  typeof BatchUpdateRecommendationStatusFailedEntry.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_13,
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_11,
        ),
      ).annotate({
        identifier: "TagMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TagMap = typeof TagMap.Type;

export const AppAssessmentScheduleType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AppAssessmentScheduleType" }),
);

export type AppAssessmentScheduleType = typeof AppAssessmentScheduleType.Type;

export const AdditionalInfoMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1024)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
  ).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern_16)).annotate({
      identifier: "AdditionalInfoMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AdditionalInfoMap = typeof AdditionalInfoMap.Type;

export const LogicalResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    logicalStackName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    resourceGroupName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    terraformSourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    eksSourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "LogicalResourceId" }),
);

export type LogicalResourceId = typeof LogicalResourceId.Type;

export const TemplateFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TemplateFormat" }),
);

export type TemplateFormat = typeof TemplateFormat.Type;

export const RenderRecommendationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RenderRecommendationType" }),
);

export type RenderRecommendationType = typeof RenderRecommendationType.Type;

export const DataLocationConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataLocationConstraint" }),
);

export type DataLocationConstraint = typeof DataLocationConstraint.Type;

export const ResiliencyPolicyTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResiliencyPolicyTier" }),
);

export type ResiliencyPolicyTier = typeof ResiliencyPolicyTier.Type;

export const AssessmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssessmentStatus" }),
);

export type AssessmentStatus = typeof AssessmentStatus.Type;

export const TerraformSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3StateFileUrl: Schema_String.check(
      Schema_isMaxCodePoints(2000),
      schemaPattern_17,
    ),
  }).annotate({ identifier: "TerraformSource" }),
);

export type TerraformSource = typeof TerraformSource.Type;

export const EksSourceClusterNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eksClusterArn: Schema_String.check(schemaPattern),
    namespace: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern_18,
    ),
  }).annotate({ identifier: "EksSourceClusterNamespace" }),
);

export type EksSourceClusterNamespace = typeof EksSourceClusterNamespace.Type;

export const RecommendationTemplateStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "RecommendationTemplateStatus" }),
);

export type RecommendationTemplateStatus =
  typeof RecommendationTemplateStatus.Type;

export const ResourceResolutionStatusType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ResourceResolutionStatusType" }),
);

export type ResourceResolutionStatusType =
  typeof ResourceResolutionStatusType.Type;

export const ResourceImportStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceImportStatusType" }),
);

export type ResourceImportStatusType = typeof ResourceImportStatusType.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = typeof ErrorDetail.Type;

export const MetricsExportStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricsExportStatusType" }),
);

export type MetricsExportStatusType = typeof MetricsExportStatusType.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    prefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const ResourcesGroupingRecGenStatusType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ResourcesGroupingRecGenStatusType" }),
  );

export type ResourcesGroupingRecGenStatusType =
  typeof ResourcesGroupingRecGenStatusType.Type;

export const ResourceImportStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceImportStrategyType" }),
);

export type ResourceImportStrategyType = typeof ResourceImportStrategyType.Type;

export const EksSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eksClusterArn: Schema_String.check(schemaPattern),
    namespaces: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_18,
      ),
    ),
  }).annotate({ identifier: "EksSource" }),
);

export type EksSource = typeof EksSource.Type;

export const ComplianceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComplianceStatus" }),
);

export type ComplianceStatus = typeof ComplianceStatus.Type;

export const AssessmentInvoker = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssessmentInvoker" }),
);

export type AssessmentInvoker = typeof AssessmentInvoker.Type;

export const AppVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appVersion: Schema_String.check(schemaPattern_3),
    identifier: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    versionName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "AppVersionSummary" }),
);

export type AppVersionSummary = typeof AppVersionSummary.Type;

export const Sort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    field: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    ascending: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Sort" }),
);

export type Sort = typeof Sort.Type;

export const ResourceMappingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceMappingType" }),
);

export type ResourceMappingType = typeof ResourceMappingType.Type;

export const UpdateRecommendationStatusItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      resourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      targetAccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      targetRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
    }).annotate({ identifier: "UpdateRecommendationStatusItem" }),
);

export type UpdateRecommendationStatusItem =
  typeof UpdateRecommendationStatusItem.Type;

export const ExcludeRecommendationReason = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ExcludeRecommendationReason" }),
);

export type ExcludeRecommendationReason =
  typeof ExcludeRecommendationReason.Type;

export const PermissionModelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PermissionModelType" }),
);

export type PermissionModelType = typeof PermissionModelType.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const AppStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AppStatusType" }),
);

export type AppStatusType = typeof AppStatusType.Type;

export const AppComplianceStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AppComplianceStatusType" }),
);

export type AppComplianceStatusType = typeof AppComplianceStatusType.Type;

export const AppDriftStatusType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AppDriftStatusType" }),
);

export type AppDriftStatusType = typeof AppDriftStatusType.Type;

export const ResourceSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceSourceType" }),
);

export type ResourceSourceType = typeof ResourceSourceType.Type;

export const FailurePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rtoInSecs: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    rpoInSecs: Schema_Number.annotate({ default: 0 }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "FailurePolicy" }),
);

export type FailurePolicy = typeof FailurePolicy.Type;

export const EstimatedCostTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EstimatedCostTier" }),
);

export type EstimatedCostTier = typeof EstimatedCostTier.Type;

export const DriftStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DriftStatus" }),
);

export type DriftStatus = typeof DriftStatus.Type;

export const AlarmType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AlarmType" }),
);

export type AlarmType = typeof AlarmType.Type;

export const RecommendationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationStatus" }),
);

export type RecommendationStatus = typeof RecommendationStatus.Type;

export const DriftType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DriftType" }),
);

export type DriftType = typeof DriftType.Type;

export const DifferenceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DifferenceType" }),
);

export type DifferenceType = typeof DifferenceType.Type;

export const RecommendationComplianceStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "RecommendationComplianceStatus" }),
);

export type RecommendationComplianceStatus =
  typeof RecommendationComplianceStatus.Type;

export const FieldAggregationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FieldAggregationType" }),
);

export type FieldAggregationType = typeof FieldAggregationType.Type;

export const ConditionOperatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConditionOperatorType" }),
);

export type ConditionOperatorType = typeof ConditionOperatorType.Type;

export const GroupingAppComponent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appComponentId: Schema_String.check(schemaPattern_12),
    appComponentType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    appComponentName: Schema_String.check(schemaPattern_12),
  }).annotate({ identifier: "GroupingAppComponent" }),
);

export type GroupingAppComponent = typeof GroupingAppComponent.Type;

export const GroupingRecommendationStatusType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "GroupingRecommendationStatusType" }),
  );

export type GroupingRecommendationStatusType =
  typeof GroupingRecommendationStatusType.Type;

export const GroupingRecommendationConfidenceLevel =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GroupingRecommendationConfidenceLevel",
    }),
  );

export type GroupingRecommendationConfidenceLevel =
  typeof GroupingRecommendationConfidenceLevel.Type;

export const GroupingRecommendationRejectionReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "GroupingRecommendationRejectionReason",
    }),
  );

export type GroupingRecommendationRejectionReason =
  typeof GroupingRecommendationRejectionReason.Type;

export const SopServiceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SopServiceType" }),
);

export type SopServiceType = typeof SopServiceType.Type;

export const TestRisk = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestRisk" }),
);

export type TestRisk = typeof TestRisk.Type;

export const TestType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestType" }),
);

export type TestType = typeof TestType.Type;

export const PhysicalIdentifierType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PhysicalIdentifierType" }),
);

export type PhysicalIdentifierType = typeof PhysicalIdentifierType.Type;

export const CostFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CostFrequency" }),
);

export type CostFrequency = typeof CostFrequency.Type;

export const DisruptionResiliencyScore = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "DisruptionResiliencyScore",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DisruptionResiliencyScore = typeof DisruptionResiliencyScore.Type;

export const ResourceError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logicalResourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    physicalResourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
  }).annotate({ identifier: "ResourceError" }),
);

export type ResourceError = typeof ResourceError.Type;

export const AssessmentRiskRecommendation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      risk: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      recommendation: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      appComponents: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ),
        ),
      ),
    }).annotate({ identifier: "AssessmentRiskRecommendation" }),
);

export type AssessmentRiskRecommendation =
  typeof AssessmentRiskRecommendation.Type;

export const Experiment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    experimentArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    experimentTemplateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "Experiment" }),
);

export type Experiment = typeof Experiment.Type;

export const Alarm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alarmArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    source: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "Alarm" }),
);

export type Alarm = typeof Alarm.Type;

export const ConfigRecommendationOptimizationType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ConfigRecommendationOptimizationType",
    }),
  );

export type ConfigRecommendationOptimizationType =
  typeof ConfigRecommendationOptimizationType.Type;

export const HaArchitecture = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HaArchitecture" }),
);

export type HaArchitecture = typeof HaArchitecture.Type;

export const ScoringComponentResiliencyScore = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      score: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
      ),
      possibleScore: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
      ),
      outstandingCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      excludedCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "ScoringComponentResiliencyScore" }),
);

export type ScoringComponentResiliencyScore =
  typeof ScoringComponentResiliencyScore.Type;

export const AcceptResourceGroupingRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      entries: Schema_Array(AcceptGroupingRecommendationEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(30),
      ),
    }),
  );

export type AcceptResourceGroupingRecommendationsRequest =
  typeof AcceptResourceGroupingRecommendationsRequest.Type;

export const AcceptResourceGroupingRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      failedEntries: Schema_Array(FailedGroupingRecommendationEntry),
    }),
  );

export type AcceptResourceGroupingRecommendationsResponseContent =
  typeof AcceptResourceGroupingRecommendationsResponseContent.Type;

export const RejectResourceGroupingRecommendationsResponseContent =
  AcceptResourceGroupingRecommendationsResponseContent;

export type RejectResourceGroupingRecommendationsResponseContent =
  typeof RejectResourceGroupingRecommendationsResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const StartAppAssessmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appArn: Schema_String.check(schemaPattern),
    appVersion: Schema_String.check(schemaPattern_3),
    assessmentName: Schema_String.check(schemaPattern_4),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_5,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type StartAppAssessmentRequest = typeof StartAppAssessmentRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateAppVersionAppComponentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      type: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      additionalInfo: Schema_optionalKey(
        optionalRestJsonMember(AdditionalInfoMap),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type CreateAppVersionAppComponentRequest =
  typeof CreateAppVersionAppComponentRequest.Type;

export const DescribeAppVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      appVersion: Schema_String.check(schemaPattern_3),
      additionalInfo: Schema_optionalKey(
        optionalRestJsonMember(AdditionalInfoMap),
      ),
    }),
  );

export type DescribeAppVersionResponseContent =
  typeof DescribeAppVersionResponseContent.Type;

export const UpdateAppVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appArn: Schema_String.check(schemaPattern),
    additionalInfo: Schema_optionalKey(
      optionalRestJsonMember(AdditionalInfoMap),
    ),
  }),
);

export type UpdateAppVersionRequest = typeof UpdateAppVersionRequest.Type;

export const UpdateAppVersionResponseContent =
  DescribeAppVersionResponseContent;

export type UpdateAppVersionResponseContent =
  typeof UpdateAppVersionResponseContent.Type;

export const UpdateAppVersionAppComponentRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      type: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      additionalInfo: Schema_optionalKey(
        optionalRestJsonMember(AdditionalInfoMap),
      ),
    }),
  );

export type UpdateAppVersionAppComponentRequest =
  typeof UpdateAppVersionAppComponentRequest.Type;

export const AppComponent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_12),
    type: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    additionalInfo: Schema_optionalKey(
      optionalRestJsonMember(AdditionalInfoMap),
    ),
  }).annotate({ identifier: "AppComponent" }),
);

export type AppComponent = typeof AppComponent.Type;

export const CreateAppVersionResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      resourceName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      logicalResourceId: LogicalResourceId,
      physicalResourceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      awsRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      awsAccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      resourceType: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      appComponents: Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
      additionalInfo: Schema_optionalKey(
        optionalRestJsonMember(AdditionalInfoMap),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type CreateAppVersionResourceRequest =
  typeof CreateAppVersionResourceRequest.Type;

export const DeleteAppVersionResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      resourceName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      logicalResourceId: Schema_optionalKey(
        optionalRestJsonMember(LogicalResourceId),
      ),
      physicalResourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      awsRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      awsAccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type DeleteAppVersionResourceRequest =
  typeof DeleteAppVersionResourceRequest.Type;

export const DescribeAppVersionResourceRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      appVersion: Schema_String.check(schemaPattern_3),
      resourceName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      logicalResourceId: Schema_optionalKey(
        optionalRestJsonMember(LogicalResourceId),
      ),
      physicalResourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      awsRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      awsAccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
  );

export type DescribeAppVersionResourceRequest =
  typeof DescribeAppVersionResourceRequest.Type;

export const UpdateAppVersionResourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      resourceName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      logicalResourceId: Schema_optionalKey(
        optionalRestJsonMember(LogicalResourceId),
      ),
      physicalResourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      awsRegion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      awsAccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      resourceType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      appComponents: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ),
        ),
      ),
      additionalInfo: Schema_optionalKey(
        optionalRestJsonMember(AdditionalInfoMap),
      ),
      excluded: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type UpdateAppVersionResourceRequest =
  typeof UpdateAppVersionResourceRequest.Type;

export const ResourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logicalResourceId: Schema_optionalKey(
      optionalRestJsonMember(LogicalResourceId),
    ),
    resourceType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "ResourceIdentifier" }),
);

export type ResourceIdentifier = typeof ResourceIdentifier.Type;

export const CreateRecommendationTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendationIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_8)).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      format: Schema_optionalKey(optionalRestJsonMember(TemplateFormat)),
      recommendationTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RenderRecommendationType).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(4),
          ),
        ),
      ),
      assessmentArn: Schema_String.check(schemaPattern),
      name: Schema_String.check(schemaPattern_4),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_5,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      bucketName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
    }),
  );

export type CreateRecommendationTemplateRequest =
  typeof CreateRecommendationTemplateRequest.Type;

export const DeleteAppAssessmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentArn: Schema_String.check(schemaPattern),
      assessmentStatus: AssessmentStatus,
    }),
  );

export type DeleteAppAssessmentResponseContent =
  typeof DeleteAppAssessmentResponseContent.Type;

export const DeleteAppInputSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      sourceArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      terraformSource: Schema_optionalKey(
        optionalRestJsonMember(TerraformSource),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_5,
          ),
        ),
      ),
      eksSourceClusterNamespace: Schema_optionalKey(
        optionalRestJsonMember(EksSourceClusterNamespace),
      ),
    }),
);

export type DeleteAppInputSourceRequest =
  typeof DeleteAppInputSourceRequest.Type;

export const DeleteRecommendationTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendationTemplateArn: Schema_String.check(schemaPattern),
      status: RecommendationTemplateStatus,
    }),
  );

export type DeleteRecommendationTemplateResponseContent =
  typeof DeleteRecommendationTemplateResponseContent.Type;

export const ListRecommendationTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      reverseOrder: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      status: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(RecommendationTemplateStatus).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(4),
          ),
        ),
      ),
      recommendationTemplateArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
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
    }),
  );

export type ListRecommendationTemplatesRequest =
  typeof ListRecommendationTemplatesRequest.Type;

export const DescribeAppVersionResourcesResolutionStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      appVersion: Schema_String.check(schemaPattern_3),
      resolutionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      status: ResourceResolutionStatusType,
      errorMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type DescribeAppVersionResourcesResolutionStatusResponseContent =
  typeof DescribeAppVersionResourcesResolutionStatusResponseContent.Type;

export const ResolveAppVersionResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      appVersion: Schema_String.check(schemaPattern_3),
      resolutionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      status: ResourceResolutionStatusType,
    }),
  );

export type ResolveAppVersionResourcesResponseContent =
  typeof ResolveAppVersionResourcesResponseContent.Type;

export const DescribeDraftAppVersionResourcesImportStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      appVersion: Schema_String.check(schemaPattern_3),
      status: ResourceImportStatusType,
      statusChangeTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      errorMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      errorDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ErrorDetail)),
      ),
    }),
  );

export type DescribeDraftAppVersionResourcesImportStatusResponseContent =
  typeof DescribeDraftAppVersionResourcesImportStatusResponseContent.Type;

export const StartMetricsExportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metricsExportId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      status: MetricsExportStatusType,
    }),
  );

export type StartMetricsExportResponseContent =
  typeof StartMetricsExportResponseContent.Type;

export const DescribeMetricsExportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metricsExportId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      status: MetricsExportStatusType,
      exportLocation: Schema_optionalKey(optionalRestJsonMember(S3Location)),
      errorMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type DescribeMetricsExportResponseContent =
  typeof DescribeMetricsExportResponseContent.Type;

export const RecommendationTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templatesLocation: Schema_optionalKey(optionalRestJsonMember(S3Location)),
    assessmentArn: Schema_String.check(schemaPattern),
    appArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    recommendationIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_8)).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(200),
        ),
      ),
    ),
    recommendationTypes: Schema_Array(RenderRecommendationType).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(4),
    ),
    format: TemplateFormat,
    recommendationTemplateArn: Schema_String.check(schemaPattern),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    status: RecommendationTemplateStatus,
    name: Schema_String.check(schemaPattern_4),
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
    needsReplacements: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "RecommendationTemplate" }),
);

export type RecommendationTemplate = typeof RecommendationTemplate.Type;

export const DescribeResourceGroupingRecommendationTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      groupingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      status: ResourcesGroupingRecGenStatusType,
      errorMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type DescribeResourceGroupingRecommendationTaskResponseContent =
  typeof DescribeResourceGroupingRecommendationTaskResponseContent.Type;

export const StartResourceGroupingRecommendationTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      groupingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      status: ResourcesGroupingRecGenStatusType,
      errorMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }),
  );

export type StartResourceGroupingRecommendationTaskResponseContent =
  typeof StartResourceGroupingRecommendationTaskResponseContent.Type;

export const ImportResourcesToDraftAppVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      sourceArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      terraformSources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TerraformSource)),
      ),
      importStrategy: Schema_optionalKey(
        optionalRestJsonMember(ResourceImportStrategyType),
      ),
      eksSources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EksSource)),
      ),
    }),
  );

export type ImportResourcesToDraftAppVersionRequest =
  typeof ImportResourcesToDraftAppVersionRequest.Type;

export const ImportResourcesToDraftAppVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      appVersion: Schema_String.check(schemaPattern_3),
      sourceArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern)),
        ),
      ),
      status: ResourceImportStatusType,
      terraformSources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TerraformSource)),
      ),
      eksSources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EksSource)),
      ),
    }),
  );

export type ImportResourcesToDraftAppVersionResponseContent =
  typeof ImportResourcesToDraftAppVersionResponseContent.Type;

export const DisruptionCompliance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    achievableRtoInSecs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    currentRtoInSecs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    rtoReferenceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    rtoDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    currentRpoInSecs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    rpoReferenceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    rpoDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    complianceStatus: ComplianceStatus,
    achievableRpoInSecs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
  }).annotate({ identifier: "DisruptionCompliance" }),
);

export type DisruptionCompliance = typeof DisruptionCompliance.Type;

export const RecommendationDisruptionCompliance =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      expectedComplianceStatus: ComplianceStatus,
      expectedRtoInSecs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      expectedRtoDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      expectedRpoInSecs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
      expectedRpoDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    }).annotate({ identifier: "RecommendationDisruptionCompliance" }),
  );

export type RecommendationDisruptionCompliance =
  typeof RecommendationDisruptionCompliance.Type;

export const ListAppAssessmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    assessmentName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    assessmentStatus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AssessmentStatus).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    complianceStatus: Schema_optionalKey(
      optionalRestJsonMember(ComplianceStatus),
    ),
    invoker: Schema_optionalKey(optionalRestJsonMember(AssessmentInvoker)),
    reverseOrder: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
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
  }),
);

export type ListAppAssessmentsRequest = typeof ListAppAssessmentsRequest.Type;

export const ListAppVersionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      appVersions: Schema_Array(AppVersionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }),
);

export type ListAppVersionsResponseContent =
  typeof ListAppVersionsResponseContent.Type;

export const AppInputSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    importType: ResourceMappingType,
    sourceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    terraformSource: Schema_optionalKey(
      optionalRestJsonMember(TerraformSource),
    ),
    resourceCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    eksSourceClusterNamespace: Schema_optionalKey(
      optionalRestJsonMember(EksSourceClusterNamespace),
    ),
  }).annotate({ identifier: "AppInputSource" }),
);

export type AppInputSource = typeof AppInputSource.Type;

export const UpdateRecommendationStatusRequestEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      referenceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      item: Schema_optionalKey(
        optionalRestJsonMember(UpdateRecommendationStatusItem),
      ),
      excluded: Schema_Boolean,
      appComponentId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      excludeReason: Schema_optionalKey(
        optionalRestJsonMember(ExcludeRecommendationReason),
      ),
    }).annotate({ identifier: "UpdateRecommendationStatusRequestEntry" }),
  );

export type UpdateRecommendationStatusRequestEntry =
  typeof UpdateRecommendationStatusRequestEntry.Type;

export const BatchUpdateRecommendationStatusSuccessfulEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      referenceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(500),
      ),
      item: Schema_optionalKey(
        optionalRestJsonMember(UpdateRecommendationStatusItem),
      ),
      excluded: Schema_Boolean,
      appComponentId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      excludeReason: Schema_optionalKey(
        optionalRestJsonMember(ExcludeRecommendationReason),
      ),
    }).annotate({
      identifier: "BatchUpdateRecommendationStatusSuccessfulEntry",
    }),
  );

export type BatchUpdateRecommendationStatusSuccessfulEntry =
  typeof BatchUpdateRecommendationStatusSuccessfulEntry.Type;

export const PermissionModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: PermissionModelType,
    invokerRoleName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
    ),
    crossAccountRoleArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_15)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "PermissionModel" }),
);

export type PermissionModel = typeof PermissionModel.Type;

export const EventSubscription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    eventType: EventType,
    snsTopicArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "EventSubscription" }),
);

export type EventSubscription = typeof EventSubscription.Type;

export const AppSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appArn: Schema_String.check(schemaPattern),
    name: Schema_String.check(schemaPattern_4),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    complianceStatus: Schema_optionalKey(
      optionalRestJsonMember(AppComplianceStatusType),
    ),
    resiliencyScore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    assessmentSchedule: Schema_optionalKey(
      optionalRestJsonMember(AppAssessmentScheduleType),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(AppStatusType)),
    driftStatus: Schema_optionalKey(optionalRestJsonMember(AppDriftStatusType)),
    lastAppComplianceEvaluationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    rtoInSecs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    rpoInSecs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    awsApplicationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "AppSummary" }),
);

export type AppSummary = typeof AppSummary.Type;

export const DisruptionPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, FailurePolicy).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "DisruptionPolicy",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DisruptionPolicy = typeof DisruptionPolicy.Type;

export const Field = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    aggregation: Schema_optionalKey(
      optionalRestJsonMember(FieldAggregationType),
    ),
  }).annotate({ identifier: "Field" }),
);

export type Field = typeof Field.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    field: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    operator: ConditionOperatorType,
    value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "Condition" }),
);

export type Condition = typeof Condition.Type;

export const RejectGroupingRecommendationEntry =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      groupingRecommendationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      rejectionReason: Schema_optionalKey(
        optionalRestJsonMember(GroupingRecommendationRejectionReason),
      ),
    }).annotate({ identifier: "RejectGroupingRecommendationEntry" }),
  );

export type RejectGroupingRecommendationEntry =
  typeof RejectGroupingRecommendationEntry.Type;

export const PhysicalResourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    type: PhysicalIdentifierType,
    awsRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    awsAccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
  }).annotate({ identifier: "PhysicalResourceId" }),
);

export type PhysicalResourceId = typeof PhysicalResourceId.Type;

export const Cost = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amount: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
    currency: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(3),
    ),
    frequency: CostFrequency,
  }).annotate({ identifier: "Cost" }),
);

export type Cost = typeof Cost.Type;

export const ResourceErrorsDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceErrors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ResourceError)),
    ),
    hasMoreErrors: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "ResourceErrorsDetails" }),
);

export type ResourceErrorsDetails = typeof ResourceErrorsDetails.Type;

export const AssessmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    summary: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    riskRecommendations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssessmentRiskRecommendation)),
    ),
  }).annotate({ identifier: "AssessmentSummary" }),
);

export type AssessmentSummary = typeof AssessmentSummary.Type;

export const RecommendationItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    targetAccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    targetRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    alreadyImplemented: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    excluded: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    excludeReason: Schema_optionalKey(
      optionalRestJsonMember(ExcludeRecommendationReason),
    ),
    latestDiscoveredExperiment: Schema_optionalKey(
      optionalRestJsonMember(Experiment),
    ),
    discoveredAlarm: Schema_optionalKey(optionalRestJsonMember(Alarm)),
  }).annotate({ identifier: "RecommendationItem" }),
);

export type RecommendationItem = typeof RecommendationItem.Type;

export const ScoringComponentResiliencyScores =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, ScoringComponentResiliencyScore).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "ScoringComponentResiliencyScores",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type ScoringComponentResiliencyScores =
  typeof ScoringComponentResiliencyScores.Type;

export const CreateAppVersionAppComponentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      appVersion: Schema_String.check(schemaPattern_3),
      appComponent: Schema_optionalKey(optionalRestJsonMember(AppComponent)),
    }),
  );

export type CreateAppVersionAppComponentResponseContent =
  typeof CreateAppVersionAppComponentResponseContent.Type;

export const DeleteAppVersionAppComponentResponseContent =
  CreateAppVersionAppComponentResponseContent;

export type DeleteAppVersionAppComponentResponseContent =
  typeof DeleteAppVersionAppComponentResponseContent.Type;

export const DescribeAppVersionAppComponentResponseContent =
  CreateAppVersionAppComponentResponseContent;

export type DescribeAppVersionAppComponentResponseContent =
  typeof DescribeAppVersionAppComponentResponseContent.Type;

export const ListAppVersionAppComponentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      appVersion: Schema_String.check(schemaPattern_3),
      appComponents: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AppComponent)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }),
  );

export type ListAppVersionAppComponentsResponseContent =
  typeof ListAppVersionAppComponentsResponseContent.Type;

export const UpdateAppVersionAppComponentResponseContent =
  CreateAppVersionAppComponentResponseContent;

export type UpdateAppVersionAppComponentResponseContent =
  typeof UpdateAppVersionAppComponentResponseContent.Type;

export const ResourceDrift = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    appVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    referenceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    resourceIdentifier: Schema_optionalKey(
      optionalRestJsonMember(ResourceIdentifier),
    ),
    diffType: Schema_optionalKey(optionalRestJsonMember(DifferenceType)),
  }).annotate({ identifier: "ResourceDrift" }),
);

export type ResourceDrift = typeof ResourceDrift.Type;

export const CreateRecommendationTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendationTemplate: Schema_optionalKey(
        optionalRestJsonMember(RecommendationTemplate),
      ),
    }),
  );

export type CreateRecommendationTemplateResponseContent =
  typeof CreateRecommendationTemplateResponseContent.Type;

export const ListRecommendationTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      recommendationTemplates: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RecommendationTemplate)),
      ),
    }),
  );

export type ListRecommendationTemplatesResponseContent =
  typeof ListRecommendationTemplatesResponseContent.Type;

export const AssessmentCompliance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, DisruptionCompliance).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AssessmentCompliance",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AssessmentCompliance = typeof AssessmentCompliance.Type;

export const RecommendationCompliance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, RecommendationDisruptionCompliance).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "RecommendationCompliance",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RecommendationCompliance = typeof RecommendationCompliance.Type;

export const DeleteAppInputSourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      appInputSource: Schema_optionalKey(
        optionalRestJsonMember(AppInputSource),
      ),
    }),
  );

export type DeleteAppInputSourceResponseContent =
  typeof DeleteAppInputSourceResponseContent.Type;

export const ListAppInputSourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appInputSources: Schema_Array(AppInputSource),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }),
  );

export type ListAppInputSourcesResponseContent =
  typeof ListAppInputSourcesResponseContent.Type;

export const BatchUpdateRecommendationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      requestEntries: Schema_Array(
        UpdateRecommendationStatusRequestEntry,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    }),
  );

export type BatchUpdateRecommendationStatusRequest =
  typeof BatchUpdateRecommendationStatusRequest.Type;

export const BatchUpdateRecommendationStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      successfulEntries: Schema_Array(
        BatchUpdateRecommendationStatusSuccessfulEntry,
      ),
      failedEntries: Schema_Array(BatchUpdateRecommendationStatusFailedEntry),
    }),
  );

export type BatchUpdateRecommendationStatusResponseContent =
  typeof BatchUpdateRecommendationStatusResponseContent.Type;

export const CreateAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_4),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    policyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_5,
        ),
      ),
    ),
    assessmentSchedule: Schema_optionalKey(
      optionalRestJsonMember(AppAssessmentScheduleType),
    ),
    permissionModel: Schema_optionalKey(
      optionalRestJsonMember(PermissionModel),
    ),
    eventSubscriptions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EventSubscription).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    awsApplicationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }),
);

export type CreateAppRequest = typeof CreateAppRequest.Type;

export const UpdateAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appArn: Schema_String.check(schemaPattern),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    policyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    clearResiliencyPolicyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    assessmentSchedule: Schema_optionalKey(
      optionalRestJsonMember(AppAssessmentScheduleType),
    ),
    permissionModel: Schema_optionalKey(
      optionalRestJsonMember(PermissionModel),
    ),
    eventSubscriptions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EventSubscription).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }),
);

export type UpdateAppRequest = typeof UpdateAppRequest.Type;

export const App = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appArn: Schema_String.check(schemaPattern),
    name: Schema_String.check(schemaPattern_4),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    policyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(AppStatusType)),
    complianceStatus: Schema_optionalKey(
      optionalRestJsonMember(AppComplianceStatusType),
    ),
    lastAppComplianceEvaluationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    resiliencyScore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    lastResiliencyScoreEvaluationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    assessmentSchedule: Schema_optionalKey(
      optionalRestJsonMember(AppAssessmentScheduleType),
    ),
    permissionModel: Schema_optionalKey(
      optionalRestJsonMember(PermissionModel),
    ),
    eventSubscriptions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EventSubscription).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    driftStatus: Schema_optionalKey(optionalRestJsonMember(AppDriftStatusType)),
    lastDriftEvaluationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    rtoInSecs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    rpoInSecs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    awsApplicationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
  }).annotate({ identifier: "App" }),
);

export type App = typeof App.Type;

export const ListAppsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appSummaries: Schema_Array(AppSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
    ),
  }),
);

export type ListAppsResponseContent = typeof ListAppsResponseContent.Type;

export const CreateResiliencyPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyName: Schema_String.check(schemaPattern_4),
      policyDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      dataLocationConstraint: Schema_optionalKey(
        optionalRestJsonMember(DataLocationConstraint),
      ),
      tier: ResiliencyPolicyTier,
      policy: DisruptionPolicy,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
            schemaPattern_5,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateResiliencyPolicyRequest =
  typeof CreateResiliencyPolicyRequest.Type;

export const UpdateResiliencyPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyArn: Schema_String.check(schemaPattern),
      policyName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
      ),
      policyDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
      dataLocationConstraint: Schema_optionalKey(
        optionalRestJsonMember(DataLocationConstraint),
      ),
      tier: Schema_optionalKey(optionalRestJsonMember(ResiliencyPolicyTier)),
      policy: Schema_optionalKey(optionalRestJsonMember(DisruptionPolicy)),
    }),
);

export type UpdateResiliencyPolicyRequest =
  typeof UpdateResiliencyPolicyRequest.Type;

export const ResiliencyPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    policyName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    policyDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    dataLocationConstraint: Schema_optionalKey(
      optionalRestJsonMember(DataLocationConstraint),
    ),
    tier: Schema_optionalKey(optionalRestJsonMember(ResiliencyPolicyTier)),
    estimatedCostTier: Schema_optionalKey(
      optionalRestJsonMember(EstimatedCostTier),
    ),
    policy: Schema_optionalKey(optionalRestJsonMember(DisruptionPolicy)),
    creationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "ResiliencyPolicy" }),
);

export type ResiliencyPolicy = typeof ResiliencyPolicy.Type;

export const ListMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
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
    fields: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Field).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    dataSource: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    conditions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Condition).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    sorts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Sort).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      ),
    ),
  }),
);

export type ListMetricsRequest = typeof ListMetricsRequest.Type;

export const RejectResourceGroupingRecommendationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      entries: Schema_Array(RejectGroupingRecommendationEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(30),
      ),
    }),
  );

export type RejectResourceGroupingRecommendationsRequest =
  typeof RejectResourceGroupingRecommendationsRequest.Type;

export const ResourceMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    logicalStackName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    appRegistryAppName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    resourceGroupName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    mappingType: ResourceMappingType,
    physicalResourceId: PhysicalResourceId,
    terraformSourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    eksSourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "ResourceMapping" }),
);

export type ResourceMapping = typeof ResourceMapping.Type;

export const PhysicalResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    logicalResourceId: LogicalResourceId,
    physicalResourceId: PhysicalResourceId,
    resourceType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    appComponents: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AppComponent)),
    ),
    additionalInfo: Schema_optionalKey(
      optionalRestJsonMember(AdditionalInfoMap),
    ),
    excluded: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    sourceType: Schema_optionalKey(optionalRestJsonMember(ResourceSourceType)),
    parentResourceName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
  }).annotate({ identifier: "PhysicalResource" }),
);

export type PhysicalResource = typeof PhysicalResource.Type;

export const UnsupportedResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logicalResourceId: LogicalResourceId,
    physicalResourceId: PhysicalResourceId,
    resourceType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    unsupportedResourceStatus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "UnsupportedResource" }),
);

export type UnsupportedResource = typeof UnsupportedResource.Type;

export const GroupingResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    resourceType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    physicalResourceId: PhysicalResourceId,
    logicalResourceId: LogicalResourceId,
    sourceAppComponentIds: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
  }).annotate({ identifier: "GroupingResource" }),
);

export type GroupingResource = typeof GroupingResource.Type;

export const AppAssessmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    appVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    assessmentStatus: AssessmentStatus,
    invoker: Schema_optionalKey(optionalRestJsonMember(AssessmentInvoker)),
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
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    assessmentName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    assessmentArn: Schema_String.check(schemaPattern),
    complianceStatus: Schema_optionalKey(
      optionalRestJsonMember(ComplianceStatus),
    ),
    cost: Schema_optionalKey(optionalRestJsonMember(Cost)),
    resiliencyScore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    versionName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    driftStatus: Schema_optionalKey(optionalRestJsonMember(DriftStatus)),
  }).annotate({ identifier: "AppAssessmentSummary" }),
);

export type AppAssessmentSummary = typeof AppAssessmentSummary.Type;

export const AlarmRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendationId: Schema_String.check(schemaPattern_8),
    referenceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    type: AlarmType,
    appComponentName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    items: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RecommendationItem)),
    ),
    prerequisite: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    appComponentNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
    ),
    recommendationStatus: Schema_optionalKey(
      optionalRestJsonMember(RecommendationStatus),
    ),
  }).annotate({ identifier: "AlarmRecommendation" }),
);

export type AlarmRecommendation = typeof AlarmRecommendation.Type;

export const SopRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceType: SopServiceType,
    appComponentName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    recommendationId: Schema_String.check(schemaPattern_8),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    items: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RecommendationItem)),
    ),
    referenceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
    prerequisite: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    recommendationStatus: Schema_optionalKey(
      optionalRestJsonMember(RecommendationStatus),
    ),
  }).annotate({ identifier: "SopRecommendation" }),
);

export type SopRecommendation = typeof SopRecommendation.Type;

export const TestRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    recommendationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    referenceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
    appComponentId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    appComponentName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    intent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    risk: Schema_optionalKey(optionalRestJsonMember(TestRisk)),
    type: Schema_optionalKey(optionalRestJsonMember(TestType)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    items: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RecommendationItem)),
    ),
    prerequisite: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    dependsOnAlarms: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(500),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
    recommendationStatus: Schema_optionalKey(
      optionalRestJsonMember(RecommendationStatus),
    ),
  }).annotate({ identifier: "TestRecommendation" }),
);

export type TestRecommendation = typeof TestRecommendation.Type;

export const ResiliencyScore = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    score: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
    disruptionScore: DisruptionResiliencyScore,
    componentScore: Schema_optionalKey(
      optionalRestJsonMember(ScoringComponentResiliencyScores),
    ),
  }).annotate({ identifier: "ResiliencyScore" }),
);

export type ResiliencyScore = typeof ResiliencyScore.Type;

export const ListAppAssessmentResourceDriftsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceDrifts: Schema_Array(ResourceDrift),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }),
  );

export type ListAppAssessmentResourceDriftsResponseContent =
  typeof ListAppAssessmentResourceDriftsResponseContent.Type;

export const ComplianceDrift = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    entityType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    driftType: Schema_optionalKey(optionalRestJsonMember(DriftType)),
    appId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    appVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    expectedReferenceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    expectedValue: Schema_optionalKey(
      optionalRestJsonMember(AssessmentCompliance),
    ),
    actualReferenceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    actualValue: Schema_optionalKey(
      optionalRestJsonMember(AssessmentCompliance),
    ),
    diffType: Schema_optionalKey(optionalRestJsonMember(DifferenceType)),
  }).annotate({ identifier: "ComplianceDrift" }),
);

export type ComplianceDrift = typeof ComplianceDrift.Type;

export const ConfigRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cost: Schema_optionalKey(optionalRestJsonMember(Cost)),
    appComponentName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    compliance: Schema_optionalKey(
      optionalRestJsonMember(AssessmentCompliance),
    ),
    recommendationCompliance: Schema_optionalKey(
      optionalRestJsonMember(RecommendationCompliance),
    ),
    optimizationType: ConfigRecommendationOptimizationType,
    name: Schema_String.check(schemaPattern_4),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(500),
        ),
      ),
    ),
    suggestedChanges: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
          ),
        ),
      ),
    ),
    haArchitecture: Schema_optionalKey(optionalRestJsonMember(HaArchitecture)),
    referenceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(500),
    ),
  }).annotate({ identifier: "ConfigRecommendation" }),
);

export type ConfigRecommendation = typeof ConfigRecommendation.Type;

export const CreateAppResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    app: App,
  }),
);

export type CreateAppResponseContent = typeof CreateAppResponseContent.Type;

export const DescribeAppResponseContent = CreateAppResponseContent;

export type DescribeAppResponseContent = typeof DescribeAppResponseContent.Type;

export const UpdateAppResponseContent = CreateAppResponseContent;

export type UpdateAppResponseContent = typeof UpdateAppResponseContent.Type;

export const CreateResiliencyPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policy: ResiliencyPolicy,
    }),
  );

export type CreateResiliencyPolicyResponseContent =
  typeof CreateResiliencyPolicyResponseContent.Type;

export const DescribeResiliencyPolicyResponseContent =
  CreateResiliencyPolicyResponseContent;

export type DescribeResiliencyPolicyResponseContent =
  typeof DescribeResiliencyPolicyResponseContent.Type;

export const ListResiliencyPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resiliencyPolicies: Schema_Array(ResiliencyPolicy),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }),
  );

export type ListResiliencyPoliciesResponseContent =
  typeof ListResiliencyPoliciesResponseContent.Type;

export const ListSuggestedResiliencyPoliciesResponseContent =
  ListResiliencyPoliciesResponseContent;

export type ListSuggestedResiliencyPoliciesResponseContent =
  typeof ListSuggestedResiliencyPoliciesResponseContent.Type;

export const UpdateResiliencyPolicyResponseContent =
  CreateResiliencyPolicyResponseContent;

export type UpdateResiliencyPolicyResponseContent =
  typeof UpdateResiliencyPolicyResponseContent.Type;

export const AddDraftAppVersionResourceMappingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      resourceMappings: Schema_Array(ResourceMapping),
    }),
  );

export type AddDraftAppVersionResourceMappingsRequest =
  typeof AddDraftAppVersionResourceMappingsRequest.Type;

export const AddDraftAppVersionResourceMappingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      appVersion: Schema_String.check(schemaPattern_3),
      resourceMappings: Schema_Array(ResourceMapping),
    }),
  );

export type AddDraftAppVersionResourceMappingsResponseContent =
  typeof AddDraftAppVersionResourceMappingsResponseContent.Type;

export const ListAppVersionResourceMappingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceMappings: Schema_Array(ResourceMapping),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }),
  );

export type ListAppVersionResourceMappingsResponseContent =
  typeof ListAppVersionResourceMappingsResponseContent.Type;

export const CreateAppVersionResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      appArn: Schema_String.check(schemaPattern),
      appVersion: Schema_String.check(schemaPattern_3),
      physicalResource: Schema_optionalKey(
        optionalRestJsonMember(PhysicalResource),
      ),
    }),
  );

export type CreateAppVersionResourceResponseContent =
  typeof CreateAppVersionResourceResponseContent.Type;

export const DeleteAppVersionResourceResponseContent =
  CreateAppVersionResourceResponseContent;

export type DeleteAppVersionResourceResponseContent =
  typeof DeleteAppVersionResourceResponseContent.Type;

export const DescribeAppVersionResourceResponseContent =
  CreateAppVersionResourceResponseContent;

export type DescribeAppVersionResourceResponseContent =
  typeof DescribeAppVersionResourceResponseContent.Type;

export const ListAppVersionResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      physicalResources: Schema_Array(PhysicalResource),
      resolutionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }),
  );

export type ListAppVersionResourcesResponseContent =
  typeof ListAppVersionResourcesResponseContent.Type;

export const UpdateAppVersionResourceResponseContent =
  CreateAppVersionResourceResponseContent;

export type UpdateAppVersionResourceResponseContent =
  typeof UpdateAppVersionResourceResponseContent.Type;

export const ListUnsupportedAppVersionResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      unsupportedResources: Schema_Array(UnsupportedResource),
      resolutionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }),
  );

export type ListUnsupportedAppVersionResourcesResponseContent =
  typeof ListUnsupportedAppVersionResourcesResponseContent.Type;

export const GroupingRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groupingRecommendationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    groupingAppComponent: GroupingAppComponent,
    resources: Schema_Array(GroupingResource),
    score: Schema_Number.annotate({ format: "double", default: 0 }).check(
      Schema_isFinite(),
    ),
    recommendationReasons: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    ),
    status: GroupingRecommendationStatusType,
    confidenceLevel: GroupingRecommendationConfidenceLevel,
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    rejectionReason: Schema_optionalKey(
      optionalRestJsonMember(GroupingRecommendationRejectionReason),
    ),
  }).annotate({ identifier: "GroupingRecommendation" }),
);

export type GroupingRecommendation = typeof GroupingRecommendation.Type;

export const ListAppAssessmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      assessmentSummaries: Schema_Array(AppAssessmentSummary),
    }),
  );

export type ListAppAssessmentsResponseContent =
  typeof ListAppAssessmentsResponseContent.Type;

export const ListAlarmRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      alarmRecommendations: Schema_Array(AlarmRecommendation),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }),
  );

export type ListAlarmRecommendationsResponseContent =
  typeof ListAlarmRecommendationsResponseContent.Type;

export const ListSopRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      sopRecommendations: Schema_Array(SopRecommendation),
    }),
  );

export type ListSopRecommendationsResponseContent =
  typeof ListSopRecommendationsResponseContent.Type;

export const ListTestRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
      testRecommendations: Schema_Array(TestRecommendation),
    }),
  );

export type ListTestRecommendationsResponseContent =
  typeof ListTestRecommendationsResponseContent.Type;

export const AppAssessment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    appVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    invoker: AssessmentInvoker,
    cost: Schema_optionalKey(optionalRestJsonMember(Cost)),
    resiliencyScore: Schema_optionalKey(
      optionalRestJsonMember(ResiliencyScore),
    ),
    compliance: Schema_optionalKey(
      optionalRestJsonMember(AssessmentCompliance),
    ),
    complianceStatus: Schema_optionalKey(
      optionalRestJsonMember(ComplianceStatus),
    ),
    assessmentStatus: AssessmentStatus,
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
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    assessmentName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    assessmentArn: Schema_String.check(schemaPattern),
    policy: Schema_optionalKey(optionalRestJsonMember(ResiliencyPolicy)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    resourceErrorsDetails: Schema_optionalKey(
      optionalRestJsonMember(ResourceErrorsDetails),
    ),
    versionName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    driftStatus: Schema_optionalKey(optionalRestJsonMember(DriftStatus)),
    summary: Schema_optionalKey(optionalRestJsonMember(AssessmentSummary)),
  }).annotate({ identifier: "AppAssessment" }),
);

export type AppAssessment = typeof AppAssessment.Type;

export const AppComponentCompliance = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cost: Schema_optionalKey(optionalRestJsonMember(Cost)),
    appComponentName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    compliance: Schema_optionalKey(
      optionalRestJsonMember(AssessmentCompliance),
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(500)),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ComplianceStatus)),
    resiliencyScore: Schema_optionalKey(
      optionalRestJsonMember(ResiliencyScore),
    ),
  }).annotate({ identifier: "AppComponentCompliance" }),
);

export type AppComponentCompliance = typeof AppComponentCompliance.Type;

export const ListAppAssessmentComplianceDriftsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      complianceDrifts: Schema_Array(ComplianceDrift),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }),
  );

export type ListAppAssessmentComplianceDriftsResponseContent =
  typeof ListAppAssessmentComplianceDriftsResponseContent.Type;

export const ComponentRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appComponentName: Schema_String.check(schemaPattern_19),
    recommendationStatus: RecommendationComplianceStatus,
    configRecommendations: Schema_Array(ConfigRecommendation),
  }).annotate({ identifier: "ComponentRecommendation" }),
);

export type ComponentRecommendation = typeof ComponentRecommendation.Type;

export const ListResourceGroupingRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      groupingRecommendations: Schema_Array(GroupingRecommendation),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }),
  );

export type ListResourceGroupingRecommendationsResponseContent =
  typeof ListResourceGroupingRecommendationsResponseContent.Type;

export const DescribeAppAssessmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessment: AppAssessment,
    }),
  );

export type DescribeAppAssessmentResponseContent =
  typeof DescribeAppAssessmentResponseContent.Type;

export const StartAppAssessmentResponseContent =
  DescribeAppAssessmentResponseContent;

export type StartAppAssessmentResponseContent =
  typeof StartAppAssessmentResponseContent.Type;

export const ListAppComponentCompliancesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      componentCompliances: Schema_Array(AppComponentCompliance),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }),
  );

export type ListAppComponentCompliancesResponseContent =
  typeof ListAppComponentCompliancesResponseContent.Type;

export const ListAppComponentRecommendationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      componentRecommendations: Schema_Array(ComponentRecommendation),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_10)),
      ),
    }),
  );

export type ListAppComponentRecommendationsResponseContent =
  typeof ListAppComponentRecommendationsResponseContent.Type;
