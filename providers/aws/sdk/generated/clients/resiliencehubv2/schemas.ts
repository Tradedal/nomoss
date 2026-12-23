// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Json,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]):[0-9]{12}:[A-Za-z0-9/][A-Za-z0-9:_/+.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_.-]{1,64}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S{1,255}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_\\-]{1,59}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9 _\\-]{1,59}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]):([0-9]{12}|aws):[A-Za-z0-9/][A-Za-z0-9:_/+.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([A-Za-z0-9_+=,.@\\-]+\\/)*[A-Za-z0-9_+=,.@\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[1-9][0-9]{0,9}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S{1,2000}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:[a-z][a-z0-9-]*:[a-z]{2}(-[a-z]+)+-\\d{1}:\\d{12}:.+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00-\\x1f\\x22]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((https:\\/\\/([^/]+)\\.s3[^/]*\\.[^/]+)|(s3:\\/\\/([^/]+)))\\/\\S{1,2000}$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00-\\x1f\\x22]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:aidevops:[a-z0-9-]+:[0-9]{12}:agentspace\\/[a-zA-Z0-9-]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w.-]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-z]{2}(-[a-z]+)+-[0-9]+\\/[0-9a-fA-F]{16}$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]([-a-z0-9]*[a-z0-9])?$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):iam::[0-9]{12}:role\\/(([^/][!-~]+\\/){1,511})?[A-Za-z0-9_+=,.@-]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]{1,64}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:cloudwatch:[a-z]{2}(-[a-z]+)+-\\d{1}:\\d{12}:alarm:.+$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(s3:\\/\\/)?[a-z0-9][a-z0-9.-]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([A-Za-z0-9]([-A-Za-z0-9_.]*[A-Za-z0-9])?)?$", "u"),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-z0-9]([-a-z0-9.]*[a-z0-9])?\\/)?[A-Za-z0-9]([-A-Za-z0-9_.]*[A-Za-z0-9])?$",
      "u",
    ),
  ),
);

export const CreateAssertionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    text: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateAssertionRequest = typeof CreateAssertionRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateInputSourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
      inputSourceId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
    }),
  );

export type CreateInputSourceResponseContent =
  typeof CreateInputSourceResponseContent.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const CreateServiceFunctionResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
      serviceFunctionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      resources: Schema_Array(Schema_String).check(
        isMinLength(1),
        isMaxLength(100),
      ),
    }),
  );

export type CreateServiceFunctionResourcesRequest =
  typeof CreateServiceFunctionResourcesRequest.Type;

export const CreateServiceFunctionResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(31), schemaPattern),
        ),
      ),
      serviceFunctionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      resources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(100)),
        ),
      ),
    }),
  );

export type CreateServiceFunctionResourcesResponseContent =
  typeof CreateServiceFunctionResourcesResponseContent.Type;

export const CreateUserJourneyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    systemArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(60),
      schemaPattern_6,
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
    ),
    policyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateUserJourneyRequest = typeof CreateUserJourneyRequest.Type;

export const DeleteAssertionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    assertionId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_10,
    ),
  }),
);

export type DeleteAssertionRequest = typeof DeleteAssertionRequest.Type;

export const DeleteAssertionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assertionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type DeleteAssertionResponseContent =
  typeof DeleteAssertionResponseContent.Type;

export const DeleteInputSourceRequest = CreateInputSourceResponseContent;

export type DeleteInputSourceRequest = typeof DeleteInputSourceRequest.Type;

export const DeleteInputSourceResponseContent =
  CreateInputSourceResponseContent;

export type DeleteInputSourceResponseContent =
  typeof DeleteInputSourceResponseContent.Type;

export const DeletePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
  }),
);

export type DeletePolicyRequest = typeof DeletePolicyRequest.Type;

export const DeletePolicyResponseContent = DeletePolicyRequest;

export type DeletePolicyResponseContent =
  typeof DeletePolicyResponseContent.Type;

export const DeleteServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
  }),
);

export type DeleteServiceRequest = typeof DeleteServiceRequest.Type;

export const DeleteServiceResponseContent = DeleteServiceRequest;

export type DeleteServiceResponseContent =
  typeof DeleteServiceResponseContent.Type;

export const DeleteServiceFunctionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
      serviceFunctionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
    }),
);

export type DeleteServiceFunctionRequest =
  typeof DeleteServiceFunctionRequest.Type;

export const DeleteServiceFunctionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceFunctionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type DeleteServiceFunctionResponseContent =
  typeof DeleteServiceFunctionResponseContent.Type;

export const DeleteServiceFunctionResourcesRequest =
  CreateServiceFunctionResourcesRequest;

export type DeleteServiceFunctionResourcesRequest =
  typeof DeleteServiceFunctionResourcesRequest.Type;

export const DeleteServiceFunctionResourcesResponseContent =
  CreateServiceFunctionResourcesResponseContent;

export type DeleteServiceFunctionResourcesResponseContent =
  typeof DeleteServiceFunctionResourcesResponseContent.Type;

export const DeleteSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    systemArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
  }),
);

export type DeleteSystemRequest = typeof DeleteSystemRequest.Type;

export const DeleteSystemResponseContent = DeleteSystemRequest;

export type DeleteSystemResponseContent =
  typeof DeleteSystemResponseContent.Type;

export const DeleteTestRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testId: Schema_String.check(isMinLength(1)),
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
  }),
);

export type DeleteTestRequest = typeof DeleteTestRequest.Type;

export const DeleteTestResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testId: Schema_String.check(isMinLength(1)),
  }),
);

export type DeleteTestResponseContent = typeof DeleteTestResponseContent.Type;

export const DeleteTestTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testTemplateArn: Schema_String.check(isMinCodePoints(31), schemaPattern_7),
  }),
);

export type DeleteTestTemplateRequest = typeof DeleteTestTemplateRequest.Type;

export const DeleteTestTemplateResponseContent = DeleteTestTemplateRequest;

export type DeleteTestTemplateResponseContent =
  typeof DeleteTestTemplateResponseContent.Type;

export const DeleteUserJourneyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    systemArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    userJourneyId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
  }),
);

export type DeleteUserJourneyRequest = typeof DeleteUserJourneyRequest.Type;

export const DeleteUserJourneyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      userJourneyId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
    }),
  );

export type DeleteUserJourneyResponseContent =
  typeof DeleteUserJourneyResponseContent.Type;

export const GetDependencyInsightsRequest = DeleteServiceRequest;

export type GetDependencyInsightsRequest =
  typeof GetDependencyInsightsRequest.Type;

export const GetFailureModeFindingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      findingId: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_10,
      ),
      serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    }),
);

export type GetFailureModeFindingRequest =
  typeof GetFailureModeFindingRequest.Type;

export const GetPolicyRequest = DeletePolicyRequest;

export type GetPolicyRequest = typeof GetPolicyRequest.Type;

export const GetScoringConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Never),
);

export type GetScoringConfigurationRequest =
  typeof GetScoringConfigurationRequest.Type;

export const GetServiceRequest = DeleteServiceRequest;

export type GetServiceRequest = typeof GetServiceRequest.Type;

export const GetSystemRequest = DeleteSystemRequest;

export type GetSystemRequest = typeof GetSystemRequest.Type;

export const GetTestRequest = DeleteTestRequest;

export type GetTestRequest = typeof GetTestRequest.Type;

export const GetTestRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testRunId: Schema_String.check(isMinLength(1)),
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
  }),
);

export type GetTestRunRequest = typeof GetTestRunRequest.Type;

export const GetTestTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testTemplateArn: Schema_String.check(isMinCodePoints(31), schemaPattern_7),
    testTemplateVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }),
);

export type GetTestTemplateRequest = typeof GetTestTemplateRequest.Type;

export const GetUserJourneyRequest = DeleteUserJourneyRequest;

export type GetUserJourneyRequest = typeof GetUserJourneyRequest.Type;

export const ListPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_12,
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListPoliciesRequest = typeof ListPoliciesRequest.Type;

export const ListResolvedTestRunTargetResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      testRunId: Schema_String.check(isMinLength(1)),
      serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListResolvedTestRunTargetResourcesRequest =
  typeof ListResolvedTestRunTargetResourcesRequest.Type;

export const ListResourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    serviceFunctionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    awsRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(6), schemaPattern_5),
      ),
    ),
    resourceTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    billable: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListResourcesRequest = typeof ListResourcesRequest.Type;

export const ListServiceFunctionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListServiceFunctionsRequest =
  typeof ListServiceFunctionsRequest.Type;

export const ListServiceScoreEventsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
      startTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListServiceScoreEventsRequest =
  typeof ListServiceScoreEventsRequest.Type;

export const ListServiceTopologyEdgesRequest = ListServiceFunctionsRequest;

export type ListServiceTopologyEdgesRequest =
  typeof ListServiceTopologyEdgesRequest.Type;

export const ListSystemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ouId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(16),
          isMaxCodePoints(68),
          schemaPattern_13,
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListSystemsRequest = typeof ListSystemsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTestRunDependenciesRequest =
  ListResolvedTestRunTargetResourcesRequest;

export type ListTestRunDependenciesRequest =
  typeof ListTestRunDependenciesRequest.Type;

export const ListTestRunEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testRunId: Schema_String.check(isMinLength(1)),
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    startedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListTestRunEventsRequest = typeof ListTestRunEventsRequest.Type;

export const ListTestRunSourceEventsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      testRunId: Schema_String.check(isMinLength(1)),
      serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
      sourceArn: Schema_String.check(
        isMinCodePoints(31),
        isMaxCodePoints(1024),
        schemaPattern_14,
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListTestRunSourceEventsRequest =
  typeof ListTestRunSourceEventsRequest.Type;

export const ListTestRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    testId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListTestRunsRequest = typeof ListTestRunsRequest.Type;

export const ListTestTemplateVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      testTemplateArn: Schema_String.check(
        isMinCodePoints(31),
        schemaPattern_7,
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListTestTemplateVersionsRequest =
  typeof ListTestTemplateVersionsRequest.Type;

export const ListTestsRequest = ListServiceFunctionsRequest;

export type ListTestsRequest = typeof ListTestsRequest.Type;

export const ListUserJourneysRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    systemArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListUserJourneysRequest = typeof ListUserJourneysRequest.Type;

export const StartDependencyInsightsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type StartDependencyInsightsRequest =
  typeof StartDependencyInsightsRequest.Type;

export const StartFailureModeAssessmentRequest = StartDependencyInsightsRequest;

export type StartFailureModeAssessmentRequest =
  typeof StartFailureModeAssessmentRequest.Type;

export const StartTestRunRequest = DeleteTestRequest;

export type StartTestRunRequest = typeof StartTestRunRequest.Type;

export const StopTestRunRequest = GetTestRunRequest;

export type StopTestRunRequest = typeof StopTestRunRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_15,
      ),
    )
      .annotate({ format: "password" })
      .check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateAssertionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    assertionId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_10,
    ),
    text: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
      ),
    ),
  }),
);

export type UpdateAssertionRequest = typeof UpdateAssertionRequest.Type;

export const UpdateSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    systemArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
    ),
    sharingEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateSystemRequest = typeof UpdateSystemRequest.Type;

export const UpdateTestTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testTemplateArn: Schema_String.check(isMinCodePoints(31), schemaPattern_7),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
    ),
    sharingEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateTestTemplateRequest = typeof UpdateTestTemplateRequest.Type;

export const UpdateUserJourneyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    systemArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    userJourneyId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(60),
          schemaPattern_6,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
    ),
    policyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
  }),
);

export type UpdateUserJourneyRequest = typeof UpdateUserJourneyRequest.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const AvailabilitySlo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    target: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AvailabilitySlo" }),
);

export type AvailabilitySlo = typeof AvailabilitySlo.Type;

export const DataRecoveryTargets = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    timeBetweenBackupsInMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(129600).annotate({
            expected: "a value less than or equal to 129600",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DataRecoveryTargets" }),
);

export type DataRecoveryTargets = typeof DataRecoveryTargets.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_17,
    ),
  )
    .annotate({ format: "password" })
    .check(
      isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_15,
        ),
      ).annotate({
        identifier: "TagMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TagMap = typeof TagMap.Type;

export const ReportType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReportType" }),
);

export type ReportType = typeof ReportType.Type;

export const AssociatedSystem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    systemArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    systemName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(60),
          schemaPattern_4,
        ),
      ),
    ),
    userJourneyIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ).check(isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "AssociatedSystem" }),
);

export type AssociatedSystem = typeof AssociatedSystem.Type;

export const DependencyDiscoveryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DependencyDiscoveryInput" }),
);

export type DependencyDiscoveryInput = typeof DependencyDiscoveryInput.Type;

export const DevOpsAgentConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    agentSpaceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
  }).annotate({ identifier: "DevOpsAgentConfiguration" }),
);

export type DevOpsAgentConfiguration = typeof DevOpsAgentConfiguration.Type;

export const ServiceFunctionCriticality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceFunctionCriticality" }),
);

export type ServiceFunctionCriticality = typeof ServiceFunctionCriticality.Type;

export const LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3BucketName: optionalKey(optionalRestJsonMember(Schema_String)),
    cloudWatchLogGroupArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    logSchemaVersion: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LoggingConfiguration" }),
);

export type LoggingConfiguration = typeof LoggingConfiguration.Type;

