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
      "^arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2,4}(-[a-z]{2,4})?-[a-z]+-\\d{1}:\\d{12}:canary:[0-9a-z_\\-]{1,255}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-z_\\-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:kms:[a-z]{2,4}(-[a-z]{2,4})?-[a-z]+-\\d{1}:\\d{12}:key\\/[\\w\\-\\/]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2,4}(-[a-z]{2,4})?-[a-z]+-\\d{1}:\\d{12}:(canary|group):[0-9a-z_\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-z]{2}-((iso[a-z]{0,1}-)|(gov-)){0,1}[a-z]+-{0,1}[0-9]{0,1}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([0-9a-zA-Z_-]+(\\/|\\.))*[0-9A-Za-z_\\\\-]+(\\.|::)[A-Za-z_][A-Za-z0-9_]*)?$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z_\\-\\.]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2,4}(-[a-z]{2,4})?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2,4}(-[a-z]{2,4})?-[a-z]+-\\d{1}:\\d{12}:group:[0-9a-z]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]([a-zA-Z0-9_])+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(-?\\d{1,5}\\.?\\d{0,2},){3}(-?\\d{1,5}\\.?\\d{0,2}){1}$",
      "u",
    ),
  ),
);

export const AssociateResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
  }),
);

export type AssociateResourceRequest = typeof AssociateResourceRequest.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = ConflictException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = ConflictException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = ConflictException;

export type ValidationException = typeof ValidationException.Type;

export const RequestEntityTooLargeException = ConflictException;

export type RequestEntityTooLargeException =
  typeof RequestEntityTooLargeException.Type;

export const DeleteCanaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    DeleteLambda: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteCanaryRequest = typeof DeleteCanaryRequest.Type;

export const DeleteGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }),
);

export type DeleteGroupRequest = typeof DeleteGroupRequest.Type;

export const DescribeCanariesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(252),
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
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    Names: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
  }),
);

export type DescribeCanariesRequest = typeof DescribeCanariesRequest.Type;

export const DescribeRuntimeVersionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(252),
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
    }),
);

export type DescribeRuntimeVersionsRequest =
  typeof DescribeRuntimeVersionsRequest.Type;

export const DisassociateResourceRequest = AssociateResourceRequest;

export type DisassociateResourceRequest =
  typeof DisassociateResourceRequest.Type;

export const GetCanaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    DryRunId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }),
);

export type GetCanaryRequest = typeof GetCanaryRequest.Type;

export const GetGroupRequest = DeleteGroupRequest;

export type GetGroupRequest = typeof GetGroupRequest.Type;

export const ListAssociatedGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_6,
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
            Schema_isLessThanOrEqualTo(20).annotate({
              expected: "a value less than or equal to 20",
            }),
          ),
        ),
      ),
      ResourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
);

export type ListAssociatedGroupsRequest =
  typeof ListAssociatedGroupsRequest.Type;

export const ListGroupResourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_6,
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
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    GroupIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
  }),
);

export type ListGroupResourcesRequest = typeof ListGroupResourcesRequest.Type;

export const ListGroupResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Resources: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1024),
            ),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ListGroupResourcesResponseContent =
  typeof ListGroupResourcesResponseContent.Type;

export const ListGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_6,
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
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
  }),
);

export type ListGroupsRequest = typeof ListGroupsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_7,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const BadRequestException = ConflictException;

export type BadRequestException = typeof BadRequestException.Type;

export const InternalFailureException = ConflictException;

export type InternalFailureException = typeof InternalFailureException.Type;

export const NotFoundException = ConflictException;

export type NotFoundException = typeof NotFoundException.Type;

export const TooManyRequestsException = ConflictException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const StartCanaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
  }),
);

export type StartCanaryRequest = typeof StartCanaryRequest.Type;

export const AccessDeniedException = ConflictException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const StopCanaryRequest = StartCanaryRequest;

export type StopCanaryRequest = typeof StopCanaryRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_7,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const VpcConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(16),
        ),
      ),
    ),
    SecurityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    Ipv6AllowedForDualStack: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "VpcConfigInput" }),
);

