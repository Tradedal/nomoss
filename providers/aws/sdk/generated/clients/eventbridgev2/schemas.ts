// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  Date as Schema_Date,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][\\.\\-_A-Za-z0-9]*$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[^\\u0000-\\u001F\\u007F-\\u009F\\u2028\\u2029]*(?![\\s\\S])",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\u0021-\\u007E]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12}):event-busv2\\/[A-Za-z0-9][\\.\\-_A-Za-z0-9]{0,255}\\/[a-z0-9]{25}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!aws\\.)[A-Za-z0-9][\\.\\-_A-Za-z0-9]*$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12}):event-sourcev2\\/(aws\\.service|aws\\.partner)\\/[A-Za-z0-9][\\.\\-_A-Za-z0-9]{0,255}\\/[a-z0-9]{25}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12}):subscriber\\/[A-Za-z0-9][\\.\\-_A-Za-z0-9]{0,255}\\/[a-z0-9]{25}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12}):(event-busv2|subscriber|event-sourcev2\\/(aws\\.service|aws\\.partner))\\/[A-Za-z0-9][\\.\\-_A-Za-z0-9]{0,255}\\/[a-z0-9]{25}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12}):(subscriber|event-sourcev2\\/(aws\\.service|aws\\.partner))\\/[A-Za-z0-9][\\.\\-_A-Za-z0-9]{0,255}\\/[a-z0-9]{25}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\S([\\s\\S]*\\S)?(?![\\s\\S])", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(\\S([\\s\\S]*\\S)?)?(?![\\s\\S])", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-[a-z0-9]+)*:[^\\s]+(?![\\s\\S])", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:sqs:[a-z][a-z0-9]*(-[a-z0-9]+)*:[0-9]{12}:([A-Za-z0-9_-]{1,80}|[A-Za-z0-9_-]{1,75}\\.fifo)(?![\\s\\S])",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z0-9-]+:glue:[a-z0-9-]+:[0-9]{12}:registry\\/[-_$#A-Za-z0-9]{1,255}|https:\\/\\/((([A-Za-z0-9]+-)*[A-Za-z0-9]+)\\.)*([A-Za-z]([A-Za-z0-9-]*[A-Za-z0-9])?)(:[0-9]{1,5})?)(?![\\s\\S])",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^aws\\.[a-z0-9\\-]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12})?:event-source\\/aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\{%[\\s\\S]+?%\\}(?![\\s\\S])", "u"),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\s\\S]*[^\\u0009-\\u000D\\u001C-\\u0020\\u1680\\u2000-\\u2006\\u2008-\\u200A\\u2028\\u2029\\u205F\\u3000][\\s\\S]*$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^/]+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^application\\/", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z0-9-]+:\\d{12}:connection\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*|\\{%[\\s\\S]+?%\\})$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([!#$%&'*+\\-.^_`|~0-9a-zA-Z]+|\\{%[\\s\\S]+?%\\})$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+$", "u"),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F]+$", "u")),
);

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
  }),
);

export type LimitExceededException = typeof LimitExceededException.Type;

export const InvalidInputException = LimitExceededException;

export type InvalidInputException = typeof InvalidInputException.Type;

export const AccessDeniedException = LimitExceededException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConcurrentModificationException = LimitExceededException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const IdempotentParameterMismatchException = LimitExceededException;

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchException.Type;

export const InvalidStateException = LimitExceededException;

export type InvalidStateException = typeof InvalidStateException.Type;

export const ResourceAlreadyExistsException = LimitExceededException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const ThrottlingException = LimitExceededException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const InternalException = LimitExceededException;

export type InternalException = typeof InternalException.Type;

export const ResourceNotFoundException = LimitExceededException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeleteEventBusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventBusArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
  }),
);

export type DeleteEventBusRequest = typeof DeleteEventBusRequest.Type;

export const DeleteEventBusResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ),
);

export type DeleteEventBusResponse = typeof DeleteEventBusResponse.Type;

export const ResourceInUseException = LimitExceededException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const DeleteEventSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventSourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_6,
    ),
  }),
);

export type DeleteEventSourceRequest = typeof DeleteEventSourceRequest.Type;

export const DeleteEventSourceResponse = DeleteEventBusResponse;

export type DeleteEventSourceResponse = typeof DeleteEventSourceResponse.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_4,
      ),
      PolicyName: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
      ExpectedRevisionId: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DeleteResourcePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RevisionId: Schema_optionalKey(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    }),
);

export type DeleteResourcePolicyResponse =
  typeof DeleteResourcePolicyResponse.Type;