export const TestParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(Schema_String.check(isMaxCodePoints(1024))).check(
      isMaxLength(10),
    ),
  ).check(
    isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_20,
      ),
    ).annotate({
      identifier: "TestParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TestParameters = typeof TestParameters.Type;

export const TestTemplateTestBoundary = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestTemplateTestBoundary" }),
);

export type TestTemplateTestBoundary = typeof TestTemplateTestBoundary.Type;

export const TestTemplateEvaluationCriteria = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "TestTemplateEvaluationCriteria" }),
);

export type TestTemplateEvaluationCriteria =
  typeof TestTemplateEvaluationCriteria.Type;

export const UserJourney = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userJourneyId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(60),
      schemaPattern_6,
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
    ),
    policyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "UserJourney" }),
);

export type UserJourney = typeof UserJourney.Type;

export const DependencyInsightsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DependencyInsightsStatus" }),
);

export type DependencyInsightsStatus = typeof DependencyInsightsStatus.Type;

export const DependencyInsightsErrorCode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DependencyInsightsErrorCode" }),
);

export type DependencyInsightsErrorCode =
  typeof DependencyInsightsErrorCode.Type;

export const ScoreThresholds = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    good: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    fair: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "ScoreThresholds" }),
);

export type ScoreThresholds = typeof ScoreThresholds.Type;

export const MultiAzDisasterRecoveryApproach = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "MultiAzDisasterRecoveryApproach" }),
);

export type MultiAzDisasterRecoveryApproach =
  typeof MultiAzDisasterRecoveryApproach.Type;

export const MultiRegionDisasterRecoveryApproach =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "MultiRegionDisasterRecoveryApproach",
    }),
  );

export type MultiRegionDisasterRecoveryApproach =
  typeof MultiRegionDisasterRecoveryApproach.Type;

export const AssertionSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssertionSource" }),
);

export type AssertionSource = typeof AssertionSource.Type;

export const QueryGranularity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryGranularity" }),
);

export type QueryGranularity = typeof QueryGranularity.Type;

export const AssessmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssessmentStatus" }),
);

export type AssessmentStatus = typeof AssessmentStatus.Type;

export const AssessmentSortField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssessmentSortField" }),
);

export type AssessmentSortField = typeof AssessmentSortField.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const FindingSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingSeverity" }),
);

export type FindingSeverity = typeof FindingSeverity.Type;

export const FailureCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FailureCategory" }),
);

export type FailureCategory = typeof FailureCategory.Type;

export const FindingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingStatus" }),
);

export type FindingStatus = typeof FindingStatus.Type;

export const InputSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputSourceType" }),
);

export type InputSourceType = typeof InputSourceType.Type;

export const PolicyEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyEventType" }),
);

export type PolicyEventType = typeof PolicyEventType.Type;

export const ServiceEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceEventType" }),
);

export type ServiceEventType = typeof ServiceEventType.Type;

export const SystemEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SystemEventType" }),
);

export type SystemEventType = typeof SystemEventType.Type;

export const SystemSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    systemId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(60),
      schemaPattern_4,
    ),
    systemArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    userJourneysCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    servicesCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    organizationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(34),
          schemaPattern_18,
        ),
      ),
    ),
    ouId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(16),
          isMaxCodePoints(68),
          schemaPattern_13,
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SystemSummary" }),
);

export type SystemSummary = typeof SystemSummary.Type;

export const TestRunSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestRunSourceType" }),
);

export type TestRunSourceType = typeof TestRunSourceType.Type;

export const TestSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestSourceType" }),
);

export type TestSourceType = typeof TestSourceType.Type;

export const TestTemplateVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testTemplateArn: Schema_String.check(isMinCodePoints(31), schemaPattern_7),
    name: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    versionDescription: optionalKey(optionalRestJsonMember(Schema_String)),
    versionCreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    version: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }).annotate({ identifier: "TestTemplateVersionSummary" }),
);

export type TestTemplateVersionSummary = typeof TestTemplateVersionSummary.Type;

export const TestTemplateSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestTemplateSource" }),
);

export type TestTemplateSource = typeof TestTemplateSource.Type;

export const TestSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testId: Schema_String.check(isMinLength(1)),
    testTemplateArn: Schema_String.check(isMinCodePoints(31), schemaPattern_7),
    testTemplateVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    totalTestRuns: Schema_Number.check(Schema_isFinite()),
    successfulTestRuns: Schema_Number.check(Schema_isFinite()),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "TestSummary" }),
);

export type TestSummary = typeof TestSummary.Type;

export const UserJourneySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userJourneyId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(60),
      schemaPattern_6,
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "UserJourneySummary" }),
);

export type UserJourneySummary = typeof UserJourneySummary.Type;

export const EnablementStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnablementStatus" }),
);

export type EnablementStatus = typeof EnablementStatus.Type;

export const ScoringConfigurationScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScoringConfigurationScope" }),
);

export type ScoringConfigurationScope = typeof ScoringConfigurationScope.Type;

export const TestRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestRunStatus" }),
);

export type TestRunStatus = typeof TestRunStatus.Type;

export const DependencyCriticality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DependencyCriticality" }),
);

export type DependencyCriticality = typeof DependencyCriticality.Type;

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_15,
    ),
    values: Schema_Array(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
        schemaPattern_17,
      ),
    ).check(isMinLength(0), isMaxLength(10)),
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = typeof ResourceTag.Type;

export const ReportGenerationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReportGenerationStatus" }),
);

export type ReportGenerationStatus = typeof ReportGenerationStatus.Type;

export const CrossAccountRole = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    crossAccountRoleArn: Schema_String.check(
      isMinCodePoints(32),
      schemaPattern_24,
    ),
    externalId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(2), isMaxCodePoints(1224)),
      ),
    ),
  }).annotate({ identifier: "CrossAccountRole" }),
);

export type CrossAccountRole = typeof CrossAccountRole.Type;

export const ServiceFunctionSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceFunctionSource" }),
);

export type ServiceFunctionSource = typeof ServiceFunctionSource.Type;

export const StopConditionSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StopConditionSource" }),
);

export type StopConditionSource = typeof StopConditionSource.Type;

export const TestEvaluationCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestEvaluationCriteria" }),
);

export type TestEvaluationCriteria = typeof TestEvaluationCriteria.Type;

export const TestBoundary = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestBoundary" }),
);

export type TestBoundary = typeof TestBoundary.Type;

export const TestTemplateActionParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    ).check(
      isMaxProperties(60).annotate({
        expected: "a value with at most 60 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ).annotate({
        identifier: "TestTemplateActionParameters",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TestTemplateActionParameters =
  typeof TestTemplateActionParameters.Type;

export const SuccessCriteriaAlarmInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alarmArn: Schema_String.check(
      isMinCodePoints(31),
      isMaxCodePoints(1024),
      schemaPattern_27,
    ),
  }).annotate({ identifier: "SuccessCriteriaAlarmInput" }),
);

export type SuccessCriteriaAlarmInput = typeof SuccessCriteriaAlarmInput.Type;

export const ObservabilityAlarmInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alarmArn: Schema_String.check(
      isMinCodePoints(31),
      isMaxCodePoints(1024),
      schemaPattern_27,
    ),
  }).annotate({ identifier: "ObservabilityAlarmInput" }),
);

export type ObservabilityAlarmInput = typeof ObservabilityAlarmInput.Type;

export const InsightsCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InsightsCategory" }),
);

export type InsightsCategory = typeof InsightsCategory.Type;

export const PolicyComponent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyComponent" }),
);

export type PolicyComponent = typeof PolicyComponent.Type;

export const InfrastructureAndCodeRecommendation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      suggestedChanges: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMaxCodePoints(500))).check(
            isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "InfrastructureAndCodeRecommendation" }),
  );

export type InfrastructureAndCodeRecommendation =
  typeof InfrastructureAndCodeRecommendation.Type;

export const ObservabilityRecommendation = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      suggestedChanges: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMaxCodePoints(500))).check(
            isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "ObservabilityRecommendation" }),
);

export type ObservabilityRecommendation =
  typeof ObservabilityRecommendation.Type;

export const TestingRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    suggestedChanges: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(isMaxCodePoints(500))).check(
          isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "TestingRecommendation" }),
);

export type TestingRecommendation = typeof TestingRecommendation.Type;

export const ScoreBand = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScoreBand" }),
);

export type ScoreBand = typeof ScoreBand.Type;

export const ScoringConfigurationSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScoringConfigurationSource" }),
);

export type ScoringConfigurationSource = typeof ScoringConfigurationSource.Type;

export const ExperimentDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    experimentArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    details: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ExperimentDetails" }),
);

export type ExperimentDetails = typeof ExperimentDetails.Type;

export const TestRunReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestRunReasonCode" }),
);

export type TestRunReasonCode = typeof TestRunReasonCode.Type;

export const AccountTargeting = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccountTargeting" }),
);

export type AccountTargeting = typeof AccountTargeting.Type;

export const AttributedResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String,
    resourceType: Schema_String,
    awsRegion: Schema_String.check(isMinCodePoints(6), schemaPattern_5),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    queryCount: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "AttributedResource" }),
);

export type AttributedResource = typeof AttributedResource.Type;

export const AssessmentStep = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssessmentStep" }),
);

export type AssessmentStep = typeof AssessmentStep.Type;

export const AssessmentErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssessmentErrorCode" }),
);

export type AssessmentErrorCode = typeof AssessmentErrorCode.Type;

export const ResolvedTargetInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMaxCodePoints(2048)),
  ).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "ResolvedTargetInformation",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResolvedTargetInformation = typeof ResolvedTargetInformation.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String,
    awsRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(6), schemaPattern_5),
      ),
    ),
    awsAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_22,
        ),
      ),
    ),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
    availabilityZoneId: optionalKey(optionalRestJsonMember(Schema_String)),
    availabilityZoneName: optionalKey(optionalRestJsonMember(Schema_String)),
    containmentParentId: optionalKey(optionalRestJsonMember(Schema_String)),
    logicalResourceGroupId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

export const ServiceScoreEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceScoreEventType" }),
);

export type ServiceScoreEventType = typeof ServiceScoreEventType.Type;

export const ServiceScoreEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceScoreEventDetails" }),
);

export type ServiceScoreEventDetails = typeof ServiceScoreEventDetails.Type;

export const DevOpsAgentConnectionStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DevOpsAgentConnectionStatus" }),
);

export type DevOpsAgentConnectionStatus =
  typeof DevOpsAgentConnectionStatus.Type;

export const TestRunDependencySource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestRunDependencySource" }),
);

export type TestRunDependencySource = typeof TestRunDependencySource.Type;

export const TestRunEventAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMaxCodePoints(1024)),
  ).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TestRunEventAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TestRunEventAttributes = typeof TestRunEventAttributes.Type;

export const TestRunSourceEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestRunSourceEventType" }),
);

export type TestRunSourceEventType = typeof TestRunSourceEventType.Type;

export const TestRunObservabilityAlarmSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      alarmArn: Schema_String.check(
        isMinCodePoints(31),
        isMaxCodePoints(1024),
        schemaPattern_27,
      ),
      alarmName: Schema_String,
      region: Schema_String,
      accountId: Schema_String,
    }).annotate({ identifier: "TestRunObservabilityAlarmSummary" }),
  );

export type TestRunObservabilityAlarmSummary =
  typeof TestRunObservabilityAlarmSummary.Type;

export const SuccessCriteriaAlarmSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      alarmArn: Schema_String.check(
        isMinCodePoints(31),
        isMaxCodePoints(1024),
        schemaPattern_27,
      ),
      alarmName: Schema_String,
      region: Schema_String,
      accountId: Schema_String,
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "SuccessCriteriaAlarmSummary" }),
);

export type SuccessCriteriaAlarmSummary =
  typeof SuccessCriteriaAlarmSummary.Type;

export const ObservabilityAlarmSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    alarmArn: Schema_String.check(
      isMinCodePoints(31),
      isMaxCodePoints(1024),
      schemaPattern_27,
    ),
    alarmName: Schema_String,
    region: Schema_String,
    accountId: Schema_String,
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ObservabilityAlarmSummary" }),
);

export type ObservabilityAlarmSummary = typeof ObservabilityAlarmSummary.Type;

export const S3ReportOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    s3ObjectKey: Schema_String,
  }).annotate({ identifier: "S3ReportOutput" }),
);

export type S3ReportOutput = typeof S3ReportOutput.Type;

export const S3ReportOutputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      bucketPath: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(512),
        schemaPattern_28,
      ),
      bucketOwner: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_22,
      ),
    }).annotate({ identifier: "S3ReportOutputConfiguration" }),
);

export type S3ReportOutputConfiguration =
  typeof S3ReportOutputConfiguration.Type;

export const DependencyDiscoveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DependencyDiscoveryStatus" }),
);

export type DependencyDiscoveryStatus = typeof DependencyDiscoveryStatus.Type;

export const AchievabilityStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AchievabilityStatus" }),
);

export type AchievabilityStatus = typeof AchievabilityStatus.Type;

export const CostCurrency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CostCurrency" }),
);

export type CostCurrency = typeof CostCurrency.Type;

export const ResourceDiscoveryRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceDiscoveryRunStatus" }),
);

export type ResourceDiscoveryRunStatus = typeof ResourceDiscoveryRunStatus.Type;

export const ResourceDiscoveryErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceDiscoveryErrorCode" }),
);

export type ResourceDiscoveryErrorCode = typeof ResourceDiscoveryErrorCode.Type;

export const ParameterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParameterType" }),
);

export type ParameterType = typeof ParameterType.Type;

export const ScoreSignalName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScoreSignalName" }),
);

export type ScoreSignalName = typeof ScoreSignalName.Type;

export const ScoreSignalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScoreSignalStatus" }),
);

