// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Literal as Schema_Literal,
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
    new globalThis.RegExp("^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/[\\.\\-_A-Za-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[/\\.\\-_A-Za-z0-9]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws[\\w-]*:events:[a-z]{2}-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z]|-)*:secretsmanager:([a-z]|\\d|-)*:([0-9]{12})?:secret:[\\/_+=\\.@\\-A-Za-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^aws\\.partner\\/[\\.\\-_A-Za-z0-9]+\\/[/\\.\\-_A-Za-z0-9]*$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^events:[a-zA-Z]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(\\d{12}|\\*)$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws[\\w-]*:events:[a-z]{2}-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[\\.\\-_A-Za-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\-]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!#$%&'*+-.^_`|~0-9a-zA-Z]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^arn:aws([a-z]|-)*:secretsmanager:[a-z0-9-.]+:.*)|(\\$(\\.[\\w_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+$", "u"),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u")),
);

export const ConcurrentModificationException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(Schema_String),
    }),
);

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const InvalidStateException = ConcurrentModificationException;

export type InvalidStateException = typeof InvalidStateException.Type;

export const OperationDisabledException = ConcurrentModificationException;

export type OperationDisabledException = typeof OperationDisabledException.Type;

export const ResourceNotFoundException = ConcurrentModificationException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const InternalException = ConcurrentModificationException;

export type InternalException = typeof InternalException.Type;

export const IllegalStatusException = ConcurrentModificationException;

export type IllegalStatusException = typeof IllegalStatusException.Type;

export const LimitExceededException = ConcurrentModificationException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceAlreadyExistsException = ConcurrentModificationException;

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const InvalidEventPatternException = ConcurrentModificationException;

export type InvalidEventPatternException =
  typeof InvalidEventPatternException.Type;

export const CreateEventBusResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventBusArn: Schema_optionalKey(Schema_String),
  }),
);

export type CreateEventBusResponse = typeof CreateEventBusResponse.Type;

export const CreatePartnerEventSourceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventSourceArn: Schema_optionalKey(Schema_String),
    }),
  );

export type CreatePartnerEventSourceResponse =
  typeof CreatePartnerEventSourceResponse.Type;

export const ManagedRuleException = ConcurrentModificationException;

export type ManagedRuleException = typeof ManagedRuleException.Type;

export const DescribeEventBusResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Arn: Schema_optionalKey(Schema_String),
    Policy: Schema_optionalKey(Schema_String),
  }),
);

export type DescribeEventBusResponse = typeof DescribeEventBusResponse.Type;

export const DescribePartnerEventSourceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(Schema_String),
      Name: Schema_optionalKey(Schema_String),
    }),
  );

export type DescribePartnerEventSourceResponse =
  typeof DescribePartnerEventSourceResponse.Type;

export const PolicyLengthExceededException = ConcurrentModificationException;

export type PolicyLengthExceededException =
  typeof PolicyLengthExceededException.Type;

export const TestEventPatternRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventPattern: Schema_String,
    Event: Schema_String,
  }),
);

export type TestEventPatternRequest = typeof TestEventPatternRequest.Type;

export const TestEventPatternResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Result: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type TestEventPatternResponse = typeof TestEventPatternResponse.Type;

export const EventSourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "EventSourceName" }),
  ),
);

export type EventSourceName = typeof EventSourceName.Type;

export const ReplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "ReplayName" }),
  ),
);

export type ReplayName = typeof ReplayName.Type;

export const ReplayArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600),
    schemaPattern_3.annotate({ identifier: "ReplayArn" }),
  ),
);

export type ReplayArn = typeof ReplayArn.Type;

export const ReplayState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("STARTING"),
    Schema_Literal("RUNNING"),
    Schema_Literal("CANCELLING"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("CANCELLED"),
    Schema_Literal("FAILED"),
  ]).annotate({ identifier: "ReplayState" }),
);

export type ReplayState = typeof ReplayState.Type;

export const ReplayStateReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "ReplayStateReason" }),
  ),
);

export type ReplayStateReason = typeof ReplayStateReason.Type;

export const ApiDestinationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "ApiDestinationName" }),
  ),
);

export type ApiDestinationName = typeof ApiDestinationName.Type;

export const ApiDestinationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "ApiDestinationDescription" }),
  ),
);

export type ApiDestinationDescription = typeof ApiDestinationDescription.Type;

export const ConnectionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600),
    schemaPattern_5.annotate({ identifier: "ConnectionArn" }),
  ),
);

export type ConnectionArn = typeof ConnectionArn.Type;

export const HttpsEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_6.annotate({ identifier: "HttpsEndpoint" }),
  ),
);

export type HttpsEndpoint = typeof HttpsEndpoint.Type;

export const ApiDestinationHttpMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("POST"),
    Schema_Literal("GET"),
    Schema_Literal("HEAD"),
    Schema_Literal("OPTIONS"),
    Schema_Literal("PUT"),
    Schema_Literal("PATCH"),
    Schema_Literal("DELETE"),
  ]).annotate({ identifier: "ApiDestinationHttpMethod" }),
);

export type ApiDestinationHttpMethod = typeof ApiDestinationHttpMethod.Type;

export const ApiDestinationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600),
    schemaPattern_7.annotate({ identifier: "ApiDestinationArn" }),
  ),
);

export type ApiDestinationArn = typeof ApiDestinationArn.Type;

export const ApiDestinationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("ACTIVE"), Schema_Literal("INACTIVE")]).annotate(
    { identifier: "ApiDestinationState" },
  ),
);

export type ApiDestinationState = typeof ApiDestinationState.Type;

export const ArchiveName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(48),
    schemaPattern_2.annotate({ identifier: "ArchiveName" }),
  ),
);

export type ArchiveName = typeof ArchiveName.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600).annotate({ identifier: "Arn" }),
  ),
);

export type Arn = typeof Arn.Type;

export const ArchiveDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "ArchiveDescription" }),
  ),
);

export type ArchiveDescription = typeof ArchiveDescription.Type;

export const ArchiveArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600),
    schemaPattern_8.annotate({ identifier: "ArchiveArn" }),
  ),
);

export type ArchiveArn = typeof ArchiveArn.Type;

export const ArchiveState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
    Schema_Literal("CREATING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("CREATE_FAILED"),
    Schema_Literal("UPDATE_FAILED"),
  ]).annotate({ identifier: "ArchiveState" }),
);

export type ArchiveState = typeof ArchiveState.Type;

export const ArchiveStateReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "ArchiveStateReason" }),
  ),
);

export type ArchiveStateReason = typeof ArchiveStateReason.Type;

export const ConnectionName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "ConnectionName" }),
  ),
);

export type ConnectionName = typeof ConnectionName.Type;

export const ConnectionDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "ConnectionDescription" }),
  ),
);

export type ConnectionDescription = typeof ConnectionDescription.Type;

export const ConnectionAuthorizationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union([
      Schema_Literal("BASIC"),
      Schema_Literal("OAUTH_CLIENT_CREDENTIALS"),
      Schema_Literal("API_KEY"),
    ]).annotate({ identifier: "ConnectionAuthorizationType" }),
);

export type ConnectionAuthorizationType =
  typeof ConnectionAuthorizationType.Type;

export const ConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("CREATING"),
    Schema_Literal("UPDATING"),
    Schema_Literal("DELETING"),
    Schema_Literal("AUTHORIZED"),
    Schema_Literal("DEAUTHORIZED"),
    Schema_Literal("AUTHORIZING"),
    Schema_Literal("DEAUTHORIZING"),
  ]).annotate({ identifier: "ConnectionState" }),
);