export type VpcConfigInput = typeof VpcConfigInput.Type;

export const ResourceToTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceToTag" }),
);

export type ResourceToTag = typeof ResourceToTag.Type;

export const ProvisionedResourceCleanupSetting =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ProvisionedResourceCleanupSetting" }),
  );

export type ProvisionedResourceCleanupSetting =
  typeof ProvisionedResourceCleanupSetting.Type;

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
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const BrowserType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BrowserType" }),
);

export type BrowserType = typeof BrowserType.Type;

export const RuntimeVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VersionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ReleaseDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DeprecationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RuntimeVersion" }),
);

export type RuntimeVersion = typeof RuntimeVersion.Type;

export const RunType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RunType" }),
);

export type RunType = typeof RunType.Type;

export const GroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "GroupSummary" }),
);

export type GroupSummary = typeof GroupSummary.Type;

export const DryRunConfigOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DryRunId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    LastDryRunExecutionStatus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "DryRunConfigOutput" }),
);

export type DryRunConfigOutput = typeof DryRunConfigOutput.Type;

export const RetryConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxRetries: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(2).annotate({
        expected: "a value less than or equal to 2",
      }),
    ),
  }).annotate({ identifier: "RetryConfigInput" }),
);

export type RetryConfigInput = typeof RetryConfigInput.Type;

export const EnvironmentVariablesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String.check(schemaPattern_14)).annotate({
      identifier: "EnvironmentVariablesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EnvironmentVariablesMap = typeof EnvironmentVariablesMap.Type;

export const CanaryRunConfigOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimeoutInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(3).annotate({
            expected: "a value greater than or equal to 3",
          }),
          Schema_isLessThanOrEqualTo(840).annotate({
            expected: "a value less than or equal to 840",
          }),
        ),
      ),
    ),
    MemoryInMB: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(960).annotate({
            expected: "a value greater than or equal to 960",
          }),
          Schema_isLessThanOrEqualTo(3008).annotate({
            expected: "a value less than or equal to 3008",
          }),
        ),
      ),
    ),
    ActiveTracing: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    EphemeralStorage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1024).annotate({
            expected: "a value greater than or equal to 1024",
          }),
          Schema_isLessThanOrEqualTo(10240).annotate({
            expected: "a value less than or equal to 10240",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "CanaryRunConfigOutput" }),
);

export type CanaryRunConfigOutput = typeof CanaryRunConfigOutput.Type;

export const CanaryTimeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Created: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModified: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastStarted: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastStopped: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CanaryTimeline" }),
);

export type CanaryTimeline = typeof CanaryTimeline.Type;

export const VpcConfigOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SubnetIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(16),
        ),
      ),
    ),
    SecurityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    Ipv6AllowedForDualStack: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "VpcConfigOutput" }),
);

export type VpcConfigOutput = typeof VpcConfigOutput.Type;

export const CanaryRunTimeline = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Started: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Completed: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    MetricTimestampForRunAndRetries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CanaryRunTimeline" }),
);

export type CanaryRunTimeline = typeof CanaryRunTimeline.Type;

export const CanaryDryRunConfigOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DryRunId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }).annotate({ identifier: "CanaryDryRunConfigOutput" }),
);

export type CanaryDryRunConfigOutput = typeof CanaryDryRunConfigOutput.Type;

export const BaseScreenshot = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScreenshotName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    IgnoreCoordinates: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_15)).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(20),
        ),
      ),
    ),
  }).annotate({ identifier: "BaseScreenshot" }),
);

export type BaseScreenshot = typeof BaseScreenshot.Type;

export const DependencyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DependencyType" }),
);

export type DependencyType = typeof DependencyType.Type;

export const EncryptionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionMode" }),
);

export type EncryptionMode = typeof EncryptionMode.Type;

export const RetryConfigOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxRetries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RetryConfigOutput" }),
);

export type RetryConfigOutput = typeof RetryConfigOutput.Type;

export const CanaryState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CanaryState" }),
);

export type CanaryState = typeof CanaryState.Type;

export const CanaryStateReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CanaryStateReasonCode" }),
);