export type ScoreSignalStatus = typeof ScoreSignalStatus.Type;

export const DevOpsAgentVerdict = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DevOpsAgentVerdict" }),
);

export type DevOpsAgentVerdict = typeof DevOpsAgentVerdict.Type;

export const DevOpsAgentConfidence = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DevOpsAgentConfidence" }),
);

export type DevOpsAgentConfidence = typeof DevOpsAgentConfidence.Type;

export const DevOpsAgentInvestigationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "DevOpsAgentInvestigationStatus" }),
);

export type DevOpsAgentInvestigationStatus =
  typeof DevOpsAgentInvestigationStatus.Type;

export const QueryDataPoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    queryCount: Schema_Number.check(Schema_isFinite()),
    attributedResourceCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "QueryDataPoint" }),
);

export type QueryDataPoint = typeof QueryDataPoint.Type;

export const ActorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActorType" }),
);

export type ActorType = typeof ActorType.Type;

export const TopologyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopologyType" }),
);

export type TopologyType = typeof TopologyType.Type;

export const TestSourceOutcome = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestSourceOutcome" }),
);

export type TestSourceOutcome = typeof TestSourceOutcome.Type;

export const EksLabelMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(63),
      schemaPattern_29,
    ),
  )
    .annotate({ format: "password" })
    .check(
      isMaxProperties(20).annotate({
        expected: "a value with at most 20 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(317),
          schemaPattern_30,
        ),
      ).annotate({
        identifier: "EksLabelMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type EksLabelMap = typeof EksLabelMap.Type;

export const ReportGenerationErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReportGenerationErrorCode" }),
);

export type ReportGenerationErrorCode = typeof ReportGenerationErrorCode.Type;

export const PolicyValueSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyValueSource" }),
);

export type PolicyValueSource = typeof PolicyValueSource.Type;

export const FailureModeFindingSeverityDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      openHighFindingCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      openMediumFindingCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      openLowFindingCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "FailureModeFindingSeverityDetails" }),
  );

export type FailureModeFindingSeverityDetails =
  typeof FailureModeFindingSeverityDetails.Type;

export const FailureModeFindingResolutionRateDetails =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resolvedFindingCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalResolutionDays: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      openFindingCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalOpenDays: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "FailureModeFindingResolutionRateDetails" }),
  );

export type FailureModeFindingResolutionRateDetails =
  typeof FailureModeFindingResolutionRateDetails.Type;

export const TestRunSuccessRateDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    totalTestRunCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    passedTestRunCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TestRunSuccessRateDetails" }),
);

export type TestRunSuccessRateDetails = typeof TestRunSuccessRateDetails.Type;

export const PolicyAttachedToServiceMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(31), schemaPattern),
        ),
      ),
      accountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_12,
          ),
        ),
      ),
    }).annotate({ identifier: "PolicyAttachedToServiceMetadata" }),
);

export type PolicyAttachedToServiceMetadata =
  typeof PolicyAttachedToServiceMetadata.Type;

export const PolicyDetachedFromServiceMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(31), schemaPattern),
        ),
      ),
      accountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_12,
          ),
        ),
      ),
    }).annotate({ identifier: "PolicyDetachedFromServiceMetadata" }),
  );

export type PolicyDetachedFromServiceMetadata =
  typeof PolicyDetachedFromServiceMetadata.Type;

export const PolicySharingRevokedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      affectedServiceCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "PolicySharingRevokedMetadata" }),
);

export type PolicySharingRevokedMetadata =
  typeof PolicySharingRevokedMetadata.Type;

export const PolicyDeletedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    affectedServiceCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "PolicyDeletedMetadata" }),
);

export type PolicyDeletedMetadata = typeof PolicyDeletedMetadata.Type;

export const ServiceCreatedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "ServiceCreatedMetadata" }),
);

export type ServiceCreatedMetadata = typeof ServiceCreatedMetadata.Type;

export const ServiceDeletedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "ServiceDeletedMetadata" }),
);

export type ServiceDeletedMetadata = typeof ServiceDeletedMetadata.Type;

export const ServiceSystemAssociatedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      systemName: optionalKey(optionalRestJsonMember(Schema_String)),
      systemArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(31), schemaPattern),
        ),
      ),
    }).annotate({ identifier: "ServiceSystemAssociatedMetadata" }),
);

export type ServiceSystemAssociatedMetadata =
  typeof ServiceSystemAssociatedMetadata.Type;

export const ServiceSystemDisassociatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      systemId: optionalKey(optionalRestJsonMember(Schema_String)),
      systemName: optionalKey(optionalRestJsonMember(Schema_String)),
      systemArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(31), schemaPattern),
        ),
      ),
    }).annotate({ identifier: "ServiceSystemDisassociatedMetadata" }),
  );

export type ServiceSystemDisassociatedMetadata =
  typeof ServiceSystemDisassociatedMetadata.Type;

export const ServiceResourcesAssociatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      resourceTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "ServiceResourcesAssociatedMetadata" }),
  );

export type ServiceResourcesAssociatedMetadata =
  typeof ServiceResourcesAssociatedMetadata.Type;

export const ServiceResourcesDisassociatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      resourceTypes: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "ServiceResourcesDisassociatedMetadata" }),
  );

export type ServiceResourcesDisassociatedMetadata =
  typeof ServiceResourcesDisassociatedMetadata.Type;

export const ServiceWorkflowUpdatedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceFunctionId: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceFunctionName: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ServiceWorkflowUpdatedMetadata" }),
);

export type ServiceWorkflowUpdatedMetadata =
  typeof ServiceWorkflowUpdatedMetadata.Type;

export const ServiceInputSourcesUpdatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "ServiceInputSourcesUpdatedMetadata" }),
  );

export type ServiceInputSourcesUpdatedMetadata =
  typeof ServiceInputSourcesUpdatedMetadata.Type;

export const ServiceFunctionCreatedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceFunctionId: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceFunctionName: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ServiceFunctionCreatedMetadata" }),
);

export type ServiceFunctionCreatedMetadata =
  typeof ServiceFunctionCreatedMetadata.Type;

export const ServiceFunctionUpdatedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceFunctionId: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceFunctionName: optionalKey(optionalRestJsonMember(Schema_String)),
      resourcesAdded: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMinCodePoints(31), schemaPattern)),
        ),
      ),
      resourcesRemoved: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMinCodePoints(31), schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "ServiceFunctionUpdatedMetadata" }),
);

export type ServiceFunctionUpdatedMetadata =
  typeof ServiceFunctionUpdatedMetadata.Type;

export const ServiceFunctionDeletedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceFunctionId: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceFunctionName: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ServiceFunctionDeletedMetadata" }),
);

export type ServiceFunctionDeletedMetadata =
  typeof ServiceFunctionDeletedMetadata.Type;

export const ServiceFunctionResourcesAddedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceFunctionId: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceFunctionName: optionalKey(optionalRestJsonMember(Schema_String)),
      resourcesAdded: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMinCodePoints(31), schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "ServiceFunctionResourcesAddedMetadata" }),
  );

export type ServiceFunctionResourcesAddedMetadata =
  typeof ServiceFunctionResourcesAddedMetadata.Type;

export const ServiceFunctionResourcesRemovedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceFunctionId: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceFunctionName: optionalKey(optionalRestJsonMember(Schema_String)),
      resourcesRemoved: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMinCodePoints(31), schemaPattern)),
        ),
      ),
    }).annotate({ identifier: "ServiceFunctionResourcesRemovedMetadata" }),
  );

export type ServiceFunctionResourcesRemovedMetadata =
  typeof ServiceFunctionResourcesRemovedMetadata.Type;

export const ServiceAchievabilityUpdatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      assessmentId: optionalKey(optionalRestJsonMember(Schema_String)),
      availabilitySlo: optionalKey(optionalRestJsonMember(Schema_String)),
      multiAzRtoRpo: optionalKey(optionalRestJsonMember(Schema_String)),
      multiRegionRtoRpo: optionalKey(optionalRestJsonMember(Schema_String)),
      dataRecoveryTimeBetweenBackups: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "ServiceAchievabilityUpdatedMetadata" }),
  );

export type ServiceAchievabilityUpdatedMetadata =
  typeof ServiceAchievabilityUpdatedMetadata.Type;

export const AssertionCreatedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assertionId: optionalKey(optionalRestJsonMember(Schema_String)),
    assertionName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssertionCreatedMetadata" }),
);

export type AssertionCreatedMetadata = typeof AssertionCreatedMetadata.Type;

export const AssertionUpdatedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assertionId: optionalKey(optionalRestJsonMember(Schema_String)),
    assertionName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssertionUpdatedMetadata" }),
);

export type AssertionUpdatedMetadata = typeof AssertionUpdatedMetadata.Type;

export const AssertionDeletedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assertionId: optionalKey(optionalRestJsonMember(Schema_String)),
    assertionName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssertionDeletedMetadata" }),
);

export type AssertionDeletedMetadata = typeof AssertionDeletedMetadata.Type;

export const SystemCreatedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "SystemCreatedMetadata" }),
);

export type SystemCreatedMetadata = typeof SystemCreatedMetadata.Type;

export const SystemDeletedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "SystemDeletedMetadata" }),
);

export type SystemDeletedMetadata = typeof SystemDeletedMetadata.Type;

export const SystemServiceAssociatedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceName: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(31), schemaPattern),
        ),
      ),
      userJourneys: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "SystemServiceAssociatedMetadata" }),
);

export type SystemServiceAssociatedMetadata =
  typeof SystemServiceAssociatedMetadata.Type;

export const SystemServiceDisassociatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceName: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(31), schemaPattern),
        ),
      ),
      userJourneysAffected: optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      comment: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SystemServiceDisassociatedMetadata" }),
  );

export type SystemServiceDisassociatedMetadata =
  typeof SystemServiceDisassociatedMetadata.Type;

export const SystemPolicyAssociatedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      policyName: optionalKey(optionalRestJsonMember(Schema_String)),
      policyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(31), schemaPattern),
        ),
      ),
    }).annotate({ identifier: "SystemPolicyAssociatedMetadata" }),
);

export type SystemPolicyAssociatedMetadata =
  typeof SystemPolicyAssociatedMetadata.Type;

export const SystemPolicyDisassociatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyName: optionalKey(optionalRestJsonMember(Schema_String)),
      policyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(31), schemaPattern),
        ),
      ),
    }).annotate({ identifier: "SystemPolicyDisassociatedMetadata" }),
  );

export type SystemPolicyDisassociatedMetadata =
  typeof SystemPolicyDisassociatedMetadata.Type;

export const AlarmState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AlarmState" }),
);

export type AlarmState = typeof AlarmState.Type;

export const TestRunSourceEventErrorCode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "TestRunSourceEventErrorCode" }),
);

export type TestRunSourceEventErrorCode =
  typeof TestRunSourceEventErrorCode.Type;

export const EksLabelSelectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EksLabelSelectorOperator" }),
);

export type EksLabelSelectorOperator = typeof EksLabelSelectorOperator.Type;

export const PolicyDisassociationReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyDisassociationReason" }),
);

export type PolicyDisassociationReason = typeof PolicyDisassociationReason.Type;

export const ServiceReference = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceId: optionalKey(optionalRestJsonMember(Schema_String)),
    serviceName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceReference" }),
);

export type ServiceReference = typeof ServiceReference.Type;

export const StringChange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    oldValue: optionalKey(optionalRestJsonMember(Schema_String)),
    newValue: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "StringChange" }),
);

export type StringChange = typeof StringChange.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: optionalKey(optionalRestJsonMember(ValidationExceptionReason)),
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(60),
      schemaPattern_4,
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
    ),
    sharingEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateSystemRequest = typeof CreateSystemRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const System = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    systemArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    systemId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(60),
      schemaPattern_4,
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
    ),
    sharingEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    organizationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(34),
          schemaPattern_18,
        ),
      ),
    ),
    ouId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(16),
          isMaxCodePoints(68),
          schemaPattern_13,
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "System" }),
);

export type System = typeof System.Type;

export const CreateReportRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    reportType: ReportType,
    testRunId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateReportRequest = typeof CreateReportRequest.Type;

export const ListReportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    reportType: optionalKey(optionalRestJsonMember(ReportType)),
    testRunId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListReportsRequest = typeof ListReportsRequest.Type;

export const ImportAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    v1AppArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    policyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    skipManuallyAddedResources: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    associatedSystems: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AssociatedSystem).check(isMaxLength(20)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ImportAppRequest = typeof ImportAppRequest.Type;

export const CreateServiceFunctionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(2),
        isMaxCodePoints(60),
        schemaPattern_6,
      ),
      serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
      ),
      criticality: ServiceFunctionCriticality,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type CreateServiceFunctionRequest =
  typeof CreateServiceFunctionRequest.Type;

export const UpdateServiceFunctionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
      serviceFunctionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_3,
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(2),
            isMaxCodePoints(60),
            schemaPattern_6,
          ),
        ),
      ),
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
      ),
      criticality: optionalKey(
        optionalRestJsonMember(ServiceFunctionCriticality),
      ),
    }),
);

export type UpdateServiceFunctionRequest =
  typeof UpdateServiceFunctionRequest.Type;

export const CreateUserJourneyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      userJourney: UserJourney,
    }),
  );

export type CreateUserJourneyResponseContent =
  typeof CreateUserJourneyResponseContent.Type;

export const GetUserJourneyResponseContent = CreateUserJourneyResponseContent;

export type GetUserJourneyResponseContent =
  typeof GetUserJourneyResponseContent.Type;

