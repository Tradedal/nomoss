// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isInt,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  Json,
  Literal,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  Date as Schema_Date,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Uint8Array as Schema_Uint8Array,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9][\\.\\-_A-Za-z0-9]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\u0000-\\u001F\\u007F-\\u009F\\u2028\\u2029]*(?![\\s\\S])",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\u0021-\\u007E]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12}):event-busv2\\/[A-Za-z0-9][\\.\\-_A-Za-z0-9]{0,255}\\/[a-z0-9]{25}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?!aws\\.)[A-Za-z0-9][\\.\\-_A-Za-z0-9]*$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12}):event-sourcev2\\/(aws\\.service|aws\\.partner|webhook)\\/[A-Za-z0-9][\\.\\-_A-Za-z0-9]{0,255}\\/[a-z0-9]{25}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12}):subscriber\\/[A-Za-z0-9][\\.\\-_A-Za-z0-9]{0,255}\\/[a-z0-9]{25}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12}):(event-busv2|subscriber|event-sourcev2\\/(aws\\.service|aws\\.partner|webhook))\\/[A-Za-z0-9][\\.\\-_A-Za-z0-9]{0,255}\\/[a-z0-9]{25}$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12}):(subscriber|event-sourcev2\\/(aws\\.service|aws\\.partner|webhook))\\/[A-Za-z0-9][\\.\\-_A-Za-z0-9]{0,255}\\/[a-z0-9]{25}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12}):event-sourcev2\\/webhook\\/[A-Za-z0-9][\\.\\-_A-Za-z0-9]{0,255}\\/[a-z0-9]{25}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:secretsmanager:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12}):secret:events-webhook(-preprod)?[!/].+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S([\\s\\S]*\\S)?(?![\\s\\S])", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(\\S([\\s\\S]*\\S)?)?(?![\\s\\S])", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws(-[a-z0-9]+)*:[^\\s]+(?![\\s\\S])", "u"),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:sqs:[a-z][a-z0-9]*(-[a-z0-9]+)*:[0-9]{12}:([A-Za-z0-9_-]{1,80}|[A-Za-z0-9_-]{1,75}\\.fifo)(?![\\s\\S])",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn:[a-z0-9-]+:glue:[a-z0-9-]+:[0-9]{12}:registry\\/[-_$#A-Za-z0-9]{1,255}|https:\\/\\/((([A-Za-z0-9]+-)*[A-Za-z0-9]+)\\.)*([A-Za-z]([A-Za-z0-9-]*[A-Za-z0-9])?)(:[0-9]{1,5})?)(?![\\s\\S])",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^aws\\.[a-z0-9\\-]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z][a-z0-9]*(-[a-z0-9]+)*:([0-9]{12})?:event-source\\/aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!#$%&'*+\\-.^_`|~0-9A-Za-z]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\{%[\\s\\S]+?%\\}(?![\\s\\S])", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[\\s\\S]*[^\\u0009-\\u000D\\u001C-\\u0020\\u1680\\u2000-\\u2006\\u2008-\\u200A\\u2028\\u2029\\u205F\\u3000][\\s\\S]*$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^/]+$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^application\\/", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z0-9]+)*:events:[a-z0-9-]+:\\d{12}:connection\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*|\\{%[\\s\\S]+?%\\})$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([!#$%&'*+\\-.^_`|~0-9a-zA-Z]+|\\{%[\\s\\S]+?%\\})$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+$", "u"),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F]+$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^:\\s]+$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\u0020-\\u007E]+$", "u")),
);

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(Schema_String),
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
  Struct({
    EventBusArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
  }),
);

export type DeleteEventBusRequest = typeof DeleteEventBusRequest.Type;

export const DeleteEventBusResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Json.annotate({ expected: "JSON value" })),
);

export type DeleteEventBusResponse = typeof DeleteEventBusResponse.Type;

export const ResourceInUseException = LimitExceededException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const DeleteEventSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventSourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_6,
    ),
  }),
);

export type DeleteEventSourceRequest = typeof DeleteEventSourceRequest.Type;

export const DeleteEventSourceResponse = DeleteEventBusResponse;

export type DeleteEventSourceResponse = typeof DeleteEventSourceResponse.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
      PolicyName: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
      ExpectedRevisionId: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DeleteResourcePolicyResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RevisionId: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    }),
);

export type DeleteResourcePolicyResponse =
  typeof DeleteResourcePolicyResponse.Type;

export const ConflictException = LimitExceededException;

export type ConflictException = typeof ConflictException.Type;

export const DeleteSubscriberRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubscriberArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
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
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    PolicyName: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ),
  }),
);

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    PolicyDocument: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(389120),
    ),
    PolicyName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_8,
    ),
    RevisionId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }),
);

export type GetResourcePolicyResponse = typeof GetResourcePolicyResponse.Type;

export const ListEventBusesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NamePrefix: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern),
    ),
    EventBusAccountId: optionalKey(
      Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_9,
      ),
    ),
    NextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 100 }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListEventBusesRequest = typeof ListEventBusesRequest.Type;

export const ListEventSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventBusArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    NamePrefix: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_5,
      ),
    ),
    NextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 100 }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListEventSourcesRequest = typeof ListEventSourcesRequest.Type;

export const ListResourcePoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ResourceArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
      NextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
      MaxResults: optionalKey(
        Schema_Number.annotate({ format: "int32", default: 100 }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListResourcePoliciesRequest =
  typeof ListResourcePoliciesRequest.Type;

export const ListSubscribersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventBusArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    NamePrefix: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern),
    ),
    NextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    ),
    MaxResults: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 100 }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListSubscribersRequest = typeof ListSubscribersRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_10,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const SchemaRegistryUnavailableException = LimitExceededException;

