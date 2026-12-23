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
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:kms:[a-z0-9\\-]+:\\d{12}:(key|alias)\\/[0-9a-zA-Z-_]*$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:scheduler:[a-z0-9\\-]+:\\d{12}:schedule\\/[0-9a-zA-Z-_.]+\\/[0-9a-zA-Z-_.]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@\\/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:sqs:[a-z0-9\\-]+:\\d{12}:[a-zA-Z0-9\\-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?=[/\\.\\-_A-Za-z0-9]+)((?!aws\\.).*)|(\\$(\\.[\\w_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^/]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-_]*$", "u")),
);

export const CreateScheduleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ScheduleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1224),
        schemaPattern_4,
      ),
    }),
);

export type CreateScheduleResponseContent =
  typeof CreateScheduleResponseContent.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: Schema_String,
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

export const ThrottlingException = ConflictException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = ConflictException;

export type ValidationException = typeof ValidationException.Type;

export const CreateScheduleGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ScheduleGroupArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1224),
        schemaPattern_5,
      ),
    }),
  );

export type CreateScheduleGroupResponseContent =
  typeof CreateScheduleGroupResponseContent.Type;

export const DeleteScheduleInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    GroupName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type DeleteScheduleInput = typeof DeleteScheduleInput.Type;

export const DeleteScheduleGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type DeleteScheduleGroupInput = typeof DeleteScheduleGroupInput.Type;

export const GetScheduleInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    GroupName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
  }),
);

export type GetScheduleInput = typeof GetScheduleInput.Type;

export const GetScheduleGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type GetScheduleGroupInput = typeof GetScheduleGroupInput.Type;

export const ListScheduleGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NamePrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
  }),
);

export type ListScheduleGroupsInput = typeof ListScheduleGroupsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_5,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_5,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateScheduleResponseContent = CreateScheduleResponseContent;

export type UpdateScheduleResponseContent =
  typeof UpdateScheduleResponseContent.Type;

export const ScheduleState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScheduleState" }),
);

export type ScheduleState = typeof ScheduleState.Type;

export const ActionAfterCompletion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionAfterCompletion" }),
);

export type ActionAfterCompletion = typeof ActionAfterCompletion.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Value: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ScheduleGroupState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScheduleGroupState" }),
);

export type ScheduleGroupState = typeof ScheduleGroupState.Type;

export const DeadLetterConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1600),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "DeadLetterConfig" }),
);

export type DeadLetterConfig = typeof DeadLetterConfig.Type;

export const RetryPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaximumEventAgeInSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    MaximumRetryAttempts: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(185).annotate({
            expected: "a value less than or equal to 185",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RetryPolicy" }),
);

export type RetryPolicy = typeof RetryPolicy.Type;

export const EventBridgeParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DetailType: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Source: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "EventBridgeParameters" }),
);

export type EventBridgeParameters = typeof EventBridgeParameters.Type;

export const EventBridgePutEventsV2Parameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DetailType: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      Source: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_8,
      ),
    }).annotate({ identifier: "EventBridgePutEventsV2Parameters" }),
  );

export type EventBridgePutEventsV2Parameters =
  typeof EventBridgePutEventsV2Parameters.Type;

export const KinesisParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PartitionKey: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "KinesisParameters" }),
);

export type KinesisParameters = typeof KinesisParameters.Type;

export const SqsParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MessageGroupId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
  }).annotate({ identifier: "SqsParameters" }),
);

export type SqsParameters = typeof SqsParameters.Type;

export const FlexibleTimeWindowMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlexibleTimeWindowMode" }),
);

export type FlexibleTimeWindowMode = typeof FlexibleTimeWindowMode.Type;

export const TargetSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(isMinLength(1), isMaxCodePoints(1600)),
  }).annotate({ identifier: "TargetSummary" }),
);

export type TargetSummary = typeof TargetSummary.Type;

export const LaunchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LaunchType" }),
);

export type LaunchType = typeof LaunchType.Type;

export const CapacityProviderStrategyItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      capacityProvider: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
      ),
      weight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      base: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "CapacityProviderStrategyItem" }),
);