export const ConflictException = LimitExceededException;

export type ConflictException = typeof ConflictException.Type;

export const DeleteSubscriberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubscriberArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_7,
    ),
  }),
);

export type DeleteSubscriberRequest = typeof DeleteSubscriberRequest.Type;

export const DeleteSubscriberResponse = DeleteEventBusResponse;

export type DeleteSubscriberResponse = typeof DeleteSubscriberResponse.Type;

export const DescribeEventBusRequest = DeleteEventBusRequest;

export type DescribeEventBusRequest = typeof DescribeEventBusRequest.Type;

export const DescribeEventSourceRequest = DeleteEventSourceRequest;

export type DescribeEventSourceRequest = typeof DescribeEventSourceRequest.Type;

export const DescribeSubscriberRequest = DeleteSubscriberRequest;

export type DescribeSubscriberRequest = typeof DescribeSubscriberRequest.Type;

export const GetResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    PolicyName: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ),
  }),
);

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    PolicyDocument: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(389120),
    ),
    PolicyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
    RevisionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }),
);

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponse.Type;

export const ListEventBusesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamePrefix: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    ),
    EventBusAccountId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_9,
      ),
    ),
    NextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(4096)),
    ),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 100 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListEventBusesRequest = typeof ListEventBusesRequest.Type;

export const ListEventSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventBusArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    NamePrefix: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_5,
      ),
    ),
    NextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(4096)),
    ),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 100 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListEventSourcesRequest = typeof ListEventSourcesRequest.Type;

export const ListResourcePoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_4,
      ),
      NextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListResourcePoliciesRequest =
  typeof ListResourcePoliciesRequest.Type;

export const ListSubscribersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventBusArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    NamePrefix: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    ),
    NextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(4096)),
    ),
    MaxResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 100 }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListSubscribersRequest = typeof ListSubscribersRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_10,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const SchemaRegistryUnavailableException = LimitExceededException;

export type SchemaRegistryUnavailableException =
  typeof SchemaRegistryUnavailableException.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    PolicyDocument: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(389120),
    ),
    PolicyName: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ),
    ExpectedRevisionId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    PolicyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
    RevisionId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ),
  }),
);

export type PutResourcePolicyResponse = typeof PutResourcePolicyResponse.Type;

export const PolicyLengthExceededException = LimitExceededException;

export type PolicyLengthExceededException =
  typeof PolicyLengthExceededException.Type;

export const PublicPolicyException = LimitExceededException;

export type PublicPolicyException = typeof PublicPolicyException.Type;

export const RevokeResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_11,
    ),
  }),
);

export type RevokeResourceRequest = typeof RevokeResourceRequest.Type;

export const RevokeResourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_11,
      ),
    ),
  }),
);

export type RevokeResourceResponse = typeof RevokeResourceResponse.Type;

export const TagResourceResponse = DeleteEventBusResponse;

export type TagResourceResponse = typeof TagResourceResponse.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_10,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_12,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UntagResourceResponse = DeleteEventBusResponse;

export type UntagResourceResponse = typeof UntagResourceResponse.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KmsKeyIdentifier: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
        schemaPattern_13,
      ),
    ),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const StorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RetentionPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
    ),
  }).annotate({ identifier: "StorageConfiguration" }),
);

export type StorageConfiguration = typeof StorageConfiguration.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_14,
    ),
  ).check(
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_12,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const StorageConfigurationOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RetentionPeriodInDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
    ),
    RetentionWindowStartTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }).annotate({ identifier: "StorageConfigurationOutput" }),
);

export type StorageConfigurationOutput = typeof StorageConfigurationOutput.Type;

export const BusState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("CREATE_FAILED"),
    Schema_Literal("UPDATING"),
    Schema_Literal("UPDATE_FAILED"),
    Schema_Literal("DELETING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "BusState" }),
);

export type BusState = typeof BusState.Type;

export const EventSourceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("UPDATING"),
    Schema_Literal("CREATE_FAILED"),
    Schema_Literal("UPDATE_FAILED"),
    Schema_Literal("DELETING"),
    Schema_Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "EventSourceState" }),
);

export type EventSourceState = typeof EventSourceState.Type;

export const OrderingType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("FIFO"), Schema_Literal("UNORDERED")]).annotate({
    identifier: "OrderingType",
  }),
);

export type OrderingType = typeof OrderingType.Type;

export const StartingPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LATEST"),
    Schema_Literal("POINT_IN_TIME"),
  ]).annotate({ identifier: "StartingPosition" }),
);