export type CanaryStateReasonCode = typeof CanaryStateReasonCode.Type;

export const LocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LocationType" }),
);

export type LocationType = typeof LocationType.Type;

export const ReplicationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReplicationState" }),
);

export type ReplicationState = typeof ReplicationState.Type;

export const CanaryRunState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CanaryRunState" }),
);

export type CanaryRunState = typeof CanaryRunState.Type;

export const CanaryRunStateReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CanaryRunStateReasonCode" }),
);

export type CanaryRunStateReasonCode = typeof CanaryRunStateReasonCode.Type;

export const CanaryRunTestResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CanaryRunTestResult" }),
);

export type CanaryRunTestResult = typeof CanaryRunTestResult.Type;

export const AddReplicaLocationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Location: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_9,
    ),
    VpcConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfigInput)),
    KmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "AddReplicaLocationInput" }),
);

export type AddReplicaLocationInput = typeof AddReplicaLocationInput.Type;

export const CreateGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateGroupRequest = typeof CreateGroupRequest.Type;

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
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_7,
    ),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const Group = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    CreatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Group" }),
);

export type Group = typeof Group.Type;

export const DescribeCanariesLastRunRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(252),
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
      Names: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_2,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
        ),
      ),
      BrowserType: Schema_optionalKey(optionalRestJsonMember(BrowserType)),
    }),
);

export type DescribeCanariesLastRunRequest =
  typeof DescribeCanariesLastRunRequest.Type;

export const BrowserConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BrowserType: Schema_optionalKey(optionalRestJsonMember(BrowserType)),
  }).annotate({ identifier: "BrowserConfig" }),
);

export type BrowserConfig = typeof BrowserConfig.Type;

export const EngineConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EngineArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    BrowserType: Schema_optionalKey(optionalRestJsonMember(BrowserType)),
  }).annotate({ identifier: "EngineConfig" }),
);

export type EngineConfig = typeof EngineConfig.Type;

export const DescribeRuntimeVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RuntimeVersions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RuntimeVersion)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(252),
          ),
        ),
      ),
    }),
  );

export type DescribeRuntimeVersionsResponseContent =
  typeof DescribeRuntimeVersionsResponseContent.Type;

export const GetCanaryRunsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(252),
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
    DryRunId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    RunType: Schema_optionalKey(optionalRestJsonMember(RunType)),
  }),
);

export type GetCanaryRunsRequest = typeof GetCanaryRunsRequest.Type;

export const ListAssociatedGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Groups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GroupSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ListAssociatedGroupsResponseContent =
  typeof ListAssociatedGroupsResponseContent.Type;

export const ListGroupsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Groups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GroupSummary)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(252),
        ),
      ),
    ),
  }),
);

export type ListGroupsResponseContent = typeof ListGroupsResponseContent.Type;

export const StartCanaryDryRunResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DryRunConfig: Schema_optionalKey(
        optionalRestJsonMember(DryRunConfigOutput),
      ),
    }),
  );

export type StartCanaryDryRunResponseContent =
  typeof StartCanaryDryRunResponseContent.Type;

export const CanaryScheduleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Expression: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    DurationInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(31622400).annotate({
            expected: "a value less than or equal to 31622400",
          }),
        ),
      ),
    ),
    RetryConfig: Schema_optionalKey(optionalRestJsonMember(RetryConfigInput)),
  }).annotate({ identifier: "CanaryScheduleInput" }),
);

export type CanaryScheduleInput = typeof CanaryScheduleInput.Type;

export const CanaryRunConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TimeoutInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(3).annotate({
            expected: "a value greater than or equal to 3",
          }),
          Schema_isLessThanOrEqualTo(840).annotate({
            expected: "a value less than or equal to 840",
          }),
        ),
      ),
    ),
    MemoryInMB: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(960).annotate({
            expected: "a value greater than or equal to 960",
          }),
          Schema_isLessThanOrEqualTo(3008).annotate({
            expected: "a value less than or equal to 3008",
          }),
        ),
      ),
    ),
    ActiveTracing: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    EnvironmentVariables: Schema_optionalKey(
      optionalRestJsonMember(EnvironmentVariablesMap),
    ),
    EphemeralStorage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1024).annotate({
            expected: "a value greater than or equal to 1024",
          }),
          Schema_isLessThanOrEqualTo(10240).annotate({
            expected: "a value less than or equal to 10240",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "CanaryRunConfigInput" }),
);