export const UpdateUserJourneyResponseContent =
  CreateUserJourneyResponseContent;

export type UpdateUserJourneyResponseContent =
  typeof UpdateUserJourneyResponseContent.Type;

export const StartDependencyInsightsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: DependencyInsightsStatus,
    }),
  );

export type StartDependencyInsightsResponseContent =
  typeof StartDependencyInsightsResponseContent.Type;

export const MultiAzTargets = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rtoInMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(129600).annotate({
            expected: "a value less than or equal to 129600",
          }),
        ),
      ),
    ),
    rpoInMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(129600).annotate({
            expected: "a value less than or equal to 129600",
          }),
        ),
      ),
    ),
    disasterRecoveryApproach: optionalKey(
      optionalRestJsonMember(MultiAzDisasterRecoveryApproach),
    ),
  }).annotate({ identifier: "MultiAzTargets" }),
);

export type MultiAzTargets = typeof MultiAzTargets.Type;

export const ImportPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    v1PolicyArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    availabilitySlo: optionalKey(optionalRestJsonMember(AvailabilitySlo)),
    multiAzDisasterRecoveryApproach: optionalKey(
      optionalRestJsonMember(MultiAzDisasterRecoveryApproach),
    ),
    multiRegionDisasterRecoveryApproach: optionalKey(
      optionalRestJsonMember(MultiRegionDisasterRecoveryApproach),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ImportPolicyRequest = typeof ImportPolicyRequest.Type;

export const MultiRegionTargets = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    rtoInMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(129600).annotate({
            expected: "a value less than or equal to 129600",
          }),
        ),
      ),
    ),
    rpoInMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(129600).annotate({
            expected: "a value less than or equal to 129600",
          }),
        ),
      ),
    ),
    disasterRecoveryApproach: optionalKey(
      optionalRestJsonMember(MultiRegionDisasterRecoveryApproach),
    ),
  }).annotate({ identifier: "MultiRegionTargets" }),
);

export type MultiRegionTargets = typeof MultiRegionTargets.Type;

export const ListAssertionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    source: optionalKey(optionalRestJsonMember(AssertionSource)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListAssertionsRequest = typeof ListAssertionsRequest.Type;

export const Assertion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    assertionId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_10,
    ),
    text: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    source: AssertionSource,
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Assertion" }),
);

export type Assertion = typeof Assertion.Type;

export const ListDependenciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    queryRangeStartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    queryRangeEndTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    queryRangeGranularity: optionalKey(
      optionalRestJsonMember(QueryGranularity),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListDependenciesRequest = typeof ListDependenciesRequest.Type;

export const ListServicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    systemArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    userJourneyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ouId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(16),
          isMaxCodePoints(68),
          schemaPattern_13,
        ),
      ),
    ),
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_12,
        ),
      ),
    ),
    assessmentStatus: optionalKey(optionalRestJsonMember(AssessmentStatus)),
    policyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListServicesRequest = typeof ListServicesRequest.Type;

export const StartFailureModeAssessmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      assessmentId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_10,
          ),
        ),
      ),
      serviceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(31), schemaPattern),
        ),
      ),
      assessmentStatus: optionalKey(optionalRestJsonMember(AssessmentStatus)),
      startedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type StartFailureModeAssessmentResponseContent =
  typeof StartFailureModeAssessmentResponseContent.Type;

export const ListFailureModeAssessmentsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
      assessmentStatuses: optionalKey(
        optionalRestJsonMember(
          Schema_Array(AssessmentStatus).check(isMaxLength(5)),
        ),
      ),
      startedAfter: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endedBefore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      sortBy: optionalKey(optionalRestJsonMember(AssessmentSortField)),
      sortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListFailureModeAssessmentsRequest =
  typeof ListFailureModeAssessmentsRequest.Type;

export const ListFailureModeFindingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
      severity: optionalKey(optionalRestJsonMember(FindingSeverity)),
      failureCategory: optionalKey(optionalRestJsonMember(FailureCategory)),
      status: optionalKey(optionalRestJsonMember(FindingStatus)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListFailureModeFindingsRequest =
  typeof ListFailureModeFindingsRequest.Type;

export const UpdateFailureModeFindingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      findingId: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_10,
      ),
      status: FindingStatus,
      serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
      comment: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
    }),
);

export type UpdateFailureModeFindingRequest =
  typeof UpdateFailureModeFindingRequest.Type;

export const ListInputSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    type: optionalKey(optionalRestJsonMember(InputSourceType)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListInputSourcesRequest = typeof ListInputSourcesRequest.Type;

export const InputSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String,
    type: InputSourceType,
  }).annotate({ identifier: "InputSource" }),
);

export type InputSource = typeof InputSource.Type;

export const ListPolicyEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    eventTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PolicyEventType).check(isMaxLength(4)),
      ),
    ),
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListPolicyEventsRequest = typeof ListPolicyEventsRequest.Type;

export const ListServiceEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    eventTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceEventType)),
    ),
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListServiceEventsRequest = typeof ListServiceEventsRequest.Type;

export const ListSystemEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    systemArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    eventTypes: optionalKey(
      optionalRestJsonMember(Schema_Array(SystemEventType)),
    ),
    startTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListSystemEventsRequest = typeof ListSystemEventsRequest.Type;

export const ListSystemsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    systemSummaries: Schema_Array(SystemSummary),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListSystemsResponseContent = typeof ListSystemsResponseContent.Type;

export const ListTestRunSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testRunId: Schema_String.check(isMinLength(1)),
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    type: optionalKey(optionalRestJsonMember(TestRunSourceType)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListTestRunSourcesRequest = typeof ListTestRunSourcesRequest.Type;

export const ListTestSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testId: Schema_String.check(isMinLength(1)),
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    type: optionalKey(optionalRestJsonMember(TestSourceType)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListTestSourcesRequest = typeof ListTestSourcesRequest.Type;

export const ListTestTemplateVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      testTemplateVersions: Schema_Array(TestTemplateVersionSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListTestTemplateVersionsResponseContent =
  typeof ListTestTemplateVersionsResponseContent.Type;

export const ListTestTemplatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(optionalRestJsonMember(TestTemplateSource)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListTestTemplatesRequest = typeof ListTestTemplatesRequest.Type;

export const TestTemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testTemplateArn: Schema_String.check(isMinCodePoints(31), schemaPattern_7),
    name: Schema_String,
    description: Schema_String,
    testBoundary: optionalKey(optionalRestJsonMember(TestTemplateTestBoundary)),
    latestVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    source: optionalKey(optionalRestJsonMember(TestTemplateSource)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    sharingEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    organizationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(34),
          schemaPattern_18,
        ),
      ),
    ),
  }).annotate({ identifier: "TestTemplateSummary" }),
);

export type TestTemplateSummary = typeof TestTemplateSummary.Type;

export const ListTestsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    tests: Schema_Array(TestSummary),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListTestsResponseContent = typeof ListTestsResponseContent.Type;

export const ListUserJourneysResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      userJourneySummaries: Schema_Array(UserJourneySummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListUserJourneysResponseContent =
  typeof ListUserJourneysResponseContent.Type;

export const FailureModeFindingSeveritySignal =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(optionalRestJsonMember(EnablementStatus)),
      weight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "FailureModeFindingSeveritySignal" }),
  );

export type FailureModeFindingSeveritySignal =
  typeof FailureModeFindingSeveritySignal.Type;

export const FailureModeFindingResolutionRateSignal =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(optionalRestJsonMember(EnablementStatus)),
      weight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      resolutionTargetDays: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(90).annotate({
              expected: "a value less than or equal to 90",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "FailureModeFindingResolutionRateSignal" }),
  );

export type FailureModeFindingResolutionRateSignal =
  typeof FailureModeFindingResolutionRateSignal.Type;

export const PolicyAchievabilitySignal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(EnablementStatus)),
    weight: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "PolicyAchievabilitySignal" }),
);

export type PolicyAchievabilitySignal = typeof PolicyAchievabilitySignal.Type;

export const FailureModeAssessmentRecencySignal =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: optionalKey(optionalRestJsonMember(EnablementStatus)),
      weight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      stalenessThresholdDays: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(90).annotate({
              expected: "a value less than or equal to 90",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "FailureModeAssessmentRecencySignal" }),
  );

export type FailureModeAssessmentRecencySignal =
  typeof FailureModeAssessmentRecencySignal.Type;

export const TestRunSuccessRateSignal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(EnablementStatus)),
    weight: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "TestRunSuccessRateSignal" }),
);

export type TestRunSuccessRateSignal = typeof TestRunSuccessRateSignal.Type;

export const StartTestRunResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      testRunId: Schema_String.check(isMinLength(1)),
      status: TestRunStatus,
      experimentArns: Schema_Array(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    }),
);

export type StartTestRunResponseContent =
  typeof StartTestRunResponseContent.Type;

export const StopTestRunResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testRunId: Schema_String.check(isMinLength(1)),
    status: TestRunStatus,
  }),
);

export type StopTestRunResponseContent = typeof StopTestRunResponseContent.Type;

export const UpdateDependencyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    dependencyId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_10,
    ),
    criticality: optionalKey(optionalRestJsonMember(DependencyCriticality)),
    comment: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateDependencyRequest = typeof UpdateDependencyRequest.Type;

export const UpdateDependencyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      dependencyId: Schema_String.check(
        isMinCodePoints(36),
        isMaxCodePoints(36),
        schemaPattern_10,
      ),
      dependencyName: Schema_String,
      location: Schema_String,
      criticality: DependencyCriticality,
      comment: optionalKey(optionalRestJsonMember(Schema_String)),
      provider: optionalKey(optionalRestJsonMember(Schema_String)),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type UpdateDependencyResponseContent =
  typeof UpdateDependencyResponseContent.Type;

export const PermissionModel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    invokerRoleName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(576),
      schemaPattern_8,
    ),
    crossAccountRoles: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CrossAccountRole).check(isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "PermissionModel" }),
);

export type PermissionModel = typeof PermissionModel.Type;

export const ServiceFunction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    serviceFunctionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(60),
      schemaPattern_6,
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
    ),
    criticality: ServiceFunctionCriticality,
    resourceCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    source: optionalKey(optionalRestJsonMember(ServiceFunctionSource)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ServiceFunction" }),
);

export type ServiceFunction = typeof ServiceFunction.Type;

export const StopCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: StopConditionSource,
    value: Schema_String,
  }).annotate({ identifier: "StopCondition" }),
);

export type StopCondition = typeof StopCondition.Type;

export const TestTemplateActionInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    actionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    parameters: optionalKey(
      optionalRestJsonMember(TestTemplateActionParameters),
    ),
    startAfter: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ).check(isMaxLength(9)),
      ),
    ),
  }).annotate({ identifier: "TestTemplateActionInput" }),
);

export type TestTemplateActionInput = typeof TestTemplateActionInput.Type;

export const TestAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionId: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_String,
    actionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    parameters: optionalKey(
      optionalRestJsonMember(TestTemplateActionParameters),
    ),
    startAfter: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ).check(isMaxLength(9)),
      ),
    ),
  }).annotate({ identifier: "TestAction" }),
);

export type TestAction = typeof TestAction.Type;

export const TestSourceInput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        successCriteriaAlarm: SuccessCriteriaAlarmInput,
      }).annotate({ title: "successCriteriaAlarm" }),
      Struct({
        observabilityAlarm: ObservabilityAlarmInput,
      }).annotate({ title: "observabilityAlarm" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TestSourceInput" }),
);

export type TestSourceInput = typeof TestSourceInput.Type;

export const DependencyInsight = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    category: InsightsCategory,
    description: Schema_String.check(isMaxCodePoints(1024)),
  }).annotate({ identifier: "DependencyInsight" }),
);

export type DependencyInsight = typeof DependencyInsight.Type;

export const FindingSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    findingId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_10,
        ),
      ),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
    ),
    failureCategory: optionalKey(optionalRestJsonMember(FailureCategory)),
    severity: optionalKey(optionalRestJsonMember(FindingSeverity)),
    status: optionalKey(optionalRestJsonMember(FindingStatus)),
    policyComponent: optionalKey(optionalRestJsonMember(PolicyComponent)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    investigationDeepLink: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FindingSummary" }),
);

export type FindingSummary = typeof FindingSummary.Type;

export const Finding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    findingId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_10,
        ),
      ),
    ),
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
    ),
    failureCategory: optionalKey(optionalRestJsonMember(FailureCategory)),
    status: optionalKey(optionalRestJsonMember(FindingStatus)),
    reasoning: optionalKey(optionalRestJsonMember(Schema_String)),
    comment: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
    ),
    severity: optionalKey(optionalRestJsonMember(FindingSeverity)),
    serviceFunctions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ).check(isMaxLength(20)),
      ),
    ),
    policyComponent: optionalKey(optionalRestJsonMember(PolicyComponent)),
    infrastructureAndCodeRecommendations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(InfrastructureAndCodeRecommendation).check(isMaxLength(5)),
      ),
    ),
    observabilityRecommendations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ObservabilityRecommendation).check(isMaxLength(5)),
      ),
    ),
    testingRecommendations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TestingRecommendation).check(isMaxLength(5)),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    investigationDeepLink: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Finding" }),
);

export type Finding = typeof Finding.Type;

export const ResilienceScoreSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    score: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    band: optionalKey(optionalRestJsonMember(ScoreBand)),
  }).annotate({ identifier: "ResilienceScoreSummary" }),
);

export type ResilienceScoreSummary = typeof ResilienceScoreSummary.Type;