export type StartingPosition = typeof StartingPosition.Type;

export const BatchConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxBatchSize: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
    MaxBatchWindowInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
  }).annotate({ identifier: "BatchConfiguration" }),
);

export type BatchConfiguration = typeof BatchConfiguration.Type;

export const OnFailureConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_17,
      ),
    ),
  }).annotate({ identifier: "OnFailureConfiguration" }),
);

export type OnFailureConfiguration = typeof OnFailureConfiguration.Type;

export const SubscriberState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("RUNNING"), Schema_Literal("STOPPED")]).annotate(
    { identifier: "SubscriberState" },
  ),
);

export type SubscriberState = typeof SubscriberState.Type;

export const ResourcePolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
    RevisionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "ResourcePolicySummary" }),
);

export type ResourcePolicySummary = typeof ResourcePolicySummary.Type;

export const ResumePosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LAST_PROCESSED"),
    Schema_Literal("LATEST"),
  ]).annotate({ identifier: "ResumePosition" }),
);

export type ResumePosition = typeof ResumePosition.Type;

export const KinesisParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PartitionKey: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ),
    ExplicitHashKey: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ),
  }).annotate({ identifier: "KinesisParameters", format: "password" }),
);

export type KinesisParameters = typeof KinesisParameters.Type;

export const UniversalTargetParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Input: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(262144),
    ),
    InvocationTimeoutSeconds: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "UniversalTargetParameters", format: "password" }),
);

export type UniversalTargetParameters = typeof UniversalTargetParameters.Type;

export const FilterLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("EVENT_BRIDGE_PATTERN").annotate({
    identifier: "FilterLanguage",
  }),
);

export type FilterLanguage = typeof FilterLanguage.Type;

export const PointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("HORIZON"),
    Schema_Literal("TIMESTAMP"),
  ]).annotate({ identifier: "PointType" }),
);

export type PointType = typeof PointType.Type;

export const TransformerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("RAW"),
    Schema_Literal("WITH_METADATA"),
    Schema_Literal("JSONATA"),
  ]).annotate({ identifier: "TransformerType" }),
);

export type TransformerType = typeof TransformerType.Type;

export const JsonataConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Expression: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(8192),
      schemaPattern_22,
    ),
  }).annotate({ identifier: "JsonataConfiguration", format: "password" }),
);

export type JsonataConfiguration = typeof JsonataConfiguration.Type;

export const RetryStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("ALL").annotate({ identifier: "RetryStrategy" }),
);

export type RetryStrategy = typeof RetryStrategy.Type;

export const LogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OFF"),
    Schema_Literal("ERROR"),
    Schema_Literal("INFO"),
  ]).annotate({ identifier: "LogLevel" }),
);

export type LogLevel = typeof LogLevel.Type;

export const IncludePayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("FULL"),
    Schema_Literal("ON_ERROR_ONLY"),
  ]).annotate({ identifier: "IncludePayload" }),
);

export type IncludePayload = typeof IncludePayload.Type;

export const EventSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AWS_SERVICE_EVENTS"),
    Schema_Literal("PARTNER_EVENTS"),
  ]).annotate({ identifier: "EventSourceType" }),
);

export type EventSourceType = typeof EventSourceType.Type;

export const PutEventsSystemMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventGroupId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ),
    DeduplicationId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_23,
      ),
    ),
  }).annotate({ identifier: "PutEventsSystemMetadata" }),
);

export type PutEventsSystemMetadata = typeof PutEventsSystemMetadata.Type;

export const DeduplicationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("CONTENT_BASED").annotate({ identifier: "DeduplicationType" }),
);

export type DeduplicationType = typeof DeduplicationType.Type;

export const SuccessCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PUBLISHED"),
    Schema_Literal("DEDUPLICATED"),
  ]).annotate({ identifier: "SuccessCode" }),
);

export type SuccessCode = typeof SuccessCode.Type;

export const EventMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(Schema_isMinLength(1)),
  ).check(
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_24,
      ),
    ).annotate({
      identifier: "EventMetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EventMetadataMap = typeof EventMetadataMap.Type;

export const PutRawEventsSystemMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContentType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_25,
    ),
    DeduplicationId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_23,
      ),
    ),
    EventGroupId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ),
  }).annotate({ identifier: "PutRawEventsSystemMetadata" }),
);

export type PutRawEventsSystemMetadata = typeof PutRawEventsSystemMetadata.Type;

export const ConfluentPublicRegistryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectionArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_26,
      ),
    }).annotate({ identifier: "ConfluentPublicRegistryConfiguration" }),
  );