export type CanaryRunConfigInput = typeof CanaryRunConfigInput.Type;

export const VisualReferenceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BaseScreenshots: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(BaseScreenshot)),
    ),
    BaseCanaryRunId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    BrowserType: Schema_optionalKey(optionalRestJsonMember(BrowserType)),
  }).annotate({ identifier: "VisualReferenceInput" }),
);

export type VisualReferenceInput = typeof VisualReferenceInput.Type;

export const VisualReferenceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BaseScreenshots: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(BaseScreenshot)),
    ),
    BaseCanaryRunId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    BrowserType: Schema_optionalKey(optionalRestJsonMember(BrowserType)),
  }).annotate({ identifier: "VisualReferenceOutput" }),
);

export type VisualReferenceOutput = typeof VisualReferenceOutput.Type;

export const Dependency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(DependencyType)),
    Reference: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "Dependency" }),
);

export type Dependency = typeof Dependency.Type;

export const S3EncryptionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EncryptionMode: Schema_optionalKey(optionalRestJsonMember(EncryptionMode)),
    KmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "S3EncryptionConfig" }),
);

export type S3EncryptionConfig = typeof S3EncryptionConfig.Type;

export const CanaryScheduleOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Expression: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    DurationInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(31622400).annotate({
            expected: "a value less than or equal to 31622400",
          }),
        ),
      ),
    ),
    RetryConfig: Schema_optionalKey(optionalRestJsonMember(RetryConfigOutput)),
  }).annotate({ identifier: "CanaryScheduleOutput" }),
);

export type CanaryScheduleOutput = typeof CanaryScheduleOutput.Type;

export const CanaryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: Schema_optionalKey(optionalRestJsonMember(CanaryState)),
    StateReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    StateReasonCode: Schema_optionalKey(
      optionalRestJsonMember(CanaryStateReasonCode),
    ),
  }).annotate({ identifier: "CanaryStatus" }),
);

export type CanaryStatus = typeof CanaryStatus.Type;

export const ReplicationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: Schema_optionalKey(optionalRestJsonMember(ReplicationState)),
    StateReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    StateReasonCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "ReplicationStatus" }),
);

export type ReplicationStatus = typeof ReplicationStatus.Type;

export const CanaryRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    State: Schema_optionalKey(optionalRestJsonMember(CanaryRunState)),
    StateReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    StateReasonCode: Schema_optionalKey(
      optionalRestJsonMember(CanaryRunStateReasonCode),
    ),
    TestResult: Schema_optionalKey(optionalRestJsonMember(CanaryRunTestResult)),
  }).annotate({ identifier: "CanaryRunStatus" }),
);

export type CanaryRunStatus = typeof CanaryRunStatus.Type;

export const CreateGroupResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Group: Schema_optionalKey(optionalRestJsonMember(Group)),
  }),
);

export type CreateGroupResponseContent = typeof CreateGroupResponseContent.Type;

export const GetGroupResponseContent = CreateGroupResponseContent;

export type GetGroupResponseContent = typeof GetGroupResponseContent.Type;

export const CanaryCodeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Bucket: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    S3Key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    S3Version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ZipFile: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(10000000),
        ),
      ),
    ),
    Handler: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ default: "" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_10,
        ),
      ),
    ),
    BlueprintTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_11,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
      ),
    ),
    Dependencies: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Dependency).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "CanaryCodeInput" }),
);

export type CanaryCodeInput = typeof CanaryCodeInput.Type;

export const CanaryCodeOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceLocationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Handler: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    BlueprintTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_11,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
      ),
    ),
    Dependencies: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Dependency).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "CanaryCodeOutput" }),
);

export type CanaryCodeOutput = typeof CanaryCodeOutput.Type;

