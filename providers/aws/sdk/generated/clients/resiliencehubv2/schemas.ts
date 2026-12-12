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
  Json as Schema_Json,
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
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]):[0-9]{12}:[A-Za-z0-9/][A-Za-z0-9:_/+.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_.-]{0,63}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{1,255}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9_\\-]{1,59}$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9 _\\-]{1,59}$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:([a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-[0-9]):([0-9]{12}|aws):[A-Za-z0-9/][A-Za-z0-9:_/+.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([A-Za-z0-9_+=,.@\\-]+\\/)*[A-Za-z0-9_+=,.@\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9a-f]{8}-[0-9a-f]{4}-[0-5][0-9a-f]{3}-[089ab][0-9a-f]{3}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{1,2000}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:[a-z][a-z0-9-]*:[a-z]{2}(-[a-z]+)+-\\d{1}:\\d{12}:.+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00-\\x1f\\x22]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((https:\\/\\/([^/]+)\\.s3[^/]*\\.[^/]+)|(s3:\\/\\/([^/]+)))\\/\\S{1,2000}$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00-\\x1f\\x22]*$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^o-[a-z0-9]{10,32}$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:aidevops:[a-z0-9-]+:[0-9]{12}:agentspace\\/[a-zA-Z0-9-]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w.-]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z]{2}(-[a-z]+)+-[0-9]+\\/[0-9a-fA-F]{16}$", "u"),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9]([-a-z0-9]*[a-z0-9])?$", "u"),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov):iam::[0-9]{12}:role\\/(([^/][!-~]+\\/){1,511})?[A-Za-z0-9_+=,.@-]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]{1,64}$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:cloudwatch:[a-z]{2}(-[a-z]+)+-\\d{1}:\\d{12}:alarm:.+$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(s3:\\/\\/)?[a-z0-9][a-z0-9.-]{1,61}[a-z0-9](\\/.*)?$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([A-Za-z0-9]([-A-Za-z0-9_.]*[A-Za-z0-9])?)?$", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-z0-9]([-a-z0-9.]*[a-z0-9])?\\/)?[A-Za-z0-9]([-A-Za-z0-9_.]*[A-Za-z0-9])?$",
      "u",
    ),
  ),
);

export const CreateAssertionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    text: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateAssertionRequest = typeof CreateAssertionRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateInputSourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        schemaPattern,
      ),
      inputSourceId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
    }),
  );

export type CreateInputSourceResponseContent =
  typeof CreateInputSourceResponseContent.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const CreateServiceFunctionResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        schemaPattern,
      ),
      serviceFunctionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
      resources: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    }),
  );

export type CreateServiceFunctionResourcesRequest =
  typeof CreateServiceFunctionResourcesRequest.Type;

export const CreateServiceFunctionResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
        ),
      ),
      serviceFunctionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      resources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(100),
          ),
        ),
      ),
    }),
  );

export type CreateServiceFunctionResourcesResponseContent =
  typeof CreateServiceFunctionResourcesResponseContent.Type;

export const CreateUserJourneyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    systemArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(60),
      schemaPattern_6,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    policyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateUserJourneyRequest = typeof CreateUserJourneyRequest.Type;

export const DeleteAssertionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    assertionId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_9,
    ),
  }),
);

export type DeleteAssertionRequest = typeof DeleteAssertionRequest.Type;

export const DeleteAssertionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assertionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_9,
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
  Schema_Struct({
    policyArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
  }),
);

export type DeletePolicyRequest = typeof DeletePolicyRequest.Type;

export const DeletePolicyResponseContent = DeletePolicyRequest;

export type DeletePolicyResponseContent =
  typeof DeletePolicyResponseContent.Type;

export const DeleteServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
  }),
);

export type DeleteServiceRequest = typeof DeleteServiceRequest.Type;

export const DeleteServiceResponseContent = DeleteServiceRequest;

export type DeleteServiceResponseContent =
  typeof DeleteServiceResponseContent.Type;

export const DeleteServiceFunctionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        schemaPattern,
      ),
      serviceFunctionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
    }),
);

export type DeleteServiceFunctionRequest =
  typeof DeleteServiceFunctionRequest.Type;

export const DeleteServiceFunctionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceFunctionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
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
  Schema_Struct({
    systemArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
  }),
);

export type DeleteSystemRequest = typeof DeleteSystemRequest.Type;

export const DeleteSystemResponseContent = DeleteSystemRequest;

export type DeleteSystemResponseContent =
  typeof DeleteSystemResponseContent.Type;

export const DeleteTestRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testId: Schema_String.check(Schema_isMinLength(1)),
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
  }),
);

export type DeleteTestRequest = typeof DeleteTestRequest.Type;

export const DeleteTestResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testId: Schema_String.check(Schema_isMinLength(1)),
  }),
);

export type DeleteTestResponseContent = typeof DeleteTestResponseContent.Type;

export const DeleteUserJourneyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    systemArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    userJourneyId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_3,
    ),
  }),
);

export type DeleteUserJourneyRequest = typeof DeleteUserJourneyRequest.Type;

export const DeleteUserJourneyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userJourneyId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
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
    Schema_Struct({
      findingId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_9,
      ),
      serviceArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        schemaPattern,
      ),
    }),
);

export type GetFailureModeFindingRequest =
  typeof GetFailureModeFindingRequest.Type;

export const GetPolicyRequest = DeletePolicyRequest;

export type GetPolicyRequest = typeof GetPolicyRequest.Type;

export const GetServiceRequest = DeleteServiceRequest;

export type GetServiceRequest = typeof GetServiceRequest.Type;

export const GetSystemRequest = DeleteSystemRequest;

export type GetSystemRequest = typeof GetSystemRequest.Type;

export const GetTestRequest = DeleteTestRequest;

export type GetTestRequest = typeof GetTestRequest.Type;

export const GetTestRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testRunId: Schema_String.check(Schema_isMinLength(1)),
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
  }),
);

export type GetTestRunRequest = typeof GetTestRunRequest.Type;

export const GetTestTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testTemplateArn: Schema_String.check(
      Schema_isMinCodePoints(31),
      schemaPattern_7,
    ),
  }),
);

export type GetTestTemplateRequest = typeof GetTestTemplateRequest.Type;

export const GetUserJourneyRequest = DeleteUserJourneyRequest;

export type GetUserJourneyRequest = typeof GetUserJourneyRequest.Type;

export const ListPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListPoliciesRequest = typeof ListPoliciesRequest.Type;

export const ListResolvedTestRunTargetResourcesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testRunId: Schema_String.check(Schema_isMinLength(1)),
      serviceArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        schemaPattern,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListResolvedTestRunTargetResourcesRequest =
  typeof ListResolvedTestRunTargetResourcesRequest.Type;

export const ListResourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    serviceFunctionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    awsRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(6), schemaPattern_5),
      ),
    ),
    resourceTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    billable: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListResourcesRequest = typeof ListResourcesRequest.Type;

export const ListServiceFunctionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        schemaPattern,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListServiceFunctionsRequest =
  typeof ListServiceFunctionsRequest.Type;

export const ListServiceTopologyEdgesRequest = ListServiceFunctionsRequest;

export type ListServiceTopologyEdgesRequest =
  typeof ListServiceTopologyEdgesRequest.Type;

export const ListSystemsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ouId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(16),
          Schema_isMaxCodePoints(68),
          schemaPattern_12,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListSystemsRequest = typeof ListSystemsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTestRunDependenciesRequest =
  ListResolvedTestRunTargetResourcesRequest;

export type ListTestRunDependenciesRequest =
  typeof ListTestRunDependenciesRequest.Type;

export const ListTestRunEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testRunId: Schema_String.check(Schema_isMinLength(1)),
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListTestRunEventsRequest = typeof ListTestRunEventsRequest.Type;

export const ListTestRunSourceEventsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      testRunId: Schema_String.check(Schema_isMinLength(1)),
      serviceArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        schemaPattern,
      ),
      sourceArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        Schema_isMaxCodePoints(1024),
        schemaPattern_13,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListTestRunSourceEventsRequest =
  typeof ListTestRunSourceEventsRequest.Type;

export const ListTestRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    testId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListTestRunsRequest = typeof ListTestRunsRequest.Type;

export const ListTestTemplatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type ListTestTemplatesRequest = typeof ListTestTemplatesRequest.Type;

export const ListTestsRequest = ListServiceFunctionsRequest;

export type ListTestsRequest = typeof ListTestsRequest.Type;

export const ListUserJourneysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    systemArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListUserJourneysRequest = typeof ListUserJourneysRequest.Type;

export const StartDependencyInsightsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        schemaPattern,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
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
  Schema_Struct({
    resourceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
    )
      .annotate({ format: "password" })
      .check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateAssertionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    assertionId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_9,
    ),
    text: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
  }),
);

export type UpdateAssertionRequest = typeof UpdateAssertionRequest.Type;

export const UpdateSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    systemArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    sharingEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateSystemRequest = typeof UpdateSystemRequest.Type;

export const UpdateUserJourneyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    systemArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    userJourneyId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(60),
          schemaPattern_6,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    policyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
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
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const AvailabilitySlo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    target: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AvailabilitySlo" }),
);

export type AvailabilitySlo = typeof AvailabilitySlo.Type;