export type ConfluentPublicRegistryConfiguration =
  typeof ConfluentPublicRegistryConfiguration.Type;

export const InvocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EVENT"),
    Schema_Literal("REQUEST_RESPONSE"),
  ]).annotate({ identifier: "InvocationType" }),
);

export type InvocationType = typeof InvocationType.Type;

export const HeaderParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_27,
    ),
  ).check(
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_28,
      ),
    ).annotate({
      identifier: "HeaderParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type HeaderParametersMap = typeof HeaderParametersMap.Type;

export const QueryStringParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_29,
    ),
  ).check(
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_30,
      ),
    ).annotate({
      identifier: "QueryStringParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type QueryStringParametersMap = typeof QueryStringParametersMap.Type;

export const EventBusV2MetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "EventBusV2MetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EventBusV2MetadataMap = typeof EventBusV2MetadataMap.Type;

export const EventBusV2SystemMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventGroupId: Schema_optionalKey(Schema_String),
    DeduplicationId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EventBusV2SystemMetadata" }),
);

export type EventBusV2SystemMetadata = typeof EventBusV2SystemMetadata.Type;

export const FilterScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DATA"),
    Schema_Literal("METADATA"),
    Schema_Literal("SYSTEM_METADATA"),
  ]).annotate({ identifier: "FilterScope" }),
);

export type FilterScope = typeof FilterScope.Type;

export const SqsMessageAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataType: Schema_optionalKey(
      Schema_String.annotate({ default: "" }).check(
        Schema_isMaxCodePoints(8192),
      ),
    ),
    StringValue: Schema_optionalKey(Schema_String),
    BinaryValue: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SqsMessageAttributeValue" }),
);

export type SqsMessageAttributeValue = typeof SqsMessageAttributeValue.Type;

export const SnsMessageAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataType: Schema_optionalKey(
      Schema_String.annotate({ default: "" }).check(
        Schema_isMaxCodePoints(8192),
      ),
    ),
    StringValue: Schema_optionalKey(Schema_String),
    BinaryValue: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SnsMessageAttributeValue" }),
);

export type SnsMessageAttributeValue = typeof SnsMessageAttributeValue.Type;

export const UpdateEventBusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventBusArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    Description: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    StorageConfiguration: Schema_optionalKey(StorageConfiguration),
  }),
);

export type UpdateEventBusRequest = typeof UpdateEventBusRequest.Type;

export const CreateEventBusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    Description: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    StorageConfiguration: Schema_optionalKey(StorageConfiguration),
    Tags: Schema_optionalKey(TagMap),
    ClientToken: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
    ),
  }),
);

export type CreateEventBusRequest = typeof CreateEventBusRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(TagMap),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_10,
    ),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateEventBusResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventBusArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    Name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    ),
    Description: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    StorageConfiguration: Schema_optionalKey(StorageConfigurationOutput),
    State: Schema_optionalKey(BusState),
    StateReason: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1000),
      ),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }),
);

export type CreateEventBusResponse = typeof CreateEventBusResponse.Type;

export const DescribeEventBusResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventBusArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    Name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    ),
    Description: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    StorageConfiguration: Schema_optionalKey(StorageConfigurationOutput),
    CreationTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    State: Schema_optionalKey(BusState),
    StateReason: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1000),
      ),
    ),
  }),
);

export type DescribeEventBusResponse = typeof DescribeEventBusResponse.Type;

export const UpdateEventBusResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventBusArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    Name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    ),
    Description: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    EncryptionConfiguration: Schema_optionalKey(EncryptionConfiguration),
    StorageConfiguration: Schema_optionalKey(StorageConfigurationOutput),
    State: Schema_optionalKey(BusState),
    StateReason: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1000),
      ),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }),
);

export type UpdateEventBusResponse = typeof UpdateEventBusResponse.Type;

export const EventBusSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    ),
    EventBusArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    Description: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    State: Schema_optionalKey(BusState),
    StateReason: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1000),
      ),
    ),
    EventBusAccountId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_9,
      ),
    ),
  }).annotate({ identifier: "EventBusSummary" }),
);

export type EventBusSummary = typeof EventBusSummary.Type;

export const CreateEventSourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventSourceArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_6,
      ),
    ),
    Name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_5,
      ),
    ),
    EventBusArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    State: Schema_optionalKey(EventSourceState),
    CreationTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }),
);

export type CreateEventSourceResponse = typeof CreateEventSourceResponse.Type;