export const TestRunSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testRunId: Schema_String.check(isMinLength(1)),
    status: TestRunStatus,
    startedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    testTemplateArn: Schema_String.check(isMinCodePoints(31), schemaPattern_7),
    testTemplateVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    serviceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    reasonCode: optionalKey(optionalRestJsonMember(TestRunReasonCode)),
    accountTargeting: optionalKey(optionalRestJsonMember(AccountTargeting)),
  }).annotate({ identifier: "TestRunSummary" }),
);

export type TestRunSummary = typeof TestRunSummary.Type;

export const ResolvedTargetResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceType: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    targetName: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    targetInformation: ResolvedTargetInformation,
  }).annotate({ identifier: "ResolvedTargetResource" }),
);

export type ResolvedTargetResource = typeof ResolvedTargetResource.Type;

export const ServiceScoreEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_10,
    ),
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    eventType: ServiceScoreEventType,
    oldScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    newScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    band: optionalKey(optionalRestJsonMember(ScoreBand)),
    eventDetails: optionalKey(optionalRestJsonMember(ServiceScoreEventDetails)),
  }).annotate({ identifier: "ServiceScoreEvent" }),
);

export type ServiceScoreEvent = typeof ServiceScoreEvent.Type;

export const DevOpsAgentConfigurationView = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      agentSpaceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
      agentSpaceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_25,
          ),
        ),
      ),
      region: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_26,
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(DevOpsAgentConnectionStatus)),
      operatorAppUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      connectedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      statusReason: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "DevOpsAgentConfigurationView" }),
);

export type DevOpsAgentConfigurationView =
  typeof DevOpsAgentConfigurationView.Type;

export const TestRunDependencySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dependencyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_10,
        ),
      ),
    ),
    dependencyName: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    dnsName: Schema_String.check(isMinLength(1), isMaxCodePoints(253)),
    criticality: DependencyCriticality,
    source: TestRunDependencySource,
    location: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    sourceRegions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(6), schemaPattern_5),
        ).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    provider: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "TestRunDependencySummary" }),
);

export type TestRunDependencySummary = typeof TestRunDependencySummary.Type;

export const TestRunEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    eventType: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    message: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    attributes: optionalKey(optionalRestJsonMember(TestRunEventAttributes)),
  }).annotate({ identifier: "TestRunEvent" }),
);

export type TestRunEvent = typeof TestRunEvent.Type;

export const TestSourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        successCriteriaAlarm: SuccessCriteriaAlarmSummary,
      }).annotate({ title: "successCriteriaAlarm" }),
      Struct({
        observabilityAlarm: ObservabilityAlarmSummary,
      }).annotate({ title: "observabilityAlarm" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TestSourceSummary" }),
);

export type TestSourceSummary = typeof TestSourceSummary.Type;

export const ReportOutputConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        s3: S3ReportOutputConfiguration,
      }).annotate({ title: "s3" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ReportOutputConfiguration" }),
);

export type ReportOutputConfiguration = typeof ReportOutputConfiguration.Type;

export const DependencyDiscoveryConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: DependencyDiscoveryStatus,
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    eligibleResourceCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "DependencyDiscoveryConfig" }),
);

export type DependencyDiscoveryConfig = typeof DependencyDiscoveryConfig.Type;

export const Achievability = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availabilitySlo: optionalKey(optionalRestJsonMember(AchievabilityStatus)),
    multiAzRtoRpo: optionalKey(optionalRestJsonMember(AchievabilityStatus)),
    multiRegionRtoRpo: optionalKey(optionalRestJsonMember(AchievabilityStatus)),
    dataRecoveryTimeBetweenBackups: optionalKey(
      optionalRestJsonMember(AchievabilityStatus),
    ),
  }).annotate({ identifier: "Achievability" }),
);

export type Achievability = typeof Achievability.Type;

export const AssessmentCost = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    amount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    currency: optionalKey(optionalRestJsonMember(CostCurrency)),
  }).annotate({ identifier: "AssessmentCost" }),
);

export type AssessmentCost = typeof AssessmentCost.Type;

export const ResourceDiscoveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: optionalKey(optionalRestJsonMember(ResourceDiscoveryRunStatus)),
    lastRunAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    errorCode: optionalKey(optionalRestJsonMember(ResourceDiscoveryErrorCode)),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ResourceDiscoveryStatus" }),
);

export type ResourceDiscoveryStatus = typeof ResourceDiscoveryStatus.Type;

export const TestTemplateParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    type: ParameterType,
    required: Schema_Boolean,
    defaultValue: optionalKey(optionalRestJsonMember(Schema_String)),
    maxValues: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TestTemplateParameter" }),
);

export type TestTemplateParameter = typeof TestTemplateParameter.Type;

export const DevOpsAgentInvestigation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    verdict: optionalKey(optionalRestJsonMember(DevOpsAgentVerdict)),
    confidence: optionalKey(optionalRestJsonMember(DevOpsAgentConfidence)),
    deepLink: optionalKey(optionalRestJsonMember(Schema_String)),
    status: optionalKey(optionalRestJsonMember(DevOpsAgentInvestigationStatus)),
    summary: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DevOpsAgentInvestigation" }),
);

export type DevOpsAgentInvestigation = typeof DevOpsAgentInvestigation.Type;

export const QueryRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    granularity: QueryGranularity,
    dataPoints: Schema_Array(QueryDataPoint).check(
      isMinLength(7),
      isMaxLength(24),
    ),
  }).annotate({ identifier: "QueryRange" }),
);

export type QueryRange = typeof QueryRange.Type;

export const EventActor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: ActorType,
    principalId: Schema_String,
    accountId: optionalKey(optionalRestJsonMember(Schema_String)),
    userName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EventActor" }),
);

export type EventActor = typeof EventActor.Type;

export const EdgePropertySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    topologyType: optionalKey(optionalRestJsonMember(TopologyType)),
    label: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EdgePropertySummary" }),
);

export type EdgePropertySummary = typeof EdgePropertySummary.Type;

export const TestRunSuccessCriteriaAlarmSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      alarmArn: Schema_String.check(
        isMinCodePoints(31),
        isMaxCodePoints(1024),
        schemaPattern_27,
      ),
      alarmName: Schema_String,
      region: Schema_String,
      accountId: Schema_String,
      outcome: optionalKey(optionalRestJsonMember(TestSourceOutcome)),
      outcomeReason: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "TestRunSuccessCriteriaAlarmSummary" }),
  );

export type TestRunSuccessCriteriaAlarmSummary =
  typeof TestRunSuccessCriteriaAlarmSummary.Type;

export const FailedReportOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorCode: ReportGenerationErrorCode,
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FailedReportOutput" }),
);

export type FailedReportOutput = typeof FailedReportOutput.Type;

export const SloSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    policyName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(60),
          schemaPattern_4,
        ),
      ),
    ),
    source: optionalKey(optionalRestJsonMember(PolicyValueSource)),
  }).annotate({ identifier: "SloSource" }),
);

export type SloSource = typeof SloSource.Type;

export const TargetSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    policyName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(60),
          schemaPattern_4,
        ),
      ),
    ),
    source: optionalKey(optionalRestJsonMember(PolicyValueSource)),
  }).annotate({ identifier: "TargetSource" }),
);

export type TargetSource = typeof TargetSource.Type;

export const DisasterRecoverySource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: optionalKey(optionalRestJsonMember(Schema_String)),
    policyName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(60),
          schemaPattern_4,
        ),
      ),
    ),
    source: optionalKey(optionalRestJsonMember(PolicyValueSource)),
  }).annotate({ identifier: "DisasterRecoverySource" }),
);

export type DisasterRecoverySource = typeof DisasterRecoverySource.Type;

export const ServicePolicyAssociatedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      policyName: optionalKey(optionalRestJsonMember(Schema_String)),
      policyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(31), schemaPattern),
        ),
      ),
      policyOwnerAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
      policySource: optionalKey(optionalRestJsonMember(PolicyValueSource)),
    }).annotate({ identifier: "ServicePolicyAssociatedMetadata" }),
);

export type ServicePolicyAssociatedMetadata =
  typeof ServicePolicyAssociatedMetadata.Type;

export const ScoreSignalDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        failureModeFindingSeverity: FailureModeFindingSeverityDetails,
      }).annotate({ title: "failureModeFindingSeverity" }),
      Struct({
        failureModeFindingResolutionRate:
          FailureModeFindingResolutionRateDetails,
      }).annotate({ title: "failureModeFindingResolutionRate" }),
      Struct({
        testRunSuccessRate: TestRunSuccessRateDetails,
      }).annotate({ title: "testRunSuccessRate" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ScoreSignalDetails" }),
);

export type ScoreSignalDetails = typeof ScoreSignalDetails.Type;

export const PolicyEventMetadata = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        policyAttachedToService: PolicyAttachedToServiceMetadata,
      }).annotate({ title: "policyAttachedToService" }),
      Struct({
        policyDetachedFromService: PolicyDetachedFromServiceMetadata,
      }).annotate({ title: "policyDetachedFromService" }),
      Struct({
        policySharingRevoked: PolicySharingRevokedMetadata,
      }).annotate({ title: "policySharingRevoked" }),
      Struct({
        policyDeleted: PolicyDeletedMetadata,
      }).annotate({ title: "policyDeleted" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PolicyEventMetadata" }),
);

export type PolicyEventMetadata = typeof PolicyEventMetadata.Type;

export const AlarmStateChangeDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    state: AlarmState,
    previousState: optionalKey(optionalRestJsonMember(AlarmState)),
    reason: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1023))),
    ),
  }).annotate({ identifier: "AlarmStateChangeDetail" }),
);

export type AlarmStateChangeDetail = typeof AlarmStateChangeDetail.Type;

export const TestRunSourceEventError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    errorCode: TestRunSourceEventErrorCode,
    errorMessage: Schema_String.check(isMaxCodePoints(2048)),
  }).annotate({ identifier: "TestRunSourceEventError" }),
);

export type TestRunSourceEventError = typeof TestRunSourceEventError.Type;

export const EksLabelSelectorRequirement = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      key: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(317),
        schemaPattern_30,
      ),
      operator: EksLabelSelectorOperator,
      values: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(0),
              isMaxCodePoints(63),
              schemaPattern_29,
            ),
          ).check(isMaxLength(20)),
        ),
      ),
    }).annotate({ identifier: "EksLabelSelectorRequirement" }),
);

export type EksLabelSelectorRequirement =
  typeof EksLabelSelectorRequirement.Type;

export const ServicePolicyDisassociatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyName: optionalKey(optionalRestJsonMember(Schema_String)),
      policyArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(31), schemaPattern),
        ),
      ),
      policyOwnerAccountId: optionalKey(optionalRestJsonMember(Schema_String)),
      policySource: optionalKey(optionalRestJsonMember(PolicyValueSource)),
      reason: optionalKey(optionalRestJsonMember(PolicyDisassociationReason)),
    }).annotate({ identifier: "ServicePolicyDisassociatedMetadata" }),
  );

export type ServicePolicyDisassociatedMetadata =
  typeof ServicePolicyDisassociatedMetadata.Type;

export const SystemUserJourneyCreatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      userJourneyName: optionalKey(optionalRestJsonMember(Schema_String)),
      associatedServices: optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceReference)),
      ),
    }).annotate({ identifier: "SystemUserJourneyCreatedMetadata" }),
  );

export type SystemUserJourneyCreatedMetadata =
  typeof SystemUserJourneyCreatedMetadata.Type;

export const SystemUserJourneyDeletedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      userJourneyName: optionalKey(optionalRestJsonMember(Schema_String)),
      associatedServicesAtDeletion: optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceReference)),
      ),
    }).annotate({ identifier: "SystemUserJourneyDeletedMetadata" }),
  );

export type SystemUserJourneyDeletedMetadata =
  typeof SystemUserJourneyDeletedMetadata.Type;

export const ServiceReferenceChanges = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    added: optionalKey(optionalRestJsonMember(Schema_Array(ServiceReference))),
    removed: optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceReference)),
    ),
  }).annotate({ identifier: "ServiceReferenceChanges" }),
);

export type ServiceReferenceChanges = typeof ServiceReferenceChanges.Type;

export const CreateSystemResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      system: System,
    }),
);

export type CreateSystemResponseContent =
  typeof CreateSystemResponseContent.Type;

export const GetSystemResponseContent = CreateSystemResponseContent;

export type GetSystemResponseContent = typeof GetSystemResponseContent.Type;

export const UpdateSystemResponseContent = CreateSystemResponseContent;

export type UpdateSystemResponseContent =
  typeof UpdateSystemResponseContent.Type;

export const CreatePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(60),
      schemaPattern_4,
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(615))),
    ),
    availabilitySlo: optionalKey(optionalRestJsonMember(AvailabilitySlo)),
    multiAz: optionalKey(optionalRestJsonMember(MultiAzTargets)),
    multiRegion: optionalKey(optionalRestJsonMember(MultiRegionTargets)),
    dataRecovery: optionalKey(optionalRestJsonMember(DataRecoveryTargets)),
    sharingEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreatePolicyRequest = typeof CreatePolicyRequest.Type;

export const UpdatePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(615))),
    ),
    availabilitySlo: optionalKey(optionalRestJsonMember(AvailabilitySlo)),
    multiAz: optionalKey(optionalRestJsonMember(MultiAzTargets)),
    multiRegion: optionalKey(optionalRestJsonMember(MultiRegionTargets)),
    dataRecovery: optionalKey(optionalRestJsonMember(DataRecoveryTargets)),
    sharingEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdatePolicyRequest = typeof UpdatePolicyRequest.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(60),
      schemaPattern_4,
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(615))),
    ),
    availabilitySlo: optionalKey(optionalRestJsonMember(AvailabilitySlo)),
    multiAz: optionalKey(optionalRestJsonMember(MultiAzTargets)),
    multiRegion: optionalKey(optionalRestJsonMember(MultiRegionTargets)),
    dataRecovery: optionalKey(optionalRestJsonMember(DataRecoveryTargets)),
    sharingEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    organizationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(34),
          schemaPattern_18,
        ),
      ),
    ),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    associatedServiceCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Policy" }),
);

