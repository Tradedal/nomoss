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
  Schema_isPattern(new globalThis.RegExp("^[\\u0021-\\u007E]+$", "u")),
);

export const CreateSuiteDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      suiteDefinitionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(36),
          ),
        ),
      ),
      suiteDefinitionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      suiteDefinitionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateSuiteDefinitionResponseContent =
  typeof CreateSuiteDefinitionResponseContent.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ValidationException = InternalServerException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteSuiteDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      suiteDefinitionId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(36),
      ),
    }),
);

export type DeleteSuiteDefinitionRequest =
  typeof DeleteSuiteDefinitionRequest.Type;

export const GetEndpointResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    endpoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(45),
          Schema_isMaxCodePoints(75),
        ),
      ),
    ),
  }),
);

export type GetEndpointResponseContent = typeof GetEndpointResponseContent.Type;

export const ResourceNotFoundException = InternalServerException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const GetSuiteDefinitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    suiteDefinitionId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(36),
    ),
    suiteDefinitionVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
  }),
);

export type GetSuiteDefinitionRequest = typeof GetSuiteDefinitionRequest.Type;

export const GetSuiteRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    suiteDefinitionId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(36),
    ),
    suiteRunId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(36),
    ),
  }),
);

export type GetSuiteRunRequest = typeof GetSuiteRunRequest.Type;

export const GetSuiteRunReportRequest = GetSuiteRunRequest;

export type GetSuiteRunReportRequest = typeof GetSuiteRunReportRequest.Type;

export const GetSuiteRunReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      qualificationReportDownloadUrl: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type GetSuiteRunReportResponseContent =
  typeof GetSuiteRunReportResponseContent.Type;

export const ListSuiteDefinitionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
);

export type ListSuiteDefinitionsRequest =
  typeof ListSuiteDefinitionsRequest.Type;

export const ListSuiteRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    suiteDefinitionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(36),
        ),
      ),
    ),
    suiteDefinitionVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(255),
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
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }),
);

export type ListSuiteRunsRequest = typeof ListSuiteRunsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StartSuiteRunResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      suiteRunId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(36),
          ),
        ),
      ),
      suiteRunArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endpoint: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(45),
            Schema_isMaxCodePoints(75),
          ),
        ),
      ),
    }),
);

export type StartSuiteRunResponseContent =
  typeof StartSuiteRunResponseContent.Type;

export const ConflictException = InternalServerException;

export type ConflictException = typeof ConflictException.Type;

export const StopSuiteRunRequest = GetSuiteRunRequest;

export type StopSuiteRunRequest = typeof StopSuiteRunRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateSuiteDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      suiteDefinitionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(36),
          ),
        ),
      ),
      suiteDefinitionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      suiteDefinitionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      suiteDefinitionVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type UpdateSuiteDefinitionResponseContent =
  typeof UpdateSuiteDefinitionResponseContent.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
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

export const AuthenticationMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthenticationMethod" }),
);

export type AuthenticationMethod = typeof AuthenticationMethod.Type;

export const SuiteRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SuiteRunStatus" }),
);

export type SuiteRunStatus = typeof SuiteRunStatus.Type;

export const DeviceUnderTest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    certificateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    deviceRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "DeviceUnderTest" }),
);

export type DeviceUnderTest = typeof DeviceUnderTest.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Protocol" }),
);

export type Protocol = typeof Protocol.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const TestCaseScenarioType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestCaseScenarioType" }),
);

export type TestCaseScenarioType = typeof TestCaseScenarioType.Type;

export const TestCaseScenarioStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TestCaseScenarioStatus" }),
);

export type TestCaseScenarioStatus = typeof TestCaseScenarioStatus.Type;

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
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    certificateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    deviceRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    authenticationMethod: Schema_optionalKey(
      optionalRestJsonMember(AuthenticationMethod),
    ),
  }),
);

export type GetEndpointRequest = typeof GetEndpointRequest.Type;

export const SuiteRunInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    suiteDefinitionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(36),
        ),
      ),
    ),
    suiteDefinitionVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    suiteDefinitionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    suiteRunId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(36),
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(SuiteRunStatus)),
    passed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    failed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SuiteRunInformation" }),
);

export type SuiteRunInformation = typeof SuiteRunInformation.Type;

export const SuiteRunConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    primaryDevice: DeviceUnderTest,
    selectedTestList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(36),
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
      ),
    ),
    parallelRun: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "SuiteRunConfiguration" }),
);