export const ArtifactConfigInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Encryption: Schema_optionalKey(
      optionalRestJsonMember(S3EncryptionConfig),
    ),
  }).annotate({ identifier: "ArtifactConfigInput" }),
);

export type ArtifactConfigInput = typeof ArtifactConfigInput.Type;

export const ArtifactConfigOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Encryption: Schema_optionalKey(
      optionalRestJsonMember(S3EncryptionConfig),
    ),
  }).annotate({ identifier: "ArtifactConfigOutput" }),
);

export type ArtifactConfigOutput = typeof ArtifactConfigOutput.Type;

export const Replica = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Location: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    ReplicationStatus: Schema_optionalKey(
      optionalRestJsonMember(ReplicationStatus),
    ),
    CanaryState: Schema_optionalKey(optionalRestJsonMember(CanaryState)),
    LastModified: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    VpcConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfigOutput)),
  }).annotate({ identifier: "Replica" }),
);

export type Replica = typeof Replica.Type;

export const CanaryRun = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    ScheduledRunId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    RetryAttempt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(CanaryRunStatus)),
    Timeline: Schema_optionalKey(optionalRestJsonMember(CanaryRunTimeline)),
    ArtifactS3Location: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    DryRunConfig: Schema_optionalKey(
      optionalRestJsonMember(CanaryDryRunConfigOutput),
    ),
    BrowserType: Schema_optionalKey(optionalRestJsonMember(BrowserType)),
    Location: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "CanaryRun" }),
);

export type CanaryRun = typeof CanaryRun.Type;

export const CreateCanaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    Code: CanaryCodeInput,
    ArtifactS3Location: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    ExecutionRoleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_3,
    ),
    Schedule: CanaryScheduleInput,
    RunConfig: Schema_optionalKey(optionalRestJsonMember(CanaryRunConfigInput)),
    SuccessRetentionPeriodInDays: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
    ),
    FailureRetentionPeriodInDays: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
    ),
    RuntimeVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    VpcConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfigInput)),
    ResourcesToReplicateTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResourceToTag).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    ProvisionedResourceCleanup: Schema_optionalKey(
      optionalRestJsonMember(ProvisionedResourceCleanupSetting),
    ),
    BrowserConfigs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BrowserConfig).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    AddReplicaLocations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AddReplicaLocationInput).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    ArtifactConfig: Schema_optionalKey(
      optionalRestJsonMember(ArtifactConfigInput),
    ),
    KmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreateCanaryRequest = typeof CreateCanaryRequest.Type;

export const StartCanaryDryRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    Code: Schema_optionalKey(optionalRestJsonMember(CanaryCodeInput)),
    RuntimeVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    RunConfig: Schema_optionalKey(optionalRestJsonMember(CanaryRunConfigInput)),
    VpcConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfigInput)),
    ExecutionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    SuccessRetentionPeriodInDays: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
    ),
    FailureRetentionPeriodInDays: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
    ),
    VisualReference: Schema_optionalKey(
      optionalRestJsonMember(VisualReferenceInput),
    ),
    ArtifactS3Location: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ArtifactConfig: Schema_optionalKey(
      optionalRestJsonMember(ArtifactConfigInput),
    ),
    ProvisionedResourceCleanup: Schema_optionalKey(
      optionalRestJsonMember(ProvisionedResourceCleanupSetting),
    ),
    BrowserConfigs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BrowserConfig).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    VisualReferences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(VisualReferenceInput).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
  }),
);

export type StartCanaryDryRunRequest = typeof StartCanaryDryRunRequest.Type;

export const UpdateCanaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    Code: Schema_optionalKey(optionalRestJsonMember(CanaryCodeInput)),
    ExecutionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    RuntimeVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Schedule: Schema_optionalKey(optionalRestJsonMember(CanaryScheduleInput)),
    RunConfig: Schema_optionalKey(optionalRestJsonMember(CanaryRunConfigInput)),
    SuccessRetentionPeriodInDays: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
    ),
    FailureRetentionPeriodInDays: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
    ),
    VpcConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfigInput)),
    VisualReference: Schema_optionalKey(
      optionalRestJsonMember(VisualReferenceInput),
    ),
    ArtifactS3Location: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ArtifactConfig: Schema_optionalKey(
      optionalRestJsonMember(ArtifactConfigInput),
    ),
    ProvisionedResourceCleanup: Schema_optionalKey(
      optionalRestJsonMember(ProvisionedResourceCleanupSetting),
    ),
    DryRunId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    VisualReferences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(VisualReferenceInput).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    BrowserConfigs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BrowserConfig).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    AddReplicaLocations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AddReplicaLocationInput).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    RemoveReplicaLocations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ).check(Schema_isMinLength(1)),
      ),
    ),
    KmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type UpdateCanaryRequest = typeof UpdateCanaryRequest.Type;