export const DataRecoveryTargets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timeBetweenBackupsInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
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
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_16,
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
          schemaPattern_14,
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
  Schema_Struct({
    systemArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    systemName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(60),
          schemaPattern_4,
        ),
      ),
    ),
    userJourneyIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ).check(Schema_isMaxLength(20)),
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
  Schema_Struct({
    agentSpaceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_18,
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
  Schema_Struct({
    s3BucketName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    cloudWatchLogGroupArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    logSchemaVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LoggingConfiguration" }),
);

export type LoggingConfiguration = typeof LoggingConfiguration.Type;

export const TestParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(Schema_String.check(Schema_isMaxCodePoints(1024))).check(
      Schema_isMaxLength(10),
    ),
  ).check(
    Schema_isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_19,
      ),
    ).annotate({
      identifier: "TestParameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TestParameters = typeof TestParameters.Type;

export const UserJourney = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userJourneyId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(60),
      schemaPattern_6,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    policyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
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
  Schema_Struct({
    systemId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(60),
      schemaPattern_4,
    ),
    systemArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    userJourneysCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    servicesCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    organizationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(34),
          schemaPattern_17,
        ),
      ),
    ),
    ouId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(16),
          Schema_isMaxCodePoints(68),
          schemaPattern_12,
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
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

export const TestTemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testTemplateArn: Schema_String.check(
      Schema_isMinCodePoints(31),
      schemaPattern_7,
    ),
    name: Schema_String,
    description: Schema_String,
  }).annotate({ identifier: "TestTemplateSummary" }),
);

export type TestTemplateSummary = typeof TestTemplateSummary.Type;

export const TestSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testId: Schema_String.check(Schema_isMinLength(1)),
    testTemplateArn: Schema_String.check(
      Schema_isMinCodePoints(31),
      schemaPattern_7,
    ),
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    totalTestRuns: Schema_Number.check(Schema_isFinite()),
    successfulTestRuns: Schema_Number.check(Schema_isFinite()),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "TestSummary" }),
);

export type TestSummary = typeof TestSummary.Type;

export const UserJourneySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userJourneyId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(60),
      schemaPattern_6,
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "UserJourneySummary" }),
);

export type UserJourneySummary = typeof UserJourneySummary.Type;

export const TestRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestRunStatus" }),
);

export type TestRunStatus = typeof TestRunStatus.Type;

export const DependencyCriticality = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DependencyCriticality" }),
);

export type DependencyCriticality = typeof DependencyCriticality.Type;

export const ResourceTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_14,
    ),
    values: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_16,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
  }).annotate({ identifier: "ResourceTag" }),
);

export type ResourceTag = typeof ResourceTag.Type;

export const ReportGenerationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReportGenerationStatus" }),
);

export type ReportGenerationStatus = typeof ReportGenerationStatus.Type;

export const CrossAccountRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    crossAccountRoleArn: Schema_String.check(
      Schema_isMinCodePoints(32),
      schemaPattern_23,
    ),
    externalId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(1224),
        ),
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

export const TestAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionId: Schema_String,
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_String,
  }).annotate({ identifier: "TestAction" }),
);

export type TestAction = typeof TestAction.Type;

export const SuccessCriteriaAlarmInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alarmArn: Schema_String.check(
      Schema_isMinCodePoints(31),
      Schema_isMaxCodePoints(1024),
      schemaPattern_26,
    ),
  }).annotate({ identifier: "SuccessCriteriaAlarmInput" }),
);

export type SuccessCriteriaAlarmInput = typeof SuccessCriteriaAlarmInput.Type;

export const ObservabilityAlarmInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alarmArn: Schema_String.check(
      Schema_isMinCodePoints(31),
      Schema_isMaxCodePoints(1024),
      schemaPattern_26,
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
    Schema_Struct({
      suggestedChanges: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(Schema_isMaxCodePoints(500))).check(
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "InfrastructureAndCodeRecommendation" }),
  );

export type InfrastructureAndCodeRecommendation =
  typeof InfrastructureAndCodeRecommendation.Type;

export const ObservabilityRecommendation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      suggestedChanges: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(Schema_isMaxCodePoints(500))).check(
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "ObservabilityRecommendation" }),
);

export type ObservabilityRecommendation =
  typeof ObservabilityRecommendation.Type;

export const TestingRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    suggestedChanges: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(Schema_isMaxCodePoints(500))).check(
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "TestingRecommendation" }),
);

export type TestingRecommendation = typeof TestingRecommendation.Type;

export const ExperimentDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    experimentArn: Schema_String.check(
      Schema_isMinCodePoints(31),
      schemaPattern,
    ),
    details: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ExperimentDetails" }),
);

export type ExperimentDetails = typeof ExperimentDetails.Type;

export const AccountTargeting = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccountTargeting" }),
);

export type AccountTargeting = typeof AccountTargeting.Type;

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
    Schema_String.check(Schema_isMaxCodePoints(2048)),
  ).check(
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "ResolvedTargetInformation",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResolvedTargetInformation = typeof ResolvedTargetInformation.Type;

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_String,
    awsRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(6), schemaPattern_5),
      ),
    ),
    awsAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_21,
        ),
      ),
    ),
    resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    availabilityZoneId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    availabilityZoneName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    containmentParentId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    logicalResourceGroupId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = typeof Resource.Type;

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
    Schema_String.check(Schema_isMaxCodePoints(1024)),
  ).check(
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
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
    Schema_Struct({
      alarmArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        Schema_isMaxCodePoints(1024),
        schemaPattern_26,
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
    Schema_Struct({
      alarmArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        Schema_isMaxCodePoints(1024),
        schemaPattern_26,
      ),
      alarmName: Schema_String,
      region: Schema_String,
      accountId: Schema_String,
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "SuccessCriteriaAlarmSummary" }),
);

export type SuccessCriteriaAlarmSummary =
  typeof SuccessCriteriaAlarmSummary.Type;

export const ObservabilityAlarmSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alarmArn: Schema_String.check(
      Schema_isMinCodePoints(31),
      Schema_isMaxCodePoints(1024),
      schemaPattern_26,
    ),
    alarmName: Schema_String,
    region: Schema_String,
    accountId: Schema_String,
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ObservabilityAlarmSummary" }),
);

export type ObservabilityAlarmSummary = typeof ObservabilityAlarmSummary.Type;

export const S3ReportOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3ObjectKey: Schema_String,
  }).annotate({ identifier: "S3ReportOutput" }),
);

export type S3ReportOutput = typeof S3ReportOutput.Type;

export const S3ReportOutputConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bucketPath: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(512),
        schemaPattern_27,
      ),
      bucketOwner: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_21,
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

export const ParameterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ParameterType" }),
);

export type ParameterType = typeof ParameterType.Type;

export const QueryDataPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    queryCount: Schema_Number.check(Schema_isFinite()),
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
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(63),
      schemaPattern_28,
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isMaxProperties(20).annotate({
        expected: "a value with at most 20 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(317),
          schemaPattern_29,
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

export const PolicyAttachedToServiceMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
        ),
      ),
      accountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_11,
          ),
        ),
      ),
    }).annotate({ identifier: "PolicyAttachedToServiceMetadata" }),
);

export type PolicyAttachedToServiceMetadata =
  typeof PolicyAttachedToServiceMetadata.Type;

export const PolicyDetachedFromServiceMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
        ),
      ),
      accountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_11,
          ),
        ),
      ),
    }).annotate({ identifier: "PolicyDetachedFromServiceMetadata" }),
  );

export type PolicyDetachedFromServiceMetadata =
  typeof PolicyDetachedFromServiceMetadata.Type;

export const PolicySharingRevokedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      affectedServiceCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "PolicySharingRevokedMetadata" }),
);

export type PolicySharingRevokedMetadata =
  typeof PolicySharingRevokedMetadata.Type;

export const PolicyDeletedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    affectedServiceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "PolicyDeletedMetadata" }),
);

export type PolicyDeletedMetadata = typeof PolicyDeletedMetadata.Type;

export const ServiceCreatedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "ServiceCreatedMetadata" }),
);

export type ServiceCreatedMetadata = typeof ServiceCreatedMetadata.Type;

export const ServiceDeletedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "ServiceDeletedMetadata" }),
);

export type ServiceDeletedMetadata = typeof ServiceDeletedMetadata.Type;

export const ServiceSystemAssociatedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      systemName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      systemArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
        ),
      ),
    }).annotate({ identifier: "ServiceSystemAssociatedMetadata" }),
);

export type ServiceSystemAssociatedMetadata =
  typeof ServiceSystemAssociatedMetadata.Type;

export const ServiceSystemDisassociatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      systemId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      systemName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      systemArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
        ),
      ),
    }).annotate({ identifier: "ServiceSystemDisassociatedMetadata" }),
  );

export type ServiceSystemDisassociatedMetadata =
  typeof ServiceSystemDisassociatedMetadata.Type;

export const ServiceResourcesAssociatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      resourceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "ServiceResourcesAssociatedMetadata" }),
  );

export type ServiceResourcesAssociatedMetadata =
  typeof ServiceResourcesAssociatedMetadata.Type;

export const ServiceResourcesDisassociatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      resourceTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "ServiceResourcesDisassociatedMetadata" }),
  );

export type ServiceResourcesDisassociatedMetadata =
  typeof ServiceResourcesDisassociatedMetadata.Type;

export const ServiceWorkflowUpdatedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceFunctionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      serviceFunctionName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "ServiceWorkflowUpdatedMetadata" }),
);

export type ServiceWorkflowUpdatedMetadata =
  typeof ServiceWorkflowUpdatedMetadata.Type;

export const ServiceInputSourcesUpdatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "ServiceInputSourcesUpdatedMetadata" }),
  );

export type ServiceInputSourcesUpdatedMetadata =
  typeof ServiceInputSourcesUpdatedMetadata.Type;

export const ServiceFunctionCreatedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceFunctionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      serviceFunctionName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "ServiceFunctionCreatedMetadata" }),
);

export type ServiceFunctionCreatedMetadata =
  typeof ServiceFunctionCreatedMetadata.Type;

export const ServiceFunctionUpdatedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceFunctionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      serviceFunctionName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      resourcesAdded: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
          ),
        ),
      ),
      resourcesRemoved: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
          ),
        ),
      ),
    }).annotate({ identifier: "ServiceFunctionUpdatedMetadata" }),
);

export type ServiceFunctionUpdatedMetadata =
  typeof ServiceFunctionUpdatedMetadata.Type;

export const ServiceFunctionDeletedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceFunctionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      serviceFunctionName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "ServiceFunctionDeletedMetadata" }),
);

export type ServiceFunctionDeletedMetadata =
  typeof ServiceFunctionDeletedMetadata.Type;

export const ServiceFunctionResourcesAddedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceFunctionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      serviceFunctionName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      resourcesAdded: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
          ),
        ),
      ),
    }).annotate({ identifier: "ServiceFunctionResourcesAddedMetadata" }),
  );

export type ServiceFunctionResourcesAddedMetadata =
  typeof ServiceFunctionResourcesAddedMetadata.Type;

export const ServiceFunctionResourcesRemovedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceFunctionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      serviceFunctionName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      resourcesRemoved: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
          ),
        ),
      ),
    }).annotate({ identifier: "ServiceFunctionResourcesRemovedMetadata" }),
  );

export type ServiceFunctionResourcesRemovedMetadata =
  typeof ServiceFunctionResourcesRemovedMetadata.Type;

export const ServiceAchievabilityUpdatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      availabilitySlo: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      multiAzRtoRpo: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      multiRegionRtoRpo: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "ServiceAchievabilityUpdatedMetadata" }),
  );

export type ServiceAchievabilityUpdatedMetadata =
  typeof ServiceAchievabilityUpdatedMetadata.Type;

export const AssertionCreatedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assertionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    assertionName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssertionCreatedMetadata" }),
);

export type AssertionCreatedMetadata = typeof AssertionCreatedMetadata.Type;

export const AssertionUpdatedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assertionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    assertionName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssertionUpdatedMetadata" }),
);

export type AssertionUpdatedMetadata = typeof AssertionUpdatedMetadata.Type;

export const AssertionDeletedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assertionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    assertionName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssertionDeletedMetadata" }),
);

export type AssertionDeletedMetadata = typeof AssertionDeletedMetadata.Type;

export const SystemCreatedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "SystemCreatedMetadata" }),
);

export type SystemCreatedMetadata = typeof SystemCreatedMetadata.Type;

export const SystemDeletedMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "SystemDeletedMetadata" }),
);

export type SystemDeletedMetadata = typeof SystemDeletedMetadata.Type;

export const SystemServiceAssociatedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      serviceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
        ),
      ),
      userJourneys: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }).annotate({ identifier: "SystemServiceAssociatedMetadata" }),
);

export type SystemServiceAssociatedMetadata =
  typeof SystemServiceAssociatedMetadata.Type;

export const SystemServiceDisassociatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      serviceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
        ),
      ),
      userJourneysAffected: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      comment: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SystemServiceDisassociatedMetadata" }),
  );

export type SystemServiceDisassociatedMetadata =
  typeof SystemServiceDisassociatedMetadata.Type;

export const SystemPolicyAssociatedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      policyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
        ),
      ),
    }).annotate({ identifier: "SystemPolicyAssociatedMetadata" }),
);

export type SystemPolicyAssociatedMetadata =
  typeof SystemPolicyAssociatedMetadata.Type;

export const SystemPolicyDisassociatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      policyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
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
  Schema_Struct({
    serviceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    serviceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceReference" }),
);

export type ServiceReference = typeof ServiceReference.Type;

export const StringChange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    oldValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    newValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "StringChange" }),
);

export type StringChange = typeof StringChange.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateSystemRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(60),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    sharingEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateSystemRequest = typeof CreateSystemRequest.Type;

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
    resourceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const System = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    systemArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    systemId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(60),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    sharingEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    organizationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(34),
          schemaPattern_17,
        ),
      ),
    ),
    ouId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(16),
          Schema_isMaxCodePoints(68),
          schemaPattern_12,
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "System" }),
);

export type System = typeof System.Type;

export const CreateReportRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    reportType: ReportType,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateReportRequest = typeof CreateReportRequest.Type;

export const ListReportsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    reportType: Schema_optionalKey(optionalRestJsonMember(ReportType)),
    testRunId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListReportsRequest = typeof ListReportsRequest.Type;

export const ImportAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    v1AppArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    policyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    skipManuallyAddedResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    associatedSystems: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AssociatedSystem).check(Schema_isMaxLength(20)),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ImportAppRequest = typeof ImportAppRequest.Type;

export const CreateServiceFunctionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_String.check(
        Schema_isMinCodePoints(2),
        Schema_isMaxCodePoints(60),
        schemaPattern_6,
      ),
      serviceArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        schemaPattern,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(500)),
        ),
      ),
      criticality: ServiceFunctionCriticality,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(63),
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
    Schema_Struct({
      serviceArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        schemaPattern,
      ),
      serviceFunctionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(60),
            schemaPattern_6,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(500)),
        ),
      ),
      criticality: Schema_optionalKey(
        optionalRestJsonMember(ServiceFunctionCriticality),
      ),
    }),
);

export type UpdateServiceFunctionRequest =
  typeof UpdateServiceFunctionRequest.Type;

export const CreateUserJourneyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
    Schema_Struct({
      status: DependencyInsightsStatus,
    }),
  );

export type StartDependencyInsightsResponseContent =
  typeof StartDependencyInsightsResponseContent.Type;

export const MultiAzTargets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rtoInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    rpoInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    disasterRecoveryApproach: Schema_optionalKey(
      optionalRestJsonMember(MultiAzDisasterRecoveryApproach),
    ),
  }).annotate({ identifier: "MultiAzTargets" }),
);

export type MultiAzTargets = typeof MultiAzTargets.Type;

export const ImportPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    v1PolicyArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    availabilitySlo: Schema_optionalKey(
      optionalRestJsonMember(AvailabilitySlo),
    ),
    multiAzDisasterRecoveryApproach: Schema_optionalKey(
      optionalRestJsonMember(MultiAzDisasterRecoveryApproach),
    ),
    multiRegionDisasterRecoveryApproach: Schema_optionalKey(
      optionalRestJsonMember(MultiRegionDisasterRecoveryApproach),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ImportPolicyRequest = typeof ImportPolicyRequest.Type;

export const MultiRegionTargets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rtoInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    rpoInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    disasterRecoveryApproach: Schema_optionalKey(
      optionalRestJsonMember(MultiRegionDisasterRecoveryApproach),
    ),
  }).annotate({ identifier: "MultiRegionTargets" }),
);

export type MultiRegionTargets = typeof MultiRegionTargets.Type;

export const ListAssertionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    source: Schema_optionalKey(optionalRestJsonMember(AssertionSource)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListAssertionsRequest = typeof ListAssertionsRequest.Type;

export const Assertion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    assertionId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_9,
    ),
    text: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
    source: AssertionSource,
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Assertion" }),
);

export type Assertion = typeof Assertion.Type;

export const ListDependenciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    queryRangeStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    queryRangeEndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    queryRangeGranularity: Schema_optionalKey(
      optionalRestJsonMember(QueryGranularity),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListDependenciesRequest = typeof ListDependenciesRequest.Type;

export const ListServicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    systemArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    userJourneyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ouId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(16),
          Schema_isMaxCodePoints(68),
          schemaPattern_12,
        ),
      ),
    ),
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
    assessmentStatus: Schema_optionalKey(
      optionalRestJsonMember(AssessmentStatus),
    ),
    policyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListServicesRequest = typeof ListServicesRequest.Type;

export const StartFailureModeAssessmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_9,
          ),
        ),
      ),
      serviceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
        ),
      ),
      assessmentStatus: Schema_optionalKey(
        optionalRestJsonMember(AssessmentStatus),
      ),
      startedAt: Schema_optionalKey(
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
    Schema_Struct({
      serviceArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        schemaPattern,
      ),
      assessmentStatuses: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AssessmentStatus).check(Schema_isMaxLength(5)),
        ),
      ),
      startedAfter: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endedBefore: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      sortBy: Schema_optionalKey(optionalRestJsonMember(AssessmentSortField)),
      sortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListFailureModeAssessmentsRequest =
  typeof ListFailureModeAssessmentsRequest.Type;