export const UpdateEventSourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventSourceArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_6,
      ),
    ),
    Name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_5,
      ),
    ),
    EventBusArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    State: Schema_optionalKey(EventSourceState),
    LastModifiedTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }),
);

export type UpdateEventSourceResponse = typeof UpdateEventSourceResponse.Type;

export const AwsServiceEventsSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsService: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_19,
      ),
      Pattern: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3753),
        ),
      ),
      OnFailureConfiguration: Schema_optionalKey(OnFailureConfiguration),
    }).annotate({ identifier: "AwsServiceEventsSourceConfiguration" }),
  );

export type AwsServiceEventsSourceConfiguration =
  typeof AwsServiceEventsSourceConfiguration.Type;

export const PartnerEventsSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PartnerEventSourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_20,
      ),
      Pattern: Schema_optionalKey(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(3753),
        ),
      ),
      PartnerBusKmsKeyIdentifier: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_13,
        ),
      ),
      OnFailureConfiguration: Schema_optionalKey(OnFailureConfiguration),
    }).annotate({ identifier: "PartnerEventsSourceConfiguration" }),
  );

export type PartnerEventsSourceConfiguration =
  typeof PartnerEventsSourceConfiguration.Type;

export const SubscriberSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubscriberArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_7,
      ),
    ),
    Name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    ),
    EventBusArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    TargetArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1600),
        schemaPattern_16,
      ),
    ),
    Type: Schema_optionalKey(OrderingType),
    Revoked: Schema_optionalKey(Schema_Boolean),
    State: Schema_optionalKey(SubscriberState),
    CreationTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    SubscriberAccountId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_9,
      ),
    ),
  }).annotate({ identifier: "SubscriberSummary" }),
);

export type SubscriberSummary = typeof SubscriberSummary.Type;

export const ListResourcePoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicySummaries: Schema_optionalKey(Schema_Array(ResourcePolicySummary)),
      NextToken: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    }),
);

export type ListResourcePoliciesResponse =
  typeof ListResourcePoliciesResponse.Type;

export const PointInTimeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PointType: PointType,
    StartingPoint: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    EndPoint: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }).annotate({ identifier: "PointInTimeConfiguration" }),
);

export type PointInTimeConfiguration = typeof PointInTimeConfiguration.Type;

export const Transformer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(TransformerType),
    JsonataConfiguration: Schema_optionalKey(JsonataConfiguration),
  }).annotate({ identifier: "Transformer" }),
);

export type Transformer = typeof Transformer.Type;

export const RetryPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxRetryAttempts: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(185).annotate({
          expected: "a value less than or equal to 185",
        }),
      ),
    ),
    MaxEventAgeInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        Schema_isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    RetryStrategy: Schema_optionalKey(RetryStrategy),
  }).annotate({ identifier: "RetryPolicy" }),
);

export type RetryPolicy = typeof RetryPolicy.Type;

export const LogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Level: Schema_optionalKey(LogLevel),
    IncludePayload: Schema_optionalKey(IncludePayload),
  }).annotate({ identifier: "LogConfiguration" }),
);

export type LogConfiguration = typeof LogConfiguration.Type;

export const EventSourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventSourceArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_6,
      ),
    ),
    Name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_5,
      ),
    ),
    EventBusArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    Type: Schema_optionalKey(EventSourceType),
    State: Schema_optionalKey(EventSourceState),
    Revoked: Schema_optionalKey(Schema_Boolean),
    CreationTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    EventSourceAccountId: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(12),
        schemaPattern_9,
      ),
    ),
  }).annotate({ identifier: "EventSourceSummary" }),
);

export type EventSourceSummary = typeof EventSourceSummary.Type;

export const PutEventsRequestEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Source: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    DetailType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    Detail: Schema_optionalKey(Schema_String.annotate({ format: "password" })),
    Resources: Schema_optionalKey(
      Schema_Array(Schema_String.check(Schema_isMaxCodePoints(2048))).check(
        Schema_isMaxLength(100),
      ),
    ),
    Time: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    SystemMetadata: Schema_optionalKey(PutEventsSystemMetadata),
  }).annotate({ identifier: "PutEventsRequestEntry" }),
);

export type PutEventsRequestEntry = typeof PutEventsRequestEntry.Type;

export const DeduplicationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeduplicationType: DeduplicationType,
  }).annotate({ identifier: "DeduplicationConfiguration" }),
);

export type DeduplicationConfiguration = typeof DeduplicationConfiguration.Type;