export const MultiLocationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LocationType: Schema_optionalKey(optionalRestJsonMember(LocationType)),
    PrimaryLocation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    Replicas: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Replica).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    ReplicationState: Schema_optionalKey(
      optionalRestJsonMember(ReplicationState),
    ),
  }).annotate({ identifier: "MultiLocationConfig" }),
);

export type MultiLocationConfig = typeof MultiLocationConfig.Type;

export const GetCanaryRunsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CanaryRuns: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CanaryRun)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(252),
          ),
        ),
      ),
    }),
);

export type GetCanaryRunsResponseContent =
  typeof GetCanaryRunsResponseContent.Type;

export const CanaryLastRun = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CanaryName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    LastRun: Schema_optionalKey(optionalRestJsonMember(CanaryRun)),
  }).annotate({ identifier: "CanaryLastRun" }),
);

export type CanaryLastRun = typeof CanaryLastRun.Type;

export const Canary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    Code: Schema_optionalKey(optionalRestJsonMember(CanaryCodeOutput)),
    ExecutionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
    Schedule: Schema_optionalKey(optionalRestJsonMember(CanaryScheduleOutput)),
    RunConfig: Schema_optionalKey(
      optionalRestJsonMember(CanaryRunConfigOutput),
    ),
    SuccessRetentionPeriodInDays: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
    ),
    FailureRetentionPeriodInDays: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1024).annotate({
            expected: "a value less than or equal to 1024",
          }),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(CanaryStatus)),
    Timeline: Schema_optionalKey(optionalRestJsonMember(CanaryTimeline)),
    ArtifactS3Location: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    EngineArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    RuntimeVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    VpcConfig: Schema_optionalKey(optionalRestJsonMember(VpcConfigOutput)),
    VisualReference: Schema_optionalKey(
      optionalRestJsonMember(VisualReferenceOutput),
    ),
    ProvisionedResourceCleanup: Schema_optionalKey(
      optionalRestJsonMember(ProvisionedResourceCleanupSetting),
    ),
    BrowserConfigs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BrowserConfig).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    EngineConfigs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EngineConfig)),
    ),
    VisualReferences: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(VisualReferenceOutput).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    MultiLocationConfig: Schema_optionalKey(
      optionalRestJsonMember(MultiLocationConfig),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    ArtifactConfig: Schema_optionalKey(
      optionalRestJsonMember(ArtifactConfigOutput),
    ),
    KmsKeyArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    DryRunConfig: Schema_optionalKey(
      optionalRestJsonMember(DryRunConfigOutput),
    ),
  }).annotate({ identifier: "Canary" }),
);

export type Canary = typeof Canary.Type;

export const DescribeCanariesLastRunResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CanariesLastRun: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CanaryLastRun)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(252),
          ),
        ),
      ),
    }),
  );

export type DescribeCanariesLastRunResponseContent =
  typeof DescribeCanariesLastRunResponseContent.Type;

export const CreateCanaryResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Canary: Schema_optionalKey(optionalRestJsonMember(Canary)),
    }),
);

export type CreateCanaryResponseContent =
  typeof CreateCanaryResponseContent.Type;

export const DescribeCanariesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Canaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Canary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(252),
          ),
        ),
      ),
    }),
);

export type DescribeCanariesResponseContent =
  typeof DescribeCanariesResponseContent.Type;

export const GetCanaryResponseContent = CreateCanaryResponseContent;

export type GetCanaryResponseContent = typeof GetCanaryResponseContent.Type;