export const ListFailureModeFindingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        schemaPattern,
      ),
      severity: Schema_optionalKey(optionalRestJsonMember(FindingSeverity)),
      failureCategory: Schema_optionalKey(
        optionalRestJsonMember(FailureCategory),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(FindingStatus)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 100 }).check(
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
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListFailureModeFindingsRequest =
  typeof ListFailureModeFindingsRequest.Type;

export const UpdateFailureModeFindingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      findingId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_9,
      ),
      status: FindingStatus,
      serviceArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        schemaPattern,
      ),
      comment: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type UpdateFailureModeFindingRequest =
  typeof UpdateFailureModeFindingRequest.Type;

export const ListInputSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    type: Schema_optionalKey(optionalRestJsonMember(InputSourceType)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListInputSourcesRequest = typeof ListInputSourcesRequest.Type;

export const InputSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_String,
    type: InputSourceType,
  }).annotate({ identifier: "InputSource" }),
);

export type InputSource = typeof InputSource.Type;

export const ListPolicyEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    eventTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PolicyEventType).check(Schema_isMaxLength(4)),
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
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListPolicyEventsRequest = typeof ListPolicyEventsRequest.Type;

export const ListServiceEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    eventTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceEventType)),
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
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListServiceEventsRequest = typeof ListServiceEventsRequest.Type;

export const ListSystemEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    systemArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    eventTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SystemEventType)),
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
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListSystemEventsRequest = typeof ListSystemEventsRequest.Type;

export const ListSystemsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    systemSummaries: Schema_Array(SystemSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListSystemsResponseContent = typeof ListSystemsResponseContent.Type;

export const ListTestRunSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testRunId: Schema_String.check(Schema_isMinLength(1)),
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    type: Schema_optionalKey(optionalRestJsonMember(TestRunSourceType)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListTestRunSourcesRequest = typeof ListTestRunSourcesRequest.Type;

export const ListTestSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testId: Schema_String.check(Schema_isMinLength(1)),
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    type: Schema_optionalKey(optionalRestJsonMember(TestSourceType)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 100 }).check(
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
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListTestSourcesRequest = typeof ListTestSourcesRequest.Type;

export const ListTestTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testTemplates: Schema_Array(TestTemplateSummary),
    }),
  );

export type ListTestTemplatesResponseContent =
  typeof ListTestTemplatesResponseContent.Type;

export const ListTestsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tests: Schema_Array(TestSummary),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListTestsResponseContent = typeof ListTestsResponseContent.Type;

export const ListUserJourneysResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      userJourneySummaries: Schema_Array(UserJourneySummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListUserJourneysResponseContent =
  typeof ListUserJourneysResponseContent.Type;

export const StartTestRunResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      testRunId: Schema_String.check(Schema_isMinLength(1)),
      status: TestRunStatus,
      experimentArns: Schema_Array(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    }),
);

export type StartTestRunResponseContent =
  typeof StartTestRunResponseContent.Type;

export const StopTestRunResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testRunId: Schema_String.check(Schema_isMinLength(1)),
    status: TestRunStatus,
  }),
);

export type StopTestRunResponseContent = typeof StopTestRunResponseContent.Type;

export const UpdateDependencyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    dependencyId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_9,
    ),
    criticality: Schema_optionalKey(
      optionalRestJsonMember(DependencyCriticality),
    ),
    comment: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type UpdateDependencyRequest = typeof UpdateDependencyRequest.Type;

export const UpdateDependencyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dependencyId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_9,
      ),
      dependencyName: Schema_String,
      location: Schema_String,
      criticality: DependencyCriticality,
      comment: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      provider: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type UpdateDependencyResponseContent =
  typeof UpdateDependencyResponseContent.Type;

export const PermissionModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    invokerRoleName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(576),
      schemaPattern_8,
    ),
    crossAccountRoles: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CrossAccountRole).check(Schema_isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "PermissionModel" }),
);

export type PermissionModel = typeof PermissionModel.Type;

export const ServiceFunction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    serviceFunctionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(60),
      schemaPattern_6,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    criticality: ServiceFunctionCriticality,
    resourceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    source: Schema_optionalKey(optionalRestJsonMember(ServiceFunctionSource)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ServiceFunction" }),
);

export type ServiceFunction = typeof ServiceFunction.Type;

export const StopCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    source: StopConditionSource,
    value: Schema_String,
  }).annotate({ identifier: "StopCondition" }),
);

export type StopCondition = typeof StopCondition.Type;

export const TestSourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        successCriteriaAlarm: SuccessCriteriaAlarmInput,
      }).annotate({ title: "successCriteriaAlarm" }),
      Schema_Struct({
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
  Schema_Struct({
    category: InsightsCategory,
    description: Schema_String.check(Schema_isMaxCodePoints(1024)),
  }).annotate({ identifier: "DependencyInsight" }),
);

export type DependencyInsight = typeof DependencyInsight.Type;

export const FindingSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    findingId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_9,
        ),
      ),
    ),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    failureCategory: Schema_optionalKey(
      optionalRestJsonMember(FailureCategory),
    ),
    severity: Schema_optionalKey(optionalRestJsonMember(FindingSeverity)),
    status: Schema_optionalKey(optionalRestJsonMember(FindingStatus)),
    policyComponent: Schema_optionalKey(
      optionalRestJsonMember(PolicyComponent),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    investigationDeepLink: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "FindingSummary" }),
);

export type FindingSummary = typeof FindingSummary.Type;

export const Finding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_9,
        ),
      ),
    ),
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(500))),
    ),
    failureCategory: Schema_optionalKey(
      optionalRestJsonMember(FailureCategory),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(FindingStatus)),
    reasoning: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    comment: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2048))),
    ),
    severity: Schema_optionalKey(optionalRestJsonMember(FindingSeverity)),
    serviceFunctions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ).check(Schema_isMaxLength(20)),
      ),
    ),
    policyComponent: Schema_optionalKey(
      optionalRestJsonMember(PolicyComponent),
    ),
    infrastructureAndCodeRecommendations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(InfrastructureAndCodeRecommendation).check(
          Schema_isMaxLength(5),
        ),
      ),
    ),
    observabilityRecommendations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ObservabilityRecommendation).check(Schema_isMaxLength(5)),
      ),
    ),
    testingRecommendations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TestingRecommendation).check(Schema_isMaxLength(5)),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    investigationDeepLink: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "Finding" }),
);

export type Finding = typeof Finding.Type;

export const TestRunSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testRunId: Schema_String.check(Schema_isMinLength(1)),
    status: TestRunStatus,
    startedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    testTemplateArn: Schema_String.check(
      Schema_isMinCodePoints(31),
      schemaPattern_7,
    ),
    serviceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    accountTargeting: Schema_optionalKey(
      optionalRestJsonMember(AccountTargeting),
    ),
  }).annotate({ identifier: "TestRunSummary" }),
);

export type TestRunSummary = typeof TestRunSummary.Type;

export const ResolvedTargetResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    targetName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    targetInformation: ResolvedTargetInformation,
  }).annotate({ identifier: "ResolvedTargetResource" }),
);

export type ResolvedTargetResource = typeof ResolvedTargetResource.Type;

export const DevOpsAgentConfigurationView = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      agentSpaceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_18,
          ),
        ),
      ),
      agentSpaceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_24,
          ),
        ),
      ),
      region: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_25,
          ),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(DevOpsAgentConnectionStatus),
      ),
      operatorAppUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      connectedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "DevOpsAgentConfigurationView" }),
);

export type DevOpsAgentConfigurationView =
  typeof DevOpsAgentConfigurationView.Type;

export const TestRunDependencySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dependencyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_9,
        ),
      ),
    ),
    dependencyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    dnsName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(253),
    ),
    criticality: DependencyCriticality,
    source: TestRunDependencySource,
    location: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    sourceRegions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMinCodePoints(6), schemaPattern_5),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    provider: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "TestRunDependencySummary" }),
);

export type TestRunDependencySummary = typeof TestRunDependencySummary.Type;

export const TestRunEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    eventType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    message: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    attributes: Schema_optionalKey(
      optionalRestJsonMember(TestRunEventAttributes),
    ),
  }).annotate({ identifier: "TestRunEvent" }),
);

export type TestRunEvent = typeof TestRunEvent.Type;

export const TestSourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        successCriteriaAlarm: SuccessCriteriaAlarmSummary,
      }).annotate({ title: "successCriteriaAlarm" }),
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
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
  Schema_Struct({
    status: DependencyDiscoveryStatus,
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    eligibleResourceCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "DependencyDiscoveryConfig" }),
);

export type DependencyDiscoveryConfig = typeof DependencyDiscoveryConfig.Type;

export const Achievability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    availabilitySlo: Schema_optionalKey(
      optionalRestJsonMember(AchievabilityStatus),
    ),
    multiAzRtoRpo: Schema_optionalKey(
      optionalRestJsonMember(AchievabilityStatus),
    ),
    multiRegionRtoRpo: Schema_optionalKey(
      optionalRestJsonMember(AchievabilityStatus),
    ),
    dataRecoveryTimeBetweenBackups: Schema_optionalKey(
      optionalRestJsonMember(AchievabilityStatus),
    ),
  }).annotate({ identifier: "Achievability" }),
);

export type Achievability = typeof Achievability.Type;

export const AssessmentCost = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    amount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    currency: Schema_optionalKey(optionalRestJsonMember(CostCurrency)),
  }).annotate({ identifier: "AssessmentCost" }),
);

export type AssessmentCost = typeof AssessmentCost.Type;