export type SchemaRegistryUnavailableException =
  typeof SchemaRegistryUnavailableException.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    PolicyDocument: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(389120),
    ),
    PolicyName: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ),
    ExpectedRevisionId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutResourcePolicyResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    PolicyName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_8,
    ),
    RevisionId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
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
  Struct({
    Arn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_11,
    ),
  }),
);

export type RevokeResourceRequest = typeof RevokeResourceRequest.Type;

export const RevokeResourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_11,
      ),
    ),
  }),
);

export type RevokeResourceResponse = typeof RevokeResourceResponse.Type;

export const RotateWebhookCredentialsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecretArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_13,
      ),
    }),
  );

export type RotateWebhookCredentialsResponse =
  typeof RotateWebhookCredentialsResponse.Type;

export const TagResourceResponse = DeleteEventBusResponse;

export type TagResourceResponse = typeof TagResourceResponse.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_10,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_14,
      ),
    ).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UntagResourceResponse = DeleteEventBusResponse;

export type UntagResourceResponse = typeof UntagResourceResponse.Type;

export const EncryptionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    KmsKeyIdentifier: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(2048),
        schemaPattern_15,
      ),
    ),
  }).annotate({ identifier: "EncryptionConfiguration" }),
);

export type EncryptionConfiguration = typeof EncryptionConfiguration.Type;

export const StorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RetentionPeriodInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(365).annotate({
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
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_16,
    ),
  ).check(
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const StorageConfigurationOutput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RetentionPeriodInDays: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(365).annotate({
          expected: "a value less than or equal to 365",
        }),
      ),
    ),
    RetentionWindowStartTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }).annotate({ identifier: "StorageConfigurationOutput" }),
);

export type StorageConfigurationOutput = typeof StorageConfigurationOutput.Type;

export const BusState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("CREATE_FAILED"),
    Literal("UPDATING"),
    Literal("UPDATE_FAILED"),
    Literal("DELETING"),
    Literal("ACTIVE"),
    Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "BusState" }),
);

export type BusState = typeof BusState.Type;

export const EventSourceState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("CREATING"),
    Literal("ACTIVE"),
    Literal("UPDATING"),
    Literal("CREATE_FAILED"),
    Literal("UPDATE_FAILED"),
    Literal("DELETING"),
    Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "EventSourceState" }),
);

export type EventSourceState = typeof EventSourceState.Type;

export const OrderingType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FIFO"), Literal("UNORDERED")]).annotate({
    identifier: "OrderingType",
  }),
);

export type OrderingType = typeof OrderingType.Type;

export const StartingPosition = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LATEST"), Literal("POINT_IN_TIME")]).annotate({
    identifier: "StartingPosition",
  }),
);

export type StartingPosition = typeof StartingPosition.Type;

export const BatchConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxBatchSize: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
    ),
    MaxBatchWindowInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
  }).annotate({ identifier: "BatchConfiguration" }),
);

export type BatchConfiguration = typeof BatchConfiguration.Type;

export const OnFailureConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1600),
        schemaPattern_19,
      ),
    ),
  }).annotate({ identifier: "OnFailureConfiguration" }),
);

export type OnFailureConfiguration = typeof OnFailureConfiguration.Type;

export const SubscriberState = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RUNNING"), Literal("STOPPED")]).annotate({
    identifier: "SubscriberState",
  }),
);

export type SubscriberState = typeof SubscriberState.Type;

export const ResourcePolicySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PolicyName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_8,
    ),
    RevisionId: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "ResourcePolicySummary" }),
);

export type ResourcePolicySummary = typeof ResourcePolicySummary.Type;

export const WebhookCredential = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        StaticTokenSecretValue: Schema_String.annotate({
          format: "password",
        }).check(isMinCodePoints(6), isMaxCodePoints(512)),
      }).annotate({ title: "StaticTokenSecretValue" }),
      Struct({
        BasicHttpPassword: Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(6),
          isMaxCodePoints(512),
        ),
      }).annotate({ title: "BasicHttpPassword" }),
      Struct({
        HmacSecretValue: Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(6),
          isMaxCodePoints(512),
        ),
      }).annotate({ title: "HmacSecretValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "WebhookCredential" }),
);

export type WebhookCredential = typeof WebhookCredential.Type;

export const ResumePosition = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("LAST_PROCESSED"), Literal("LATEST")]).annotate({
    identifier: "ResumePosition",
  }),
);

export type ResumePosition = typeof ResumePosition.Type;

export const WebhookDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WebhookUrl: optionalKey(
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
    ),
    SecretArn: optionalKey(
      Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_13,
      ),
    ),
  }).annotate({ identifier: "WebhookDetails" }),
);

export type WebhookDetails = typeof WebhookDetails.Type;

export const KinesisParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PartitionKey: optionalKey(Schema_String.check(isMaxCodePoints(8192))),
    ExplicitHashKey: optionalKey(Schema_String.check(isMaxCodePoints(8192))),
  }).annotate({ identifier: "KinesisParameters", format: "password" }),
);

export type KinesisParameters = typeof KinesisParameters.Type;

export const UniversalTargetParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Input: Schema_String.check(isMinLength(1), isMaxCodePoints(262144)),
    InvocationTimeoutSeconds: optionalKey(Schema_String),
  }).annotate({ identifier: "UniversalTargetParameters", format: "password" }),
);

export type UniversalTargetParameters = typeof UniversalTargetParameters.Type;

export const FilterLanguage = /* @__PURE__ */ initializeSchema(() =>
  Literal("EVENT_BRIDGE_PATTERN").annotate({ identifier: "FilterLanguage" }),
);

export type FilterLanguage = typeof FilterLanguage.Type;

export const PointType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HORIZON"), Literal("TIMESTAMP")]).annotate({
    identifier: "PointType",
  }),
);

