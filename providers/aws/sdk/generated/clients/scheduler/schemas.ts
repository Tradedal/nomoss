// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[0-9a-zA-Z-_.]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)?:kms:[a-z0-9\\-]+:\\d{12}:(key|alias)\\/[0-9a-zA-Z-_]*$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule\\/[0-9a-zA-Z-_.]+\\/[0-9a-zA-Z-_.]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)?:scheduler:[a-z0-9\\-]+:\\d{12}:schedule-group\\/[0-9a-zA-Z-_.]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)?:iam::\\d{12}:role\\/[\\w+=,.@\\/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)?:sqs:[a-z0-9\\-]+:\\d{12}:[a-zA-Z0-9\\-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(?=[/\\.\\-_A-Za-z0-9]+)((?!aws\\.).*)|(\\$(\\.[\\w_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-_]*$", "u")),
);

export const CreateScheduleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ScheduleArn: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
        schemaPattern_4,
      ),
    }),
);

export type CreateScheduleResponseContent =
  typeof CreateScheduleResponseContent.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Message: Schema.String,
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
    Schema.Struct({
      ScheduleGroupArn: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1224).annotate({
          expected: "a string with at most 1224 code points",
        }),
        schemaPattern_5,
      ),
    }),
  );

export type CreateScheduleGroupResponseContent =
  typeof CreateScheduleGroupResponseContent.Type;

export const DeleteScheduleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    GroupName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    ClientToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type DeleteScheduleInput = typeof DeleteScheduleInput.Type;

export const DeleteScheduleGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    ClientToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type DeleteScheduleGroupInput = typeof DeleteScheduleGroupInput.Type;

export const GetScheduleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    GroupName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type GetScheduleInput = typeof GetScheduleInput.Type;

export const GetScheduleGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
  }),
);

export type GetScheduleGroupInput = typeof GetScheduleGroupInput.Type;

export const ListScheduleGroupsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NamePrefix: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    NextToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
    MaxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListScheduleGroupsInput = typeof ListScheduleGroupsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
      schemaPattern_5,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
      schemaPattern_5,
    ),
    TagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateScheduleResponseContent = CreateScheduleResponseContent;

export type UpdateScheduleResponseContent =
  typeof UpdateScheduleResponseContent.Type;

export const ScheduleState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ScheduleState" }),
);

export type ScheduleState = typeof ScheduleState.Type;

export const ActionAfterCompletion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ActionAfterCompletion" }),
);

export type ActionAfterCompletion = typeof ActionAfterCompletion.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
    Value: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ScheduleGroupState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "ScheduleGroupState" }),
);

export type ScheduleGroupState = typeof ScheduleGroupState.Type;

export const DeadLetterConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "DeadLetterConfig" }),
);

export type DeadLetterConfig = typeof DeadLetterConfig.Type;

export const RetryPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaximumEventAgeInSeconds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema.isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    MaximumRetryAttempts: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(185).annotate({
            expected: "a value less than or equal to 185",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RetryPolicy" }),
);

export type RetryPolicy = typeof RetryPolicy.Type;

export const EventBridgeParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DetailType: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
    Source: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "EventBridgeParameters" }),
);

export type EventBridgeParameters = typeof EventBridgeParameters.Type;

export const KinesisParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PartitionKey: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  }).annotate({ identifier: "KinesisParameters" }),
);

export type KinesisParameters = typeof KinesisParameters.Type;

export const SqsParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MessageGroupId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SqsParameters" }),
);

export type SqsParameters = typeof SqsParameters.Type;

export const FlexibleTimeWindowMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "FlexibleTimeWindowMode" }),
);

export type FlexibleTimeWindowMode = typeof FlexibleTimeWindowMode.Type;

export const TargetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
  }).annotate({ identifier: "TargetSummary" }),
);

export type TargetSummary = typeof TargetSummary.Type;

export const LaunchType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "LaunchType" }),
);

export type LaunchType = typeof LaunchType.Type;

export const CapacityProviderStrategyItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      capacityProvider: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
      weight: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      base: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(100000).annotate({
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
  Schema.String.annotate({ identifier: "PropagateTags" }),
);

export type PropagateTags = typeof PropagateTags.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const SageMakerPipelineParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_9,
    ),
    Value: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  }).annotate({ identifier: "SageMakerPipelineParameter" }),
);