export const ResourceDiscoveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(
      optionalRestJsonMember(ResourceDiscoveryRunStatus),
    ),
    lastRunAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    errorCode: Schema_optionalKey(
      optionalRestJsonMember(ResourceDiscoveryErrorCode),
    ),
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ResourceDiscoveryStatus" }),
);

export type ResourceDiscoveryStatus = typeof ResourceDiscoveryStatus.Type;

export const DevOpsAgentInvestigation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    verdict: Schema_optionalKey(optionalRestJsonMember(DevOpsAgentVerdict)),
    confidence: Schema_optionalKey(
      optionalRestJsonMember(DevOpsAgentConfidence),
    ),
    deepLink: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(
      optionalRestJsonMember(DevOpsAgentInvestigationStatus),
    ),
    summary: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DevOpsAgentInvestigation" }),
);

export type DevOpsAgentInvestigation = typeof DevOpsAgentInvestigation.Type;

export const TestTemplateParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: ParameterType,
    required: Schema_Boolean,
    defaultValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TestTemplateParameter" }),
);

export type TestTemplateParameter = typeof TestTemplateParameter.Type;

export const QueryRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    granularity: QueryGranularity,
    dataPoints: Schema_Array(QueryDataPoint).check(
      Schema_isMinLength(7),
      Schema_isMaxLength(24),
    ),
  }).annotate({ identifier: "QueryRange" }),
);

export type QueryRange = typeof QueryRange.Type;

export const EventActor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: ActorType,
    principalId: Schema_String,
    accountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EventActor" }),
);

export type EventActor = typeof EventActor.Type;

export const EdgePropertySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topologyType: Schema_optionalKey(optionalRestJsonMember(TopologyType)),
    label: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EdgePropertySummary" }),
);

export type EdgePropertySummary = typeof EdgePropertySummary.Type;

export const TestRunSuccessCriteriaAlarmSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      alarmArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        Schema_isMaxCodePoints(1024),
        schemaPattern_26,
      ),
      alarmName: Schema_String,
      region: Schema_String,
      accountId: Schema_String,
      outcome: Schema_optionalKey(optionalRestJsonMember(TestSourceOutcome)),
      outcomeReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "TestRunSuccessCriteriaAlarmSummary" }),
  );

export type TestRunSuccessCriteriaAlarmSummary =
  typeof TestRunSuccessCriteriaAlarmSummary.Type;

export const FailedReportOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: ReportGenerationErrorCode,
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FailedReportOutput" }),
);

export type FailedReportOutput = typeof FailedReportOutput.Type;

export const SloSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    policyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(60),
          schemaPattern_4,
        ),
      ),
    ),
    source: Schema_optionalKey(optionalRestJsonMember(PolicyValueSource)),
  }).annotate({ identifier: "SloSource" }),
);

export type SloSource = typeof SloSource.Type;

export const TargetSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    policyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(60),
          schemaPattern_4,
        ),
      ),
    ),
    source: Schema_optionalKey(optionalRestJsonMember(PolicyValueSource)),
  }).annotate({ identifier: "TargetSource" }),
);

export type TargetSource = typeof TargetSource.Type;

export const DisasterRecoverySource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    policyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(60),
          schemaPattern_4,
        ),
      ),
    ),
    source: Schema_optionalKey(optionalRestJsonMember(PolicyValueSource)),
  }).annotate({ identifier: "DisasterRecoverySource" }),
);

export type DisasterRecoverySource = typeof DisasterRecoverySource.Type;

export const ServicePolicyAssociatedMetadata = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      policyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
        ),
      ),
      policyOwnerAccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      policySource: Schema_optionalKey(
        optionalRestJsonMember(PolicyValueSource),
      ),
    }).annotate({ identifier: "ServicePolicyAssociatedMetadata" }),
);

export type ServicePolicyAssociatedMetadata =
  typeof ServicePolicyAssociatedMetadata.Type;

export const PolicyEventMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        policyAttachedToService: PolicyAttachedToServiceMetadata,
      }).annotate({ title: "policyAttachedToService" }),
      Schema_Struct({
        policyDetachedFromService: PolicyDetachedFromServiceMetadata,
      }).annotate({ title: "policyDetachedFromService" }),
      Schema_Struct({
        policySharingRevoked: PolicySharingRevokedMetadata,
      }).annotate({ title: "policySharingRevoked" }),
      Schema_Struct({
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
  Schema_Struct({
    state: AlarmState,
    previousState: Schema_optionalKey(optionalRestJsonMember(AlarmState)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(1023))),
    ),
  }).annotate({ identifier: "AlarmStateChangeDetail" }),
);

export type AlarmStateChangeDetail = typeof AlarmStateChangeDetail.Type;

export const TestRunSourceEventError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorCode: TestRunSourceEventErrorCode,
    errorMessage: Schema_String.check(Schema_isMaxCodePoints(2048)),
  }).annotate({ identifier: "TestRunSourceEventError" }),
);

export type TestRunSourceEventError = typeof TestRunSourceEventError.Type;

export const EksLabelSelectorRequirement = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      key: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(317),
        schemaPattern_29,
      ),
      operator: EksLabelSelectorOperator,
      values: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(63),
              schemaPattern_28,
            ),
          ).check(Schema_isMaxLength(20)),
        ),
      ),
    }).annotate({ identifier: "EksLabelSelectorRequirement" }),
);

export type EksLabelSelectorRequirement =
  typeof EksLabelSelectorRequirement.Type;

export const ServicePolicyDisassociatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      policyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
        ),
      ),
      policyOwnerAccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      policySource: Schema_optionalKey(
        optionalRestJsonMember(PolicyValueSource),
      ),
      reason: Schema_optionalKey(
        optionalRestJsonMember(PolicyDisassociationReason),
      ),
    }).annotate({ identifier: "ServicePolicyDisassociatedMetadata" }),
  );

export type ServicePolicyDisassociatedMetadata =
  typeof ServicePolicyDisassociatedMetadata.Type;

export const SystemUserJourneyCreatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userJourneyName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      associatedServices: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceReference)),
      ),
    }).annotate({ identifier: "SystemUserJourneyCreatedMetadata" }),
  );

export type SystemUserJourneyCreatedMetadata =
  typeof SystemUserJourneyCreatedMetadata.Type;

export const SystemUserJourneyDeletedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userJourneyName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      associatedServicesAtDeletion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceReference)),
      ),
    }).annotate({ identifier: "SystemUserJourneyDeletedMetadata" }),
  );

export type SystemUserJourneyDeletedMetadata =
  typeof SystemUserJourneyDeletedMetadata.Type;

export const ServiceReferenceChanges = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    added: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceReference)),
    ),
    removed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceReference)),
    ),
  }).annotate({ identifier: "ServiceReferenceChanges" }),
);

export type ServiceReferenceChanges = typeof ServiceReferenceChanges.Type;

export const CreateSystemResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(60),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(615))),
    ),
    availabilitySlo: Schema_optionalKey(
      optionalRestJsonMember(AvailabilitySlo),
    ),
    multiAz: Schema_optionalKey(optionalRestJsonMember(MultiAzTargets)),
    multiRegion: Schema_optionalKey(optionalRestJsonMember(MultiRegionTargets)),
    dataRecovery: Schema_optionalKey(
      optionalRestJsonMember(DataRecoveryTargets),
    ),
    sharingEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreatePolicyRequest = typeof CreatePolicyRequest.Type;

export const UpdatePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(615))),
    ),
    availabilitySlo: Schema_optionalKey(
      optionalRestJsonMember(AvailabilitySlo),
    ),
    multiAz: Schema_optionalKey(optionalRestJsonMember(MultiAzTargets)),
    multiRegion: Schema_optionalKey(optionalRestJsonMember(MultiRegionTargets)),
    dataRecovery: Schema_optionalKey(
      optionalRestJsonMember(DataRecoveryTargets),
    ),
    sharingEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdatePolicyRequest = typeof UpdatePolicyRequest.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(60),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(615))),
    ),
    availabilitySlo: Schema_optionalKey(
      optionalRestJsonMember(AvailabilitySlo),
    ),
    multiAz: Schema_optionalKey(optionalRestJsonMember(MultiAzTargets)),
    multiRegion: Schema_optionalKey(optionalRestJsonMember(MultiRegionTargets)),
    dataRecovery: Schema_optionalKey(
      optionalRestJsonMember(DataRecoveryTargets),
    ),
    sharingEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    organizationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(34),
          schemaPattern_17,
        ),
      ),
    ),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    associatedServiceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Policy" }),
);

export type Policy = typeof Policy.Type;

export const PolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(60),
      schemaPattern_4,
    ),
    availabilitySlo: Schema_optionalKey(
      optionalRestJsonMember(AvailabilitySlo),
    ),
    multiAz: Schema_optionalKey(optionalRestJsonMember(MultiAzTargets)),
    multiRegion: Schema_optionalKey(optionalRestJsonMember(MultiRegionTargets)),
    dataRecovery: Schema_optionalKey(
      optionalRestJsonMember(DataRecoveryTargets),
    ),
    sharingEnabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    organizationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(34),
          schemaPattern_17,
        ),
      ),
    ),
    associatedServiceCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PolicySummary" }),
);

export type PolicySummary = typeof PolicySummary.Type;