export type CapacityProviderStrategyItem =
  typeof CapacityProviderStrategyItem.Type;

export const PropagateTags = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PropagateTags" }),
);

export type PropagateTags = typeof PropagateTags.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  ).check(
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const EventBridgeMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String.check(isMinLength(1))).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_9,
      ),
    ).annotate({
      identifier: "EventBridgeMetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EventBridgeMetadataMap = typeof EventBridgeMetadataMap.Type;

export const SageMakerPipelineParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_10,
    ),
    Value: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }).annotate({ identifier: "SageMakerPipelineParameter" }),
);

export type SageMakerPipelineParameter = typeof SageMakerPipelineParameter.Type;

export const PlacementConstraintType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PlacementConstraintType" }),
);

export type PlacementConstraintType = typeof PlacementConstraintType.Type;

export const PlacementStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PlacementStrategyType" }),
);

export type PlacementStrategyType = typeof PlacementStrategyType.Type;

export const AssignPublicIp = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssignPublicIp" }),
);

export type AssignPublicIp = typeof AssignPublicIp.Type;

export const ListSchedulesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    GroupName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    NamePrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(ScheduleState)),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
  }),
);

export type ListSchedulesInput = typeof ListSchedulesInput.Type;

export const CreateScheduleGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateScheduleGroupInput = typeof CreateScheduleGroupInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_5,
    ),
    Tags: Schema_Array(Tag).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const GetScheduleGroupResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1224),
            schemaPattern_5,
          ),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      State: optionalKey(optionalRestJsonMember(ScheduleGroupState)),
      CreationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModificationDate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type GetScheduleGroupResponseContent =
  typeof GetScheduleGroupResponseContent.Type;

export const ScheduleGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1224),
          schemaPattern_5,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(ScheduleGroupState)),
    CreationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModificationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ScheduleGroupSummary" }),
);

export type ScheduleGroupSummary = typeof ScheduleGroupSummary.Type;

export const FlexibleTimeWindow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Mode: FlexibleTimeWindowMode,
    MaximumWindowInMinutes: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1440).annotate({
            expected: "a value less than or equal to 1440",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "FlexibleTimeWindow" }),
);

export type FlexibleTimeWindow = typeof FlexibleTimeWindow.Type;

export const ScheduleSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1224),
          schemaPattern_4,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    GroupName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(ScheduleState)),
    CreationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModificationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Target: optionalKey(optionalRestJsonMember(TargetSummary)),
  }).annotate({ identifier: "ScheduleSummary" }),
);

export type ScheduleSummary = typeof ScheduleSummary.Type;

export const EventBridgePutRawEventsParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Metadata: optionalKey(optionalRestJsonMember(EventBridgeMetadataMap)),
    }).annotate({ identifier: "EventBridgePutRawEventsParameters" }),
  );

export type EventBridgePutRawEventsParameters =
  typeof EventBridgePutRawEventsParameters.Type;

export const SageMakerPipelineParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PipelineParameterList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SageMakerPipelineParameter).check(
            isMinLength(0),
            isMaxLength(200),
          ),
        ),
      ),
    }).annotate({ identifier: "SageMakerPipelineParameters" }),
);

export type SageMakerPipelineParameters =
  typeof SageMakerPipelineParameters.Type;

export const PlacementConstraint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(PlacementConstraintType)),
    expression: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2000))),
    ),
  }).annotate({ identifier: "PlacementConstraint" }),
);

export type PlacementConstraint = typeof PlacementConstraint.Type;

export const PlacementStrategy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(PlacementStrategyType)),
    field: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
  }).annotate({ identifier: "PlacementStrategy" }),
);

export type PlacementStrategy = typeof PlacementStrategy.Type;

export const AwsVpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Subnets: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    ).check(isMinLength(1), isMaxLength(16)),
    SecurityGroups: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
        ).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    AssignPublicIp: optionalKey(optionalRestJsonMember(AssignPublicIp)),
  }).annotate({ identifier: "AwsVpcConfiguration" }),
);