export type ConnectionState = typeof ConnectionState.Type;

export const EventBusName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_9.annotate({ identifier: "EventBusName" }),
  ),
);

export type EventBusName = typeof EventBusName.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(12),
    Schema_isMaxCodePoints(12),
    schemaPattern_10.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const RuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "RuleName" }),
  ),
);

export type RuleName = typeof RuleName.Type;

export const EventBusNameOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600),
    schemaPattern_11.annotate({ identifier: "EventBusNameOrArn" }),
  ),
);

export type EventBusNameOrArn = typeof EventBusNameOrArn.Type;

export const ConnectionStateReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "ConnectionStateReason" }),
  ),
);

export type ConnectionStateReason = typeof ConnectionStateReason.Type;

export const SecretsManagerSecretArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_12.annotate({ identifier: "SecretsManagerSecretArn" }),
  ),
);

export type SecretsManagerSecretArn = typeof SecretsManagerSecretArn.Type;

export const EventSourceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("PENDING"),
    Schema_Literal("ACTIVE"),
    Schema_Literal("DELETED"),
  ]).annotate({ identifier: "EventSourceState" }),
);

export type EventSourceState = typeof EventSourceState.Type;

export const ReplayDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_4.annotate({ identifier: "ReplayDescription" }),
  ),
);

export type ReplayDescription = typeof ReplayDescription.Type;

export const RuleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600).annotate({ identifier: "RuleArn" }),
  ),
);

export type RuleArn = typeof RuleArn.Type;

export const ScheduleExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "ScheduleExpression" }),
  ),
);

export type ScheduleExpression = typeof ScheduleExpression.Type;

export const RuleState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "RuleState" }),
);

export type RuleState = typeof RuleState.Type;

export const RuleDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512).annotate({ identifier: "RuleDescription" }),
  ),
);

export type RuleDescription = typeof RuleDescription.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600).annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const ManagedBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "ManagedBy" }),
  ),
);

export type ManagedBy = typeof ManagedBy.Type;

export const CreatedBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "CreatedBy" }),
  ),
);

export type CreatedBy = typeof CreatedBy.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048).annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const EventBus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(Schema_String),
    Arn: Schema_optionalKey(Schema_String),
    Policy: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "EventBus" }),
);

export type EventBus = typeof EventBus.Type;

export const EventSourceNamePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_9.annotate({ identifier: "EventSourceNamePrefix" }),
  ),
);

export type EventSourceNamePrefix = typeof EventSourceNamePrefix.Type;

export const PartnerEventSourceNamePrefix = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_13.annotate({ identifier: "PartnerEventSourceNamePrefix" }),
    ),
);

export type PartnerEventSourceNamePrefix =
  typeof PartnerEventSourceNamePrefix.Type;

export const PartnerEventSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(Schema_String),
    Name: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "PartnerEventSource" }),
);

export type PartnerEventSource = typeof PartnerEventSource.Type;

export const TargetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600).annotate({ identifier: "TargetArn" }),
  ),
);

export type TargetArn = typeof TargetArn.Type;

export const PutEventsResultEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventId: Schema_optionalKey(Schema_String),
    ErrorCode: Schema_optionalKey(Schema_String),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "PutEventsResultEntry" }),
);

export type PutEventsResultEntry = typeof PutEventsResultEntry.Type;

export const PutPartnerEventsResultEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EventId: Schema_optionalKey(Schema_String),
      ErrorCode: Schema_optionalKey(Schema_String),
      ErrorMessage: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "PutPartnerEventsResultEntry" }),
);

export type PutPartnerEventsResultEntry =
  typeof PutPartnerEventsResultEntry.Type;

export const NonPartnerEventBusName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern_2.annotate({ identifier: "NonPartnerEventBusName" }),
  ),
);

export type NonPartnerEventBusName = typeof NonPartnerEventBusName.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_14.annotate({ identifier: "Action" }),
  ),
);

export type Action = typeof Action.Type;

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(12),
    schemaPattern_15.annotate({ identifier: "Principal" }),
  ),
);

export type Principal = typeof Principal.Type;

export const StatementId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_16.annotate({ identifier: "StatementId" }),
  ),
);

export type StatementId = typeof StatementId.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_String,
    Key: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "Condition" }),
);

export type Condition = typeof Condition.Type;

export const TargetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "TargetId" }),
  ),
);

export type TargetId = typeof TargetId.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "TagKey" }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TagValue" }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const TargetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(8192).annotate({ identifier: "TargetInput" }),
  ),
);

export type TargetInput = typeof TargetInput.Type;

export const TargetInputPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({ identifier: "TargetInputPath" }),
  ),
);

export type TargetInputPath = typeof TargetInputPath.Type;

export const SqsParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageGroupId: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "SqsParameters" }),
);

export type SqsParameters = typeof SqsParameters.Type;

export const RetryPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaximumRetryAttempts: Schema_optionalKey(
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
    MaximumEventAgeInSeconds: Schema_optionalKey(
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
  }).annotate({ identifier: "RetryPolicy" }),
);

export type RetryPolicy = typeof RetryPolicy.Type;

export const NonPartnerEventBusNameOrArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_17.annotate({ identifier: "NonPartnerEventBusNameOrArn" }),
    ),
);

export type NonPartnerEventBusNameOrArn =
  typeof NonPartnerEventBusNameOrArn.Type;

export const TraceHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(500).annotate({ identifier: "TraceHeader" }),
  ),
);

export type TraceHeader = typeof TraceHeader.Type;

export const AuthHeaderParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(512),
    schemaPattern_18.annotate({ identifier: "AuthHeaderParameters" }),
  ),
);

export type AuthHeaderParameters = typeof AuthHeaderParameters.Type;

export const AuthHeaderParametersSensitive = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_18.annotate({
        identifier: "AuthHeaderParametersSensitive",
      }),
    ),
);

export type AuthHeaderParametersSensitive =
  typeof AuthHeaderParametersSensitive.Type;

export const ConnectionOAuthHttpMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("GET"),
    Schema_Literal("POST"),
    Schema_Literal("PUT"),
  ]).annotate({ identifier: "ConnectionOAuthHttpMethod" }),
);

export type ConnectionOAuthHttpMethod = typeof ConnectionOAuthHttpMethod.Type;

export const ConnectionBodyParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(Schema_String.annotate({ format: "password" })),
    IsValueSecret: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "ConnectionBodyParameter" }),
);

export type ConnectionBodyParameter = typeof ConnectionBodyParameter.Type;

export const TransformerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(8192).annotate({ identifier: "TransformerInput" }),
  ),
);

export type TransformerInput = typeof TransformerInput.Type;

export const TargetPartitionKeyPath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(256).annotate({
      identifier: "TargetPartitionKeyPath",
    }),
  ),
);

export type TargetPartitionKeyPath = typeof TargetPartitionKeyPath.Type;

export const LaunchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EC2"),
    Schema_Literal("FARGATE"),
    Schema_Literal("EXTERNAL"),
  ]).annotate({ identifier: "LaunchType" }),
);

export type LaunchType = typeof LaunchType.Type;

export const PropagateTags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("TASK_DEFINITION").annotate({ identifier: "PropagateTags" }),
);

export type PropagateTags = typeof PropagateTags.Type;

export const ReferenceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024).annotate({ identifier: "ReferenceId" }),
  ),
);

export type ReferenceId = typeof ReferenceId.Type;