export const PutEventsResultEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ),
    SequenceNumber: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ),
    SuccessCode: Schema_optionalKey(SuccessCode),
    ErrorCode: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ),
    ErrorMessage: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ),
  }).annotate({ identifier: "PutEventsResultEntry" }),
);

export type PutEventsResultEntry = typeof PutEventsResultEntry.Type;

export const PutRawEventsResultEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventId: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ),
    SequenceNumber: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ),
    SuccessCode: Schema_optionalKey(SuccessCode),
    ErrorCode: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ),
    ErrorMessage: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(2048)),
    ),
  }).annotate({ identifier: "PutRawEventsResultEntry" }),
);

export type PutRawEventsResultEntry = typeof PutRawEventsResultEntry.Type;

export const PutRawEventsRequestEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Data: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    Metadata: Schema_optionalKey(EventMetadataMap),
    SystemMetadata: PutRawEventsSystemMetadata,
  }).annotate({ identifier: "PutRawEventsRequestEntry" }),
);

export type PutRawEventsRequestEntry = typeof PutRawEventsRequestEntry.Type;

export const SchemaRegistryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RegistryUri: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_18,
      ),
      ConfluentPublicRegistryConfiguration: Schema_optionalKey(
        ConfluentPublicRegistryConfiguration,
      ),
    }).annotate({ identifier: "SchemaRegistryConfiguration" }),
);

export type SchemaRegistryConfiguration =
  typeof SchemaRegistryConfiguration.Type;

export const LambdaParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvocationType: Schema_optionalKey(InvocationType),
    Qualifier: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ),
    DurableExecutionName: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ),
    TenantId: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ),
    InvocationTimeoutSeconds: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ),
  }).annotate({ identifier: "LambdaParameters", format: "password" }),
);

export type LambdaParameters = typeof LambdaParameters.Type;

export const StepFunctionsParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InvocationType: Schema_optionalKey(InvocationType),
    Name: Schema_optionalKey(Schema_String.check(Schema_isMaxCodePoints(8192))),
    TraceHeader: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ),
    InvocationTimeoutSeconds: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ),
  }).annotate({ identifier: "StepFunctionsParameters", format: "password" }),
);

export type StepFunctionsParameters = typeof StepFunctionsParameters.Type;

export const HttpParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PathParameterValues: Schema_optionalKey(
      Schema_Array(Schema_String.check(schemaPattern_21)).check(
        Schema_isMaxLength(50),
      ),
    ),
    HeaderParameters: Schema_optionalKey(HeaderParametersMap),
    QueryStringParameters: Schema_optionalKey(QueryStringParametersMap),
    InvocationTimeoutSeconds: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "HttpParameters", format: "password" }),
);

export type HttpParameters = typeof HttpParameters.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Pattern: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(4096),
    ),
    Scope: FilterScope,
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const SqsMessageAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, SqsMessageAttributeValue).check(
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ).annotate({
      identifier: "SqsMessageAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SqsMessageAttributeMap = typeof SqsMessageAttributeMap.Type;

export const SnsMessageAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, SnsMessageAttributeValue).check(
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ).annotate({
      identifier: "SnsMessageAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SnsMessageAttributeMap = typeof SnsMessageAttributeMap.Type;

export const ListEventBusesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventBuses: Schema_optionalKey(Schema_Array(EventBusSummary)),
    NextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(4096)),
    ),
  }),
);

export type ListEventBusesResponse = typeof ListEventBusesResponse.Type;

export const EventSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        AwsServiceEventsConfiguration: AwsServiceEventsSourceConfiguration,
      }).annotate({ title: "AwsServiceEventsConfiguration" }),
      Schema_Struct({
        PartnerEventsConfiguration: PartnerEventsSourceConfiguration,
      }).annotate({ title: "PartnerEventsConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EventSourceConfiguration" }),
);

export type EventSourceConfiguration = typeof EventSourceConfiguration.Type;

export const ListSubscribersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Subscribers: Schema_optionalKey(Schema_Array(SubscriberSummary)),
    NextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(4096)),
    ),
  }),
);

export type ListSubscribersResponse = typeof ListSubscribersResponse.Type;

export const CreateSubscriberResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubscriberArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_7,
      ),
    ),
    Name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    ),
    EventBusArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    Type: Schema_optionalKey(OrderingType),
    StartingPosition: Schema_optionalKey(StartingPosition),
    PointInTimeConfiguration: Schema_optionalKey(PointInTimeConfiguration),
    State: Schema_optionalKey(SubscriberState),
    CreationTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }),
);

export type CreateSubscriberResponse = typeof CreateSubscriberResponse.Type;