export type Policy = typeof Policy.Type;

export const PolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(60),
      schemaPattern_4,
    ),
    availabilitySlo: optionalKey(optionalRestJsonMember(AvailabilitySlo)),
    multiAz: optionalKey(optionalRestJsonMember(MultiAzTargets)),
    multiRegion: optionalKey(optionalRestJsonMember(MultiRegionTargets)),
    dataRecovery: optionalKey(optionalRestJsonMember(DataRecoveryTargets)),
    sharingEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    organizationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(34),
          schemaPattern_18,
        ),
      ),
    ),
    associatedServiceCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PolicySummary" }),
);

export type PolicySummary = typeof PolicySummary.Type;

export const TestRunPolicySnapshot = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    policyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(60),
          schemaPattern_4,
        ),
      ),
    ),
    availabilitySlo: optionalKey(optionalRestJsonMember(AvailabilitySlo)),
    multiAz: optionalKey(optionalRestJsonMember(MultiAzTargets)),
    multiRegion: optionalKey(optionalRestJsonMember(MultiRegionTargets)),
    dataRecovery: optionalKey(optionalRestJsonMember(DataRecoveryTargets)),
  }).annotate({ identifier: "TestRunPolicySnapshot" }),
);

export type TestRunPolicySnapshot = typeof TestRunPolicySnapshot.Type;

export const CreateAssertionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assertion: Assertion,
    }),
);

export type CreateAssertionResponseContent =
  typeof CreateAssertionResponseContent.Type;

export const ListAssertionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      assertions: Schema_Array(Assertion),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListAssertionsResponseContent =
  typeof ListAssertionsResponseContent.Type;

export const UpdateAssertionResponseContent = CreateAssertionResponseContent;

export type UpdateAssertionResponseContent =
  typeof UpdateAssertionResponseContent.Type;

export const ServiceResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceIdentifier: Schema_String,
    inputSource: optionalKey(optionalRestJsonMember(InputSource)),
    resource: Resource,
  }).annotate({ identifier: "ServiceResource" }),
);

export type ServiceResource = typeof ServiceResource.Type;

export const ListTestTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      testTemplates: Schema_Array(TestTemplateSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListTestTemplatesResponseContent =
  typeof ListTestTemplatesResponseContent.Type;

export const FailureModeAssessmentSignals = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      failureModeFindingSeverity: optionalKey(
        optionalRestJsonMember(FailureModeFindingSeveritySignal),
      ),
      failureModeFindingResolutionRate: optionalKey(
        optionalRestJsonMember(FailureModeFindingResolutionRateSignal),
      ),
      policyAchievability: optionalKey(
        optionalRestJsonMember(PolicyAchievabilitySignal),
      ),
      failureModeAssessmentRecency: optionalKey(
        optionalRestJsonMember(FailureModeAssessmentRecencySignal),
      ),
    }).annotate({ identifier: "FailureModeAssessmentSignals" }),
);

export type FailureModeAssessmentSignals =
  typeof FailureModeAssessmentSignals.Type;

export const ResilienceTestingSignals = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testRunSuccessRate: optionalKey(
      optionalRestJsonMember(TestRunSuccessRateSignal),
    ),
  }).annotate({ identifier: "ResilienceTestingSignals" }),
);

export type ResilienceTestingSignals = typeof ResilienceTestingSignals.Type;

export const CreateServiceFunctionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceFunction: ServiceFunction,
    }),
  );

export type CreateServiceFunctionResponseContent =
  typeof CreateServiceFunctionResponseContent.Type;

export const ListServiceFunctionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceFunctions: Schema_Array(ServiceFunction),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListServiceFunctionsResponseContent =
  typeof ListServiceFunctionsResponseContent.Type;

export const UpdateServiceFunctionResponseContent =
  CreateServiceFunctionResponseContent;

export type UpdateServiceFunctionResponseContent =
  typeof UpdateServiceFunctionResponseContent.Type;

export const CreateTestRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    testTemplateArn: Schema_String.check(isMinCodePoints(31), schemaPattern_7),
    loggingConfiguration: optionalKey(
      optionalRestJsonMember(LoggingConfiguration),
    ),
    stopConditions: optionalKey(
      optionalRestJsonMember(Schema_Array(StopCondition)),
    ),
    roleName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(576),
          schemaPattern_8,
        ),
      ),
    ),
    parameters: optionalKey(optionalRestJsonMember(TestParameters)),
    testTemplateVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }),
);

export type CreateTestRequest = typeof CreateTestRequest.Type;

export const UpdateTestRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testId: Schema_String.check(isMinLength(1)),
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    loggingConfiguration: optionalKey(
      optionalRestJsonMember(LoggingConfiguration),
    ),
    stopConditions: optionalKey(
      optionalRestJsonMember(Schema_Array(StopCondition)),
    ),
    roleName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(576),
          schemaPattern_8,
        ),
      ),
    ),
    parameters: optionalKey(optionalRestJsonMember(TestParameters)),
    testTemplateVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
  }),
);

export type UpdateTestRequest = typeof UpdateTestRequest.Type;

export const CreateTestTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(60),
      schemaPattern_4,
    ),
    description: Schema_String.check(isMaxCodePoints(500)),
    testBoundary: TestTemplateTestBoundary,
    evaluationCriteria: TestTemplateEvaluationCriteria,
    actions: Schema_Array(TestTemplateActionInput).check(isMaxLength(10)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    sharingEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateTestTemplateRequest = typeof CreateTestTemplateRequest.Type;

export const CreateTestTemplateVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      testTemplateArn: Schema_String.check(
        isMinCodePoints(31),
        schemaPattern_7,
      ),
      evaluationCriteria: optionalKey(
        optionalRestJsonMember(TestTemplateEvaluationCriteria),
      ),
      actions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TestTemplateActionInput).check(isMaxLength(10)),
        ),
      ),
      versionDescription: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(500))),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateTestTemplateVersionRequest =
  typeof CreateTestTemplateVersionRequest.Type;

export const Test = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testId: Schema_String.check(isMinLength(1)),
    testTemplateArn: Schema_String.check(isMinCodePoints(31), schemaPattern_7),
    testTemplateVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    name: Schema_String,
    actions: optionalKey(optionalRestJsonMember(Schema_Array(TestAction))),
    loggingConfiguration: optionalKey(
      optionalRestJsonMember(LoggingConfiguration),
    ),
    stopConditions: optionalKey(
      optionalRestJsonMember(Schema_Array(StopCondition)),
    ),
    roleName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(576),
          schemaPattern_8,
        ),
      ),
    ),
    parameters: optionalKey(optionalRestJsonMember(TestParameters)),
    evaluationCriteria: optionalKey(
      optionalRestJsonMember(TestEvaluationCriteria),
    ),
    testBoundary: optionalKey(optionalRestJsonMember(TestBoundary)),
    maxDurationInMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    totalTestRuns: Schema_Number.check(Schema_isFinite()),
    successfulTestRuns: Schema_Number.check(Schema_isFinite()),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Test" }),
);

export type Test = typeof Test.Type;

export const DeleteTestSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testId: Schema_String.check(isMinLength(1)),
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    testSources: Schema_Array(TestSourceInput).check(
      isMinLength(1),
      isMaxLength(5),
    ),
  }),
);

export type DeleteTestSourcesRequest = typeof DeleteTestSourcesRequest.Type;

export const PutTestSourcesRequest = DeleteTestSourcesRequest;

export type PutTestSourcesRequest = typeof PutTestSourcesRequest.Type;

export const GetDependencyInsightsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      overview: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(4096))),
      ),
      insights: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DependencyInsight).check(isMaxLength(5)),
        ),
      ),
      status: DependencyInsightsStatus,
      createdAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      errorCode: optionalKey(
        optionalRestJsonMember(DependencyInsightsErrorCode),
      ),
      errorMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1024))),
      ),
    }),
  );

export type GetDependencyInsightsResponseContent =
  typeof GetDependencyInsightsResponseContent.Type;

export const ListFailureModeFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      findingsSummary: Schema_Array(FindingSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListFailureModeFindingsResponseContent =
  typeof ListFailureModeFindingsResponseContent.Type;

export const GetFailureModeFindingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      finding: optionalKey(optionalRestJsonMember(Finding)),
    }),
  );

export type GetFailureModeFindingResponseContent =
  typeof GetFailureModeFindingResponseContent.Type;

export const UpdateFailureModeFindingResponseContent =
  GetFailureModeFindingResponseContent;

export type UpdateFailureModeFindingResponseContent =
  typeof UpdateFailureModeFindingResponseContent.Type;

export const ListTestRunsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      testRuns: Schema_Array(TestRunSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListTestRunsResponseContent =
  typeof ListTestRunsResponseContent.Type;

export const ListResolvedTestRunTargetResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resolvedTargetResources: Schema_Array(ResolvedTargetResource).check(
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListResolvedTestRunTargetResourcesResponseContent =
  typeof ListResolvedTestRunTargetResourcesResponseContent.Type;

export const ListServiceScoreEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      events: Schema_Array(ServiceScoreEvent),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListServiceScoreEventsResponseContent =
  typeof ListServiceScoreEventsResponseContent.Type;

export const ListTestRunDependenciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      dependencies: Schema_Array(TestRunDependencySummary).check(
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListTestRunDependenciesResponseContent =
  typeof ListTestRunDependenciesResponseContent.Type;

export const ListTestRunEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      events: Schema_Array(TestRunEvent).check(isMaxLength(100)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListTestRunEventsResponseContent =
  typeof ListTestRunEventsResponseContent.Type;

export const ListTestSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      testSources: Schema_Array(TestSourceSummary).check(isMaxLength(25)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListTestSourcesResponseContent =
  typeof ListTestSourcesResponseContent.Type;

export const ServiceReportConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reportOutputs: Schema_Array(ReportOutputConfiguration).check(
      isMinLength(1),
      isMaxLength(1),
    ),
  }).annotate({ identifier: "ServiceReportConfiguration" }),
);

export type ServiceReportConfiguration = typeof ServiceReportConfiguration.Type;

export const TestRunReportConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reportOutput: Schema_Array(ReportOutputConfiguration).check(
      isMinLength(1),
      isMaxLength(1),
    ),
  }).annotate({ identifier: "TestRunReportConfiguration" }),
);

export type TestRunReportConfiguration = typeof TestRunReportConfiguration.Type;

export const ServiceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(60),
      schemaPattern_4,
    ),
    associatedSystems: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AssociatedSystem).check(isMaxLength(20)),
      ),
    ),
    regions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(6), schemaPattern_5),
        ).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    policyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    assessmentStatus: optionalKey(optionalRestJsonMember(AssessmentStatus)),
    devOpsAgentStatus: optionalKey(
      optionalRestJsonMember(DevOpsAgentConnectionStatus),
    ),
    devOpsAgentSpaceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_19,
        ),
      ),
    ),
    openFindingsCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    resolvedFindingsCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    dependencyDiscovery: optionalKey(
      optionalRestJsonMember(DependencyDiscoveryConfig),
    ),
    achievability: optionalKey(optionalRestJsonMember(Achievability)),
    organizationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(34),
          schemaPattern_18,
        ),
      ),
    ),
    ouId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(16),
          isMaxCodePoints(68),
          schemaPattern_13,
        ),
      ),
    ),
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_12,
        ),
      ),
    ),
    resilienceScore: optionalKey(
      optionalRestJsonMember(ResilienceScoreSummary),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ServiceSummary" }),
);

export type ServiceSummary = typeof ServiceSummary.Type;

export const AssessmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    assessmentId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_10,
    ),
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    assessmentStatus: optionalKey(optionalRestJsonMember(AssessmentStatus)),
    assessmentStep: optionalKey(optionalRestJsonMember(AssessmentStep)),
    totalFindings: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    startedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    errorCode: optionalKey(optionalRestJsonMember(AssessmentErrorCode)),
    assessmentCost: optionalKey(optionalRestJsonMember(AssessmentCost)),
    billableAssessmentUnitCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    achievability: optionalKey(optionalRestJsonMember(Achievability)),
  }).annotate({ identifier: "AssessmentSummary" }),
);

export type AssessmentSummary = typeof AssessmentSummary.Type;

export const TestTemplate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testTemplateArn: Schema_String.check(isMinCodePoints(31), schemaPattern_7),
    name: Schema_String,
    testBoundary: optionalKey(optionalRestJsonMember(TestTemplateTestBoundary)),
    evaluationCriteria: optionalKey(
      optionalRestJsonMember(TestTemplateEvaluationCriteria),
    ),
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    versionDescription: optionalKey(optionalRestJsonMember(Schema_String)),
    parameters: optionalKey(
      optionalRestJsonMember(Schema_Array(TestTemplateParameter)),
    ),
    actions: optionalKey(optionalRestJsonMember(Schema_Array(TestAction))),
    maxDurationInMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    version: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    versionCreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    sharingEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    organizationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(34),
          schemaPattern_18,
        ),
      ),
    ),
  }).annotate({ identifier: "TestTemplate" }),
);

export type TestTemplate = typeof TestTemplate.Type;