export const TestRunPolicySnapshot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(60),
          schemaPattern_4,
        ),
      ),
    ),
    availabilitySlo: Schema_optionalKey(
      optionalRestJsonMember(AvailabilitySlo),
    ),
    multiAz: Schema_optionalKey(optionalRestJsonMember(MultiAzTargets)),
    multiRegion: Schema_optionalKey(optionalRestJsonMember(MultiRegionTargets)),
    dataRecovery: Schema_optionalKey(
      optionalRestJsonMember(DataRecoveryTargets),
    ),
  }).annotate({ identifier: "TestRunPolicySnapshot" }),
);

export type TestRunPolicySnapshot = typeof TestRunPolicySnapshot.Type;

export const CreateAssertionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assertion: Assertion,
    }),
);

export type CreateAssertionResponseContent =
  typeof CreateAssertionResponseContent.Type;

export const ListAssertionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      assertions: Schema_Array(Assertion),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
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
  Schema_Struct({
    resourceIdentifier: Schema_String,
    inputSource: Schema_optionalKey(optionalRestJsonMember(InputSource)),
    resource: Resource,
  }).annotate({ identifier: "ServiceResource" }),
);

export type ServiceResource = typeof ServiceResource.Type;

export const CreateServiceFunctionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceFunction: ServiceFunction,
    }),
  );

export type CreateServiceFunctionResponseContent =
  typeof CreateServiceFunctionResponseContent.Type;

export const ListServiceFunctionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceFunctions: Schema_Array(ServiceFunction),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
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
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    testTemplateArn: Schema_String.check(
      Schema_isMinCodePoints(31),
      schemaPattern_7,
    ),
    loggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LoggingConfiguration),
    ),
    stopConditions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StopCondition)),
    ),
    roleName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(576),
          schemaPattern_8,
        ),
      ),
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(TestParameters)),
  }),
);

export type CreateTestRequest = typeof CreateTestRequest.Type;

export const UpdateTestRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testId: Schema_String.check(Schema_isMinLength(1)),
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    loggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LoggingConfiguration),
    ),
    stopConditions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StopCondition)),
    ),
    roleName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(576),
          schemaPattern_8,
        ),
      ),
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(TestParameters)),
  }),
);

export type UpdateTestRequest = typeof UpdateTestRequest.Type;

export const Test = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testId: Schema_String.check(Schema_isMinLength(1)),
    testTemplateArn: Schema_String.check(
      Schema_isMinCodePoints(31),
      schemaPattern_7,
    ),
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    name: Schema_String,
    actions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TestAction)),
    ),
    loggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LoggingConfiguration),
    ),
    stopConditions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StopCondition)),
    ),
    roleName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(576),
          schemaPattern_8,
        ),
      ),
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(TestParameters)),
    totalTestRuns: Schema_Number.check(Schema_isFinite()),
    successfulTestRuns: Schema_Number.check(Schema_isFinite()),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "Test" }),
);

export type Test = typeof Test.Type;

export const DeleteTestSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testId: Schema_String.check(Schema_isMinLength(1)),
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    testSources: Schema_Array(TestSourceInput).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }),
);

export type DeleteTestSourcesRequest = typeof DeleteTestSourcesRequest.Type;

export const PutTestSourcesRequest = DeleteTestSourcesRequest;

export type PutTestSourcesRequest = typeof PutTestSourcesRequest.Type;

export const GetDependencyInsightsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      overview: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      insights: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DependencyInsight).check(Schema_isMaxLength(5)),
        ),
      ),
      status: DependencyInsightsStatus,
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      errorCode: Schema_optionalKey(
        optionalRestJsonMember(DependencyInsightsErrorCode),
      ),
      errorMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type GetDependencyInsightsResponseContent =
  typeof GetDependencyInsightsResponseContent.Type;

export const ListFailureModeFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      findingsSummary: Schema_Array(FindingSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListFailureModeFindingsResponseContent =
  typeof ListFailureModeFindingsResponseContent.Type;

export const GetFailureModeFindingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      finding: Schema_optionalKey(optionalRestJsonMember(Finding)),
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
    Schema_Struct({
      testRuns: Schema_Array(TestRunSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListTestRunsResponseContent =
  typeof ListTestRunsResponseContent.Type;

export const ListResolvedTestRunTargetResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resolvedTargetResources: Schema_Array(ResolvedTargetResource).check(
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListResolvedTestRunTargetResourcesResponseContent =
  typeof ListResolvedTestRunTargetResourcesResponseContent.Type;

export const ListTestRunDependenciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dependencies: Schema_Array(TestRunDependencySummary).check(
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListTestRunDependenciesResponseContent =
  typeof ListTestRunDependenciesResponseContent.Type;

export const ListTestRunEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      events: Schema_Array(TestRunEvent).check(Schema_isMaxLength(100)),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListTestRunEventsResponseContent =
  typeof ListTestRunEventsResponseContent.Type;

export const ListTestSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      testSources: Schema_Array(TestSourceSummary).check(
        Schema_isMaxLength(25),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListTestSourcesResponseContent =
  typeof ListTestSourcesResponseContent.Type;

export const ServiceReportConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reportOutputs: Schema_Array(ReportOutputConfiguration).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
  }).annotate({ identifier: "ServiceReportConfiguration" }),
);

export type ServiceReportConfiguration = typeof ServiceReportConfiguration.Type;

export const TestRunReportConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reportOutput: Schema_Array(ReportOutputConfiguration).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
  }).annotate({ identifier: "TestRunReportConfiguration" }),
);

export type TestRunReportConfiguration = typeof TestRunReportConfiguration.Type;

export const ServiceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(60),
      schemaPattern_4,
    ),
    associatedSystems: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AssociatedSystem).check(Schema_isMaxLength(20)),
      ),
    ),
    regions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMinCodePoints(6), schemaPattern_5),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    policyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    assessmentStatus: Schema_optionalKey(
      optionalRestJsonMember(AssessmentStatus),
    ),
    devOpsAgentStatus: Schema_optionalKey(
      optionalRestJsonMember(DevOpsAgentConnectionStatus),
    ),
    devOpsAgentSpaceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_18,
        ),
      ),
    ),
    openFindingsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    resolvedFindingsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    dependencyDiscovery: Schema_optionalKey(
      optionalRestJsonMember(DependencyDiscoveryConfig),
    ),
    achievability: Schema_optionalKey(optionalRestJsonMember(Achievability)),
    organizationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(34),
          schemaPattern_17,
        ),
      ),
    ),
    ouId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(16),
          Schema_isMaxCodePoints(68),
          schemaPattern_12,
        ),
      ),
    ),
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ServiceSummary" }),
);

export type ServiceSummary = typeof ServiceSummary.Type;

export const AssessmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assessmentId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_9,
    ),
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    assessmentStatus: Schema_optionalKey(
      optionalRestJsonMember(AssessmentStatus),
    ),
    assessmentStep: Schema_optionalKey(optionalRestJsonMember(AssessmentStep)),
    totalFindings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    errorCode: Schema_optionalKey(optionalRestJsonMember(AssessmentErrorCode)),
    assessmentCost: Schema_optionalKey(optionalRestJsonMember(AssessmentCost)),
    billableAssessmentUnitCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    achievability: Schema_optionalKey(optionalRestJsonMember(Achievability)),
  }).annotate({ identifier: "AssessmentSummary" }),
);

export type AssessmentSummary = typeof AssessmentSummary.Type;

export const TestTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testTemplateArn: Schema_String.check(
      Schema_isMinCodePoints(31),
      schemaPattern_7,
    ),
    name: Schema_String,
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TestTemplateParameter)),
    ),
    actions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TestAction)),
    ),
  }).annotate({ identifier: "TestTemplate" }),
);

export type TestTemplate = typeof TestTemplate.Type;

export const DependencySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dependencyId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_9,
    ),
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    dependencyName: Schema_String,
    dnsName: Schema_String,
    location: Schema_String,
    lastDetectedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    sourceRegions: Schema_Array(
      Schema_String.check(Schema_isMinCodePoints(6), schemaPattern_5),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
    provider: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    queryRange: QueryRange,
    criticality: DependencyCriticality,
    comment: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DependencySummary" }),
);

export type DependencySummary = typeof DependencySummary.Type;

export const ServiceTopologyEdgeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceResourceIdentifier: Schema_String,
    destinationResourceIdentifier: Schema_String,
    sourceRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(6), schemaPattern_5),
      ),
    ),
    destinationRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(6), schemaPattern_5),
      ),
    ),
    sourceAccount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_21,
        ),
      ),
    ),
    destinationAccount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_21,
        ),
      ),
    ),
    properties: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EdgePropertySummary).check(Schema_isMaxLength(3)),
      ),
    ),
  }).annotate({ identifier: "ServiceTopologyEdgeSummary" }),
);

export type ServiceTopologyEdgeSummary = typeof ServiceTopologyEdgeSummary.Type;