export const UpdateSubscriberResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubscriberArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_7,
      ),
    ),
    Name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    ),
    EventBusArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    Type: Schema_optionalKey(OrderingType),
    StartingPosition: Schema_optionalKey(StartingPosition),
    PointInTimeConfiguration: Schema_optionalKey(PointInTimeConfiguration),
    State: Schema_optionalKey(SubscriberState),
    LastModifiedTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }),
);

export type UpdateSubscriberResponse = typeof UpdateSubscriberResponse.Type;

export const ListEventSourcesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventSources: Schema_optionalKey(Schema_Array(EventSourceSummary)),
    NextToken: Schema_optionalKey(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(4096)),
    ),
  }),
);

export type ListEventSourcesResponse = typeof ListEventSourcesResponse.Type;

export const PutEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventBusArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    Entries: Schema_Array(PutEventsRequestEntry).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
    DeduplicationConfiguration: Schema_optionalKey(DeduplicationConfiguration),
  }),
);

export type PutEventsRequest = typeof PutEventsRequest.Type;

export const EventBusV2Parameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Metadata: Schema_optionalKey(EventBusV2MetadataMap),
    SystemMetadata: Schema_optionalKey(EventBusV2SystemMetadata),
    DeduplicationConfiguration: Schema_optionalKey(DeduplicationConfiguration),
  }).annotate({ identifier: "EventBusV2Parameters", format: "password" }),
);

export type EventBusV2Parameters = typeof EventBusV2Parameters.Type;

export const PutEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FailedEntryCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Entries: Schema_optionalKey(Schema_Array(PutEventsResultEntry)),
  }),
);

export type PutEventsResponse = typeof PutEventsResponse.Type;

export const PutRawEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FailedEntryCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Entries: Schema_optionalKey(Schema_Array(PutRawEventsResultEntry)),
  }),
);

export type PutRawEventsResponse = typeof PutRawEventsResponse.Type;

export const PutRawEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventBusArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    Entries: Schema_Array(PutRawEventsRequestEntry).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
    SchemaRegistryConfiguration: Schema_optionalKey(
      SchemaRegistryConfiguration,
    ),
    DeduplicationConfiguration: Schema_optionalKey(DeduplicationConfiguration),
  }),
);

export type PutRawEventsRequest = typeof PutRawEventsRequest.Type;

export const FilterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Language: Schema_optionalKey(FilterLanguage),
    Filters: Schema_optionalKey(
      Schema_Array(Filter).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    ),
  }).annotate({ identifier: "FilterConfiguration" }),
);

export type FilterConfiguration = typeof FilterConfiguration.Type;

export const SqsParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageGroupId: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ),
    MessageDeduplicationId: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ),
    DelaySeconds: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ),
    MessageAttributes: Schema_optionalKey(SqsMessageAttributeMap),
    MessageSystemAttributes: Schema_optionalKey(SqsMessageAttributeMap),
  }).annotate({ identifier: "SqsParameters", format: "password" }),
);

export type SqsParameters = typeof SqsParameters.Type;

export const SnsParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageGroupId: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ),
    MessageDeduplicationId: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ),
    Subject: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ),
    MessageStructure: Schema_optionalKey(
      Schema_String.check(Schema_isMaxCodePoints(8192)),
    ),
    MessageAttributes: Schema_optionalKey(SnsMessageAttributeMap),
  }).annotate({ identifier: "SnsParameters", format: "password" }),
);

export type SnsParameters = typeof SnsParameters.Type;

export const CreateEventSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_5,
    ),
    EventBusArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    Configuration: EventSourceConfiguration,
    Description: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    Tags: Schema_optionalKey(TagMap),
    ClientToken: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
    ),
  }),
);

export type CreateEventSourceRequest = typeof CreateEventSourceRequest.Type;

export const DescribeEventSourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EventSourceArn: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
      Name: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
      EventBusArn: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern_4,
        ),
      ),
      Configuration: Schema_optionalKey(EventSourceConfiguration),
      Description: Schema_optionalKey(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
      State: Schema_optionalKey(EventSourceState),
      Revoked: Schema_optionalKey(Schema_Boolean),
      CreationTime: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
    }),
);

export type DescribeEventSourceResponse =
  typeof DescribeEventSourceResponse.Type;

export const UpdateEventSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventSourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_6,
    ),
    Configuration: Schema_optionalKey(EventSourceConfiguration),
    Description: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
  }),
);

export type UpdateEventSourceRequest = typeof UpdateEventSourceRequest.Type;