export const DependencySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dependencyId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_10,
    ),
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    dependencyName: Schema_String,
    dnsName: Schema_String,
    location: Schema_String,
    lastDetectedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    sourceRegions: Schema_Array(
      Schema_String.check(isMinCodePoints(6), schemaPattern_5),
    ).check(isMinLength(1), isMaxLength(5)),
    provider: optionalKey(optionalRestJsonMember(Schema_String)),
    queryRange: QueryRange,
    criticality: DependencyCriticality,
    comment: optionalKey(optionalRestJsonMember(Schema_String)),
    topAttributedResources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AttributedResource).check(isMinLength(0), isMaxLength(3)),
      ),
    ),
    attributedResourceCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "DependencySummary" }),
);

export type DependencySummary = typeof DependencySummary.Type;

export const ServiceTopologyEdgeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceResourceIdentifier: Schema_String,
    destinationResourceIdentifier: Schema_String,
    sourceRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(6), schemaPattern_5),
      ),
    ),
    destinationRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(6), schemaPattern_5),
      ),
    ),
    sourceAccount: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_22,
        ),
      ),
    ),
    destinationAccount: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_22,
        ),
      ),
    ),
    properties: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EdgePropertySummary).check(isMaxLength(3)),
      ),
    ),
  }).annotate({ identifier: "ServiceTopologyEdgeSummary" }),
);

export type ServiceTopologyEdgeSummary = typeof ServiceTopologyEdgeSummary.Type;

export const TestRunSourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        successCriteriaAlarm: TestRunSuccessCriteriaAlarmSummary,
      }).annotate({ title: "successCriteriaAlarm" }),
      Struct({
        observabilityAlarm: TestRunObservabilityAlarmSummary,
      }).annotate({ title: "observabilityAlarm" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TestRunSourceSummary" }),
);

export type TestRunSourceSummary = typeof TestRunSourceSummary.Type;

export const ReportOutput = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        s3ReportOutput: S3ReportOutput,
      }).annotate({ title: "s3ReportOutput" }),
      Struct({
        failedReportOutput: FailedReportOutput,
      }).annotate({ title: "failedReportOutput" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ReportOutput" }),
);

export type ReportOutput = typeof ReportOutput.Type;

export const EffectivePolicyValues = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    availabilitySlo: optionalKey(optionalRestJsonMember(SloSource)),
    multiAzRto: optionalKey(optionalRestJsonMember(TargetSource)),
    multiAzRpo: optionalKey(optionalRestJsonMember(TargetSource)),
    multiAzDrApproach: optionalKey(
      optionalRestJsonMember(DisasterRecoverySource),
    ),
    multiRegionRto: optionalKey(optionalRestJsonMember(TargetSource)),
    multiRegionRpo: optionalKey(optionalRestJsonMember(TargetSource)),
    multiRegionDrApproach: optionalKey(
      optionalRestJsonMember(DisasterRecoverySource),
    ),
    dataRecoveryTimeBetweenBackups: optionalKey(
      optionalRestJsonMember(TargetSource),
    ),
  }).annotate({ identifier: "EffectivePolicyValues" }),
);

export type EffectivePolicyValues = typeof EffectivePolicyValues.Type;

export const TestRunEffectivePolicyValues = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      availabilitySlo: optionalKey(optionalRestJsonMember(SloSource)),
      multiAzRto: optionalKey(optionalRestJsonMember(TargetSource)),
      multiAzRpo: optionalKey(optionalRestJsonMember(TargetSource)),
      multiAzDrApproach: optionalKey(
        optionalRestJsonMember(DisasterRecoverySource),
      ),
      multiRegionRto: optionalKey(optionalRestJsonMember(TargetSource)),
      multiRegionRpo: optionalKey(optionalRestJsonMember(TargetSource)),
      multiRegionDrApproach: optionalKey(
        optionalRestJsonMember(DisasterRecoverySource),
      ),
      dataRecoveryTimeBetweenBackups: optionalKey(
        optionalRestJsonMember(TargetSource),
      ),
    }).annotate({ identifier: "TestRunEffectivePolicyValues" }),
);

export type TestRunEffectivePolicyValues =
  typeof TestRunEffectivePolicyValues.Type;

export const ScoreSignal = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: ScoreSignalName,
    weight: Schema_Number.check(Schema_isFinite()),
    status: ScoreSignalStatus,
    subScore: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    details: optionalKey(optionalRestJsonMember(ScoreSignalDetails)),
  }).annotate({ identifier: "ScoreSignal" }),
);

export type ScoreSignal = typeof ScoreSignal.Type;

export const PolicyEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: Schema_String,
    description: Schema_String,
    eventMetadata: optionalKey(optionalRestJsonMember(PolicyEventMetadata)),
  }).annotate({ identifier: "PolicyEventDetails" }),
);

export type PolicyEventDetails = typeof PolicyEventDetails.Type;

export const TestRunSourceEventDetail = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        alarmStateChange: AlarmStateChangeDetail,
      }).annotate({ title: "alarmStateChange" }),
      Struct({
        error: TestRunSourceEventError,
      }).annotate({ title: "error" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TestRunSourceEventDetail" }),
);

export type TestRunSourceEventDetail = typeof TestRunSourceEventDetail.Type;

export const EksLabelSelector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    matchLabels: optionalKey(optionalRestJsonMember(EksLabelMap)),
    matchExpressions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(EksLabelSelectorRequirement)
          .annotate({ format: "password" })
          .check(isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "EksLabelSelector" }),
);

export type EksLabelSelector = typeof EksLabelSelector.Type;

export const ServiceEventMetadata = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        serviceCreated: ServiceCreatedMetadata,
      }).annotate({ title: "serviceCreated" }),
      Struct({
        serviceDeleted: ServiceDeletedMetadata,
      }).annotate({ title: "serviceDeleted" }),
      Struct({
        serviceSystemAssociated: ServiceSystemAssociatedMetadata,
      }).annotate({ title: "serviceSystemAssociated" }),
      Struct({
        serviceSystemDisassociated: ServiceSystemDisassociatedMetadata,
      }).annotate({ title: "serviceSystemDisassociated" }),
      Struct({
        serviceResourcesAssociated: ServiceResourcesAssociatedMetadata,
      }).annotate({ title: "serviceResourcesAssociated" }),
      Struct({
        serviceResourcesDisassociated: ServiceResourcesDisassociatedMetadata,
      }).annotate({ title: "serviceResourcesDisassociated" }),
      Struct({
        serviceWorkflowUpdated: ServiceWorkflowUpdatedMetadata,
      }).annotate({ title: "serviceWorkflowUpdated" }),
      Struct({
        serviceInputSourcesUpdated: ServiceInputSourcesUpdatedMetadata,
      }).annotate({ title: "serviceInputSourcesUpdated" }),
      Struct({
        servicePolicyAssociated: ServicePolicyAssociatedMetadata,
      }).annotate({ title: "servicePolicyAssociated" }),
      Struct({
        servicePolicyDisassociated: ServicePolicyDisassociatedMetadata,
      }).annotate({ title: "servicePolicyDisassociated" }),
      Struct({
        serviceFunctionCreated: ServiceFunctionCreatedMetadata,
      }).annotate({ title: "serviceFunctionCreated" }),
      Struct({
        serviceFunctionUpdated: ServiceFunctionUpdatedMetadata,
      }).annotate({ title: "serviceFunctionUpdated" }),
      Struct({
        serviceFunctionDeleted: ServiceFunctionDeletedMetadata,
      }).annotate({ title: "serviceFunctionDeleted" }),
      Struct({
        serviceFunctionResourcesAdded: ServiceFunctionResourcesAddedMetadata,
      }).annotate({ title: "serviceFunctionResourcesAdded" }),
      Struct({
        serviceFunctionResourcesRemoved:
          ServiceFunctionResourcesRemovedMetadata,
      }).annotate({ title: "serviceFunctionResourcesRemoved" }),
      Struct({
        serviceAchievabilityUpdated: ServiceAchievabilityUpdatedMetadata,
      }).annotate({ title: "serviceAchievabilityUpdated" }),
      Struct({
        assertionCreated: AssertionCreatedMetadata,
      }).annotate({ title: "assertionCreated" }),
      Struct({
        assertionUpdated: AssertionUpdatedMetadata,
      }).annotate({ title: "assertionUpdated" }),
      Struct({
        assertionDeleted: AssertionDeletedMetadata,
      }).annotate({ title: "assertionDeleted" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ServiceEventMetadata" }),
);

export type ServiceEventMetadata = typeof ServiceEventMetadata.Type;

export const UserJourneyChanges = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    journeyDescription: optionalKey(optionalRestJsonMember(StringChange)),
    associatedServices: optionalKey(
      optionalRestJsonMember(ServiceReferenceChanges),
    ),
  }).annotate({ identifier: "UserJourneyChanges" }),
);

export type UserJourneyChanges = typeof UserJourneyChanges.Type;

export const CreatePolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      policy: Policy,
    }),
);

export type CreatePolicyResponseContent =
  typeof CreatePolicyResponseContent.Type;

export const GetPolicyResponseContent = CreatePolicyResponseContent;

export type GetPolicyResponseContent = typeof GetPolicyResponseContent.Type;

export const ImportPolicyResponseContent = CreatePolicyResponseContent;

export type ImportPolicyResponseContent =
  typeof ImportPolicyResponseContent.Type;

export const UpdatePolicyResponseContent = CreatePolicyResponseContent;

export type UpdatePolicyResponseContent =
  typeof UpdatePolicyResponseContent.Type;

export const ListPoliciesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      policySummaries: Schema_Array(PolicySummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListPoliciesResponseContent =
  typeof ListPoliciesResponseContent.Type;

export const ListResourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceFunctionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      serviceResources: optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceResource)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListResourcesResponseContent =
  typeof ListResourcesResponseContent.Type;

export const ScoringSignals = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    failureModeAssessment: optionalKey(
      optionalRestJsonMember(FailureModeAssessmentSignals),
    ),
    resilienceTesting: optionalKey(
      optionalRestJsonMember(ResilienceTestingSignals),
    ),
  }).annotate({ identifier: "ScoringSignals" }),
);

export type ScoringSignals = typeof ScoringSignals.Type;

export const CreateTestResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    test: Test,
  }),
);

export type CreateTestResponseContent = typeof CreateTestResponseContent.Type;

export const GetTestResponseContent = CreateTestResponseContent;

export type GetTestResponseContent = typeof GetTestResponseContent.Type;

export const UpdateTestResponseContent = CreateTestResponseContent;

export type UpdateTestResponseContent = typeof UpdateTestResponseContent.Type;

export const CreateServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(60),
      schemaPattern_4,
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(615))),
    ),
    associatedSystems: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AssociatedSystem).check(isMaxLength(20)),
      ),
    ),
    policyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    regions: Schema_Array(
      Schema_String.check(isMinCodePoints(6), schemaPattern_5),
    ).check(isMinLength(1), isMaxLength(5)),
    permissionModel: PermissionModel,
    dependencyDiscovery: optionalKey(
      optionalRestJsonMember(DependencyDiscoveryInput),
    ),
    reportConfiguration: optionalKey(
      optionalRestJsonMember(ServiceReportConfiguration),
    ),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    devOpsAgentConfiguration: optionalKey(
      optionalRestJsonMember(DevOpsAgentConfiguration),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateServiceRequest = typeof CreateServiceRequest.Type;

export const UpdateServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(615))),
    ),
    associatedSystems: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AssociatedSystem).check(isMaxLength(20)),
      ),
    ),
    policyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    regions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(6), schemaPattern_5),
        ).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    permissionModel: optionalKey(optionalRestJsonMember(PermissionModel)),
    dependencyDiscovery: optionalKey(
      optionalRestJsonMember(DependencyDiscoveryInput),
    ),
    reportConfiguration: optionalKey(
      optionalRestJsonMember(ServiceReportConfiguration),
    ),
    devOpsAgentConfiguration: optionalKey(
      optionalRestJsonMember(DevOpsAgentConfiguration),
    ),
  }),
);

export type UpdateServiceRequest = typeof UpdateServiceRequest.Type;

export const ListServicesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceSummaries: Schema_Array(ServiceSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListServicesResponseContent =
  typeof ListServicesResponseContent.Type;

export const ListFailureModeAssessmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      assessmentSummaries: Schema_Array(AssessmentSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListFailureModeAssessmentsResponseContent =
  typeof ListFailureModeAssessmentsResponseContent.Type;

export const CreateTestTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      testTemplate: TestTemplate,
    }),
  );

export type CreateTestTemplateResponseContent =
  typeof CreateTestTemplateResponseContent.Type;

export const CreateTestTemplateVersionResponseContent =
  CreateTestTemplateResponseContent;

export type CreateTestTemplateVersionResponseContent =
  typeof CreateTestTemplateVersionResponseContent.Type;

export const GetTestTemplateResponseContent = CreateTestTemplateResponseContent;

export type GetTestTemplateResponseContent =
  typeof GetTestTemplateResponseContent.Type;

export const UpdateTestTemplateResponseContent =
  CreateTestTemplateResponseContent;

export type UpdateTestTemplateResponseContent =
  typeof UpdateTestTemplateResponseContent.Type;