export const TestRunSourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        successCriteriaAlarm: TestRunSuccessCriteriaAlarmSummary,
      }).annotate({ title: "successCriteriaAlarm" }),
      Schema_Struct({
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
  Schema_Union(
    [
      Schema_Struct({
        s3ReportOutput: S3ReportOutput,
      }).annotate({ title: "s3ReportOutput" }),
      Schema_Struct({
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
  Schema_Struct({
    availabilitySlo: Schema_optionalKey(optionalRestJsonMember(SloSource)),
    multiAzRto: Schema_optionalKey(optionalRestJsonMember(TargetSource)),
    multiAzRpo: Schema_optionalKey(optionalRestJsonMember(TargetSource)),
    multiAzDrApproach: Schema_optionalKey(
      optionalRestJsonMember(DisasterRecoverySource),
    ),
    multiRegionRto: Schema_optionalKey(optionalRestJsonMember(TargetSource)),
    multiRegionRpo: Schema_optionalKey(optionalRestJsonMember(TargetSource)),
    multiRegionDrApproach: Schema_optionalKey(
      optionalRestJsonMember(DisasterRecoverySource),
    ),
    dataRecoveryTimeBetweenBackups: Schema_optionalKey(
      optionalRestJsonMember(TargetSource),
    ),
  }).annotate({ identifier: "EffectivePolicyValues" }),
);

export type EffectivePolicyValues = typeof EffectivePolicyValues.Type;

export const PolicyEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String,
    description: Schema_String,
    eventMetadata: Schema_optionalKey(
      optionalRestJsonMember(PolicyEventMetadata),
    ),
  }).annotate({ identifier: "PolicyEventDetails" }),
);

export type PolicyEventDetails = typeof PolicyEventDetails.Type;

export const TestRunSourceEventDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        alarmStateChange: AlarmStateChangeDetail,
      }).annotate({ title: "alarmStateChange" }),
      Schema_Struct({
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
  Schema_Struct({
    matchLabels: Schema_optionalKey(optionalRestJsonMember(EksLabelMap)),
    matchExpressions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(EksLabelSelectorRequirement)
          .annotate({ format: "password" })
          .check(Schema_isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "EksLabelSelector" }),
);

export type EksLabelSelector = typeof EksLabelSelector.Type;

export const ServiceEventMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        serviceCreated: ServiceCreatedMetadata,
      }).annotate({ title: "serviceCreated" }),
      Schema_Struct({
        serviceDeleted: ServiceDeletedMetadata,
      }).annotate({ title: "serviceDeleted" }),
      Schema_Struct({
        serviceSystemAssociated: ServiceSystemAssociatedMetadata,
      }).annotate({ title: "serviceSystemAssociated" }),
      Schema_Struct({
        serviceSystemDisassociated: ServiceSystemDisassociatedMetadata,
      }).annotate({ title: "serviceSystemDisassociated" }),
      Schema_Struct({
        serviceResourcesAssociated: ServiceResourcesAssociatedMetadata,
      }).annotate({ title: "serviceResourcesAssociated" }),
      Schema_Struct({
        serviceResourcesDisassociated: ServiceResourcesDisassociatedMetadata,
      }).annotate({ title: "serviceResourcesDisassociated" }),
      Schema_Struct({
        serviceWorkflowUpdated: ServiceWorkflowUpdatedMetadata,
      }).annotate({ title: "serviceWorkflowUpdated" }),
      Schema_Struct({
        serviceInputSourcesUpdated: ServiceInputSourcesUpdatedMetadata,
      }).annotate({ title: "serviceInputSourcesUpdated" }),
      Schema_Struct({
        servicePolicyAssociated: ServicePolicyAssociatedMetadata,
      }).annotate({ title: "servicePolicyAssociated" }),
      Schema_Struct({
        servicePolicyDisassociated: ServicePolicyDisassociatedMetadata,
      }).annotate({ title: "servicePolicyDisassociated" }),
      Schema_Struct({
        serviceFunctionCreated: ServiceFunctionCreatedMetadata,
      }).annotate({ title: "serviceFunctionCreated" }),
      Schema_Struct({
        serviceFunctionUpdated: ServiceFunctionUpdatedMetadata,
      }).annotate({ title: "serviceFunctionUpdated" }),
      Schema_Struct({
        serviceFunctionDeleted: ServiceFunctionDeletedMetadata,
      }).annotate({ title: "serviceFunctionDeleted" }),
      Schema_Struct({
        serviceFunctionResourcesAdded: ServiceFunctionResourcesAddedMetadata,
      }).annotate({ title: "serviceFunctionResourcesAdded" }),
      Schema_Struct({
        serviceFunctionResourcesRemoved:
          ServiceFunctionResourcesRemovedMetadata,
      }).annotate({ title: "serviceFunctionResourcesRemoved" }),
      Schema_Struct({
        serviceAchievabilityUpdated: ServiceAchievabilityUpdatedMetadata,
      }).annotate({ title: "serviceAchievabilityUpdated" }),
      Schema_Struct({
        assertionCreated: AssertionCreatedMetadata,
      }).annotate({ title: "assertionCreated" }),
      Schema_Struct({
        assertionUpdated: AssertionUpdatedMetadata,
      }).annotate({ title: "assertionUpdated" }),
      Schema_Struct({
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
  Schema_Struct({
    journeyDescription: Schema_optionalKey(
      optionalRestJsonMember(StringChange),
    ),
    associatedServices: Schema_optionalKey(
      optionalRestJsonMember(ServiceReferenceChanges),
    ),
  }).annotate({ identifier: "UserJourneyChanges" }),
);

export type UserJourneyChanges = typeof UserJourneyChanges.Type;

export const CreatePolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
    Schema_Struct({
      policySummaries: Schema_Array(PolicySummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListPoliciesResponseContent =
  typeof ListPoliciesResponseContent.Type;

export const ListResourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceFunctionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      serviceResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceResource)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListResourcesResponseContent =
  typeof ListResourcesResponseContent.Type;

export const CreateTestResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    test: Test,
  }),
);

export type CreateTestResponseContent = typeof CreateTestResponseContent.Type;

export const GetTestResponseContent = CreateTestResponseContent;

export type GetTestResponseContent = typeof GetTestResponseContent.Type;

export const UpdateTestResponseContent = CreateTestResponseContent;

export type UpdateTestResponseContent = typeof UpdateTestResponseContent.Type;

export const CreateServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(60),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(615))),
    ),
    associatedSystems: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AssociatedSystem).check(Schema_isMaxLength(20)),
      ),
    ),
    policyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    regions: Schema_Array(
      Schema_String.check(Schema_isMinCodePoints(6), schemaPattern_5),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
    permissionModel: PermissionModel,
    dependencyDiscovery: Schema_optionalKey(
      optionalRestJsonMember(DependencyDiscoveryInput),
    ),
    reportConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ServiceReportConfiguration),
    ),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    devOpsAgentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DevOpsAgentConfiguration),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateServiceRequest = typeof CreateServiceRequest.Type;

export const UpdateServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(615))),
    ),
    associatedSystems: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AssociatedSystem).check(Schema_isMaxLength(20)),
      ),
    ),
    policyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    regions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMinCodePoints(6), schemaPattern_5),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    permissionModel: Schema_optionalKey(
      optionalRestJsonMember(PermissionModel),
    ),
    dependencyDiscovery: Schema_optionalKey(
      optionalRestJsonMember(DependencyDiscoveryInput),
    ),
    reportConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ServiceReportConfiguration),
    ),
    devOpsAgentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DevOpsAgentConfiguration),
    ),
  }),
);

export type UpdateServiceRequest = typeof UpdateServiceRequest.Type;

export const ListServicesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      serviceSummaries: Schema_Array(ServiceSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListServicesResponseContent =
  typeof ListServicesResponseContent.Type;

export const ListFailureModeAssessmentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      assessmentSummaries: Schema_Array(AssessmentSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListFailureModeAssessmentsResponseContent =
  typeof ListFailureModeAssessmentsResponseContent.Type;

export const GetTestTemplateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      testTemplate: TestTemplate,
    }),
);

export type GetTestTemplateResponseContent =
  typeof GetTestTemplateResponseContent.Type;

export const ListDependenciesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dependencySummaries: Schema_Array(DependencySummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListDependenciesResponseContent =
  typeof ListDependenciesResponseContent.Type;

export const ListServiceTopologyEdgesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceTopologyEdgeSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceTopologyEdgeSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListServiceTopologyEdgesResponseContent =
  typeof ListServiceTopologyEdgesResponseContent.Type;

export const ListTestRunSourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testRunSources: Schema_Array(TestRunSourceSummary).check(
        Schema_isMaxLength(25),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListTestRunSourcesResponseContent =
  typeof ListTestRunSourcesResponseContent.Type;

export const ReportGenerationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reportType: ReportType,
    status: ReportGenerationStatus,
    serviceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    assessmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_9,
        ),
      ),
    ),
    testRunId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    testTemplateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern_7),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    reportOutput: Schema_optionalKey(optionalRestJsonMember(ReportOutput)),
  }).annotate({ identifier: "ReportGenerationResult" }),
);