export const InvokeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_15,
    ),
    LambdaParameters: Schema_optionalKey(LambdaParameters),
    SqsParameters: Schema_optionalKey(SqsParameters),
    SnsParameters: Schema_optionalKey(SnsParameters),
    KinesisParameters: Schema_optionalKey(KinesisParameters),
    StepFunctionsParameters: Schema_optionalKey(StepFunctionsParameters),
    HttpParameters: Schema_optionalKey(HttpParameters),
    UniversalTargetParameters: Schema_optionalKey(UniversalTargetParameters),
    EventBusV2Parameters: Schema_optionalKey(EventBusV2Parameters),
    TargetArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_16,
    ),
  }).annotate({ identifier: "InvokeConfiguration" }),
);

export type InvokeConfiguration = typeof InvokeConfiguration.Type;

export const UpdateInvokeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RoleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_15,
    ),
    LambdaParameters: Schema_optionalKey(LambdaParameters),
    SqsParameters: Schema_optionalKey(SqsParameters),
    SnsParameters: Schema_optionalKey(SnsParameters),
    KinesisParameters: Schema_optionalKey(KinesisParameters),
    StepFunctionsParameters: Schema_optionalKey(StepFunctionsParameters),
    HttpParameters: Schema_optionalKey(HttpParameters),
    UniversalTargetParameters: Schema_optionalKey(UniversalTargetParameters),
    EventBusV2Parameters: Schema_optionalKey(EventBusV2Parameters),
  }).annotate({ identifier: "UpdateInvokeConfiguration" }),
);

export type UpdateInvokeConfiguration = typeof UpdateInvokeConfiguration.Type;

export const CreateSubscriberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    EventBusArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    InvokeConfiguration: InvokeConfiguration,
    Description: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    FilterConfiguration: Schema_optionalKey(FilterConfiguration),
    Type: Schema_optionalKey(OrderingType),
    StartingPosition: Schema_optionalKey(StartingPosition),
    PointInTimeConfiguration: Schema_optionalKey(PointInTimeConfiguration),
    BatchConfiguration: Schema_optionalKey(BatchConfiguration),
    Transformer: Schema_optionalKey(Transformer),
    RetryPolicy: Schema_optionalKey(RetryPolicy),
    OnFailureConfiguration: Schema_optionalKey(OnFailureConfiguration),
    LogConfiguration: Schema_optionalKey(LogConfiguration),
    State: Schema_optionalKey(SubscriberState),
    Tags: Schema_optionalKey(TagMap),
    ClientToken: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
    ),
  }),
);

export type CreateSubscriberRequest = typeof CreateSubscriberRequest.Type;

export const DescribeSubscriberResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubscriberArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_7,
      ),
    ),
    Name: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    ),
    EventBusArn: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    InvokeConfiguration: Schema_optionalKey(InvokeConfiguration),
    Description: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    FilterConfiguration: Schema_optionalKey(FilterConfiguration),
    Type: Schema_optionalKey(OrderingType),
    StartingPosition: Schema_optionalKey(StartingPosition),
    PointInTimeConfiguration: Schema_optionalKey(PointInTimeConfiguration),
    BatchConfiguration: Schema_optionalKey(BatchConfiguration),
    Transformer: Schema_optionalKey(Transformer),
    RetryPolicy: Schema_optionalKey(RetryPolicy),
    OnFailureConfiguration: Schema_optionalKey(OnFailureConfiguration),
    LogConfiguration: Schema_optionalKey(LogConfiguration),
    State: Schema_optionalKey(SubscriberState),
    Revoked: Schema_optionalKey(Schema_Boolean),
    CreationTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }),
);

export type DescribeSubscriberResponse = typeof DescribeSubscriberResponse.Type;

export const UpdateSubscriberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubscriberArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_7,
    ),
    Description: Schema_optionalKey(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    State: Schema_optionalKey(SubscriberState),
    ResumePosition: Schema_optionalKey(ResumePosition),
    InvokeConfiguration: Schema_optionalKey(UpdateInvokeConfiguration),
    FilterConfiguration: Schema_optionalKey(FilterConfiguration),
    BatchConfiguration: Schema_optionalKey(BatchConfiguration),
    Transformer: Schema_optionalKey(Transformer),
    RetryPolicy: Schema_optionalKey(RetryPolicy),
    OnFailureConfiguration: Schema_optionalKey(OnFailureConfiguration),
    LogConfiguration: Schema_optionalKey(LogConfiguration),
  }),
);

export type UpdateSubscriberRequest = typeof UpdateSubscriberRequest.Type;