export type SageMakerPipelineParameter = typeof SageMakerPipelineParameter.Type;

export const PlacementConstraintType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PlacementConstraintType" }),
);

export type PlacementConstraintType = typeof PlacementConstraintType.Type;

export const PlacementStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PlacementStrategyType" }),
);

export type PlacementStrategyType = typeof PlacementStrategyType.Type;

export const AssignPublicIp = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AssignPublicIp" }),
);

export type AssignPublicIp = typeof AssignPublicIp.Type;

export const ListSchedulesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GroupName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    NamePrefix: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    State: Schema.optionalKey(optionalRestJsonMember(ScheduleState)),
    NextToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
    MaxResults: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListSchedulesInput = typeof ListSchedulesInput.Type;

export const CreateScheduleGroupInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    Tags: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Tag).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
      ),
    ),
    ClientToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type CreateScheduleGroupInput = typeof CreateScheduleGroupInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Tags: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(Tag).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(200).annotate({
              expected: "a value with a length of at most 200",
            }),
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
      schemaPattern_5,
    ),
    Tags: Schema.Array(Tag).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const GetScheduleGroupResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Arn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1224).annotate({
              expected: "a string with at most 1224 code points",
            }),
            schemaPattern_5,
          ),
        ),
      ),
      Name: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(64).annotate({
              expected: "a string with at most 64 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
      State: Schema.optionalKey(optionalRestJsonMember(ScheduleGroupState)),
      CreationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      LastModificationDate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }),
);

export type GetScheduleGroupResponseContent =
  typeof GetScheduleGroupResponseContent.Type;

export const ScheduleGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
          schemaPattern_5,
        ),
      ),
    ),
    Name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    State: Schema.optionalKey(optionalRestJsonMember(ScheduleGroupState)),
    CreationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    LastModificationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }).annotate({ identifier: "ScheduleGroupSummary" }),
);

export type ScheduleGroupSummary = typeof ScheduleGroupSummary.Type;

export const FlexibleTimeWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Mode: FlexibleTimeWindowMode,
    MaximumWindowInMinutes: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(1440).annotate({
            expected: "a value less than or equal to 1440",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "FlexibleTimeWindow" }),
);

export type FlexibleTimeWindow = typeof FlexibleTimeWindow.Type;

export const ScheduleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
          schemaPattern_4,
        ),
      ),
    ),
    Name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    GroupName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    State: Schema.optionalKey(optionalRestJsonMember(ScheduleState)),
    CreationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    LastModificationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Target: Schema.optionalKey(optionalRestJsonMember(TargetSummary)),
  }).annotate({ identifier: "ScheduleSummary" }),
);

export type ScheduleSummary = typeof ScheduleSummary.Type;

export const SageMakerPipelineParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PipelineParameterList: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(SageMakerPipelineParameter).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(200).annotate({
              expected: "a value with a length of at most 200",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "SageMakerPipelineParameters" }),
);

export type SageMakerPipelineParameters =
  typeof SageMakerPipelineParameters.Type;

export const PlacementConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(optionalRestJsonMember(PlacementConstraintType)),
    expression: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "PlacementConstraint" }),
);

export type PlacementConstraint = typeof PlacementConstraint.Type;

export const PlacementStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(optionalRestJsonMember(PlacementStrategyType)),
    field: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "PlacementStrategy" }),
);

export type PlacementStrategy = typeof PlacementStrategy.Type;

export const AwsVpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Subnets: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
      ),
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(16).annotate({
        expected: "a value with a length of at most 16",
      }),
    ),
    SecurityGroups: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1000).annotate({
              expected: "a string with at most 1000 code points",
            }),
          ),
        ).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
    ),
    AssignPublicIp: Schema.optionalKey(optionalRestJsonMember(AssignPublicIp)),
  }).annotate({ identifier: "AwsVpcConfiguration" }),
);

export type AwsVpcConfiguration = typeof AwsVpcConfiguration.Type;

export const ListScheduleGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      NextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
      ScheduleGroups: Schema.Array(ScheduleGroupSummary),
    }),
  );

export type ListScheduleGroupsResponseContent =
  typeof ListScheduleGroupsResponseContent.Type;

export const ListSchedulesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NextToken: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
          ),
        ),
      ),
      Schedules: Schema.Array(ScheduleSummary),
    }),
);