export type PointType = typeof PointType.Type;

export const TransformerType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("RAW"),
    Literal("WITH_METADATA"),
    Literal("JSONATA"),
  ]).annotate({ identifier: "TransformerType" }),
);

export type TransformerType = typeof TransformerType.Type;

export const JsonataConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Expression: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(8192),
      schemaPattern_25,
    ),
  }).annotate({ identifier: "JsonataConfiguration", format: "password" }),
);

export type JsonataConfiguration = typeof JsonataConfiguration.Type;

export const RetryStrategy = /* @__PURE__ */ initializeSchema(() =>
  Literal("ALL").annotate({ identifier: "RetryStrategy" }),
);

export type RetryStrategy = typeof RetryStrategy.Type;

export const LogLevel = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("OFF"), Literal("ERROR"), Literal("INFO")]).annotate({
    identifier: "LogLevel",
  }),
);

export type LogLevel = typeof LogLevel.Type;

export const IncludePayload = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("FULL"), Literal("ON_ERROR_ONLY")]).annotate({
    identifier: "IncludePayload",
  }),
);

export type IncludePayload = typeof IncludePayload.Type;

export const EventSourceType = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("AWS_SERVICE_EVENTS"),
    Literal("PARTNER_EVENTS"),
    Literal("WEBHOOK_EVENTS"),
  ]).annotate({ identifier: "EventSourceType" }),
);

export type EventSourceType = typeof EventSourceType.Type;

export const PutEventsSystemMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventGroupId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
    DeduplicationId: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_26,
      ),
    ),
  }).annotate({ identifier: "PutEventsSystemMetadata" }),
);

export type PutEventsSystemMetadata = typeof PutEventsSystemMetadata.Type;

export const DeduplicationType = /* @__PURE__ */ initializeSchema(() =>
  Literal("CONTENT_BASED").annotate({ identifier: "DeduplicationType" }),
);

export type DeduplicationType = typeof DeduplicationType.Type;

export const SuccessCode = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PUBLISHED"), Literal("DEDUPLICATED")]).annotate({
    identifier: "SuccessCode",
  }),
);

export type SuccessCode = typeof SuccessCode.Type;

export const EventMetadataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(isMinLength(1)),
  ).check(
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_27,
      ),
    ).annotate({
      identifier: "EventMetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EventMetadataMap = typeof EventMetadataMap.Type;

export const PutRawEventsSystemMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContentType: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_28,
    ),
    DeduplicationId: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_26,
      ),
    ),
    EventGroupId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
  }).annotate({ identifier: "PutRawEventsSystemMetadata" }),
);

export type PutRawEventsSystemMetadata = typeof PutRawEventsSystemMetadata.Type;

export const ConfluentPublicRegistryConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ConnectionArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1600),
        schemaPattern_29,
      ),
    }).annotate({ identifier: "ConfluentPublicRegistryConfiguration" }),
  );

export type ConfluentPublicRegistryConfiguration =
  typeof ConfluentPublicRegistryConfiguration.Type;

export const InvocationType = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("EVENT"), Literal("REQUEST_RESPONSE")]).annotate({
    identifier: "InvocationType",
  }),
);

export type InvocationType = typeof InvocationType.Type;

export const HeaderParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(2048),
      schemaPattern_30,
    ),
  ).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_31,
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
      isMinCodePoints(0),
      isMaxCodePoints(512),
      schemaPattern_32,
    ),
  ).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_33,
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
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(Schema_String).annotate({
      identifier: "EventBusV2MetadataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EventBusV2MetadataMap = typeof EventBusV2MetadataMap.Type;

export const EventBusV2SystemMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventGroupId: optionalKey(Schema_String),
    DeduplicationId: optionalKey(Schema_String),
  }).annotate({ identifier: "EventBusV2SystemMetadata" }),
);

export type EventBusV2SystemMetadata = typeof EventBusV2SystemMetadata.Type;

export const MskCompression = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("NONE"),
    Literal("GZIP"),
    Literal("SNAPPY"),
    Literal("LZ4"),
    Literal("ZSTD"),
  ]).annotate({ identifier: "MskCompression" }),
);

export type MskCompression = typeof MskCompression.Type;

export const MskAcks = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("ALL"), Literal("LEADER")]).annotate({
    identifier: "MskAcks",
  }),
);

export type MskAcks = typeof MskAcks.Type;

export const MskHeader = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(isMaxCodePoints(8192)),
    Value: optionalKey(Schema_String.check(isMaxCodePoints(8192))),
  }).annotate({ identifier: "MskHeader" }),
);

export type MskHeader = typeof MskHeader.Type;

export const MskConnectivity = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("PUBLIC"), Literal("PRIVATE")]).annotate({
    identifier: "MskConnectivity",
  }),
);

export type MskConnectivity = typeof MskConnectivity.Type;

export const FilterScope = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("DATA"),
    Literal("METADATA"),
    Literal("SYSTEM_METADATA"),
  ]).annotate({ identifier: "FilterScope" }),
);

export type FilterScope = typeof FilterScope.Type;

export const ConnectivityState = /* @__PURE__ */ initializeSchema(() =>
  Union([
    Literal("PROVISIONING"),
    Literal("PROVISION_FAILED"),
    Literal("ACTIVE"),
  ]).annotate({ identifier: "ConnectivityState" }),
);

export type ConnectivityState = typeof ConnectivityState.Type;

export const WebhookStaticTokenAuthConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TokenHttpHeader: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_23,
      ),
      SecretValue: optionalKey(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(6),
          isMaxCodePoints(512),
        ),
      ),
    }).annotate({ identifier: "WebhookStaticTokenAuthConfiguration" }),
  );

export type WebhookStaticTokenAuthConfiguration =
  typeof WebhookStaticTokenAuthConfiguration.Type;

export const WebhookBasicHttpAuthConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Username: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_34,
        ),
      ),
      Password: optionalKey(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(6),
          isMaxCodePoints(512),
        ),
      ),
    }).annotate({ identifier: "WebhookBasicHttpAuthConfiguration" }),
  );

export type WebhookBasicHttpAuthConfiguration =
  typeof WebhookBasicHttpAuthConfiguration.Type;

export const WebhookDeduplicationType = /* @__PURE__ */ initializeSchema(() =>
  Literal("CONTENT_BASED").annotate({ identifier: "WebhookDeduplicationType" }),
);

export type WebhookDeduplicationType = typeof WebhookDeduplicationType.Type;

export const SqsMessageAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataType: optionalKey(
      Schema_String.annotate({ default: "" }).check(isMaxCodePoints(8192)),
    ),
    StringValue: optionalKey(Schema_String),
    BinaryValue: optionalKey(Schema_String),
  }).annotate({ identifier: "SqsMessageAttributeValue" }),
);

export type SqsMessageAttributeValue = typeof SqsMessageAttributeValue.Type;

export const SnsMessageAttributeValue = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DataType: optionalKey(
      Schema_String.annotate({ default: "" }).check(isMaxCodePoints(8192)),
    ),
    StringValue: optionalKey(Schema_String),
    BinaryValue: optionalKey(Schema_String),
  }).annotate({ identifier: "SnsMessageAttributeValue" }),
);

export type SnsMessageAttributeValue = typeof SnsMessageAttributeValue.Type;

export const WebhookHmacAlgorithm = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("SHA256"), Literal("SHA1")]).annotate({
    identifier: "WebhookHmacAlgorithm",
  }),
);

export type WebhookHmacAlgorithm = typeof WebhookHmacAlgorithm.Type;

export const WebhookHmacEncoding = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("HEX"), Literal("BASE64")]).annotate({
    identifier: "WebhookHmacEncoding",
  }),
);

export type WebhookHmacEncoding = typeof WebhookHmacEncoding.Type;

export const WebhookSignedMessageComposition = /* @__PURE__ */ initializeSchema(
  () =>
    Union([
      Literal("BODY"),
      Literal("TIMESTAMP_DOT_BODY"),
      Literal("MESSAGE_ID_DOT_TIMESTAMP_DOT_BODY"),
    ]).annotate({ identifier: "WebhookSignedMessageComposition" }),
);

export type WebhookSignedMessageComposition =
  typeof WebhookSignedMessageComposition.Type;

export const WebhookSecretEncoding = /* @__PURE__ */ initializeSchema(() =>
  Union([Literal("RAW"), Literal("BASE64")]).annotate({
    identifier: "WebhookSecretEncoding",
  }),
);

export type WebhookSecretEncoding = typeof WebhookSecretEncoding.Type;

export const UpdateEventBusRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventBusArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    Description: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    StorageConfiguration: optionalKey(StorageConfiguration),
  }),
);

export type UpdateEventBusRequest = typeof UpdateEventBusRequest.Type;

export const CreateEventBusRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    Description: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    StorageConfiguration: optionalKey(StorageConfiguration),
    Tags: optionalKey(TagMap),
    ClientToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_3),
    ),
  }),
);

export type CreateEventBusRequest = typeof CreateEventBusRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tags: optionalKey(TagMap),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_10,
    ),
    Tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateEventBusResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventBusArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    Name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern),
    ),
    Description: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    StorageConfiguration: optionalKey(StorageConfigurationOutput),
    State: optionalKey(BusState),
    StateReason: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1000)),
    ),
    CreationTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }),
);

export type CreateEventBusResponse = typeof CreateEventBusResponse.Type;

export const DescribeEventBusResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventBusArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    Name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern),
    ),
    Description: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    StorageConfiguration: optionalKey(StorageConfigurationOutput),
    CreationTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    LastModifiedTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    State: optionalKey(BusState),
    StateReason: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1000)),
    ),
  }),
);

export type DescribeEventBusResponse = typeof DescribeEventBusResponse.Type;

export const UpdateEventBusResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventBusArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    Name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern),
    ),
    Description: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    EncryptionConfiguration: optionalKey(EncryptionConfiguration),
    StorageConfiguration: optionalKey(StorageConfigurationOutput),
    State: optionalKey(BusState),
    StateReason: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1000)),
    ),
    LastModifiedTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }),
);

export type UpdateEventBusResponse = typeof UpdateEventBusResponse.Type;

export const EventBusSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern),
    ),
    EventBusArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    Description: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    CreationTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    LastModifiedTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    State: optionalKey(BusState),
    StateReason: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1000)),
    ),
    EventBusAccountId: optionalKey(
      Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_9,
      ),
    ),
  }).annotate({ identifier: "EventBusSummary" }),
);

export type EventBusSummary = typeof EventBusSummary.Type;

export const UpdateEventSourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventSourceArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_6,
      ),
    ),
    Name: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_5,
      ),
    ),
    EventBusArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    State: optionalKey(EventSourceState),
    LastModifiedTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }),
);

export type UpdateEventSourceResponse = typeof UpdateEventSourceResponse.Type;

export const AwsServiceEventsSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AwsService: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_21,
      ),
      Pattern: optionalKey(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(3753),
        ),
      ),
      OnFailureConfiguration: optionalKey(OnFailureConfiguration),
    }).annotate({ identifier: "AwsServiceEventsSourceConfiguration" }),
  );

export type AwsServiceEventsSourceConfiguration =
  typeof AwsServiceEventsSourceConfiguration.Type;