export const BatchArrayProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Size: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "BatchArrayProperties" }),
);

export type BatchArrayProperties = typeof BatchArrayProperties.Type;

export const BatchRetryStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Attempts: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
  }).annotate({ identifier: "BatchRetryStrategy" }),
);

export type BatchRetryStrategy = typeof BatchRetryStrategy.Type;

export const PathParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_20.annotate({ identifier: "PathParameter" }),
  ),
);

export type PathParameter = typeof PathParameter.Type;

export const RedshiftSecretManagerArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600),
    schemaPattern_23.annotate({ identifier: "RedshiftSecretManagerArn" }),
  ),
);

export type RedshiftSecretManagerArn = typeof RedshiftSecretManagerArn.Type;

export const Database = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "Database" }),
  ),
);

export type Database = typeof Database.Type;

export const DbUser = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128).annotate({ identifier: "DbUser" }),
  ),
);

export type DbUser = typeof DbUser.Type;

export const Sql = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(100000).annotate({ identifier: "Sql" }),
  ),
);

export type Sql = typeof Sql.Type;

export const StatementName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(500).annotate({ identifier: "StatementName" }),
  ),
);

export type StatementName = typeof StatementName.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(1600).annotate({ identifier: "ResourceArn" }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const HeaderKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_21.annotate({ identifier: "HeaderKey" }),
  ),
);

export type HeaderKey = typeof HeaderKey.Type;

export const HeaderValueSensitive = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_24.annotate({ identifier: "HeaderValueSensitive" }),
  ),
);

export type HeaderValueSensitive = typeof HeaderValueSensitive.Type;

export const QueryStringKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_22.annotate({ identifier: "QueryStringKey" }),
  ),
);

export type QueryStringKey = typeof QueryStringKey.Type;

export const QueryStringValueSensitive = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ format: "password" }).check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_25.annotate({ identifier: "QueryStringValueSensitive" }),
  ),
);

export type QueryStringValueSensitive = typeof QueryStringValueSensitive.Type;

export const RunCommandTargetKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(128),
    schemaPattern_26.annotate({ identifier: "RunCommandTargetKey" }),
  ),
);

export type RunCommandTargetKey = typeof RunCommandTargetKey.Type;

export const RunCommandTargetValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256).annotate({
      identifier: "RunCommandTargetValue",
    }),
  ),
);

export type RunCommandTargetValue = typeof RunCommandTargetValue.Type;

export const CapacityProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "CapacityProvider" }),
  ),
);

export type CapacityProvider = typeof CapacityProvider.Type;

export const PlacementConstraintType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("distinctInstance"),
    Schema_Literal("memberOf"),
  ]).annotate({ identifier: "PlacementConstraintType" }),
);

export type PlacementConstraintType = typeof PlacementConstraintType.Type;

export const PlacementConstraintExpression = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2000).annotate({
        identifier: "PlacementConstraintExpression",
      }),
    ),
);

export type PlacementConstraintExpression =
  typeof PlacementConstraintExpression.Type;

export const PlacementStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("random"),
    Schema_Literal("spread"),
    Schema_Literal("binpack"),
  ]).annotate({ identifier: "PlacementStrategyType" }),
);

export type PlacementStrategyType = typeof PlacementStrategyType.Type;

export const PlacementStrategyField = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(255).annotate({
      identifier: "PlacementStrategyField",
    }),
  ),
);

export type PlacementStrategyField = typeof PlacementStrategyField.Type;

export const HeaderValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_24.annotate({ identifier: "HeaderValue" }),
  ),
);

export type HeaderValue = typeof HeaderValue.Type;

export const QueryStringValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(512),
    schemaPattern_25.annotate({ identifier: "QueryStringValue" }),
  ),
);

export type QueryStringValue = typeof QueryStringValue.Type;

export const SageMakerPipelineParameterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_27.annotate({
        identifier: "SageMakerPipelineParameterName",
      }),
    ),
);

export type SageMakerPipelineParameterName =
  typeof SageMakerPipelineParameterName.Type;

export const SageMakerPipelineParameterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024).annotate({
        identifier: "SageMakerPipelineParameterValue",
      }),
    ),
);

export type SageMakerPipelineParameterValue =
  typeof SageMakerPipelineParameterValue.Type;

export const AssignPublicIp = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ENABLED"),
    Schema_Literal("DISABLED"),
  ]).annotate({ identifier: "AssignPublicIp" }),
);

export type AssignPublicIp = typeof AssignPublicIp.Type;

export const ActivateEventSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: EventSourceName,
  }),
);

export type ActivateEventSourceRequest = typeof ActivateEventSourceRequest.Type;

export const DeactivateEventSourceRequest = ActivateEventSourceRequest;

export type DeactivateEventSourceRequest =
  typeof DeactivateEventSourceRequest.Type;

export const DescribeEventSourceRequest = ActivateEventSourceRequest;

export type DescribeEventSourceRequest = typeof DescribeEventSourceRequest.Type;

export const DescribePartnerEventSourceRequest = ActivateEventSourceRequest;

export type DescribePartnerEventSourceRequest =
  typeof DescribePartnerEventSourceRequest.Type;

export const PutPartnerEventsRequestEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Time: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Source: Schema_optionalKey(EventSourceName),
      Resources: Schema_optionalKey(Schema_Array(Schema_String)),
      DetailType: Schema_optionalKey(Schema_String),
      Detail: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "PutPartnerEventsRequestEntry" }),
);

export type PutPartnerEventsRequestEntry =
  typeof PutPartnerEventsRequestEntry.Type;

export const CancelReplayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplayName: ReplayName,
  }),
);

export type CancelReplayRequest = typeof CancelReplayRequest.Type;

export const DescribeReplayRequest = CancelReplayRequest;

export type DescribeReplayRequest = typeof DescribeReplayRequest.Type;

export const CancelReplayResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplayArn: Schema_optionalKey(ReplayArn),
    State: Schema_optionalKey(ReplayState),
    StateReason: Schema_optionalKey(ReplayStateReason),
  }),
);

export type CancelReplayResponse = typeof CancelReplayResponse.Type;

export const StartReplayResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplayArn: Schema_optionalKey(ReplayArn),
    State: Schema_optionalKey(ReplayState),
    StateReason: Schema_optionalKey(ReplayStateReason),
    ReplayStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type StartReplayResponse = typeof StartReplayResponse.Type;

export const DeleteApiDestinationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: ApiDestinationName,
    }),
);

export type DeleteApiDestinationRequest =
  typeof DeleteApiDestinationRequest.Type;

export const DescribeApiDestinationRequest = DeleteApiDestinationRequest;

export type DescribeApiDestinationRequest =
  typeof DescribeApiDestinationRequest.Type;

export const CreateApiDestinationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: ApiDestinationName,
      Description: Schema_optionalKey(ApiDestinationDescription),
      ConnectionArn: ConnectionArn,
      InvocationEndpoint: HttpsEndpoint,
      HttpMethod: ApiDestinationHttpMethod,
      InvocationRateLimitPerSecond: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }),
);

export type CreateApiDestinationRequest =
  typeof CreateApiDestinationRequest.Type;

export const UpdateApiDestinationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: ApiDestinationName,
      Description: Schema_optionalKey(ApiDestinationDescription),
      ConnectionArn: Schema_optionalKey(ConnectionArn),
      InvocationEndpoint: Schema_optionalKey(HttpsEndpoint),
      HttpMethod: Schema_optionalKey(ApiDestinationHttpMethod),
      InvocationRateLimitPerSecond: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    }),
);