export type ListSchedulesResponseContent =
  typeof ListSchedulesResponseContent.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    awsvpcConfiguration: Schema.optionalKey(
      optionalRestJsonMember(AwsVpcConfiguration),
    ),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = typeof NetworkConfiguration.Type;

export const EcsParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaskDefinitionArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
    TaskCount: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    LaunchType: Schema.optionalKey(optionalRestJsonMember(LaunchType)),
    NetworkConfiguration: Schema.optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    PlatformVersion: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        ),
      ),
    ),
    Group: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
    ),
    CapacityProviderStrategy: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(CapacityProviderStrategyItem).check(
          Schema.isMaxLength(6).annotate({
            expected: "a value with a length of at most 6",
          }),
        ),
      ),
    ),
    EnableECSManagedTags: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    EnableExecuteCommand: Schema.optionalKey(
      optionalRestJsonMember(Schema.Boolean),
    ),
    PlacementConstraints: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(PlacementConstraint).check(
          Schema.isMaxLength(10).annotate({
            expected: "a value with a length of at most 10",
          }),
        ),
      ),
    ),
    PlacementStrategy: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(PlacementStrategy).check(
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
    ),
    PropagateTags: Schema.optionalKey(optionalRestJsonMember(PropagateTags)),
    ReferenceId: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
      ),
    ),
    Tags: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(TagMap).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(50).annotate({
            expected: "a value with a length of at most 50",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "EcsParameters" }),
);

export type EcsParameters = typeof EcsParameters.Type;

export const Target = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    ),
    RoleArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
      schemaPattern_6,
    ),
    DeadLetterConfig: Schema.optionalKey(
      optionalRestJsonMember(DeadLetterConfig),
    ),
    RetryPolicy: Schema.optionalKey(optionalRestJsonMember(RetryPolicy)),
    Input: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
      ),
    ),
    EcsParameters: Schema.optionalKey(optionalRestJsonMember(EcsParameters)),
    EventBridgeParameters: Schema.optionalKey(
      optionalRestJsonMember(EventBridgeParameters),
    ),
    KinesisParameters: Schema.optionalKey(
      optionalRestJsonMember(KinesisParameters),
    ),
    SageMakerPipelineParameters: Schema.optionalKey(
      optionalRestJsonMember(SageMakerPipelineParameters),
    ),
    SqsParameters: Schema.optionalKey(optionalRestJsonMember(SqsParameters)),
  }).annotate({ identifier: "Target" }),
);

export type Target = typeof Target.Type;

export const CreateScheduleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    GroupName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    ScheduleExpression: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
    StartDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    EndDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        ),
      ),
    ),
    ScheduleExpressionTimezone: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
      ),
    ),
    State: Schema.optionalKey(optionalRestJsonMember(ScheduleState)),
    KmsKeyArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_2,
        ),
      ),
    ),
    Target: Target,
    FlexibleTimeWindow: FlexibleTimeWindow,
    ClientToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern_3,
        ),
      ),
    ),
    ActionAfterCompletion: Schema.optionalKey(
      optionalRestJsonMember(ActionAfterCompletion),
    ),
  }),
);

export type CreateScheduleInput = typeof CreateScheduleInput.Type;

export const GetScheduleResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1224).annotate({
            expected: "a string with at most 1224 code points",
          }),
          schemaPattern_4,
        ),
      ),
    ),
    GroupName: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    Name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    ScheduleExpression: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    ),
    StartDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    EndDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        ),
      ),
    ),
    ScheduleExpressionTimezone: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(50).annotate({
            expected: "a string with at most 50 code points",
          }),
        ),
      ),
    ),
    State: Schema.optionalKey(optionalRestJsonMember(ScheduleState)),
    CreationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    LastModificationDate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    KmsKeyArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_2,
        ),
      ),
    ),
    Target: Schema.optionalKey(optionalRestJsonMember(Target)),
    FlexibleTimeWindow: Schema.optionalKey(
      optionalRestJsonMember(FlexibleTimeWindow),
    ),
    ActionAfterCompletion: Schema.optionalKey(
      optionalRestJsonMember(ActionAfterCompletion),
    ),
  }),
);

export type GetScheduleResponseContent = typeof GetScheduleResponseContent.Type;

export const UpdateScheduleInput = CreateScheduleInput;

export type UpdateScheduleInput = typeof UpdateScheduleInput.Type;