export type AwsVpcConfiguration = typeof AwsVpcConfiguration.Type;

export const ListScheduleGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      ScheduleGroups: Schema_Array(ScheduleGroupSummary),
    }),
  );

export type ListScheduleGroupsResponseContent =
  typeof ListScheduleGroupsResponseContent.Type;

export const ListSchedulesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      Schedules: Schema_Array(ScheduleSummary),
    }),
);

export type ListSchedulesResponseContent =
  typeof ListSchedulesResponseContent.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsvpcConfiguration: optionalKey(
      optionalRestJsonMember(AwsVpcConfiguration),
    ),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = typeof NetworkConfiguration.Type;

export const EcsParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TaskDefinitionArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1600),
    ),
    TaskCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    LaunchType: optionalKey(optionalRestJsonMember(LaunchType)),
    NetworkConfiguration: optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    PlatformVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    Group: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    CapacityProviderStrategy: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CapacityProviderStrategyItem).check(isMaxLength(6)),
      ),
    ),
    EnableECSManagedTags: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    EnableExecuteCommand: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    PlacementConstraints: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PlacementConstraint).check(isMaxLength(10)),
      ),
    ),
    PlacementStrategy: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PlacementStrategy).check(isMaxLength(5)),
      ),
    ),
    PropagateTags: optionalKey(optionalRestJsonMember(PropagateTags)),
    ReferenceId: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1024))),
    ),
    Tags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TagMap).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "EcsParameters" }),
);

export type EcsParameters = typeof EcsParameters.Type;

export const Target = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String.check(isMinLength(1), isMaxCodePoints(1600)),
    RoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1600),
      schemaPattern_6,
    ),
    DeadLetterConfig: optionalKey(optionalRestJsonMember(DeadLetterConfig)),
    RetryPolicy: optionalKey(optionalRestJsonMember(RetryPolicy)),
    Input: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMinLength(1))),
    ),
    EcsParameters: optionalKey(optionalRestJsonMember(EcsParameters)),
    EventBridgeParameters: optionalKey(
      optionalRestJsonMember(EventBridgeParameters),
    ),
    EventBridgePutEventsV2Parameters: optionalKey(
      optionalRestJsonMember(EventBridgePutEventsV2Parameters),
    ),
    EventBridgePutRawEventsParameters: optionalKey(
      optionalRestJsonMember(EventBridgePutRawEventsParameters),
    ),
    KinesisParameters: optionalKey(optionalRestJsonMember(KinesisParameters)),
    SageMakerPipelineParameters: optionalKey(
      optionalRestJsonMember(SageMakerPipelineParameters),
    ),
    SqsParameters: optionalKey(optionalRestJsonMember(SqsParameters)),
  }).annotate({ identifier: "Target" }),
);

export type Target = typeof Target.Type;

export const CreateScheduleInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    GroupName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    ScheduleExpression: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
    ),
    StartDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
    ScheduleExpressionTimezone: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(ScheduleState)),
    KmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    Target: Target,
    FlexibleTimeWindow: FlexibleTimeWindow,
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    ActionAfterCompletion: optionalKey(
      optionalRestJsonMember(ActionAfterCompletion),
    ),
  }),
);

export type CreateScheduleInput = typeof CreateScheduleInput.Type;

export const GetScheduleResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1224),
          schemaPattern_4,
        ),
      ),
    ),
    GroupName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    ScheduleExpression: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    StartDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
    ScheduleExpressionTimezone: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(ScheduleState)),
    CreationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModificationDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    KmsKeyArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    Target: optionalKey(optionalRestJsonMember(Target)),
    FlexibleTimeWindow: optionalKey(optionalRestJsonMember(FlexibleTimeWindow)),
    ActionAfterCompletion: optionalKey(
      optionalRestJsonMember(ActionAfterCompletion),
    ),
  }),
);

export type GetScheduleResponseContent = typeof GetScheduleResponseContent.Type;

export const UpdateScheduleInput = CreateScheduleInput;

export type UpdateScheduleInput = typeof UpdateScheduleInput.Type;