export const PartnerEventsSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PartnerEventSourceArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1600),
        schemaPattern_22,
      ),
      Pattern: optionalKey(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(3753),
        ),
      ),
      PartnerBusKmsKeyIdentifier: optionalKey(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ),
      OnFailureConfiguration: optionalKey(OnFailureConfiguration),
    }).annotate({ identifier: "PartnerEventsSourceConfiguration" }),
  );

export type PartnerEventsSourceConfiguration =
  typeof PartnerEventsSourceConfiguration.Type;

export const SubscriberSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubscriberArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_7,
      ),
    ),
    Name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern),
    ),
    EventBusArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    TargetArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1600),
        schemaPattern_18,
      ),
    ),
    Type: optionalKey(OrderingType),
    Revoked: optionalKey(Schema_Boolean),
    State: optionalKey(SubscriberState),
    CreationTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    LastModifiedTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    SubscriberAccountId: optionalKey(
      Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_9,
      ),
    ),
  }).annotate({ identifier: "SubscriberSummary" }),
);

export type SubscriberSummary = typeof SubscriberSummary.Type;

export const ListResourcePoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PolicySummaries: optionalKey(Schema_Array(ResourcePolicySummary)),
      NextToken: optionalKey(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    }),
);

export type ListResourcePoliciesResponse =
  typeof ListResourcePoliciesResponse.Type;

export const RotateWebhookCredentialsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EventSourceArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_12,
      ),
      Credential: optionalKey(WebhookCredential),
      ClientToken: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    }),
);

export type RotateWebhookCredentialsRequest =
  typeof RotateWebhookCredentialsRequest.Type;

export const EventSourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WebhookDetails: optionalKey(WebhookDetails),
  }).annotate({ identifier: "EventSourceDetails" }),
);

export type EventSourceDetails = typeof EventSourceDetails.Type;

export const PointInTimeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PointType: PointType,
    StartingPoint: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    EndPoint: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
  }).annotate({ identifier: "PointInTimeConfiguration" }),
);

export type PointInTimeConfiguration = typeof PointInTimeConfiguration.Type;

export const Transformer = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: optionalKey(TransformerType),
    JsonataConfiguration: optionalKey(JsonataConfiguration),
  }).annotate({ identifier: "Transformer" }),
);

export type Transformer = typeof Transformer.Type;

export const RetryPolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxRetryAttempts: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(185).annotate({
          expected: "a value less than or equal to 185",
        }),
      ),
    ),
    MaxEventAgeInSeconds: optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        isInt(),
        isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
    RetryStrategy: optionalKey(RetryStrategy),
  }).annotate({ identifier: "RetryPolicy" }),
);

export type RetryPolicy = typeof RetryPolicy.Type;

export const LogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Level: optionalKey(LogLevel),
    IncludePayload: optionalKey(IncludePayload),
  }).annotate({ identifier: "LogConfiguration" }),
);

export type LogConfiguration = typeof LogConfiguration.Type;

export const EventSourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventSourceArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_6,
      ),
    ),
    Name: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_5,
      ),
    ),
    EventBusArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    Type: optionalKey(EventSourceType),
    State: optionalKey(EventSourceState),
    Revoked: optionalKey(Schema_Boolean),
    CreationTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    LastModifiedTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    EventSourceAccountId: optionalKey(
      Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(12),
        schemaPattern_9,
      ),
    ),
  }).annotate({ identifier: "EventSourceSummary" }),
);

export type EventSourceSummary = typeof EventSourceSummary.Type;

export const PutEventsRequestEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Source: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    DetailType: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Detail: optionalKey(Schema_String.annotate({ format: "password" })),
    Resources: optionalKey(
      Schema_Array(Schema_String.check(isMaxCodePoints(2048))).check(
        isMaxLength(100),
      ),
    ),
    Time: optionalKey(Schema_Date.annotate({ expected: "a valid Date" })),
    SystemMetadata: optionalKey(PutEventsSystemMetadata),
  }).annotate({ identifier: "PutEventsRequestEntry" }),
);

export type PutEventsRequestEntry = typeof PutEventsRequestEntry.Type;

export const DeduplicationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeduplicationType: DeduplicationType,
  }).annotate({ identifier: "DeduplicationConfiguration" }),
);

export type DeduplicationConfiguration = typeof DeduplicationConfiguration.Type;

export const PutEventsResultEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
    SequenceNumber: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
    SuccessCode: optionalKey(SuccessCode),
    ErrorCode: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    ErrorMessage: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }).annotate({ identifier: "PutEventsResultEntry" }),
);

export type PutEventsResultEntry = typeof PutEventsResultEntry.Type;

export const PutRawEventsResultEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
    SequenceNumber: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ),
    SuccessCode: optionalKey(SuccessCode),
    ErrorCode: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ),
    ErrorMessage: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ),
  }).annotate({ identifier: "PutRawEventsResultEntry" }),
);

export type PutRawEventsResultEntry = typeof PutRawEventsResultEntry.Type;

export const PutRawEventsRequestEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Data: Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
    Metadata: optionalKey(EventMetadataMap),
    SystemMetadata: PutRawEventsSystemMetadata,
  }).annotate({ identifier: "PutRawEventsRequestEntry" }),
);

export type PutRawEventsRequestEntry = typeof PutRawEventsRequestEntry.Type;

export const SchemaRegistryConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RegistryUri: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_20,
      ),
      ConfluentPublicRegistryConfiguration: optionalKey(
        ConfluentPublicRegistryConfiguration,
      ),
    }).annotate({ identifier: "SchemaRegistryConfiguration" }),
);

export type SchemaRegistryConfiguration =
  typeof SchemaRegistryConfiguration.Type;

export const LambdaParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InvocationType: optionalKey(InvocationType),
    Qualifier: optionalKey(Schema_String.check(isMaxCodePoints(8192))),
    DurableExecutionName: optionalKey(
      Schema_String.check(isMaxCodePoints(8192)),
    ),
    TenantId: optionalKey(Schema_String.check(isMaxCodePoints(8192))),
    InvocationTimeoutSeconds: optionalKey(
      Schema_String.check(isMaxCodePoints(8192)),
    ),
  }).annotate({ identifier: "LambdaParameters", format: "password" }),
);