export type ReportGenerationResult = typeof ReportGenerationResult.Type;

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    name: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(60),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(615))),
    ),
    associatedSystems: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AssociatedSystem).check(Schema_isMaxLength(20)),
      ),
    ),
    policyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    regions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMinCodePoints(6), schemaPattern_5),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    permissionModel: Schema_optionalKey(
      optionalRestJsonMember(PermissionModel),
    ),
    dependencyDiscovery: Schema_optionalKey(
      optionalRestJsonMember(DependencyDiscoveryConfig),
    ),
    effectivePolicyValues: Schema_optionalKey(
      optionalRestJsonMember(EffectivePolicyValues),
    ),
    achievability: Schema_optionalKey(optionalRestJsonMember(Achievability)),
    reportConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ServiceReportConfiguration),
    ),
    kmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    estimatedAssessmentCost: Schema_optionalKey(
      optionalRestJsonMember(AssessmentCost),
    ),
    resourceDiscovery: Schema_optionalKey(
      optionalRestJsonMember(ResourceDiscoveryStatus),
    ),
    assessmentStatus: Schema_optionalKey(
      optionalRestJsonMember(AssessmentStatus),
    ),
    rerunAssessment: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    openFindingsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    resolvedFindingsCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    organizationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(34),
          schemaPattern_17,
        ),
      ),
    ),
    ouId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(16),
          Schema_isMaxCodePoints(68),
          schemaPattern_12,
        ),
      ),
    ),
    accountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_11,
        ),
      ),
    ),
    devOpsAgentConfiguration: Schema_optionalKey(
      optionalRestJsonMember(DevOpsAgentConfigurationView),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Service" }),
);

export type Service = typeof Service.Type;

export const PolicyEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_9,
    ),
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    eventType: PolicyEventType,
    policyArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    actor: EventActor,
    eventDetails: PolicyEventDetails,
  }).annotate({ identifier: "PolicyEvent" }),
);

export type PolicyEvent = typeof PolicyEvent.Type;

export const TestRunSourceEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    sourceArn: Schema_String.check(
      Schema_isMinCodePoints(31),
      Schema_isMaxCodePoints(1024),
      schemaPattern_13,
    ),
    eventType: TestRunSourceEventType,
    detail: TestRunSourceEventDetail,
  }).annotate({ identifier: "TestRunSourceEvent" }),
);

export type TestRunSourceEvent = typeof TestRunSourceEvent.Type;

export const EksSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    namespaces: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern_22,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
    labelSelector: Schema_optionalKey(optionalRestJsonMember(EksLabelSelector)),
  }).annotate({ identifier: "EksSource" }),
);

export type EksSource = typeof EksSource.Type;

export const ServiceEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String,
    description: Schema_String,
    eventMetadata: Schema_optionalKey(
      optionalRestJsonMember(ServiceEventMetadata),
    ),
  }).annotate({ identifier: "ServiceEventDetails" }),
);

export type ServiceEventDetails = typeof ServiceEventDetails.Type;

export const SystemUserJourneyUpdatedMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userJourneyName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      changes: Schema_optionalKey(optionalRestJsonMember(UserJourneyChanges)),
    }).annotate({ identifier: "SystemUserJourneyUpdatedMetadata" }),
  );

export type SystemUserJourneyUpdatedMetadata =
  typeof SystemUserJourneyUpdatedMetadata.Type;

export const CreateReportResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      reportGenerationResult: ReportGenerationResult,
    }),
);

export type CreateReportResponseContent =
  typeof CreateReportResponseContent.Type;

export const ListReportsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reportGenerationResults: Schema_Array(ReportGenerationResult),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_10,
        ),
      ),
    ),
  }),
);

export type ListReportsResponseContent = typeof ListReportsResponseContent.Type;

export const TestRun = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testRunId: Schema_String.check(Schema_isMinLength(1)),
    testId: Schema_String.check(Schema_isMinLength(1)),
    status: TestRunStatus,
    serviceArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    startedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    experiments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ExperimentDetails)),
    ),
    eventCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(TestParameters)),
    errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    stopConditions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StopCondition)),
    ),
    loggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LoggingConfiguration),
    ),
    roleName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(576),
          schemaPattern_8,
        ),
      ),
    ),
    testTemplateArn: Schema_String.check(
      Schema_isMinCodePoints(31),
      schemaPattern_7,
    ),
    reportConfiguration: Schema_optionalKey(
      optionalRestJsonMember(TestRunReportConfiguration),
    ),
    policy: Schema_optionalKey(optionalRestJsonMember(TestRunPolicySnapshot)),
    reportOutput: Schema_optionalKey(
      optionalRestJsonMember(ReportGenerationResult),
    ),
    regionSwitchPlanArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    regionSwitchExecutionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_20,
        ),
      ),
    ),
    permissionModel: Schema_optionalKey(
      optionalRestJsonMember(PermissionModel),
    ),
    regions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMinCodePoints(6), schemaPattern_5),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
    accountTargeting: Schema_optionalKey(
      optionalRestJsonMember(AccountTargeting),
    ),
    devOpsAgentInvestigation: Schema_optionalKey(
      optionalRestJsonMember(DevOpsAgentInvestigation),
    ),
  }).annotate({ identifier: "TestRun" }),
);

export type TestRun = typeof TestRun.Type;

export const CreateServiceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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

export const ListPolicyEventsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      events: Schema_Array(PolicyEvent),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListPolicyEventsResponseContent =
  typeof ListPolicyEventsResponseContent.Type;

export const ListTestRunSourceEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      testRunSourceEvents: Schema_Array(TestRunSourceEvent).check(
        Schema_isMaxLength(100),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListTestRunSourceEventsResponseContent =
  typeof ListTestRunSourceEventsResponseContent.Type;

export const ResourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        resourceTags: Schema_Array(ResourceTag).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      }).annotate({ title: "resourceTags" }),
      Schema_Struct({
        cfnStackArn: Schema_String.check(
          Schema_isMinCodePoints(31),
          schemaPattern,
        ),
      }).annotate({ title: "cfnStackArn" }),
      Schema_Struct({
        tfStateFileUrl: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_15,
        ),
      }).annotate({ title: "tfStateFileUrl" }),
      Schema_Struct({
        eks: EksSource,
      }).annotate({ title: "eks" }),
      Schema_Struct({
        designFileS3Url: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_15,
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
  Schema_Struct({
    inputSourceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_3,
    ),
    type: Schema_optionalKey(optionalRestJsonMember(InputSourceType)),
    resourceTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceTag).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    cfnStackArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
      ),
    ),
    tfStateFileUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_15,
        ),
      ),
    ),
    eks: Schema_optionalKey(optionalRestJsonMember(EksSource)),
    designFileS3Url: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_15,
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "InputSourceSummary" }),
);

export type InputSourceSummary = typeof InputSourceSummary.Type;

export const ServiceEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_9,
    ),
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    eventType: ServiceEventType,
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    actor: EventActor,
    eventDetails: ServiceEventDetails,
  }).annotate({ identifier: "ServiceEvent" }),
);

export type ServiceEvent = typeof ServiceEvent.Type;

export const SystemEventMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        systemCreated: SystemCreatedMetadata,
      }).annotate({ title: "systemCreated" }),
      Schema_Struct({
        systemDeleted: SystemDeletedMetadata,
      }).annotate({ title: "systemDeleted" }),
      Schema_Struct({
        systemUserJourneyCreated: SystemUserJourneyCreatedMetadata,
      }).annotate({ title: "systemUserJourneyCreated" }),
      Schema_Struct({
        systemUserJourneyUpdated: SystemUserJourneyUpdatedMetadata,
      }).annotate({ title: "systemUserJourneyUpdated" }),
      Schema_Struct({
        systemUserJourneyDeleted: SystemUserJourneyDeletedMetadata,
      }).annotate({ title: "systemUserJourneyDeleted" }),
      Schema_Struct({
        systemServiceAssociated: SystemServiceAssociatedMetadata,
      }).annotate({ title: "systemServiceAssociated" }),
      Schema_Struct({
        systemServiceDisassociated: SystemServiceDisassociatedMetadata,
      }).annotate({ title: "systemServiceDisassociated" }),
      Schema_Struct({
        systemPolicyAssociated: SystemPolicyAssociatedMetadata,
      }).annotate({ title: "systemPolicyAssociated" }),
      Schema_Struct({
        systemPolicyDisassociated: SystemPolicyDisassociatedMetadata,
      }).annotate({ title: "systemPolicyDisassociated" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SystemEventMetadata" }),
);

export type SystemEventMetadata = typeof SystemEventMetadata.Type;

export const GetTestRunResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testRun: TestRun,
  }),
);

export type GetTestRunResponseContent = typeof GetTestRunResponseContent.Type;

export const CreateInputSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serviceArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    resourceConfiguration: ResourceConfiguration,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateInputSourceRequest = typeof CreateInputSourceRequest.Type;

export const ListInputSourcesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      inputSourceSummaries: Schema_Array(InputSourceSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListInputSourcesResponseContent =
  typeof ListInputSourcesResponseContent.Type;

export const ListServiceEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      events: Schema_Array(ServiceEvent),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type ListServiceEventsResponseContent =
  typeof ListServiceEventsResponseContent.Type;

export const SystemEventDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String,
    description: Schema_String,
    eventMetadata: Schema_optionalKey(
      optionalRestJsonMember(SystemEventMetadata),
    ),
  }).annotate({ identifier: "SystemEventDetails" }),
);

export type SystemEventDetails = typeof SystemEventDetails.Type;

export const SystemEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_9,
    ),
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    eventType: SystemEventType,
    systemArn: Schema_String.check(Schema_isMinCodePoints(31), schemaPattern),
    actor: EventActor,
    eventDetails: SystemEventDetails,
  }).annotate({ identifier: "SystemEvent" }),
);

export type SystemEvent = typeof SystemEvent.Type;

export const ListSystemEventsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      events: Schema_Array(SystemEvent),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type ListSystemEventsResponseContent =
  typeof ListSystemEventsResponseContent.Type;