export type UpdateApiDestinationRequest =
  typeof UpdateApiDestinationRequest.Type;

export const CreateApiDestinationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApiDestinationArn: Schema_optionalKey(ApiDestinationArn),
      ApiDestinationState: Schema_optionalKey(ApiDestinationState),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type CreateApiDestinationResponse =
  typeof CreateApiDestinationResponse.Type;

export const DescribeApiDestinationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApiDestinationArn: Schema_optionalKey(ApiDestinationArn),
      Name: Schema_optionalKey(ApiDestinationName),
      Description: Schema_optionalKey(ApiDestinationDescription),
      ApiDestinationState: Schema_optionalKey(ApiDestinationState),
      ConnectionArn: Schema_optionalKey(ConnectionArn),
      InvocationEndpoint: Schema_optionalKey(HttpsEndpoint),
      HttpMethod: Schema_optionalKey(ApiDestinationHttpMethod),
      InvocationRateLimitPerSecond: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type DescribeApiDestinationResponse =
  typeof DescribeApiDestinationResponse.Type;

export const UpdateApiDestinationResponse = CreateApiDestinationResponse;

export type UpdateApiDestinationResponse =
  typeof UpdateApiDestinationResponse.Type;

export const ApiDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ApiDestinationArn: Schema_optionalKey(ApiDestinationArn),
    Name: Schema_optionalKey(ApiDestinationName),
    ApiDestinationState: Schema_optionalKey(ApiDestinationState),
    ConnectionArn: Schema_optionalKey(ConnectionArn),
    InvocationEndpoint: Schema_optionalKey(HttpsEndpoint),
    HttpMethod: Schema_optionalKey(ApiDestinationHttpMethod),
    InvocationRateLimitPerSecond: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ApiDestination" }),
);

export type ApiDestination = typeof ApiDestination.Type;

export const DeleteArchiveRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ArchiveName: ArchiveName,
  }),
);

export type DeleteArchiveRequest = typeof DeleteArchiveRequest.Type;

export const DescribeArchiveRequest = DeleteArchiveRequest;

export type DescribeArchiveRequest = typeof DescribeArchiveRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Arn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ReplayDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Arn,
    FilterArns: Schema_optionalKey(Schema_Array(Arn)),
  }).annotate({ identifier: "ReplayDestination" }),
);

export type ReplayDestination = typeof ReplayDestination.Type;

export const Replay = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplayName: Schema_optionalKey(ReplayName),
    EventSourceArn: Schema_optionalKey(Arn),
    State: Schema_optionalKey(ReplayState),
    StateReason: Schema_optionalKey(ReplayStateReason),
    EventStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EventEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EventLastReplayedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReplayStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReplayEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Replay" }),
);

export type Replay = typeof Replay.Type;

export const CreateArchiveRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ArchiveName: ArchiveName,
    EventSourceArn: Arn,
    Description: Schema_optionalKey(ArchiveDescription),
    EventPattern: Schema_optionalKey(Schema_String),
    RetentionDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type CreateArchiveRequest = typeof CreateArchiveRequest.Type;

export const UpdateArchiveRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ArchiveName: ArchiveName,
    Description: Schema_optionalKey(ArchiveDescription),
    EventPattern: Schema_optionalKey(Schema_String),
    RetentionDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
  }),
);

export type UpdateArchiveRequest = typeof UpdateArchiveRequest.Type;

export const CreateArchiveResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ArchiveArn: Schema_optionalKey(ArchiveArn),
    State: Schema_optionalKey(ArchiveState),
    StateReason: Schema_optionalKey(ArchiveStateReason),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type CreateArchiveResponse = typeof CreateArchiveResponse.Type;

export const DescribeArchiveResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ArchiveArn: Schema_optionalKey(ArchiveArn),
    ArchiveName: Schema_optionalKey(ArchiveName),
    EventSourceArn: Schema_optionalKey(Arn),
    Description: Schema_optionalKey(ArchiveDescription),
    EventPattern: Schema_optionalKey(Schema_String),
    State: Schema_optionalKey(ArchiveState),
    StateReason: Schema_optionalKey(ArchiveStateReason),
    RetentionDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    SizeBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    EventCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DescribeArchiveResponse = typeof DescribeArchiveResponse.Type;

export const UpdateArchiveResponse = CreateArchiveResponse;

export type UpdateArchiveResponse = typeof UpdateArchiveResponse.Type;

export const Archive = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ArchiveName: Schema_optionalKey(ArchiveName),
    EventSourceArn: Schema_optionalKey(Arn),
    State: Schema_optionalKey(ArchiveState),
    StateReason: Schema_optionalKey(ArchiveStateReason),
    RetentionDays: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    SizeBytes: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    EventCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Archive" }),
);

export type Archive = typeof Archive.Type;

export const DeauthorizeConnectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: ConnectionName,
    }),
);

export type DeauthorizeConnectionRequest =
  typeof DeauthorizeConnectionRequest.Type;

export const DeleteConnectionRequest = DeauthorizeConnectionRequest;

export type DeleteConnectionRequest = typeof DeleteConnectionRequest.Type;

export const DescribeConnectionRequest = DeauthorizeConnectionRequest;

export type DescribeConnectionRequest = typeof DescribeConnectionRequest.Type;

export const CreateConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionArn: Schema_optionalKey(ConnectionArn),
    ConnectionState: Schema_optionalKey(ConnectionState),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type CreateConnectionResponse = typeof CreateConnectionResponse.Type;

export const DeauthorizeConnectionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectionArn: Schema_optionalKey(ConnectionArn),
      ConnectionState: Schema_optionalKey(ConnectionState),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastModifiedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      LastAuthorizedTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }),
);

export type DeauthorizeConnectionResponse =
  typeof DeauthorizeConnectionResponse.Type;

export const DeleteConnectionResponse = DeauthorizeConnectionResponse;

export type DeleteConnectionResponse = typeof DeleteConnectionResponse.Type;

export const UpdateConnectionResponse = DeauthorizeConnectionResponse;

export type UpdateConnectionResponse = typeof UpdateConnectionResponse.Type;

export const DeleteEventBusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: EventBusName,
  }),
);

export type DeleteEventBusRequest = typeof DeleteEventBusRequest.Type;

export const CreatePartnerEventSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: EventSourceName,
      Account: AccountId,
    }),
);

export type CreatePartnerEventSourceRequest =
  typeof CreatePartnerEventSourceRequest.Type;

export const DeletePartnerEventSourceRequest = CreatePartnerEventSourceRequest;

export type DeletePartnerEventSourceRequest =
  typeof DeletePartnerEventSourceRequest.Type;

export const DeleteRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: RuleName,
    EventBusName: Schema_optionalKey(EventBusNameOrArn),
    Force: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type DeleteRuleRequest = typeof DeleteRuleRequest.Type;

export const DescribeEventBusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(EventBusNameOrArn),
  }),
);

export type DescribeEventBusRequest = typeof DescribeEventBusRequest.Type;

export const DescribeRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: RuleName,
    EventBusName: Schema_optionalKey(EventBusNameOrArn),
  }),
);

export type DescribeRuleRequest = typeof DescribeRuleRequest.Type;

export const DisableRuleRequest = DescribeRuleRequest;

export type DisableRuleRequest = typeof DisableRuleRequest.Type;

export const EnableRuleRequest = DescribeRuleRequest;

export type EnableRuleRequest = typeof EnableRuleRequest.Type;