export type LambdaParameters = typeof LambdaParameters.Type;

export const StepFunctionsParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InvocationType: optionalKey(InvocationType),
    Name: optionalKey(Schema_String.check(isMaxCodePoints(8192))),
    TraceHeader: optionalKey(Schema_String.check(isMaxCodePoints(8192))),
    InvocationTimeoutSeconds: optionalKey(
      Schema_String.check(isMaxCodePoints(8192)),
    ),
  }).annotate({ identifier: "StepFunctionsParameters", format: "password" }),
);

export type StepFunctionsParameters = typeof StepFunctionsParameters.Type;

export const HttpParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PathParameterValues: optionalKey(
      Schema_Array(Schema_String.check(schemaPattern_24)).check(
        isMaxLength(50),
      ),
    ),
    HeaderParameters: optionalKey(HeaderParametersMap),
    QueryStringParameters: optionalKey(QueryStringParametersMap),
    InvocationTimeoutSeconds: optionalKey(Schema_String),
  }).annotate({ identifier: "HttpParameters", format: "password" }),
);

export type HttpParameters = typeof HttpParameters.Type;

export const MskParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TopicName: Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    Compression: optionalKey(MskCompression),
    Acks: optionalKey(MskAcks),
    PartitionKey: optionalKey(Schema_String.check(isMaxCodePoints(8192))),
    Headers: optionalKey(Schema_Array(MskHeader).check(isMaxLength(100))),
    ClientId: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ),
    Connectivity: MskConnectivity,
  }).annotate({ identifier: "MskParameters", format: "password" }),
);

export type MskParameters = typeof MskParameters.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Pattern: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(4096),
    ),
    Scope: FilterScope,
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const MskDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConnectivityState: optionalKey(ConnectivityState),
    StateReason: optionalKey(
      Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1000)),
    ),
    VpcConnectionArn: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(1011)),
    ),
  }).annotate({ identifier: "MskDetails" }),
);

export type MskDetails = typeof MskDetails.Type;

export const WebhookDeduplicationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeduplicationType: WebhookDeduplicationType,
    }).annotate({ identifier: "WebhookDeduplicationConfiguration" }),
  );

export type WebhookDeduplicationConfiguration =
  typeof WebhookDeduplicationConfiguration.Type;

export const SqsMessageAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, SqsMessageAttributeValue).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(Schema_String.check(isMaxCodePoints(8192))).annotate({
      identifier: "SqsMessageAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SqsMessageAttributeMap = typeof SqsMessageAttributeMap.Type;

export const SnsMessageAttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, SnsMessageAttributeValue).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(Schema_String.check(isMaxCodePoints(8192))).annotate({
      identifier: "SnsMessageAttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SnsMessageAttributeMap = typeof SnsMessageAttributeMap.Type;

export const WebhookHmacAuthConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Algorithm: WebhookHmacAlgorithm,
      Encoding: WebhookHmacEncoding,
      SignatureHttpHeader: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(512),
        schemaPattern_23,
      ),
      SignaturePrefix: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_35,
        ),
      ),
      Delimiter: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_35,
        ),
      ),
      TimestampHttpHeader: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_23,
        ),
      ),
      TimestampPrefix: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_35,
        ),
      ),
      TimestampToleranceInSeconds: optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          isInt(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(900).annotate({
            expected: "a value less than or equal to 900",
          }),
        ),
      ),
      MessageIdHttpHeader: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_23,
        ),
      ),
      SignedMessageComposition: WebhookSignedMessageComposition,
      SecretValue: optionalKey(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(6),
          isMaxCodePoints(512),
        ),
      ),
      SecretEncoding: optionalKey(WebhookSecretEncoding),
    }).annotate({ identifier: "WebhookHmacAuthConfiguration" }),
);

export type WebhookHmacAuthConfiguration =
  typeof WebhookHmacAuthConfiguration.Type;

export const ListEventBusesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventBuses: optionalKey(Schema_Array(EventBusSummary)),
    NextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    ),
  }),
);

export type ListEventBusesResponse = typeof ListEventBusesResponse.Type;

export const ListSubscribersResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Subscribers: optionalKey(Schema_Array(SubscriberSummary)),
    NextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    ),
  }),
);

export type ListSubscribersResponse = typeof ListSubscribersResponse.Type;

export const CreateEventSourceResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventSourceArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_6,
      ),
    ),
    Name: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_5,
      ),
    ),
    EventBusArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    State: optionalKey(EventSourceState),
    EventSourceDetails: optionalKey(EventSourceDetails),
    CreationTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
  }),
);

export type CreateEventSourceResponse = typeof CreateEventSourceResponse.Type;

export const ListEventSourcesResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventSources: optionalKey(Schema_Array(EventSourceSummary)),
    NextToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    ),
  }),
);

export type ListEventSourcesResponse = typeof ListEventSourcesResponse.Type;

export const PutEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventBusArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    Entries: Schema_Array(PutEventsRequestEntry).check(
      isMinLength(1),
      isMaxLength(100),
    ),
    DeduplicationConfiguration: optionalKey(DeduplicationConfiguration),
  }),
);

export type PutEventsRequest = typeof PutEventsRequest.Type;

export const EventBusV2Parameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Metadata: optionalKey(EventBusV2MetadataMap),
    SystemMetadata: optionalKey(EventBusV2SystemMetadata),
    DeduplicationConfiguration: optionalKey(DeduplicationConfiguration),
  }).annotate({ identifier: "EventBusV2Parameters", format: "password" }),
);