export const ListDependenciesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      dependencySummaries: Schema_Array(DependencySummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListDependenciesResponseContent =
  typeof ListDependenciesResponseContent.Type;

export const ListServiceTopologyEdgesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceTopologyEdgeSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceTopologyEdgeSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListServiceTopologyEdgesResponseContent =
  typeof ListServiceTopologyEdgesResponseContent.Type;

export const ListTestRunSourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      testRunSources: Schema_Array(TestRunSourceSummary).check(isMaxLength(25)),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListTestRunSourcesResponseContent =
  typeof ListTestRunSourcesResponseContent.Type;

export const ReportGenerationResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reportType: ReportType,
    status: ReportGenerationStatus,
    serviceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    assessmentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_10,
        ),
      ),
    ),
    testRunId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    testTemplateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern_7),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    reportOutput: optionalKey(optionalRestJsonMember(ReportOutput)),
  }).annotate({ identifier: "ReportGenerationResult" }),
);

export type ReportGenerationResult = typeof ReportGenerationResult.Type;

export const ResilienceScore = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    score: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    band: optionalKey(optionalRestJsonMember(ScoreBand)),
    signals: optionalKey(optionalRestJsonMember(Schema_Array(ScoreSignal))),
  }).annotate({ identifier: "ResilienceScore" }),
);

export type ResilienceScore = typeof ResilienceScore.Type;

export const PolicyEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_10,
    ),
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    eventType: PolicyEventType,
    policyArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    actor: EventActor,
    eventDetails: PolicyEventDetails,
  }).annotate({ identifier: "PolicyEvent" }),
);

export type PolicyEvent = typeof PolicyEvent.Type;

export const TestRunSourceEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    sourceArn: Schema_String.check(
      isMinCodePoints(31),
      isMaxCodePoints(1024),
      schemaPattern_14,
    ),
    eventType: TestRunSourceEventType,
    detail: TestRunSourceEventDetail,
  }).annotate({ identifier: "TestRunSourceEvent" }),
);

export type TestRunSourceEvent = typeof TestRunSourceEvent.Type;

export const EksSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    namespaces: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(63),
        schemaPattern_23,
      ),
    ).check(isMinLength(1), isMaxLength(10)),
    labelSelector: optionalKey(optionalRestJsonMember(EksLabelSelector)),
  }).annotate({ identifier: "EksSource" }),
);

export type EksSource = typeof EksSource.Type;

export const ServiceEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: Schema_String,
    description: Schema_String,
    eventMetadata: optionalKey(optionalRestJsonMember(ServiceEventMetadata)),
  }).annotate({ identifier: "ServiceEventDetails" }),
);

export type ServiceEventDetails = typeof ServiceEventDetails.Type;

export const SystemUserJourneyUpdatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      userJourneyName: optionalKey(optionalRestJsonMember(Schema_String)),
      changes: optionalKey(optionalRestJsonMember(UserJourneyChanges)),
    }).annotate({ identifier: "SystemUserJourneyUpdatedMetadata" }),
  );

export type SystemUserJourneyUpdatedMetadata =
  typeof SystemUserJourneyUpdatedMetadata.Type;

export const GetResilienceScoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    signals: optionalKey(optionalRestJsonMember(ScoringSignals)),
    scoreThresholds: optionalKey(optionalRestJsonMember(ScoreThresholds)),
  }),
);

export type GetResilienceScoreRequest = typeof GetResilienceScoreRequest.Type;

export const PutScoringConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      status: EnablementStatus,
      scope: ScoringConfigurationScope,
      signals: optionalKey(optionalRestJsonMember(ScoringSignals)),
      scoreThresholds: optionalKey(optionalRestJsonMember(ScoreThresholds)),
    }),
);

export type PutScoringConfigurationRequest =
  typeof PutScoringConfigurationRequest.Type;

export const ScoringConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: EnablementStatus,
    scope: optionalKey(optionalRestJsonMember(ScoringConfigurationScope)),
    source: optionalKey(optionalRestJsonMember(ScoringConfigurationSource)),
    signals: optionalKey(optionalRestJsonMember(ScoringSignals)),
    scoreThresholds: optionalKey(optionalRestJsonMember(ScoreThresholds)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ScoringConfiguration" }),
);

export type ScoringConfiguration = typeof ScoringConfiguration.Type;

export const CreateReportResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      reportGenerationResult: ReportGenerationResult,
    }),
);

export type CreateReportResponseContent =
  typeof CreateReportResponseContent.Type;

export const ListReportsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reportGenerationResults: Schema_Array(ReportGenerationResult),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type ListReportsResponseContent = typeof ListReportsResponseContent.Type;

export const TestRun = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testRunId: Schema_String.check(isMinLength(1)),
    testId: Schema_String.check(isMinLength(1)),
    status: TestRunStatus,
    serviceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    startedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    experiments: optionalKey(
      optionalRestJsonMember(Schema_Array(ExperimentDetails)),
    ),
    eventCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    parameters: optionalKey(optionalRestJsonMember(TestParameters)),
    maxDurationInMinutes: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    errorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    reasonCode: optionalKey(optionalRestJsonMember(TestRunReasonCode)),
    stopConditions: optionalKey(
      optionalRestJsonMember(Schema_Array(StopCondition)),
    ),
    loggingConfiguration: optionalKey(
      optionalRestJsonMember(LoggingConfiguration),
    ),
    roleName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(576),
          schemaPattern_8,
        ),
      ),
    ),
    testTemplateArn: Schema_String.check(isMinCodePoints(31), schemaPattern_7),
    testTemplateVersion: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_9)),
    ),
    reportConfiguration: optionalKey(
      optionalRestJsonMember(TestRunReportConfiguration),
    ),
    policy: optionalKey(optionalRestJsonMember(TestRunPolicySnapshot)),
    effectivePolicyValues: optionalKey(
      optionalRestJsonMember(TestRunEffectivePolicyValues),
    ),
    reportOutput: optionalKey(optionalRestJsonMember(ReportGenerationResult)),
    regionSwitchPlanArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    regionSwitchExecutionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_21,
        ),
      ),
    ),
    permissionModel: optionalKey(optionalRestJsonMember(PermissionModel)),
    regions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(6), schemaPattern_5),
        ).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    accountTargeting: optionalKey(optionalRestJsonMember(AccountTargeting)),
    devOpsAgentInvestigation: optionalKey(
      optionalRestJsonMember(DevOpsAgentInvestigation),
    ),
  }).annotate({ identifier: "TestRun" }),
);

export type TestRun = typeof TestRun.Type;

export const GetResilienceScoreResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
      resilienceScore: optionalKey(optionalRestJsonMember(ResilienceScore)),
    }),
  );

export type GetResilienceScoreResponseContent =
  typeof GetResilienceScoreResponseContent.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    name: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(60),
      schemaPattern_4,
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(615))),
    ),
    associatedSystems: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AssociatedSystem).check(isMaxLength(20)),
      ),
    ),
    policyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    regions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(6), schemaPattern_5),
        ).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    permissionModel: optionalKey(optionalRestJsonMember(PermissionModel)),
    dependencyDiscovery: optionalKey(
      optionalRestJsonMember(DependencyDiscoveryConfig),
    ),
    effectivePolicyValues: optionalKey(
      optionalRestJsonMember(EffectivePolicyValues),
    ),
    achievability: optionalKey(optionalRestJsonMember(Achievability)),
    reportConfiguration: optionalKey(
      optionalRestJsonMember(ServiceReportConfiguration),
    ),
    kmsKeyId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    estimatedAssessmentCost: optionalKey(
      optionalRestJsonMember(AssessmentCost),
    ),
    resourceDiscovery: optionalKey(
      optionalRestJsonMember(ResourceDiscoveryStatus),
    ),
    assessmentStatus: optionalKey(optionalRestJsonMember(AssessmentStatus)),
    rerunAssessment: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    openFindingsCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    resolvedFindingsCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    organizationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(34),
          schemaPattern_18,
        ),
      ),
    ),
    ouId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(16),
          isMaxCodePoints(68),
          schemaPattern_13,
        ),
      ),
    ),
    accountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_12,
        ),
      ),
    ),
    devOpsAgentConfiguration: optionalKey(
      optionalRestJsonMember(DevOpsAgentConfigurationView),
    ),
    resilienceScore: optionalKey(optionalRestJsonMember(ResilienceScore)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Service" }),
);

export type Service = typeof Service.Type;

export const ListPolicyEventsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      events: Schema_Array(PolicyEvent),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListPolicyEventsResponseContent =
  typeof ListPolicyEventsResponseContent.Type;

export const ListTestRunSourceEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      testRunSourceEvents: Schema_Array(TestRunSourceEvent).check(
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListTestRunSourceEventsResponseContent =
  typeof ListTestRunSourceEventsResponseContent.Type;

export const ResourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        resourceTags: Schema_Array(ResourceTag).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      }).annotate({ title: "resourceTags" }),
      Struct({
        cfnStackArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
      }).annotate({ title: "cfnStackArn" }),
      Struct({
        tfStateFileUrl: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_16,
        ),
      }).annotate({ title: "tfStateFileUrl" }),
      Struct({
        eks: EksSource,
      }).annotate({ title: "eks" }),
      Struct({
        designFileS3Url: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_16,
        ),
      }).annotate({ title: "designFileS3Url" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ResourceConfiguration" }),
);

export type ResourceConfiguration = typeof ResourceConfiguration.Type;

export const InputSourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    inputSourceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    type: optionalKey(optionalRestJsonMember(InputSourceType)),
    resourceTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTag).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    cfnStackArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(31), schemaPattern),
      ),
    ),
    tfStateFileUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_16,
        ),
      ),
    ),
    eks: optionalKey(optionalRestJsonMember(EksSource)),
    designFileS3Url: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_16,
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "InputSourceSummary" }),
);

export type InputSourceSummary = typeof InputSourceSummary.Type;

export const ServiceEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_10,
    ),
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    eventType: ServiceEventType,
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    actor: EventActor,
    eventDetails: ServiceEventDetails,
  }).annotate({ identifier: "ServiceEvent" }),
);

export type ServiceEvent = typeof ServiceEvent.Type;

export const SystemEventMetadata = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        systemCreated: SystemCreatedMetadata,
      }).annotate({ title: "systemCreated" }),
      Struct({
        systemDeleted: SystemDeletedMetadata,
      }).annotate({ title: "systemDeleted" }),
      Struct({
        systemUserJourneyCreated: SystemUserJourneyCreatedMetadata,
      }).annotate({ title: "systemUserJourneyCreated" }),
      Struct({
        systemUserJourneyUpdated: SystemUserJourneyUpdatedMetadata,
      }).annotate({ title: "systemUserJourneyUpdated" }),
      Struct({
        systemUserJourneyDeleted: SystemUserJourneyDeletedMetadata,
      }).annotate({ title: "systemUserJourneyDeleted" }),
      Struct({
        systemServiceAssociated: SystemServiceAssociatedMetadata,
      }).annotate({ title: "systemServiceAssociated" }),
      Struct({
        systemServiceDisassociated: SystemServiceDisassociatedMetadata,
      }).annotate({ title: "systemServiceDisassociated" }),
      Struct({
        systemPolicyAssociated: SystemPolicyAssociatedMetadata,
      }).annotate({ title: "systemPolicyAssociated" }),
      Struct({
        systemPolicyDisassociated: SystemPolicyDisassociatedMetadata,
      }).annotate({ title: "systemPolicyDisassociated" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SystemEventMetadata" }),
);

export type SystemEventMetadata = typeof SystemEventMetadata.Type;

export const GetScoringConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scoringConfiguration: ScoringConfiguration,
    }),
  );

export type GetScoringConfigurationResponseContent =
  typeof GetScoringConfigurationResponseContent.Type;

export const PutScoringConfigurationResponseContent =
  GetScoringConfigurationResponseContent;

export type PutScoringConfigurationResponseContent =
  typeof PutScoringConfigurationResponseContent.Type;

export const GetTestRunResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    testRun: TestRun,
  }),
);

export type GetTestRunResponseContent = typeof GetTestRunResponseContent.Type;

export const CreateServiceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      service: Service,
    }),
);

export type CreateServiceResponseContent =
  typeof CreateServiceResponseContent.Type;

export const GetServiceResponseContent = CreateServiceResponseContent;

export type GetServiceResponseContent = typeof GetServiceResponseContent.Type;

export const ImportAppResponseContent = CreateServiceResponseContent;

export type ImportAppResponseContent = typeof ImportAppResponseContent.Type;

export const UpdateServiceResponseContent = CreateServiceResponseContent;

export type UpdateServiceResponseContent =
  typeof UpdateServiceResponseContent.Type;

export const CreateInputSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    resourceConfiguration: ResourceConfiguration,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateInputSourceRequest = typeof CreateInputSourceRequest.Type;

export const ListInputSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      inputSourceSummaries: Schema_Array(InputSourceSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListInputSourcesResponseContent =
  typeof ListInputSourcesResponseContent.Type;

export const ListServiceEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      events: Schema_Array(ServiceEvent),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListServiceEventsResponseContent =
  typeof ListServiceEventsResponseContent.Type;

export const SystemEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: Schema_String,
    description: Schema_String,
    eventMetadata: optionalKey(optionalRestJsonMember(SystemEventMetadata)),
  }).annotate({ identifier: "SystemEventDetails" }),
);

export type SystemEventDetails = typeof SystemEventDetails.Type;

export const SystemEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_10,
    ),
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    eventType: SystemEventType,
    systemArn: Schema_String.check(isMinCodePoints(31), schemaPattern),
    actor: EventActor,
    eventDetails: SystemEventDetails,
  }).annotate({ identifier: "SystemEvent" }),
);

export type SystemEvent = typeof SystemEvent.Type;

export const ListSystemEventsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      events: Schema_Array(SystemEvent),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2000),
            schemaPattern_11,
          ),
        ),
      ),
    }),
);

export type ListSystemEventsResponseContent =
  typeof ListSystemEventsResponseContent.Type;