export const Connection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionArn: Schema_optionalKey(ConnectionArn),
    Name: Schema_optionalKey(ConnectionName),
    ConnectionState: Schema_optionalKey(ConnectionState),
    StateReason: Schema_optionalKey(ConnectionStateReason),
    AuthorizationType: Schema_optionalKey(ConnectionAuthorizationType),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastAuthorizedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Connection" }),
);

export type Connection = typeof Connection.Type;

export const DescribeEventSourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_optionalKey(Schema_String),
      CreatedBy: Schema_optionalKey(Schema_String),
      CreationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExpirationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      Name: Schema_optionalKey(Schema_String),
      State: Schema_optionalKey(EventSourceState),
    }),
);

export type DescribeEventSourceResponse =
  typeof DescribeEventSourceResponse.Type;

export const EventSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(Schema_String),
    CreatedBy: Schema_optionalKey(Schema_String),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExpirationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Name: Schema_optionalKey(Schema_String),
    State: Schema_optionalKey(EventSourceState),
  }).annotate({ identifier: "EventSource" }),
);

export type EventSource = typeof EventSource.Type;

export const PartnerEventSourceAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Account: Schema_optionalKey(AccountId),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ExpirationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    State: Schema_optionalKey(EventSourceState),
  }).annotate({ identifier: "PartnerEventSourceAccount" }),
);

export type PartnerEventSourceAccount = typeof PartnerEventSourceAccount.Type;

export const PutRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleArn: Schema_optionalKey(RuleArn),
  }),
);

export type PutRuleResponse = typeof PutRuleResponse.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(RuleName),
    Arn: Schema_optionalKey(RuleArn),
    EventPattern: Schema_optionalKey(Schema_String),
    State: Schema_optionalKey(RuleState),
    Description: Schema_optionalKey(RuleDescription),
    ScheduleExpression: Schema_optionalKey(ScheduleExpression),
    RoleArn: Schema_optionalKey(RoleArn),
    ManagedBy: Schema_optionalKey(ManagedBy),
    EventBusName: Schema_optionalKey(EventBusName),
  }).annotate({ identifier: "Rule" }),
);

export type Rule = typeof Rule.Type;

export const DescribeRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(RuleName),
    Arn: Schema_optionalKey(RuleArn),
    EventPattern: Schema_optionalKey(Schema_String),
    ScheduleExpression: Schema_optionalKey(ScheduleExpression),
    State: Schema_optionalKey(RuleState),
    Description: Schema_optionalKey(RuleDescription),
    RoleArn: Schema_optionalKey(RoleArn),
    ManagedBy: Schema_optionalKey(ManagedBy),
    EventBusName: Schema_optionalKey(EventBusName),
    CreatedBy: Schema_optionalKey(CreatedBy),
  }),
);

export type DescribeRuleResponse = typeof DescribeRuleResponse.Type;

export const ListApiDestinationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamePrefix: Schema_optionalKey(ApiDestinationName),
    ConnectionArn: Schema_optionalKey(ConnectionArn),
    NextToken: Schema_optionalKey(NextToken),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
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

export type ListApiDestinationsRequest = typeof ListApiDestinationsRequest.Type;

export const ListArchivesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamePrefix: Schema_optionalKey(ArchiveName),
    EventSourceArn: Schema_optionalKey(Arn),
    State: Schema_optionalKey(ArchiveState),
    NextToken: Schema_optionalKey(NextToken),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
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

export type ListArchivesRequest = typeof ListArchivesRequest.Type;

export const ListConnectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamePrefix: Schema_optionalKey(ConnectionName),
    ConnectionState: Schema_optionalKey(ConnectionState),
    NextToken: Schema_optionalKey(NextToken),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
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

export type ListConnectionsRequest = typeof ListConnectionsRequest.Type;

export const ListEventBusesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamePrefix: Schema_optionalKey(EventBusName),
    NextToken: Schema_optionalKey(NextToken),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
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

export const ListPartnerEventSourceAccountsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventSourceName: EventSourceName,
      NextToken: Schema_optionalKey(NextToken),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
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

export type ListPartnerEventSourceAccountsRequest =
  typeof ListPartnerEventSourceAccountsRequest.Type;

export const ListReplaysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamePrefix: Schema_optionalKey(ReplayName),
    State: Schema_optionalKey(ReplayState),
    EventSourceArn: Schema_optionalKey(Arn),
    NextToken: Schema_optionalKey(NextToken),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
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

export type ListReplaysRequest = typeof ListReplaysRequest.Type;

export const ListRuleNamesByTargetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RuleNames: Schema_optionalKey(Schema_Array(RuleName)),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListRuleNamesByTargetResponse =
  typeof ListRuleNamesByTargetResponse.Type;

export const ListRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamePrefix: Schema_optionalKey(RuleName),
    EventBusName: Schema_optionalKey(EventBusNameOrArn),
    NextToken: Schema_optionalKey(NextToken),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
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

export type ListRulesRequest = typeof ListRulesRequest.Type;

export const ListTargetsByRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Rule: RuleName,
    EventBusName: Schema_optionalKey(EventBusNameOrArn),
    NextToken: Schema_optionalKey(NextToken),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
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

export type ListTargetsByRuleRequest = typeof ListTargetsByRuleRequest.Type;

export const ListEventBusesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventBuses: Schema_optionalKey(Schema_Array(EventBus)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListEventBusesResponse = typeof ListEventBusesResponse.Type;

export const ListEventSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NamePrefix: Schema_optionalKey(EventSourceNamePrefix),
    NextToken: Schema_optionalKey(NextToken),
    Limit: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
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

export const ListPartnerEventSourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NamePrefix: PartnerEventSourceNamePrefix,
      NextToken: Schema_optionalKey(NextToken),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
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

export type ListPartnerEventSourcesRequest =
  typeof ListPartnerEventSourcesRequest.Type;

export const ListPartnerEventSourcesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PartnerEventSources: Schema_optionalKey(Schema_Array(PartnerEventSource)),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListPartnerEventSourcesResponse =
  typeof ListPartnerEventSourcesResponse.Type;

export const ListRuleNamesByTargetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TargetArn: TargetArn,
      EventBusName: Schema_optionalKey(EventBusNameOrArn),
      NextToken: Schema_optionalKey(NextToken),
      Limit: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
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

export type ListRuleNamesByTargetRequest =
  typeof ListRuleNamesByTargetRequest.Type;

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

export const PutPartnerEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FailedEntryCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    Entries: Schema_optionalKey(Schema_Array(PutPartnerEventsResultEntry)),
  }),
);

export type PutPartnerEventsResponse = typeof PutPartnerEventsResponse.Type;

export const RemovePermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StatementId: Schema_optionalKey(StatementId),
    RemoveAllPermissions: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    EventBusName: Schema_optionalKey(NonPartnerEventBusName),
  }),
);

export type RemovePermissionRequest = typeof RemovePermissionRequest.Type;

export const PutPermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventBusName: Schema_optionalKey(NonPartnerEventBusName),
    Action: Schema_optionalKey(Action),
    Principal: Schema_optionalKey(Principal),
    StatementId: Schema_optionalKey(StatementId),
    Condition: Schema_optionalKey(Condition),
    Policy: Schema_optionalKey(Schema_String),
  }),
);

export type PutPermissionRequest = typeof PutPermissionRequest.Type;

export const RemoveTargetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Rule: RuleName,
    EventBusName: Schema_optionalKey(EventBusNameOrArn),
    Ids: Schema_Array(TargetId).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
    Force: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }),
);