export type EventBusV2Parameters = typeof EventBusV2Parameters.Type;

export const PutEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FailedEntryCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    Entries: optionalKey(Schema_Array(PutEventsResultEntry)),
  }),
);

export type PutEventsResponse = typeof PutEventsResponse.Type;

export const PutRawEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FailedEntryCount: optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(isInt()),
    ),
    Entries: optionalKey(Schema_Array(PutRawEventsResultEntry)),
  }),
);

export type PutRawEventsResponse = typeof PutRawEventsResponse.Type;

export const PutRawEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventBusArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    Entries: Schema_Array(PutRawEventsRequestEntry).check(
      isMinLength(1),
      isMaxLength(100),
    ),
    SchemaRegistryConfiguration: optionalKey(SchemaRegistryConfiguration),
    DeduplicationConfiguration: optionalKey(DeduplicationConfiguration),
  }),
);

export type PutRawEventsRequest = typeof PutRawEventsRequest.Type;

export const FilterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Language: optionalKey(FilterLanguage),
    Filters: optionalKey(
      Schema_Array(Filter).check(isMinLength(1), isMaxLength(50)),
    ),
  }).annotate({ identifier: "FilterConfiguration" }),
);

export type FilterConfiguration = typeof FilterConfiguration.Type;

export const SubscriberDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MskDetails: optionalKey(MskDetails),
  }).annotate({ identifier: "SubscriberDetails" }),
);

export type SubscriberDetails = typeof SubscriberDetails.Type;

export const SqsParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MessageGroupId: optionalKey(Schema_String.check(isMaxCodePoints(8192))),
    MessageDeduplicationId: optionalKey(
      Schema_String.check(isMaxCodePoints(8192)),
    ),
    DelaySeconds: optionalKey(Schema_String.check(isMaxCodePoints(8192))),
    MessageAttributes: optionalKey(SqsMessageAttributeMap),
    MessageSystemAttributes: optionalKey(SqsMessageAttributeMap),
  }).annotate({ identifier: "SqsParameters", format: "password" }),
);

export type SqsParameters = typeof SqsParameters.Type;

export const SnsParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MessageGroupId: optionalKey(Schema_String.check(isMaxCodePoints(8192))),
    MessageDeduplicationId: optionalKey(
      Schema_String.check(isMaxCodePoints(8192)),
    ),
    Subject: optionalKey(Schema_String.check(isMaxCodePoints(8192))),
    MessageStructure: optionalKey(Schema_String.check(isMaxCodePoints(8192))),
    MessageAttributes: optionalKey(SnsMessageAttributeMap),
  }).annotate({ identifier: "SnsParameters", format: "password" }),
);

export type SnsParameters = typeof SnsParameters.Type;

export const WebhookAuthConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        StaticTokenAuthConfiguration: WebhookStaticTokenAuthConfiguration,
      }).annotate({ title: "StaticTokenAuthConfiguration" }),
      Struct({
        BasicHttpAuthConfiguration: WebhookBasicHttpAuthConfiguration,
      }).annotate({ title: "BasicHttpAuthConfiguration" }),
      Struct({
        HmacAuthConfiguration: WebhookHmacAuthConfiguration,
      }).annotate({ title: "HmacAuthConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "WebhookAuthConfiguration" }),
);

export type WebhookAuthConfiguration = typeof WebhookAuthConfiguration.Type;

export const CreateSubscriberResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubscriberArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_7,
      ),
    ),
    Name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern),
    ),
    EventBusArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    Type: optionalKey(OrderingType),
    StartingPosition: optionalKey(StartingPosition),
    PointInTimeConfiguration: optionalKey(PointInTimeConfiguration),
    State: optionalKey(SubscriberState),
    CreationTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    SubscriberDetails: optionalKey(SubscriberDetails),
  }),
);

export type CreateSubscriberResponse = typeof CreateSubscriberResponse.Type;

export const UpdateSubscriberResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubscriberArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_7,
      ),
    ),
    Name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern),
    ),
    EventBusArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    Type: optionalKey(OrderingType),
    StartingPosition: optionalKey(StartingPosition),
    PointInTimeConfiguration: optionalKey(PointInTimeConfiguration),
    State: optionalKey(SubscriberState),
    LastModifiedTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    SubscriberDetails: optionalKey(SubscriberDetails),
  }),
);

export type UpdateSubscriberResponse = typeof UpdateSubscriberResponse.Type;

export const InvokeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1600),
      schemaPattern_17,
    ),
    LambdaParameters: optionalKey(LambdaParameters),
    SqsParameters: optionalKey(SqsParameters),
    SnsParameters: optionalKey(SnsParameters),
    KinesisParameters: optionalKey(KinesisParameters),
    StepFunctionsParameters: optionalKey(StepFunctionsParameters),
    HttpParameters: optionalKey(HttpParameters),
    UniversalTargetParameters: optionalKey(UniversalTargetParameters),
    EventBusV2Parameters: optionalKey(EventBusV2Parameters),
    MskParameters: optionalKey(MskParameters),
    TargetArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1600),
      schemaPattern_18,
    ),
  }).annotate({ identifier: "InvokeConfiguration" }),
);

export type InvokeConfiguration = typeof InvokeConfiguration.Type;

export const UpdateInvokeConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    RoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1600),
      schemaPattern_17,
    ),
    LambdaParameters: optionalKey(LambdaParameters),
    SqsParameters: optionalKey(SqsParameters),
    SnsParameters: optionalKey(SnsParameters),
    KinesisParameters: optionalKey(KinesisParameters),
    StepFunctionsParameters: optionalKey(StepFunctionsParameters),
    HttpParameters: optionalKey(HttpParameters),
    UniversalTargetParameters: optionalKey(UniversalTargetParameters),
    EventBusV2Parameters: optionalKey(EventBusV2Parameters),
    MskParameters: optionalKey(MskParameters),
  }).annotate({ identifier: "UpdateInvokeConfiguration" }),
);