export type SuiteRunConfiguration = typeof SuiteRunConfiguration.Type;

export const SuiteDefinitionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      suiteDefinitionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      devices: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DeviceUnderTest).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(2),
          ),
        ),
      ),
      intendedForQualification: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      isLongDurationTest: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      rootGroup: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
      ),
      devicePermissionRoleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
      ),
      protocol: Schema_optionalKey(optionalRestJsonMember(Protocol)),
    }).annotate({ identifier: "SuiteDefinitionConfiguration" }),
);

export type SuiteDefinitionConfiguration =
  typeof SuiteDefinitionConfiguration.Type;

export const SuiteDefinitionInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    suiteDefinitionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(36),
        ),
      ),
    ),
    suiteDefinitionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    defaultDevices: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(DeviceUnderTest).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    intendedForQualification: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    isLongDurationTest: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    protocol: Schema_optionalKey(optionalRestJsonMember(Protocol)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SuiteDefinitionInformation" }),
);

export type SuiteDefinitionInformation = typeof SuiteDefinitionInformation.Type;

export const TestCaseScenario = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testCaseScenarioId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    testCaseScenarioType: Schema_optionalKey(
      optionalRestJsonMember(TestCaseScenarioType),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(TestCaseScenarioStatus)),
    failure: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    systemMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TestCaseScenario" }),
);

export type TestCaseScenario = typeof TestCaseScenario.Type;

export const ListSuiteRunsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      suiteRunsList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SuiteRunInformation)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
);

export type ListSuiteRunsResponseContent =
  typeof ListSuiteRunsResponseContent.Type;

export const StartSuiteRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    suiteDefinitionId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(36),
    ),
    suiteDefinitionVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    suiteRunConfiguration: SuiteRunConfiguration,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type StartSuiteRunRequest = typeof StartSuiteRunRequest.Type;

export const CreateSuiteDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      suiteDefinitionConfiguration: SuiteDefinitionConfiguration,
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      clientToken: Schema_optionalKey(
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

export type CreateSuiteDefinitionRequest =
  typeof CreateSuiteDefinitionRequest.Type;

export const GetSuiteDefinitionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      suiteDefinitionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(36),
          ),
        ),
      ),
      suiteDefinitionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      suiteDefinitionVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      latestVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      suiteDefinitionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SuiteDefinitionConfiguration),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetSuiteDefinitionResponseContent =
  typeof GetSuiteDefinitionResponseContent.Type;

export const UpdateSuiteDefinitionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      suiteDefinitionId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(36),
      ),
      suiteDefinitionConfiguration: SuiteDefinitionConfiguration,
    }),
);

export type UpdateSuiteDefinitionRequest =
  typeof UpdateSuiteDefinitionRequest.Type;

export const ListSuiteDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      suiteDefinitionInformationList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SuiteDefinitionInformation)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }),
  );

export type ListSuiteDefinitionsResponseContent =
  typeof ListSuiteDefinitionsResponseContent.Type;

export const TestCaseRun = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    testCaseRunId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(36),
        ),
      ),
    ),
    testCaseDefinitionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(36),
        ),
      ),
    ),
    testCaseDefinitionName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(Status)),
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
    logUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    warnings: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    failure: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    testScenarios: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TestCaseScenario)),
    ),
  }).annotate({ identifier: "TestCaseRun" }),
);

export type TestCaseRun = typeof TestCaseRun.Type;

export const GroupResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(36),
        ),
      ),
    ),
    groupName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tests: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TestCaseRun)),
    ),
  }).annotate({ identifier: "GroupResult" }),
);

export type GroupResult = typeof GroupResult.Type;

export const TestResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GroupResult)),
    ),
  }).annotate({ identifier: "TestResult" }),
);

export type TestResult = typeof TestResult.Type;

export const GetSuiteRunResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    suiteDefinitionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(36),
        ),
      ),
    ),
    suiteDefinitionVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    suiteRunId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(36),
        ),
      ),
    ),
    suiteRunArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    suiteRunConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SuiteRunConfiguration),
    ),
    testResult: Schema_optionalKey(optionalRestJsonMember(TestResult)),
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
    status: Schema_optionalKey(optionalRestJsonMember(SuiteRunStatus)),
    errorReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type GetSuiteRunResponseContent = typeof GetSuiteRunResponseContent.Type;