export type RemoveTargetsRequest = typeof RemoveTargetsRequest.Type;

export const PutTargetsResultEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetId: Schema_optionalKey(TargetId),
    ErrorCode: Schema_optionalKey(Schema_String),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "PutTargetsResultEntry" }),
);

export type PutTargetsResultEntry = typeof PutTargetsResultEntry.Type;

export const RemoveTargetsResultEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TargetId: Schema_optionalKey(TargetId),
    ErrorCode: Schema_optionalKey(Schema_String),
    ErrorMessage: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "RemoveTargetsResultEntry" }),
);

export type RemoveTargetsResultEntry = typeof RemoveTargetsResultEntry.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Arn,
    TagKeys: Schema_Array(TagKey),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const TransformerPaths = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TargetInputPath).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_19,
      ),
    ).annotate({
      identifier: "TransformerPaths",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TransformerPaths = typeof TransformerPaths.Type;

export const PutEventsRequestEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Time: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Source: Schema_optionalKey(Schema_String),
    Resources: Schema_optionalKey(Schema_Array(Schema_String)),
    DetailType: Schema_optionalKey(Schema_String),
    Detail: Schema_optionalKey(Schema_String),
    EventBusName: Schema_optionalKey(NonPartnerEventBusNameOrArn),
    TraceHeader: Schema_optionalKey(TraceHeader),
  }).annotate({ identifier: "PutEventsRequestEntry" }),
);

export type PutEventsRequestEntry = typeof PutEventsRequestEntry.Type;

export const ConnectionBasicAuthResponseParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Username: Schema_optionalKey(AuthHeaderParameters),
    }).annotate({ identifier: "ConnectionBasicAuthResponseParameters" }),
  );

export type ConnectionBasicAuthResponseParameters =
  typeof ConnectionBasicAuthResponseParameters.Type;

export const ConnectionApiKeyAuthResponseParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApiKeyName: Schema_optionalKey(AuthHeaderParameters),
    }).annotate({ identifier: "ConnectionApiKeyAuthResponseParameters" }),
  );

export type ConnectionApiKeyAuthResponseParameters =
  typeof ConnectionApiKeyAuthResponseParameters.Type;

export const ConnectionOAuthClientResponseParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientID: Schema_optionalKey(AuthHeaderParameters),
    }).annotate({ identifier: "ConnectionOAuthClientResponseParameters" }),
  );

export type ConnectionOAuthClientResponseParameters =
  typeof ConnectionOAuthClientResponseParameters.Type;

export const CreateConnectionBasicAuthRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Username: AuthHeaderParameters,
      Password: AuthHeaderParametersSensitive,
    }).annotate({ identifier: "CreateConnectionBasicAuthRequestParameters" }),
  );

export type CreateConnectionBasicAuthRequestParameters =
  typeof CreateConnectionBasicAuthRequestParameters.Type;

export const CreateConnectionApiKeyAuthRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApiKeyName: AuthHeaderParameters,
      ApiKeyValue: AuthHeaderParametersSensitive,
    }).annotate({ identifier: "CreateConnectionApiKeyAuthRequestParameters" }),
  );

export type CreateConnectionApiKeyAuthRequestParameters =
  typeof CreateConnectionApiKeyAuthRequestParameters.Type;

export const UpdateConnectionBasicAuthRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Username: Schema_optionalKey(AuthHeaderParameters),
      Password: Schema_optionalKey(AuthHeaderParametersSensitive),
    }).annotate({ identifier: "UpdateConnectionBasicAuthRequestParameters" }),
  );

export type UpdateConnectionBasicAuthRequestParameters =
  typeof UpdateConnectionBasicAuthRequestParameters.Type;

export const UpdateConnectionApiKeyAuthRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApiKeyName: Schema_optionalKey(AuthHeaderParameters),
      ApiKeyValue: Schema_optionalKey(AuthHeaderParametersSensitive),
    }).annotate({ identifier: "UpdateConnectionApiKeyAuthRequestParameters" }),
  );

export type UpdateConnectionApiKeyAuthRequestParameters =
  typeof UpdateConnectionApiKeyAuthRequestParameters.Type;

export const CreateConnectionOAuthClientRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientID: AuthHeaderParameters,
      ClientSecret: AuthHeaderParametersSensitive,
    }).annotate({ identifier: "CreateConnectionOAuthClientRequestParameters" }),
  );

export type CreateConnectionOAuthClientRequestParameters =
  typeof CreateConnectionOAuthClientRequestParameters.Type;

export const UpdateConnectionOAuthClientRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientID: Schema_optionalKey(AuthHeaderParameters),
      ClientSecret: Schema_optionalKey(AuthHeaderParametersSensitive),
    }).annotate({ identifier: "UpdateConnectionOAuthClientRequestParameters" }),
  );

export type UpdateConnectionOAuthClientRequestParameters =
  typeof UpdateConnectionOAuthClientRequestParameters.Type;

export const KinesisParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PartitionKeyPath: TargetPartitionKeyPath,
  }).annotate({ identifier: "KinesisParameters" }),
);

export type KinesisParameters = typeof KinesisParameters.Type;

export const BatchParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobDefinition: Schema_String,
    JobName: Schema_String,
    ArrayProperties: Schema_optionalKey(BatchArrayProperties),
    RetryStrategy: Schema_optionalKey(BatchRetryStrategy),
  }).annotate({ identifier: "BatchParameters" }),
);

export type BatchParameters = typeof BatchParameters.Type;

export const RedshiftDataParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SecretManagerArn: Schema_optionalKey(RedshiftSecretManagerArn),
    Database: Database,
    DbUser: Schema_optionalKey(DbUser),
    Sql: Sql,
    StatementName: Schema_optionalKey(StatementName),
    WithEvent: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
  }).annotate({ identifier: "RedshiftDataParameters" }),
);

export type RedshiftDataParameters = typeof RedshiftDataParameters.Type;

export const DeadLetterConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_optionalKey(ResourceArn),
  }).annotate({ identifier: "DeadLetterConfig" }),
);

export type DeadLetterConfig = typeof DeadLetterConfig.Type;

export const ConnectionHeaderParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(HeaderKey),
    Value: Schema_optionalKey(HeaderValueSensitive),
    IsValueSecret: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "ConnectionHeaderParameter" }),
);

export type ConnectionHeaderParameter = typeof ConnectionHeaderParameter.Type;

export const ConnectionQueryStringParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Key: Schema_optionalKey(QueryStringKey),
      Value: Schema_optionalKey(QueryStringValueSensitive),
      IsValueSecret: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "ConnectionQueryStringParameter" }),
);

export type ConnectionQueryStringParameter =
  typeof ConnectionQueryStringParameter.Type;

export const RunCommandTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: RunCommandTargetKey,
    Values: Schema_Array(RunCommandTargetValue).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }).annotate({ identifier: "RunCommandTarget" }),
);

export type RunCommandTarget = typeof RunCommandTarget.Type;

export const CapacityProviderStrategyItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      capacityProvider: CapacityProvider,
      weight: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      base: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32", default: 0 }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    }).annotate({ identifier: "CapacityProviderStrategyItem" }),
);

export type CapacityProviderStrategyItem =
  typeof CapacityProviderStrategyItem.Type;

export const PlacementConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(PlacementConstraintType),
    expression: Schema_optionalKey(PlacementConstraintExpression),
  }).annotate({ identifier: "PlacementConstraint" }),
);

export type PlacementConstraint = typeof PlacementConstraint.Type;