export type UpdateInvokeConfiguration = typeof UpdateInvokeConfiguration.Type;

export const WebhookEventsSourceConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AuthConfiguration: WebhookAuthConfiguration,
      KmsKeyIdentifier: optionalKey(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_15,
        ),
      ),
      RoleArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1600),
        schemaPattern_17,
      ),
      MetadataHttpHeaders: optionalKey(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_23,
          ),
        ).check(isMaxLength(20)),
      ),
      DeduplicationConfiguration: optionalKey(
        WebhookDeduplicationConfiguration,
      ),
      LogConfiguration: optionalKey(LogConfiguration),
    }).annotate({ identifier: "WebhookEventsSourceConfiguration" }),
  );

export type WebhookEventsSourceConfiguration =
  typeof WebhookEventsSourceConfiguration.Type;

export const CreateSubscriberRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    EventBusArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    InvokeConfiguration: InvokeConfiguration,
    Description: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    FilterConfiguration: optionalKey(FilterConfiguration),
    Type: optionalKey(OrderingType),
    StartingPosition: optionalKey(StartingPosition),
    PointInTimeConfiguration: optionalKey(PointInTimeConfiguration),
    BatchConfiguration: optionalKey(BatchConfiguration),
    Transformer: optionalKey(Transformer),
    RetryPolicy: optionalKey(RetryPolicy),
    OnFailureConfiguration: optionalKey(OnFailureConfiguration),
    LogConfiguration: optionalKey(LogConfiguration),
    State: optionalKey(SubscriberState),
    Tags: optionalKey(TagMap),
    ClientToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_3),
    ),
  }),
);

export type CreateSubscriberRequest = typeof CreateSubscriberRequest.Type;

export const DescribeSubscriberResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubscriberArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_7,
      ),
    ),
    Name: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern),
    ),
    EventBusArn: optionalKey(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
    ),
    InvokeConfiguration: optionalKey(InvokeConfiguration),
    Description: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    FilterConfiguration: optionalKey(FilterConfiguration),
    Type: optionalKey(OrderingType),
    StartingPosition: optionalKey(StartingPosition),
    PointInTimeConfiguration: optionalKey(PointInTimeConfiguration),
    BatchConfiguration: optionalKey(BatchConfiguration),
    Transformer: optionalKey(Transformer),
    RetryPolicy: optionalKey(RetryPolicy),
    OnFailureConfiguration: optionalKey(OnFailureConfiguration),
    LogConfiguration: optionalKey(LogConfiguration),
    State: optionalKey(SubscriberState),
    Revoked: optionalKey(Schema_Boolean),
    CreationTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    LastModifiedTime: optionalKey(
      Schema_Date.annotate({ expected: "a valid Date" }),
    ),
    SubscriberDetails: optionalKey(SubscriberDetails),
  }),
);

export type DescribeSubscriberResponse = typeof DescribeSubscriberResponse.Type;

export const UpdateSubscriberRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubscriberArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_7,
    ),
    Description: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    State: optionalKey(SubscriberState),
    ResumePosition: optionalKey(ResumePosition),
    InvokeConfiguration: optionalKey(UpdateInvokeConfiguration),
    FilterConfiguration: optionalKey(FilterConfiguration),
    BatchConfiguration: optionalKey(BatchConfiguration),
    Transformer: optionalKey(Transformer),
    RetryPolicy: optionalKey(RetryPolicy),
    OnFailureConfiguration: optionalKey(OnFailureConfiguration),
    LogConfiguration: optionalKey(LogConfiguration),
  }),
);

export type UpdateSubscriberRequest = typeof UpdateSubscriberRequest.Type;

export const EventSourceConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        AwsServiceEventsConfiguration: AwsServiceEventsSourceConfiguration,
      }).annotate({ title: "AwsServiceEventsConfiguration" }),
      Struct({
        PartnerEventsConfiguration: PartnerEventsSourceConfiguration,
      }).annotate({ title: "PartnerEventsConfiguration" }),
      Struct({
        WebhookEventsConfiguration: WebhookEventsSourceConfiguration,
      }).annotate({ title: "WebhookEventsConfiguration" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EventSourceConfiguration" }),
);

export type EventSourceConfiguration = typeof EventSourceConfiguration.Type;

export const CreateEventSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_5,
    ),
    EventBusArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_4,
    ),
    Configuration: EventSourceConfiguration,
    Description: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
    Tags: optionalKey(TagMap),
    ClientToken: optionalKey(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_3),
    ),
  }),
);

export type CreateEventSourceRequest = typeof CreateEventSourceRequest.Type;

export const DescribeEventSourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EventSourceArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
      Name: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_5,
        ),
      ),
      EventBusArn: optionalKey(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1011),
          schemaPattern_4,
        ),
      ),
      Configuration: optionalKey(EventSourceConfiguration),
      Description: optionalKey(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
      State: optionalKey(EventSourceState),
      Revoked: optionalKey(Schema_Boolean),
      EventSourceDetails: optionalKey(EventSourceDetails),
      CreationTime: optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
      LastModifiedTime: optionalKey(
        Schema_Date.annotate({ expected: "a valid Date" }),
      ),
    }),
);

export type DescribeEventSourceResponse =
  typeof DescribeEventSourceResponse.Type;

export const UpdateEventSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EventSourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_6,
    ),
    Configuration: optionalKey(EventSourceConfiguration),
    Description: optionalKey(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_2,
      ),
    ),
  }),
);

export type UpdateEventSourceRequest = typeof UpdateEventSourceRequest.Type;