export const PlacementStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: Schema_optionalKey(PlacementStrategyType),
    field: Schema_optionalKey(PlacementStrategyField),
  }).annotate({ identifier: "PlacementStrategy" }),
);

export type PlacementStrategy = typeof PlacementStrategy.Type;

export const HeaderParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, HeaderValue).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_21,
      ),
    ).annotate({
      identifier: "HeaderParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type HeaderParametersMap = typeof HeaderParametersMap.Type;

export const QueryStringParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, QueryStringValue).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_22,
      ),
    ).annotate({
      identifier: "QueryStringParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type QueryStringParametersMap = typeof QueryStringParametersMap.Type;

export const SageMakerPipelineParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: SageMakerPipelineParameterName,
    Value: SageMakerPipelineParameterValue,
  }).annotate({ identifier: "SageMakerPipelineParameter" }),
);

export type SageMakerPipelineParameter = typeof SageMakerPipelineParameter.Type;

export const AwsVpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Subnets: Schema_Array(Schema_String),
    SecurityGroups: Schema_optionalKey(Schema_Array(Schema_String)),
    AssignPublicIp: Schema_optionalKey(AssignPublicIp),
  }).annotate({ identifier: "AwsVpcConfiguration" }),
);

export type AwsVpcConfiguration = typeof AwsVpcConfiguration.Type;

export const PutPartnerEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entries: Schema_Array(PutPartnerEventsRequestEntry).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
  }),
);

export type PutPartnerEventsRequest = typeof PutPartnerEventsRequest.Type;

export const ListApiDestinationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ApiDestinations: Schema_optionalKey(Schema_Array(ApiDestination)),
      NextToken: Schema_optionalKey(NextToken),
    }),
);

export type ListApiDestinationsResponse =
  typeof ListApiDestinationsResponse.Type;

export const DescribeReplayResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplayName: Schema_optionalKey(ReplayName),
    ReplayArn: Schema_optionalKey(ReplayArn),
    Description: Schema_optionalKey(ReplayDescription),
    State: Schema_optionalKey(ReplayState),
    StateReason: Schema_optionalKey(ReplayStateReason),
    EventSourceArn: Schema_optionalKey(Arn),
    Destination: Schema_optionalKey(ReplayDestination),
    EventStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EventEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    EventLastReplayedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReplayStartTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ReplayEndTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DescribeReplayResponse = typeof DescribeReplayResponse.Type;

export const StartReplayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReplayName: ReplayName,
    Description: Schema_optionalKey(ReplayDescription),
    EventSourceArn: Arn,
    EventStartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EventEndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Destination: ReplayDestination,
  }),
);

export type StartReplayRequest = typeof StartReplayRequest.Type;

export const ListReplaysResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Replays: Schema_optionalKey(Schema_Array(Replay)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListReplaysResponse = typeof ListReplaysResponse.Type;

export const ListArchivesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Archives: Schema_optionalKey(Schema_Array(Archive)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListArchivesResponse = typeof ListArchivesResponse.Type;

export const ListConnectionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Connections: Schema_optionalKey(Schema_Array(Connection)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListConnectionsResponse = typeof ListConnectionsResponse.Type;

export const ListEventSourcesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventSources: Schema_optionalKey(Schema_Array(EventSource)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListEventSourcesResponse = typeof ListEventSourcesResponse.Type;

export const ListPartnerEventSourceAccountsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PartnerEventSourceAccounts: Schema_optionalKey(
        Schema_Array(PartnerEventSourceAccount),
      ),
      NextToken: Schema_optionalKey(NextToken),
    }),
  );

export type ListPartnerEventSourceAccountsResponse =
  typeof ListPartnerEventSourceAccountsResponse.Type;

export const ListRulesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Rules: Schema_optionalKey(Schema_Array(Rule)),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListRulesResponse = typeof ListRulesResponse.Type;

export const PutTargetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FailedEntryCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    FailedEntries: Schema_optionalKey(Schema_Array(PutTargetsResultEntry)),
  }),
);

export type PutTargetsResponse = typeof PutTargetsResponse.Type;

export const RemoveTargetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FailedEntryCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32", default: 0 }).check(
        Schema_isInt(),
      ),
    ),
    FailedEntries: Schema_optionalKey(Schema_Array(RemoveTargetsResultEntry)),
  }),
);

export type RemoveTargetsResponse = typeof RemoveTargetsResponse.Type;

export const CreateEventBusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: EventBusName,
    EventSourceName: Schema_optionalKey(EventSourceName),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }),
);

export type CreateEventBusRequest = typeof CreateEventBusRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tags: Schema_optionalKey(Schema_Array(Tag)),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const PutRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: RuleName,
    ScheduleExpression: Schema_optionalKey(ScheduleExpression),
    EventPattern: Schema_optionalKey(Schema_String),
    State: Schema_optionalKey(RuleState),
    Description: Schema_optionalKey(RuleDescription),
    RoleArn: Schema_optionalKey(RoleArn),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
    EventBusName: Schema_optionalKey(EventBusNameOrArn),
  }),
);

export type PutRuleRequest = typeof PutRuleRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Arn,
    Tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const InputTransformer = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InputPathsMap: Schema_optionalKey(TransformerPaths),
    InputTemplate: TransformerInput,
  }).annotate({ identifier: "InputTransformer" }),
);

export type InputTransformer = typeof InputTransformer.Type;

export const PutEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entries: Schema_Array(PutEventsRequestEntry).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
  }),
);

export type PutEventsRequest = typeof PutEventsRequest.Type;

export const ConnectionHttpParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HeaderParameters: Schema_optionalKey(
      Schema_Array(ConnectionHeaderParameter).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    QueryStringParameters: Schema_optionalKey(
      Schema_Array(ConnectionQueryStringParameter).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
    BodyParameters: Schema_optionalKey(
      Schema_Array(ConnectionBodyParameter).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    ),
  }).annotate({ identifier: "ConnectionHttpParameters" }),
);

export type ConnectionHttpParameters = typeof ConnectionHttpParameters.Type;

export const RunCommandParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RunCommandTargets: Schema_Array(RunCommandTarget).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "RunCommandParameters" }),
);

export type RunCommandParameters = typeof RunCommandParameters.Type;

export const HttpParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PathParameterValues: Schema_optionalKey(Schema_Array(PathParameter)),
    HeaderParameters: Schema_optionalKey(HeaderParametersMap),
    QueryStringParameters: Schema_optionalKey(QueryStringParametersMap),
  }).annotate({ identifier: "HttpParameters" }),
);

export type HttpParameters = typeof HttpParameters.Type;

export const SageMakerPipelineParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PipelineParameterList: Schema_optionalKey(
        Schema_Array(SageMakerPipelineParameter).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(200),
        ),
      ),
    }).annotate({ identifier: "SageMakerPipelineParameters" }),
);

export type SageMakerPipelineParameters =
  typeof SageMakerPipelineParameters.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    awsvpcConfiguration: Schema_optionalKey(AwsVpcConfiguration),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = typeof NetworkConfiguration.Type;

export const CreateConnectionOAuthRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientParameters: CreateConnectionOAuthClientRequestParameters,
      AuthorizationEndpoint: HttpsEndpoint,
      HttpMethod: ConnectionOAuthHttpMethod,
      OAuthHttpParameters: Schema_optionalKey(ConnectionHttpParameters),
    }).annotate({ identifier: "CreateConnectionOAuthRequestParameters" }),
  );

export type CreateConnectionOAuthRequestParameters =
  typeof CreateConnectionOAuthRequestParameters.Type;

export const ConnectionOAuthResponseParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientParameters: Schema_optionalKey(
        ConnectionOAuthClientResponseParameters,
      ),
      AuthorizationEndpoint: Schema_optionalKey(HttpsEndpoint),
      HttpMethod: Schema_optionalKey(ConnectionOAuthHttpMethod),
      OAuthHttpParameters: Schema_optionalKey(ConnectionHttpParameters),
    }).annotate({ identifier: "ConnectionOAuthResponseParameters" }),
  );

export type ConnectionOAuthResponseParameters =
  typeof ConnectionOAuthResponseParameters.Type;

export const UpdateConnectionOAuthRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ClientParameters: Schema_optionalKey(
        UpdateConnectionOAuthClientRequestParameters,
      ),
      AuthorizationEndpoint: Schema_optionalKey(HttpsEndpoint),
      HttpMethod: Schema_optionalKey(ConnectionOAuthHttpMethod),
      OAuthHttpParameters: Schema_optionalKey(ConnectionHttpParameters),
    }).annotate({ identifier: "UpdateConnectionOAuthRequestParameters" }),
  );

export type UpdateConnectionOAuthRequestParameters =
  typeof UpdateConnectionOAuthRequestParameters.Type;

export const EcsParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TaskDefinitionArn: Arn,
    TaskCount: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(
        Schema_isInt(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    LaunchType: Schema_optionalKey(LaunchType),
    NetworkConfiguration: Schema_optionalKey(NetworkConfiguration),
    PlatformVersion: Schema_optionalKey(Schema_String),
    Group: Schema_optionalKey(Schema_String),
    CapacityProviderStrategy: Schema_optionalKey(
      Schema_Array(CapacityProviderStrategyItem).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(6),
      ),
    ),
    EnableECSManagedTags: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    EnableExecuteCommand: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
    PlacementConstraints: Schema_optionalKey(
      Schema_Array(PlacementConstraint).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
    ),
    PlacementStrategy: Schema_optionalKey(
      Schema_Array(PlacementStrategy).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    ),
    PropagateTags: Schema_optionalKey(PropagateTags),
    ReferenceId: Schema_optionalKey(ReferenceId),
    Tags: Schema_optionalKey(Schema_Array(Tag)),
  }).annotate({ identifier: "EcsParameters" }),
);

export type EcsParameters = typeof EcsParameters.Type;

export const CreateConnectionAuthRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BasicAuthParameters: Schema_optionalKey(
        CreateConnectionBasicAuthRequestParameters,
      ),
      OAuthParameters: Schema_optionalKey(
        CreateConnectionOAuthRequestParameters,
      ),
      ApiKeyAuthParameters: Schema_optionalKey(
        CreateConnectionApiKeyAuthRequestParameters,
      ),
      InvocationHttpParameters: Schema_optionalKey(ConnectionHttpParameters),
    }).annotate({ identifier: "CreateConnectionAuthRequestParameters" }),
  );

export type CreateConnectionAuthRequestParameters =
  typeof CreateConnectionAuthRequestParameters.Type;

export const ConnectionAuthResponseParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BasicAuthParameters: Schema_optionalKey(
        ConnectionBasicAuthResponseParameters,
      ),
      OAuthParameters: Schema_optionalKey(ConnectionOAuthResponseParameters),
      ApiKeyAuthParameters: Schema_optionalKey(
        ConnectionApiKeyAuthResponseParameters,
      ),
      InvocationHttpParameters: Schema_optionalKey(ConnectionHttpParameters),
    }).annotate({ identifier: "ConnectionAuthResponseParameters" }),
  );

export type ConnectionAuthResponseParameters =
  typeof ConnectionAuthResponseParameters.Type;

export const UpdateConnectionAuthRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      BasicAuthParameters: Schema_optionalKey(
        UpdateConnectionBasicAuthRequestParameters,
      ),
      OAuthParameters: Schema_optionalKey(
        UpdateConnectionOAuthRequestParameters,
      ),
      ApiKeyAuthParameters: Schema_optionalKey(
        UpdateConnectionApiKeyAuthRequestParameters,
      ),
      InvocationHttpParameters: Schema_optionalKey(ConnectionHttpParameters),
    }).annotate({ identifier: "UpdateConnectionAuthRequestParameters" }),
  );

export type UpdateConnectionAuthRequestParameters =
  typeof UpdateConnectionAuthRequestParameters.Type;

export const Target = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: TargetId,
    Arn: TargetArn,
    RoleArn: Schema_optionalKey(RoleArn),
    Input: Schema_optionalKey(TargetInput),
    InputPath: Schema_optionalKey(TargetInputPath),
    InputTransformer: Schema_optionalKey(InputTransformer),
    KinesisParameters: Schema_optionalKey(KinesisParameters),
    RunCommandParameters: Schema_optionalKey(RunCommandParameters),
    EcsParameters: Schema_optionalKey(EcsParameters),
    BatchParameters: Schema_optionalKey(BatchParameters),
    SqsParameters: Schema_optionalKey(SqsParameters),
    HttpParameters: Schema_optionalKey(HttpParameters),
    RedshiftDataParameters: Schema_optionalKey(RedshiftDataParameters),
    SageMakerPipelineParameters: Schema_optionalKey(
      SageMakerPipelineParameters,
    ),
    DeadLetterConfig: Schema_optionalKey(DeadLetterConfig),
    RetryPolicy: Schema_optionalKey(RetryPolicy),
  }).annotate({ identifier: "Target" }),
);

export type Target = typeof Target.Type;

export const CreateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ConnectionName,
    Description: Schema_optionalKey(ConnectionDescription),
    AuthorizationType: ConnectionAuthorizationType,
    AuthParameters: CreateConnectionAuthRequestParameters,
  }),
);

export type CreateConnectionRequest = typeof CreateConnectionRequest.Type;

export const DescribeConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectionArn: Schema_optionalKey(ConnectionArn),
    Name: Schema_optionalKey(ConnectionName),
    Description: Schema_optionalKey(ConnectionDescription),
    ConnectionState: Schema_optionalKey(ConnectionState),
    StateReason: Schema_optionalKey(ConnectionStateReason),
    AuthorizationType: Schema_optionalKey(ConnectionAuthorizationType),
    SecretArn: Schema_optionalKey(SecretsManagerSecretArn),
    AuthParameters: Schema_optionalKey(ConnectionAuthResponseParameters),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastModifiedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    LastAuthorizedTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }),
);

export type DescribeConnectionResponse = typeof DescribeConnectionResponse.Type;

export const UpdateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: ConnectionName,
    Description: Schema_optionalKey(ConnectionDescription),
    AuthorizationType: Schema_optionalKey(ConnectionAuthorizationType),
    AuthParameters: Schema_optionalKey(UpdateConnectionAuthRequestParameters),
  }),
);

export type UpdateConnectionRequest = typeof UpdateConnectionRequest.Type;

export const ListTargetsByRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Targets: Schema_optionalKey(
      Schema_Array(Target).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(100),
      ),
    ),
    NextToken: Schema_optionalKey(NextToken),
  }),
);

export type ListTargetsByRuleResponse = typeof ListTargetsByRuleResponse.Type;

export const PutTargetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Rule: RuleName,
    EventBusName: Schema_optionalKey(EventBusNameOrArn),
    Targets: Schema_Array(Target).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
  }),
);

export type PutTargetsRequest = typeof PutTargetsRequest.Type;
