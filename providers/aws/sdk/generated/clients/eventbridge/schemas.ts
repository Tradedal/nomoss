// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^aws\\.partner(\\/[\\.\\-_A-Za-z0-9]+){2,}$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/[\\.\\-_A-Za-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:connection\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^((%[0-9A-Fa-f]{2}|[-()_.!~*';/?:@\\x26=+$,A-Za-z0-9])+)([).!';/?:,])?$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:api-destination\\/[\\.\\-_A-Za-z0-9]+\\/[\\-A-Za-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:.+\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:iam::\\d{12}:role\\/[\\w+=,.@/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z]|-)*:events:([a-z]|\\d|-)*:([0-9]{12})?:endpoint\\/[/\\.\\-_A-Za-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[/\\.\\-_A-Za-z0-9]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[/\\.\\-_A-Za-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z]|-)*:secretsmanager:([a-z]|\\d|-)*:([0-9]{12})?:secret:[\\/_+=\\.@\\-A-Za-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\-a-z0-9]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^(https:\\/\\/)?[\\.\\-a-z0-9]+$", "u"),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^aws\\.partner\\/[\\.\\-_A-Za-z0-9]+\\/[/\\.\\-_A-Za-z0-9]*$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^events:[a-zA-Z]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(\\d{12}|\\*)$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:events:[a-z]+-[a-z-]+-\\d+:\\d{12}:event-bus\\/[\\w.-]+$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(arn:aws[\\w-]*:events:[a-z]+-[a-z]+-[\\w-]+:[0-9]{12}:event-bus\\/)?[\\.\\-_A-Za-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[ \\t]*[^\\x00-\\x1F:\\x7F]+([ \\t]+[^\\x00-\\x1F:\\x7F]+)*[ \\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(?:^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}$|^$)$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\\\-]+:vpc-lattice:[a-zA-Z0-9\\\\-]+:\\\\d{12}:servicenetworkresourceassociation\\/snra-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9_\\-]+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^(?!\\s*$).+$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[!#$%&'*+-.^_`|~0-9a-zA-Z]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(^arn:aws([a-z]|-)*:secretsmanager:[a-z0-9-.]+:.*)|(\\$(\\.[\\w_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+$", "u"),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z]|-)*:route53:::healthcheck\\/[\\-a-z0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9](-*[a-zA-Z0-9])*$", "u")),
);

export const ConcurrentModificationException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      message: Schema.optionalKey(Schema.String),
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

export const AccessDeniedException = ConcurrentModificationException;

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ThrottlingException = ConcurrentModificationException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const CreatePartnerEventSourceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EventSourceArn: Schema.optionalKey(Schema.String),
    }),
  );

export type CreatePartnerEventSourceResponse =
  typeof CreatePartnerEventSourceResponse.Type;

export const ManagedRuleException = ConcurrentModificationException;

export type ManagedRuleException = typeof ManagedRuleException.Type;

export const DescribePartnerEventSourceResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Arn: Schema.optionalKey(Schema.String),
      Name: Schema.optionalKey(Schema.String),
    }),
  );

export type DescribePartnerEventSourceResponse =
  typeof DescribePartnerEventSourceResponse.Type;

export const PolicyLengthExceededException = ConcurrentModificationException;

export type PolicyLengthExceededException =
  typeof PolicyLengthExceededException.Type;

export const TestEventPatternResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Result: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type TestEventPatternResponse = typeof TestEventPatternResponse.Type;

export const EventSourceName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern.annotate({ identifier: "EventSourceName" }),
  ),
);

export type EventSourceName = typeof EventSourceName.Type;

export const ReplayName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_2.annotate({ identifier: "ReplayName" }),
  ),
);

export type ReplayName = typeof ReplayName.Type;

export const ReplayArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
    schemaPattern_3.annotate({ identifier: "ReplayArn" }),
  ),
);

export type ReplayArn = typeof ReplayArn.Type;

export const ReplayState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("STARTING"),
    Schema.Literal("RUNNING"),
    Schema.Literal("CANCELLING"),
    Schema.Literal("COMPLETED"),
    Schema.Literal("CANCELLED"),
    Schema.Literal("FAILED"),
  ]).annotate({ identifier: "ReplayState" }),
);

export type ReplayState = typeof ReplayState.Type;

export const ReplayStateReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_4.annotate({ identifier: "ReplayStateReason" }),
  ),
);

export type ReplayStateReason = typeof ReplayStateReason.Type;

export const ApiDestinationName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_2.annotate({ identifier: "ApiDestinationName" }),
  ),
);

export type ApiDestinationName = typeof ApiDestinationName.Type;

export const ApiDestinationDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_4.annotate({ identifier: "ApiDestinationDescription" }),
  ),
);

export type ApiDestinationDescription = typeof ApiDestinationDescription.Type;

export const ConnectionArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
    schemaPattern_5.annotate({ identifier: "ConnectionArn" }),
  ),
);

export type ConnectionArn = typeof ConnectionArn.Type;

export const HttpsEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_6.annotate({ identifier: "HttpsEndpoint" }),
  ),
);

export type HttpsEndpoint = typeof HttpsEndpoint.Type;

export const ApiDestinationHttpMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("POST"),
    Schema.Literal("GET"),
    Schema.Literal("HEAD"),
    Schema.Literal("OPTIONS"),
    Schema.Literal("PUT"),
    Schema.Literal("PATCH"),
    Schema.Literal("DELETE"),
  ]).annotate({ identifier: "ApiDestinationHttpMethod" }),
);

export type ApiDestinationHttpMethod = typeof ApiDestinationHttpMethod.Type;

export const ApiDestinationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
    schemaPattern_7.annotate({ identifier: "ApiDestinationArn" }),
  ),
);

export type ApiDestinationArn = typeof ApiDestinationArn.Type;

export const ApiDestinationState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("ACTIVE"), Schema.Literal("INACTIVE")]).annotate(
    { identifier: "ApiDestinationState" },
  ),
);

export type ApiDestinationState = typeof ApiDestinationState.Type;

export const ArchiveName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(48).annotate({
      expected: "a string with at most 48 code points",
    }),
    schemaPattern_2.annotate({ identifier: "ArchiveName" }),
  ),
);

export type ArchiveName = typeof ArchiveName.Type;

export const EventBusArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
    schemaPattern_8.annotate({ identifier: "EventBusArn" }),
  ),
);

export type EventBusArn = typeof EventBusArn.Type;

export const ArchiveDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_4.annotate({ identifier: "ArchiveDescription" }),
  ),
);

export type ArchiveDescription = typeof ArchiveDescription.Type;

export const EventPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      identifier: "EventPattern",
      expected: "a string with at most 4096 code points",
    }),
  ),
);

export type EventPattern = typeof EventPattern.Type;

export const KmsKeyIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_9.annotate({ identifier: "KmsKeyIdentifier" }),
  ),
);

export type KmsKeyIdentifier = typeof KmsKeyIdentifier.Type;

export const ArchiveArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
    schemaPattern_8.annotate({ identifier: "ArchiveArn" }),
  ),
);

export type ArchiveArn = typeof ArchiveArn.Type;

export const ArchiveState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
    Schema.Literal("CREATING"),
    Schema.Literal("UPDATING"),
    Schema.Literal("CREATE_FAILED"),
    Schema.Literal("UPDATE_FAILED"),
  ]).annotate({ identifier: "ArchiveState" }),
);

export type ArchiveState = typeof ArchiveState.Type;

export const ArchiveStateReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_4.annotate({ identifier: "ArchiveStateReason" }),
  ),
);

export type ArchiveStateReason = typeof ArchiveStateReason.Type;

export const ConnectionName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_2.annotate({ identifier: "ConnectionName" }),
  ),
);

export type ConnectionName = typeof ConnectionName.Type;

export const ConnectionDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_4.annotate({ identifier: "ConnectionDescription" }),
  ),
);

export type ConnectionDescription = typeof ConnectionDescription.Type;

export const ConnectionAuthorizationType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Union([
      Schema.Literal("BASIC"),
      Schema.Literal("OAUTH_CLIENT_CREDENTIALS"),
      Schema.Literal("API_KEY"),
    ]).annotate({ identifier: "ConnectionAuthorizationType" }),
);

export type ConnectionAuthorizationType =
  typeof ConnectionAuthorizationType.Type;

export const ConnectionState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATING"),
    Schema.Literal("UPDATING"),
    Schema.Literal("DELETING"),
    Schema.Literal("AUTHORIZED"),
    Schema.Literal("DEAUTHORIZED"),
    Schema.Literal("AUTHORIZING"),
    Schema.Literal("DEAUTHORIZING"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("FAILED_CONNECTIVITY"),
  ]).annotate({ identifier: "ConnectionState" }),
);

export type ConnectionState = typeof ConnectionState.Type;

export const EndpointName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_2.annotate({ identifier: "EndpointName" }),
  ),
);

export type EndpointName = typeof EndpointName.Type;

export const EndpointDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_4.annotate({ identifier: "EndpointDescription" }),
  ),
);

export type EndpointDescription = typeof EndpointDescription.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_10.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const EndpointArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
    schemaPattern_11.annotate({ identifier: "EndpointArn" }),
  ),
);

export type EndpointArn = typeof EndpointArn.Type;

export const EndpointState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ACTIVE"),
    Schema.Literal("CREATING"),
    Schema.Literal("UPDATING"),
    Schema.Literal("DELETING"),
    Schema.Literal("CREATE_FAILED"),
    Schema.Literal("UPDATE_FAILED"),
    Schema.Literal("DELETE_FAILED"),
  ]).annotate({ identifier: "EndpointState" }),
);

export type EndpointState = typeof EndpointState.Type;

export const EventBusName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_12.annotate({ identifier: "EventBusName" }),
  ),
);

export type EventBusName = typeof EventBusName.Type;

export const EventBusDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "EventBusDescription",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type EventBusDescription = typeof EventBusDescription.Type;

export const AccountId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(12).annotate({
      expected: "a string with at least 12 code points",
    }),
    Schema.isMaxCodePoints(12).annotate({
      expected: "a string with at most 12 code points",
    }),
    schemaPattern_13.annotate({ identifier: "AccountId" }),
  ),
);

export type AccountId = typeof AccountId.Type;

export const RuleName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_2.annotate({ identifier: "RuleName" }),
  ),
);

export type RuleName = typeof RuleName.Type;

export const EventBusNameOrArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
    schemaPattern_14.annotate({ identifier: "EventBusNameOrArn" }),
  ),
);

export type EventBusNameOrArn = typeof EventBusNameOrArn.Type;

export const ConnectionStateReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_4.annotate({ identifier: "ConnectionStateReason" }),
  ),
);

export type ConnectionStateReason = typeof ConnectionStateReason.Type;

export const SecretsManagerSecretArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_15.annotate({ identifier: "SecretsManagerSecretArn" }),
  ),
);

export type SecretsManagerSecretArn = typeof SecretsManagerSecretArn.Type;

export const HomeRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(9).annotate({
      expected: "a string with at least 9 code points",
    }),
    Schema.isMaxCodePoints(20).annotate({
      expected: "a string with at most 20 code points",
    }),
    schemaPattern_16.annotate({ identifier: "HomeRegion" }),
  ),
);

export type HomeRegion = typeof HomeRegion.Type;

export const EndpointId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(50).annotate({
      expected: "a string with at most 50 code points",
    }),
    schemaPattern_17.annotate({ identifier: "EndpointId" }),
  ),
);

export type EndpointId = typeof EndpointId.Type;

export const EndpointUrl = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_18.annotate({ identifier: "EndpointUrl" }),
  ),
);

export type EndpointUrl = typeof EndpointUrl.Type;

export const EndpointStateReason = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_4.annotate({ identifier: "EndpointStateReason" }),
  ),
);

export type EndpointStateReason = typeof EndpointStateReason.Type;

export const ManagedBy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "ManagedBy",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type ManagedBy = typeof ManagedBy.Type;

export const EventSourceState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PENDING"),
    Schema.Literal("ACTIVE"),
    Schema.Literal("DELETED"),
  ]).annotate({ identifier: "EventSourceState" }),
);

export type EventSourceState = typeof EventSourceState.Type;

export const ReplayDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_4.annotate({ identifier: "ReplayDescription" }),
  ),
);

export type ReplayDescription = typeof ReplayDescription.Type;

export const RuleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      identifier: "RuleArn",
      expected: "a string with at most 1600 code points",
    }),
  ),
);

export type RuleArn = typeof RuleArn.Type;

export const ScheduleExpression = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "ScheduleExpression",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type ScheduleExpression = typeof ScheduleExpression.Type;

export const RuleState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
    Schema.Literal("ENABLED_WITH_ALL_CLOUDTRAIL_MANAGEMENT_EVENTS"),
  ]).annotate({ identifier: "RuleState" }),
);

export type RuleState = typeof RuleState.Type;

export const RuleDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      identifier: "RuleDescription",
      expected: "a string with at most 512 code points",
    }),
  ),
);

export type RuleDescription = typeof RuleDescription.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      identifier: "RoleArn",
      expected: "a string with at most 1600 code points",
    }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const CreatedBy = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "CreatedBy",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type CreatedBy = typeof CreatedBy.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "NextToken",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const EventSourceNamePrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_12.annotate({ identifier: "EventSourceNamePrefix" }),
  ),
);

export type EventSourceNamePrefix = typeof EventSourceNamePrefix.Type;

export const PartnerEventSourceNamePrefix = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_19.annotate({ identifier: "PartnerEventSourceNamePrefix" }),
    ),
);

export type PartnerEventSourceNamePrefix =
  typeof PartnerEventSourceNamePrefix.Type;

export const PartnerEventSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(Schema.String),
    Name: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PartnerEventSource" }),
);

export type PartnerEventSource = typeof PartnerEventSource.Type;

export const TargetArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      identifier: "TargetArn",
      expected: "a string with at most 1600 code points",
    }),
  ),
);

export type TargetArn = typeof TargetArn.Type;

export const Arn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      identifier: "Arn",
      expected: "a string with at most 1600 code points",
    }),
  ),
);

export type Arn = typeof Arn.Type;

export const NonPartnerEventBusName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
    schemaPattern_2.annotate({ identifier: "NonPartnerEventBusName" }),
  ),
);

export type NonPartnerEventBusName = typeof NonPartnerEventBusName.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_20.annotate({ identifier: "Action" }),
  ),
);

export type Action = typeof Action.Type;

export const Principal = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(12).annotate({
      expected: "a string with at most 12 code points",
    }),
    schemaPattern_21.annotate({ identifier: "Principal" }),
  ),
);

export type Principal = typeof Principal.Type;

export const StatementId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_22.annotate({ identifier: "StatementId" }),
  ),
);

export type StatementId = typeof StatementId.Type;

export const Condition = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: Schema.String,
    Key: Schema.String,
    Value: Schema.String,
  }).annotate({ identifier: "Condition" }),
);

export type Condition = typeof Condition.Type;

export const TargetId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
    schemaPattern_2.annotate({ identifier: "TargetId" }),
  ),
);

export type TargetId = typeof TargetId.Type;

export const TagKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "TagKey",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type TagKey = typeof TagKey.Type;

export const ReplicationState = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "ReplicationState" }),
);

export type ReplicationState = typeof ReplicationState.Type;

export const NonPartnerEventBusArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_23.annotate({ identifier: "NonPartnerEventBusArn" }),
  ),
);

export type NonPartnerEventBusArn = typeof NonPartnerEventBusArn.Type;

export const ResourceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      identifier: "ResourceArn",
      expected: "a string with at most 1600 code points",
    }),
  ),
);

export type ResourceArn = typeof ResourceArn.Type;

export const IncludeDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([Schema.Literal("NONE"), Schema.Literal("FULL")]).annotate({
    identifier: "IncludeDetail",
  }),
);

export type IncludeDetail = typeof IncludeDetail.Type;

export const Level = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("OFF"),
    Schema.Literal("ERROR"),
    Schema.Literal("INFO"),
    Schema.Literal("TRACE"),
  ]).annotate({ identifier: "Level" }),
);

export type Level = typeof Level.Type;

export const TagValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TagValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TagValue = typeof TagValue.Type;

export const TargetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(8192).annotate({
      identifier: "TargetInput",
      expected: "a string with at most 8192 code points",
    }),
  ),
);

export type TargetInput = typeof TargetInput.Type;

export const TargetInputPath = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TargetInputPath",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TargetInputPath = typeof TargetInputPath.Type;

export const RetryPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MaximumRetryAttempts: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema.isLessThanOrEqualTo(185).annotate({
          expected: "a value less than or equal to 185",
        }),
      ),
    ),
    MaximumEventAgeInSeconds: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
        Schema.isLessThanOrEqualTo(86400).annotate({
          expected: "a value less than or equal to 86400",
        }),
      ),
    ),
  }).annotate({ identifier: "RetryPolicy" }),
);

export type RetryPolicy = typeof RetryPolicy.Type;

export const EventResource = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      identifier: "EventResource",
      expected: "a string with at most 2048 code points",
    }),
  ),
);

export type EventResource = typeof EventResource.Type;

export const NonPartnerEventBusNameOrArn = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
      schemaPattern_24.annotate({ identifier: "NonPartnerEventBusNameOrArn" }),
    ),
);

export type NonPartnerEventBusNameOrArn =
  typeof NonPartnerEventBusNameOrArn.Type;

export const TraceHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(500).annotate({
      identifier: "TraceHeader",
      expected: "a string with at most 500 code points",
    }),
  ),
);

export type TraceHeader = typeof TraceHeader.Type;

export const EventId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "EventId",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type EventId = typeof EventId.Type;

export const AuthHeaderParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_25.annotate({ identifier: "AuthHeaderParameters" }),
  ),
);

export type AuthHeaderParameters = typeof AuthHeaderParameters.Type;

export const AuthHeaderParametersSensitive = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
      schemaPattern_25.annotate({
        identifier: "AuthHeaderParametersSensitive",
      }),
    ),
);

export type AuthHeaderParametersSensitive =
  typeof AuthHeaderParametersSensitive.Type;

export const ConnectionOAuthHttpMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("GET"),
    Schema.Literal("POST"),
    Schema.Literal("PUT"),
  ]).annotate({ identifier: "ConnectionOAuthHttpMethod" }),
);

export type ConnectionOAuthHttpMethod = typeof ConnectionOAuthHttpMethod.Type;

export const ConnectionBodyParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
    IsValueSecret: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "ConnectionBodyParameter" }),
);

export type ConnectionBodyParameter = typeof ConnectionBodyParameter.Type;

export const ResourceConfigurationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_26.annotate({ identifier: "ResourceConfigurationArn" }),
  ),
);

export type ResourceConfigurationArn = typeof ResourceConfigurationArn.Type;

export const ResourceAssociationArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(17).annotate({
      expected: "a string with at least 17 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_27.annotate({ identifier: "ResourceAssociationArn" }),
  ),
);

export type ResourceAssociationArn = typeof ResourceAssociationArn.Type;

export const TransformerInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(8192).annotate({
      identifier: "TransformerInput",
      expected: "a string with at most 8192 code points",
    }),
  ),
);

export type TransformerInput = typeof TransformerInput.Type;

export const TargetPartitionKeyPath = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "TargetPartitionKeyPath",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type TargetPartitionKeyPath = typeof TargetPartitionKeyPath.Type;

export const LaunchType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("EC2"),
    Schema.Literal("FARGATE"),
    Schema.Literal("EXTERNAL"),
  ]).annotate({ identifier: "LaunchType" }),
);

export type LaunchType = typeof LaunchType.Type;

export const PropagateTags = /* @__PURE__ */ initializeSchema(() =>
  Schema.Literal("TASK_DEFINITION").annotate({ identifier: "PropagateTags" }),
);

export type PropagateTags = typeof PropagateTags.Type;

export const ReferenceId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      identifier: "ReferenceId",
      expected: "a string with at most 1024 code points",
    }),
  ),
);

export type ReferenceId = typeof ReferenceId.Type;

export const BatchArrayProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Size: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "BatchArrayProperties" }),
);

export type BatchArrayProperties = typeof BatchArrayProperties.Type;

export const BatchRetryStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Attempts: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
  }).annotate({ identifier: "BatchRetryStrategy" }),
);

export type BatchRetryStrategy = typeof BatchRetryStrategy.Type;

export const MessageGroupId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(100).annotate({
      identifier: "MessageGroupId",
      expected: "a string with at most 100 code points",
    }),
  ),
);

export type MessageGroupId = typeof MessageGroupId.Type;

export const PathParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    schemaPattern_29.annotate({ identifier: "PathParameter" }),
  ),
);

export type PathParameter = typeof PathParameter.Type;

export const RedshiftSecretManagerArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
    schemaPattern_32.annotate({ identifier: "RedshiftSecretManagerArn" }),
  ),
);

export type RedshiftSecretManagerArn = typeof RedshiftSecretManagerArn.Type;

export const Database = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(64).annotate({
      identifier: "Database",
      expected: "a string with at most 64 code points",
    }),
  ),
);

export type Database = typeof Database.Type;

export const DbUser = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      identifier: "DbUser",
      expected: "a string with at most 128 code points",
    }),
  ),
);

export type DbUser = typeof DbUser.Type;

export const Sql = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(100000).annotate({
      identifier: "Sql",
      expected: "a string with at most 100000 code points",
    }),
  ),
);

export type Sql = typeof Sql.Type;

export const StatementName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(500).annotate({
      identifier: "StatementName",
      expected: "a string with at most 500 code points",
    }),
  ),
);

export type StatementName = typeof StatementName.Type;

export const GraphQLOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1048576).annotate({
      identifier: "GraphQLOperation",
      expected: "a string with at most 1048576 code points",
    }),
  ),
);

export type GraphQLOperation = typeof GraphQLOperation.Type;

export const HeaderKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_30.annotate({ identifier: "HeaderKey" }),
  ),
);

export type HeaderKey = typeof HeaderKey.Type;

export const HeaderValueSensitive = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_33.annotate({ identifier: "HeaderValueSensitive" }),
  ),
);

export type HeaderValueSensitive = typeof HeaderValueSensitive.Type;

export const QueryStringKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_31.annotate({ identifier: "QueryStringKey" }),
  ),
);

export type QueryStringKey = typeof QueryStringKey.Type;

export const QueryStringValueSensitive = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_34.annotate({ identifier: "QueryStringValueSensitive" }),
  ),
);

export type QueryStringValueSensitive = typeof QueryStringValueSensitive.Type;

export const HealthCheck = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1600).annotate({
      expected: "a string with at most 1600 code points",
    }),
    schemaPattern_35.annotate({ identifier: "HealthCheck" }),
  ),
);

export type HealthCheck = typeof HealthCheck.Type;

export const Route = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(9).annotate({
      expected: "a string with at least 9 code points",
    }),
    Schema.isMaxCodePoints(20).annotate({
      expected: "a string with at most 20 code points",
    }),
    schemaPattern_16.annotate({ identifier: "Route" }),
  ),
);

export type Route = typeof Route.Type;

export const RunCommandTargetKey = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_36.annotate({ identifier: "RunCommandTargetKey" }),
  ),
);

export type RunCommandTargetKey = typeof RunCommandTargetKey.Type;

export const RunCommandTargetValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(256).annotate({
      identifier: "RunCommandTargetValue",
      expected: "a string with at most 256 code points",
    }),
  ),
);

export type RunCommandTargetValue = typeof RunCommandTargetValue.Type;

export const CapacityProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "CapacityProvider",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type CapacityProvider = typeof CapacityProvider.Type;

export const PlacementConstraintType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("distinctInstance"),
    Schema.Literal("memberOf"),
  ]).annotate({ identifier: "PlacementConstraintType" }),
);

export type PlacementConstraintType = typeof PlacementConstraintType.Type;

export const PlacementConstraintExpression = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(2000).annotate({
        identifier: "PlacementConstraintExpression",
        expected: "a string with at most 2000 code points",
      }),
    ),
);

export type PlacementConstraintExpression =
  typeof PlacementConstraintExpression.Type;

export const PlacementStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("random"),
    Schema.Literal("spread"),
    Schema.Literal("binpack"),
  ]).annotate({ identifier: "PlacementStrategyType" }),
);

export type PlacementStrategyType = typeof PlacementStrategyType.Type;

export const PlacementStrategyField = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(255).annotate({
      identifier: "PlacementStrategyField",
      expected: "a string with at most 255 code points",
    }),
  ),
);

export type PlacementStrategyField = typeof PlacementStrategyField.Type;

export const HeaderValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_33.annotate({ identifier: "HeaderValue" }),
  ),
);

export type HeaderValue = typeof HeaderValue.Type;

export const QueryStringValue = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
    schemaPattern_34.annotate({ identifier: "QueryStringValue" }),
  ),
);

export type QueryStringValue = typeof QueryStringValue.Type;

export const SageMakerPipelineParameterName = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_37.annotate({
        identifier: "SageMakerPipelineParameterName",
      }),
    ),
);

export type SageMakerPipelineParameterName =
  typeof SageMakerPipelineParameterName.Type;

export const SageMakerPipelineParameterValue = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        identifier: "SageMakerPipelineParameterValue",
        expected: "a string with at most 1024 code points",
      }),
    ),
);

export type SageMakerPipelineParameterValue =
  typeof SageMakerPipelineParameterValue.Type;

export const AssignPublicIp = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("ENABLED"),
    Schema.Literal("DISABLED"),
  ]).annotate({ identifier: "AssignPublicIp" }),
);

export type AssignPublicIp = typeof AssignPublicIp.Type;

export const ActivateEventSourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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

export const CancelReplayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReplayName: ReplayName,
  }),
);

export type CancelReplayRequest = typeof CancelReplayRequest.Type;

export const DescribeReplayRequest = CancelReplayRequest;

export type DescribeReplayRequest = typeof DescribeReplayRequest.Type;

export const CancelReplayResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReplayArn: Schema.optionalKey(ReplayArn),
    State: Schema.optionalKey(ReplayState),
    StateReason: Schema.optionalKey(ReplayStateReason),
  }),
);

export type CancelReplayResponse = typeof CancelReplayResponse.Type;

export const StartReplayResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReplayArn: Schema.optionalKey(ReplayArn),
    State: Schema.optionalKey(ReplayState),
    StateReason: Schema.optionalKey(ReplayStateReason),
    ReplayStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type StartReplayResponse = typeof StartReplayResponse.Type;

export const DeleteApiDestinationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
    Schema.Struct({
      Name: ApiDestinationName,
      Description: Schema.optionalKey(ApiDestinationDescription),
      ConnectionArn: ConnectionArn,
      InvocationEndpoint: HttpsEndpoint,
      HttpMethod: ApiDestinationHttpMethod,
      InvocationRateLimitPerSecond: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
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
    Schema.Struct({
      Name: ApiDestinationName,
      Description: Schema.optionalKey(ApiDestinationDescription),
      ConnectionArn: Schema.optionalKey(ConnectionArn),
      InvocationEndpoint: Schema.optionalKey(HttpsEndpoint),
      HttpMethod: Schema.optionalKey(ApiDestinationHttpMethod),
      InvocationRateLimitPerSecond: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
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
    Schema.Struct({
      ApiDestinationArn: Schema.optionalKey(ApiDestinationArn),
      ApiDestinationState: Schema.optionalKey(ApiDestinationState),
      CreationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      LastModifiedTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
);

export type CreateApiDestinationResponse =
  typeof CreateApiDestinationResponse.Type;

export const DescribeApiDestinationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ApiDestinationArn: Schema.optionalKey(ApiDestinationArn),
      Name: Schema.optionalKey(ApiDestinationName),
      Description: Schema.optionalKey(ApiDestinationDescription),
      ApiDestinationState: Schema.optionalKey(ApiDestinationState),
      ConnectionArn: Schema.optionalKey(ConnectionArn),
      InvocationEndpoint: Schema.optionalKey(HttpsEndpoint),
      HttpMethod: Schema.optionalKey(ApiDestinationHttpMethod),
      InvocationRateLimitPerSecond: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
      CreationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      LastModifiedTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
);

export type DescribeApiDestinationResponse =
  typeof DescribeApiDestinationResponse.Type;

export const UpdateApiDestinationResponse = CreateApiDestinationResponse;

export type UpdateApiDestinationResponse =
  typeof UpdateApiDestinationResponse.Type;

export const ApiDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ApiDestinationArn: Schema.optionalKey(ApiDestinationArn),
    Name: Schema.optionalKey(ApiDestinationName),
    ApiDestinationState: Schema.optionalKey(ApiDestinationState),
    ConnectionArn: Schema.optionalKey(ConnectionArn),
    InvocationEndpoint: Schema.optionalKey(HttpsEndpoint),
    HttpMethod: Schema.optionalKey(ApiDestinationHttpMethod),
    InvocationRateLimitPerSecond: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ApiDestination" }),
);

export type ApiDestination = typeof ApiDestination.Type;

export const DeleteArchiveRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ArchiveName: ArchiveName,
  }),
);

export type DeleteArchiveRequest = typeof DeleteArchiveRequest.Type;

export const DescribeArchiveRequest = DeleteArchiveRequest;

export type DescribeArchiveRequest = typeof DescribeArchiveRequest.Type;

export const TestEventPatternRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventPattern: EventPattern,
    Event: Schema.String,
  }),
);

export type TestEventPatternRequest = typeof TestEventPatternRequest.Type;

export const CreateArchiveRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ArchiveName: ArchiveName,
    EventSourceArn: EventBusArn,
    Description: Schema.optionalKey(ArchiveDescription),
    EventPattern: Schema.optionalKey(EventPattern),
    RetentionDays: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    KmsKeyIdentifier: Schema.optionalKey(KmsKeyIdentifier),
  }),
);

export type CreateArchiveRequest = typeof CreateArchiveRequest.Type;

export const UpdateArchiveRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ArchiveName: ArchiveName,
    Description: Schema.optionalKey(ArchiveDescription),
    EventPattern: Schema.optionalKey(EventPattern),
    RetentionDays: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    KmsKeyIdentifier: Schema.optionalKey(KmsKeyIdentifier),
  }),
);

export type UpdateArchiveRequest = typeof UpdateArchiveRequest.Type;

export const Replay = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReplayName: Schema.optionalKey(ReplayName),
    EventSourceArn: Schema.optionalKey(ArchiveArn),
    State: Schema.optionalKey(ReplayState),
    StateReason: Schema.optionalKey(ReplayStateReason),
    EventStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EventEndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EventLastReplayedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ReplayStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ReplayEndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "Replay" }),
);

export type Replay = typeof Replay.Type;

export const CreateArchiveResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ArchiveArn: Schema.optionalKey(ArchiveArn),
    State: Schema.optionalKey(ArchiveState),
    StateReason: Schema.optionalKey(ArchiveStateReason),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type CreateArchiveResponse = typeof CreateArchiveResponse.Type;

export const DescribeArchiveResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ArchiveArn: Schema.optionalKey(ArchiveArn),
    ArchiveName: Schema.optionalKey(ArchiveName),
    EventSourceArn: Schema.optionalKey(EventBusArn),
    Description: Schema.optionalKey(ArchiveDescription),
    EventPattern: Schema.optionalKey(EventPattern),
    State: Schema.optionalKey(ArchiveState),
    StateReason: Schema.optionalKey(ArchiveStateReason),
    KmsKeyIdentifier: Schema.optionalKey(KmsKeyIdentifier),
    RetentionDays: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    SizeBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    EventCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type DescribeArchiveResponse = typeof DescribeArchiveResponse.Type;

export const UpdateArchiveResponse = CreateArchiveResponse;

export type UpdateArchiveResponse = typeof UpdateArchiveResponse.Type;

export const Archive = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ArchiveName: Schema.optionalKey(ArchiveName),
    EventSourceArn: Schema.optionalKey(EventBusArn),
    State: Schema.optionalKey(ArchiveState),
    StateReason: Schema.optionalKey(ArchiveStateReason),
    RetentionDays: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
    ),
    SizeBytes: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    EventCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int64", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "Archive" }),
);

export type Archive = typeof Archive.Type;

export const DeauthorizeConnectionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
  Schema.Struct({
    ConnectionArn: Schema.optionalKey(ConnectionArn),
    ConnectionState: Schema.optionalKey(ConnectionState),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type CreateConnectionResponse = typeof CreateConnectionResponse.Type;

export const DeauthorizeConnectionResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ConnectionArn: Schema.optionalKey(ConnectionArn),
      ConnectionState: Schema.optionalKey(ConnectionState),
      CreationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      LastModifiedTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      LastAuthorizedTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    }),
);

export type DeauthorizeConnectionResponse =
  typeof DeauthorizeConnectionResponse.Type;

export const DeleteConnectionResponse = DeauthorizeConnectionResponse;

export type DeleteConnectionResponse = typeof DeleteConnectionResponse.Type;

export const UpdateConnectionResponse = DeauthorizeConnectionResponse;

export type UpdateConnectionResponse = typeof UpdateConnectionResponse.Type;

export const DeleteEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: EndpointName,
  }),
);

export type DeleteEndpointRequest = typeof DeleteEndpointRequest.Type;

export const DeleteEventBusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: EventBusName,
  }),
);

export type DeleteEventBusRequest = typeof DeleteEventBusRequest.Type;

export const CreatePartnerEventSourceRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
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
  Schema.Struct({
    Name: RuleName,
    EventBusName: Schema.optionalKey(EventBusNameOrArn),
    Force: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type DeleteRuleRequest = typeof DeleteRuleRequest.Type;

export const DescribeEventBusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(EventBusNameOrArn),
  }),
);

export type DescribeEventBusRequest = typeof DescribeEventBusRequest.Type;

export const DescribeRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: RuleName,
    EventBusName: Schema.optionalKey(EventBusNameOrArn),
  }),
);

export type DescribeRuleRequest = typeof DescribeRuleRequest.Type;

export const DisableRuleRequest = DescribeRuleRequest;

export type DisableRuleRequest = typeof DisableRuleRequest.Type;

export const EnableRuleRequest = DescribeRuleRequest;

export type EnableRuleRequest = typeof EnableRuleRequest.Type;

export const Connection = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConnectionArn: Schema.optionalKey(ConnectionArn),
    Name: Schema.optionalKey(ConnectionName),
    ConnectionState: Schema.optionalKey(ConnectionState),
    StateReason: Schema.optionalKey(ConnectionStateReason),
    AuthorizationType: Schema.optionalKey(ConnectionAuthorizationType),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastAuthorizedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "Connection" }),
);

export type Connection = typeof Connection.Type;

export const DescribeEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: EndpointName,
    HomeRegion: Schema.optionalKey(HomeRegion),
  }),
);

export type DescribeEndpointRequest = typeof DescribeEndpointRequest.Type;

export const EventBus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    Arn: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(EventBusDescription),
    Policy: Schema.optionalKey(Schema.String),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ManagedBy: Schema.optionalKey(ManagedBy),
  }).annotate({ identifier: "EventBus" }),
);

export type EventBus = typeof EventBus.Type;

export const DescribeEventSourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Arn: Schema.optionalKey(Schema.String),
      CreatedBy: Schema.optionalKey(Schema.String),
      CreationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      ExpirationTime: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Name: Schema.optionalKey(Schema.String),
      State: Schema.optionalKey(EventSourceState),
    }),
);

export type DescribeEventSourceResponse =
  typeof DescribeEventSourceResponse.Type;

export const EventSource = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(Schema.String),
    CreatedBy: Schema.optionalKey(Schema.String),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ExpirationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Name: Schema.optionalKey(Schema.String),
    State: Schema.optionalKey(EventSourceState),
  }).annotate({ identifier: "EventSource" }),
);

export type EventSource = typeof EventSource.Type;

export const PartnerEventSourceAccount = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Account: Schema.optionalKey(AccountId),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ExpirationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    State: Schema.optionalKey(EventSourceState),
  }).annotate({ identifier: "PartnerEventSourceAccount" }),
);

export type PartnerEventSourceAccount = typeof PartnerEventSourceAccount.Type;

export const PutRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RuleArn: Schema.optionalKey(RuleArn),
  }),
);

export type PutRuleResponse = typeof PutRuleResponse.Type;

export const Rule = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(RuleName),
    Arn: Schema.optionalKey(RuleArn),
    EventPattern: Schema.optionalKey(EventPattern),
    State: Schema.optionalKey(RuleState),
    Description: Schema.optionalKey(RuleDescription),
    ScheduleExpression: Schema.optionalKey(ScheduleExpression),
    RoleArn: Schema.optionalKey(RoleArn),
    ManagedBy: Schema.optionalKey(ManagedBy),
    EventBusName: Schema.optionalKey(EventBusName),
  }).annotate({ identifier: "Rule" }),
);

export type Rule = typeof Rule.Type;

export const DescribeRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(RuleName),
    Arn: Schema.optionalKey(RuleArn),
    EventPattern: Schema.optionalKey(EventPattern),
    ScheduleExpression: Schema.optionalKey(ScheduleExpression),
    State: Schema.optionalKey(RuleState),
    Description: Schema.optionalKey(RuleDescription),
    RoleArn: Schema.optionalKey(RoleArn),
    ManagedBy: Schema.optionalKey(ManagedBy),
    EventBusName: Schema.optionalKey(EventBusName),
    CreatedBy: Schema.optionalKey(CreatedBy),
  }),
);

export type DescribeRuleResponse = typeof DescribeRuleResponse.Type;

export const ListApiDestinationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NamePrefix: Schema.optionalKey(ApiDestinationName),
    ConnectionArn: Schema.optionalKey(ConnectionArn),
    NextToken: Schema.optionalKey(NextToken),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListApiDestinationsRequest = typeof ListApiDestinationsRequest.Type;

export const ListArchivesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NamePrefix: Schema.optionalKey(ArchiveName),
    EventSourceArn: Schema.optionalKey(EventBusArn),
    State: Schema.optionalKey(ArchiveState),
    NextToken: Schema.optionalKey(NextToken),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListArchivesRequest = typeof ListArchivesRequest.Type;

export const ListConnectionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NamePrefix: Schema.optionalKey(ConnectionName),
    ConnectionState: Schema.optionalKey(ConnectionState),
    NextToken: Schema.optionalKey(NextToken),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListConnectionsRequest = typeof ListConnectionsRequest.Type;

export const ListEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NamePrefix: Schema.optionalKey(EndpointName),
    HomeRegion: Schema.optionalKey(HomeRegion),
    NextToken: Schema.optionalKey(NextToken),
    MaxResults: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListEndpointsRequest = typeof ListEndpointsRequest.Type;

export const ListEventBusesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NamePrefix: Schema.optionalKey(EventBusName),
    NextToken: Schema.optionalKey(NextToken),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListEventBusesRequest = typeof ListEventBusesRequest.Type;

export const ListPartnerEventSourceAccountsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EventSourceName: EventSourceName,
      NextToken: Schema.optionalKey(NextToken),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
  );

export type ListPartnerEventSourceAccountsRequest =
  typeof ListPartnerEventSourceAccountsRequest.Type;

export const ListReplaysRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NamePrefix: Schema.optionalKey(ReplayName),
    State: Schema.optionalKey(ReplayState),
    EventSourceArn: Schema.optionalKey(ArchiveArn),
    NextToken: Schema.optionalKey(NextToken),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListReplaysRequest = typeof ListReplaysRequest.Type;

export const ListRuleNamesByTargetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      RuleNames: Schema.optionalKey(Schema.Array(RuleName)),
      NextToken: Schema.optionalKey(NextToken),
    }),
);

export type ListRuleNamesByTargetResponse =
  typeof ListRuleNamesByTargetResponse.Type;

export const ListRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NamePrefix: Schema.optionalKey(RuleName),
    EventBusName: Schema.optionalKey(EventBusNameOrArn),
    NextToken: Schema.optionalKey(NextToken),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListRulesRequest = typeof ListRulesRequest.Type;

export const ListTargetsByRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Rule: RuleName,
    EventBusName: Schema.optionalKey(EventBusNameOrArn),
    NextToken: Schema.optionalKey(NextToken),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListTargetsByRuleRequest = typeof ListTargetsByRuleRequest.Type;

export const ListEventSourcesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NamePrefix: Schema.optionalKey(EventSourceNamePrefix),
    NextToken: Schema.optionalKey(NextToken),
    Limit: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  }),
);

export type ListEventSourcesRequest = typeof ListEventSourcesRequest.Type;

export const ListPartnerEventSourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      NamePrefix: PartnerEventSourceNamePrefix,
      NextToken: Schema.optionalKey(NextToken),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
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
    Schema.Struct({
      PartnerEventSources: Schema.optionalKey(Schema.Array(PartnerEventSource)),
      NextToken: Schema.optionalKey(NextToken),
    }),
);

export type ListPartnerEventSourcesResponse =
  typeof ListPartnerEventSourcesResponse.Type;

export const ListRuleNamesByTargetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TargetArn: TargetArn,
      EventBusName: Schema.optionalKey(EventBusNameOrArn),
      NextToken: Schema.optionalKey(NextToken),
      Limit: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32" }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    }),
);

export type ListRuleNamesByTargetRequest =
  typeof ListRuleNamesByTargetRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: Arn,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ReplayDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Arn,
    FilterArns: Schema.optionalKey(Schema.Array(Arn)),
  }).annotate({ identifier: "ReplayDestination" }),
);

export type ReplayDestination = typeof ReplayDestination.Type;

export const RemovePermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    StatementId: Schema.optionalKey(StatementId),
    RemoveAllPermissions: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    EventBusName: Schema.optionalKey(NonPartnerEventBusName),
  }),
);

export type RemovePermissionRequest = typeof RemovePermissionRequest.Type;

export const PutPermissionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventBusName: Schema.optionalKey(NonPartnerEventBusName),
    Action: Schema.optionalKey(Action),
    Principal: Schema.optionalKey(Principal),
    StatementId: Schema.optionalKey(StatementId),
    Condition: Schema.optionalKey(Condition),
    Policy: Schema.optionalKey(Schema.String),
  }),
);

export type PutPermissionRequest = typeof PutPermissionRequest.Type;

export const RemoveTargetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Rule: RuleName,
    EventBusName: Schema.optionalKey(EventBusNameOrArn),
    Ids: Schema.Array(TargetId).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
    Force: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  }),
);

export type RemoveTargetsRequest = typeof RemoveTargetsRequest.Type;

export const PutTargetsResultEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetId: Schema.optionalKey(TargetId),
    ErrorCode: Schema.optionalKey(Schema.String),
    ErrorMessage: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PutTargetsResultEntry" }),
);

export type PutTargetsResultEntry = typeof PutTargetsResultEntry.Type;

export const RemoveTargetsResultEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TargetId: Schema.optionalKey(TargetId),
    ErrorCode: Schema.optionalKey(Schema.String),
    ErrorMessage: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "RemoveTargetsResultEntry" }),
);

export type RemoveTargetsResultEntry = typeof RemoveTargetsResultEntry.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: Arn,
    TagKeys: Schema.Array(TagKey),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const ReplicationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    State: Schema.optionalKey(ReplicationState),
  }).annotate({ identifier: "ReplicationConfig" }),
);

export type ReplicationConfig = typeof ReplicationConfig.Type;

export const EndpointEventBus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventBusArn: NonPartnerEventBusArn,
  }).annotate({ identifier: "EndpointEventBus" }),
);

export type EndpointEventBus = typeof EndpointEventBus.Type;

export const DeadLetterConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(ResourceArn),
  }).annotate({ identifier: "DeadLetterConfig" }),
);

export type DeadLetterConfig = typeof DeadLetterConfig.Type;

export const LogConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    IncludeDetail: Schema.optionalKey(IncludeDetail),
    Level: Schema.optionalKey(Level),
  }).annotate({ identifier: "LogConfig" }),
);

export type LogConfig = typeof LogConfig.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: TagKey,
    Value: TagValue,
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const TransformerPaths = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, TargetInputPath).check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema.isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
        schemaPattern_28,
      ),
    ).annotate({
      identifier: "TransformerPaths",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TransformerPaths = typeof TransformerPaths.Type;

export const PutPartnerEventsRequestEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Time: Schema.optionalKey(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
      Source: Schema.optionalKey(EventSourceName),
      Resources: Schema.optionalKey(Schema.Array(EventResource)),
      DetailType: Schema.optionalKey(Schema.String),
      Detail: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "PutPartnerEventsRequestEntry" }),
);

export type PutPartnerEventsRequestEntry =
  typeof PutPartnerEventsRequestEntry.Type;

export const PutEventsRequestEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Time: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    Source: Schema.optionalKey(Schema.String),
    Resources: Schema.optionalKey(Schema.Array(EventResource)),
    DetailType: Schema.optionalKey(Schema.String),
    Detail: Schema.optionalKey(Schema.String),
    EventBusName: Schema.optionalKey(NonPartnerEventBusNameOrArn),
    TraceHeader: Schema.optionalKey(TraceHeader),
  }).annotate({ identifier: "PutEventsRequestEntry" }),
);

export type PutEventsRequestEntry = typeof PutEventsRequestEntry.Type;

export const PutEventsResultEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventId: Schema.optionalKey(EventId),
    ErrorCode: Schema.optionalKey(Schema.String),
    ErrorMessage: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "PutEventsResultEntry" }),
);

export type PutEventsResultEntry = typeof PutEventsResultEntry.Type;

export const PutPartnerEventsResultEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      EventId: Schema.optionalKey(EventId),
      ErrorCode: Schema.optionalKey(Schema.String),
      ErrorMessage: Schema.optionalKey(Schema.String),
    }).annotate({ identifier: "PutPartnerEventsResultEntry" }),
);

export type PutPartnerEventsResultEntry =
  typeof PutPartnerEventsResultEntry.Type;

export const ConnectionBasicAuthResponseParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Username: Schema.optionalKey(AuthHeaderParameters),
    }).annotate({ identifier: "ConnectionBasicAuthResponseParameters" }),
  );

export type ConnectionBasicAuthResponseParameters =
  typeof ConnectionBasicAuthResponseParameters.Type;

export const ConnectionApiKeyAuthResponseParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApiKeyName: Schema.optionalKey(AuthHeaderParameters),
    }).annotate({ identifier: "ConnectionApiKeyAuthResponseParameters" }),
  );

export type ConnectionApiKeyAuthResponseParameters =
  typeof ConnectionApiKeyAuthResponseParameters.Type;

export const ConnectionOAuthClientResponseParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientID: Schema.optionalKey(AuthHeaderParameters),
    }).annotate({ identifier: "ConnectionOAuthClientResponseParameters" }),
  );

export type ConnectionOAuthClientResponseParameters =
  typeof ConnectionOAuthClientResponseParameters.Type;

export const CreateConnectionBasicAuthRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Username: AuthHeaderParameters,
      Password: AuthHeaderParametersSensitive,
    }).annotate({ identifier: "CreateConnectionBasicAuthRequestParameters" }),
  );

export type CreateConnectionBasicAuthRequestParameters =
  typeof CreateConnectionBasicAuthRequestParameters.Type;

export const CreateConnectionApiKeyAuthRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApiKeyName: AuthHeaderParameters,
      ApiKeyValue: AuthHeaderParametersSensitive,
    }).annotate({ identifier: "CreateConnectionApiKeyAuthRequestParameters" }),
  );

export type CreateConnectionApiKeyAuthRequestParameters =
  typeof CreateConnectionApiKeyAuthRequestParameters.Type;

export const UpdateConnectionBasicAuthRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      Username: Schema.optionalKey(AuthHeaderParameters),
      Password: Schema.optionalKey(AuthHeaderParametersSensitive),
    }).annotate({ identifier: "UpdateConnectionBasicAuthRequestParameters" }),
  );

export type UpdateConnectionBasicAuthRequestParameters =
  typeof UpdateConnectionBasicAuthRequestParameters.Type;

export const UpdateConnectionApiKeyAuthRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ApiKeyName: Schema.optionalKey(AuthHeaderParameters),
      ApiKeyValue: Schema.optionalKey(AuthHeaderParametersSensitive),
    }).annotate({ identifier: "UpdateConnectionApiKeyAuthRequestParameters" }),
  );

export type UpdateConnectionApiKeyAuthRequestParameters =
  typeof UpdateConnectionApiKeyAuthRequestParameters.Type;

export const CreateConnectionOAuthClientRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientID: AuthHeaderParameters,
      ClientSecret: AuthHeaderParametersSensitive,
    }).annotate({ identifier: "CreateConnectionOAuthClientRequestParameters" }),
  );

export type CreateConnectionOAuthClientRequestParameters =
  typeof CreateConnectionOAuthClientRequestParameters.Type;

export const UpdateConnectionOAuthClientRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientID: Schema.optionalKey(AuthHeaderParameters),
      ClientSecret: Schema.optionalKey(AuthHeaderParametersSensitive),
    }).annotate({ identifier: "UpdateConnectionOAuthClientRequestParameters" }),
  );

export type UpdateConnectionOAuthClientRequestParameters =
  typeof UpdateConnectionOAuthClientRequestParameters.Type;

export const ConnectivityResourceConfigurationArn =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceConfigurationArn: ResourceConfigurationArn,
    }).annotate({ identifier: "ConnectivityResourceConfigurationArn" }),
  );

export type ConnectivityResourceConfigurationArn =
  typeof ConnectivityResourceConfigurationArn.Type;

export const DescribeConnectionResourceParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceConfigurationArn: ResourceConfigurationArn,
      ResourceAssociationArn: ResourceAssociationArn,
    }).annotate({ identifier: "DescribeConnectionResourceParameters" }),
  );

export type DescribeConnectionResourceParameters =
  typeof DescribeConnectionResourceParameters.Type;

export const KinesisParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PartitionKeyPath: TargetPartitionKeyPath,
  }).annotate({ identifier: "KinesisParameters" }),
);

export type KinesisParameters = typeof KinesisParameters.Type;

export const BatchParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    JobDefinition: Schema.String,
    JobName: Schema.String,
    ArrayProperties: Schema.optionalKey(BatchArrayProperties),
    RetryStrategy: Schema.optionalKey(BatchRetryStrategy),
  }).annotate({ identifier: "BatchParameters" }),
);

export type BatchParameters = typeof BatchParameters.Type;

export const SqsParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MessageGroupId: Schema.optionalKey(MessageGroupId),
  }).annotate({ identifier: "SqsParameters" }),
);

export type SqsParameters = typeof SqsParameters.Type;

export const RedshiftDataParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    SecretManagerArn: Schema.optionalKey(RedshiftSecretManagerArn),
    Database: Database,
    DbUser: Schema.optionalKey(DbUser),
    Sql: Schema.optionalKey(Sql),
    StatementName: Schema.optionalKey(StatementName),
    WithEvent: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    Sqls: Schema.optionalKey(
      Schema.Array(Sql)
        .annotate({ format: "password" })
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(40).annotate({
            expected: "a value with a length of at most 40",
          }),
        ),
    ),
  }).annotate({ identifier: "RedshiftDataParameters" }),
);

export type RedshiftDataParameters = typeof RedshiftDataParameters.Type;

export const AppSyncParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    GraphQLOperation: Schema.optionalKey(GraphQLOperation),
  }).annotate({ identifier: "AppSyncParameters" }),
);

export type AppSyncParameters = typeof AppSyncParameters.Type;

export const ConnectionHeaderParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.optionalKey(HeaderKey),
    Value: Schema.optionalKey(HeaderValueSensitive),
    IsValueSecret: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "ConnectionHeaderParameter" }),
);

export type ConnectionHeaderParameter = typeof ConnectionHeaderParameter.Type;

export const ConnectionQueryStringParameter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Key: Schema.optionalKey(QueryStringKey),
      Value: Schema.optionalKey(QueryStringValueSensitive),
      IsValueSecret: Schema.optionalKey(
        Schema.Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "ConnectionQueryStringParameter" }),
);

export type ConnectionQueryStringParameter =
  typeof ConnectionQueryStringParameter.Type;

export const Primary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HealthCheck: HealthCheck,
  }).annotate({ identifier: "Primary" }),
);

export type Primary = typeof Primary.Type;

export const Secondary = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Route: Route,
  }).annotate({ identifier: "Secondary" }),
);

export type Secondary = typeof Secondary.Type;

export const RunCommandTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: RunCommandTargetKey,
    Values: Schema.Array(RunCommandTargetValue).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }).annotate({ identifier: "RunCommandTarget" }),
);

export type RunCommandTarget = typeof RunCommandTarget.Type;

export const CapacityProviderStrategyItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      capacityProvider: CapacityProvider,
      weight: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
      base: Schema.optionalKey(
        Schema.Number.annotate({ format: "int32", default: 0 }).check(
          Schema.isInt().annotate({ expected: "an integer" }),
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema.isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
      ),
    }).annotate({ identifier: "CapacityProviderStrategyItem" }),
);

export type CapacityProviderStrategyItem =
  typeof CapacityProviderStrategyItem.Type;

export const PlacementConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(PlacementConstraintType),
    expression: Schema.optionalKey(PlacementConstraintExpression),
  }).annotate({ identifier: "PlacementConstraint" }),
);

export type PlacementConstraint = typeof PlacementConstraint.Type;

export const PlacementStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(PlacementStrategyType),
    field: Schema.optionalKey(PlacementStrategyField),
  }).annotate({ identifier: "PlacementStrategy" }),
);

export type PlacementStrategy = typeof PlacementStrategy.Type;

export const HeaderParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, HeaderValue).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
        schemaPattern_30,
      ),
    ).annotate({
      identifier: "HeaderParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type HeaderParametersMap = typeof HeaderParametersMap.Type;

export const QueryStringParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, QueryStringValue).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
        schemaPattern_31,
      ),
    ).annotate({
      identifier: "QueryStringParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type QueryStringParametersMap = typeof QueryStringParametersMap.Type;

export const SageMakerPipelineParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: SageMakerPipelineParameterName,
    Value: SageMakerPipelineParameterValue,
  }).annotate({ identifier: "SageMakerPipelineParameter" }),
);

export type SageMakerPipelineParameter = typeof SageMakerPipelineParameter.Type;

export const AwsVpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Subnets: Schema.Array(Schema.String),
    SecurityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
    AssignPublicIp: Schema.optionalKey(AssignPublicIp),
  }).annotate({ identifier: "AwsVpcConfiguration" }),
);

export type AwsVpcConfiguration = typeof AwsVpcConfiguration.Type;

export const ListApiDestinationsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ApiDestinations: Schema.optionalKey(Schema.Array(ApiDestination)),
      NextToken: Schema.optionalKey(NextToken),
    }),
);

export type ListApiDestinationsResponse =
  typeof ListApiDestinationsResponse.Type;

export const ListReplaysResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Replays: Schema.optionalKey(Schema.Array(Replay)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListReplaysResponse = typeof ListReplaysResponse.Type;

export const ListArchivesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Archives: Schema.optionalKey(Schema.Array(Archive)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListArchivesResponse = typeof ListArchivesResponse.Type;

export const ListConnectionsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Connections: Schema.optionalKey(Schema.Array(Connection)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListConnectionsResponse = typeof ListConnectionsResponse.Type;

export const ListEventBusesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventBuses: Schema.optionalKey(Schema.Array(EventBus)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListEventBusesResponse = typeof ListEventBusesResponse.Type;

export const ListEventSourcesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventSources: Schema.optionalKey(Schema.Array(EventSource)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListEventSourcesResponse = typeof ListEventSourcesResponse.Type;

export const ListPartnerEventSourceAccountsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PartnerEventSourceAccounts: Schema.optionalKey(
        Schema.Array(PartnerEventSourceAccount),
      ),
      NextToken: Schema.optionalKey(NextToken),
    }),
  );

export type ListPartnerEventSourceAccountsResponse =
  typeof ListPartnerEventSourceAccountsResponse.Type;

export const ListRulesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Rules: Schema.optionalKey(Schema.Array(Rule)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListRulesResponse = typeof ListRulesResponse.Type;

export const DescribeReplayResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReplayName: Schema.optionalKey(ReplayName),
    ReplayArn: Schema.optionalKey(ReplayArn),
    Description: Schema.optionalKey(ReplayDescription),
    State: Schema.optionalKey(ReplayState),
    StateReason: Schema.optionalKey(ReplayStateReason),
    EventSourceArn: Schema.optionalKey(ArchiveArn),
    Destination: Schema.optionalKey(ReplayDestination),
    EventStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EventEndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    EventLastReplayedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ReplayStartTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ReplayEndTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type DescribeReplayResponse = typeof DescribeReplayResponse.Type;

export const StartReplayRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ReplayName: ReplayName,
    Description: Schema.optionalKey(ReplayDescription),
    EventSourceArn: ArchiveArn,
    EventStartTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    EventEndTime: Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
    Destination: ReplayDestination,
  }),
);

export type StartReplayRequest = typeof StartReplayRequest.Type;

export const PutTargetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FailedEntryCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    FailedEntries: Schema.optionalKey(Schema.Array(PutTargetsResultEntry)),
  }),
);

export type PutTargetsResponse = typeof PutTargetsResponse.Type;

export const RemoveTargetsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FailedEntryCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    FailedEntries: Schema.optionalKey(Schema.Array(RemoveTargetsResultEntry)),
  }),
);

export type RemoveTargetsResponse = typeof RemoveTargetsResponse.Type;

export const CreateEventBusResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    EventBusArn: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(EventBusDescription),
    KmsKeyIdentifier: Schema.optionalKey(KmsKeyIdentifier),
    DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
    LogConfig: Schema.optionalKey(LogConfig),
  }),
);

export type CreateEventBusResponse = typeof CreateEventBusResponse.Type;

export const DescribeEventBusResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    Arn: Schema.optionalKey(Schema.String),
    Description: Schema.optionalKey(EventBusDescription),
    KmsKeyIdentifier: Schema.optionalKey(KmsKeyIdentifier),
    DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
    Policy: Schema.optionalKey(Schema.String),
    LogConfig: Schema.optionalKey(LogConfig),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ManagedBy: Schema.optionalKey(ManagedBy),
  }),
);

export type DescribeEventBusResponse = typeof DescribeEventBusResponse.Type;

export const UpdateEventBusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(EventBusName),
    KmsKeyIdentifier: Schema.optionalKey(KmsKeyIdentifier),
    Description: Schema.optionalKey(EventBusDescription),
    DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
    LogConfig: Schema.optionalKey(LogConfig),
  }),
);

export type UpdateEventBusRequest = typeof UpdateEventBusRequest.Type;

export const UpdateEventBusResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(Schema.String),
    Name: Schema.optionalKey(EventBusName),
    KmsKeyIdentifier: Schema.optionalKey(KmsKeyIdentifier),
    Description: Schema.optionalKey(EventBusDescription),
    DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
    LogConfig: Schema.optionalKey(LogConfig),
  }),
);

export type UpdateEventBusResponse = typeof UpdateEventBusResponse.Type;

export const CreateEventBusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: EventBusName,
    EventSourceName: Schema.optionalKey(EventSourceName),
    Description: Schema.optionalKey(EventBusDescription),
    KmsKeyIdentifier: Schema.optionalKey(KmsKeyIdentifier),
    DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
    LogConfig: Schema.optionalKey(LogConfig),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }),
);

export type CreateEventBusRequest = typeof CreateEventBusRequest.Type;

export const ListTagsForResourceResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Tags: Schema.optionalKey(Schema.Array(Tag)),
    }),
);

export type ListTagsForResourceResponse =
  typeof ListTagsForResourceResponse.Type;

export const PutRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: RuleName,
    ScheduleExpression: Schema.optionalKey(ScheduleExpression),
    EventPattern: Schema.optionalKey(EventPattern),
    State: Schema.optionalKey(RuleState),
    Description: Schema.optionalKey(RuleDescription),
    RoleArn: Schema.optionalKey(RoleArn),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
    EventBusName: Schema.optionalKey(EventBusNameOrArn),
  }),
);

export type PutRuleRequest = typeof PutRuleRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceARN: Arn,
    Tags: Schema.Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const InputTransformer = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InputPathsMap: Schema.optionalKey(TransformerPaths),
    InputTemplate: TransformerInput,
  }).annotate({ identifier: "InputTransformer" }),
);

export type InputTransformer = typeof InputTransformer.Type;

export const PutPartnerEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Entries: Schema.Array(PutPartnerEventsRequestEntry).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
  }),
);

export type PutPartnerEventsRequest = typeof PutPartnerEventsRequest.Type;

export const PutEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Entries: Schema.Array(PutEventsRequestEntry).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
    EndpointId: Schema.optionalKey(EndpointId),
  }),
);

export type PutEventsRequest = typeof PutEventsRequest.Type;

export const PutEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FailedEntryCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Entries: Schema.optionalKey(Schema.Array(PutEventsResultEntry)),
  }),
);

export type PutEventsResponse = typeof PutEventsResponse.Type;

export const PutPartnerEventsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FailedEntryCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32", default: 0 }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
      ),
    ),
    Entries: Schema.optionalKey(Schema.Array(PutPartnerEventsResultEntry)),
  }),
);

export type PutPartnerEventsResponse = typeof PutPartnerEventsResponse.Type;

export const ConnectivityResourceParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ResourceParameters: ConnectivityResourceConfigurationArn,
    }).annotate({ identifier: "ConnectivityResourceParameters" }),
);

export type ConnectivityResourceParameters =
  typeof ConnectivityResourceParameters.Type;

export const DescribeConnectionConnectivityParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ResourceParameters: DescribeConnectionResourceParameters,
    }).annotate({ identifier: "DescribeConnectionConnectivityParameters" }),
  );

export type DescribeConnectionConnectivityParameters =
  typeof DescribeConnectionConnectivityParameters.Type;

export const ConnectionHttpParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HeaderParameters: Schema.optionalKey(
      Schema.Array(ConnectionHeaderParameter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    QueryStringParameters: Schema.optionalKey(
      Schema.Array(ConnectionQueryStringParameter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    BodyParameters: Schema.optionalKey(
      Schema.Array(ConnectionBodyParameter).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
  }).annotate({ identifier: "ConnectionHttpParameters" }),
);

export type ConnectionHttpParameters = typeof ConnectionHttpParameters.Type;

export const FailoverConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Primary: Primary,
    Secondary: Secondary,
  }).annotate({ identifier: "FailoverConfig" }),
);

export type FailoverConfig = typeof FailoverConfig.Type;

export const RunCommandParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RunCommandTargets: Schema.Array(RunCommandTarget).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(5).annotate({
        expected: "a value with a length of at most 5",
      }),
    ),
  }).annotate({ identifier: "RunCommandParameters" }),
);

export type RunCommandParameters = typeof RunCommandParameters.Type;

export const HttpParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PathParameterValues: Schema.optionalKey(Schema.Array(PathParameter)),
    HeaderParameters: Schema.optionalKey(HeaderParametersMap),
    QueryStringParameters: Schema.optionalKey(QueryStringParametersMap),
  }).annotate({ identifier: "HttpParameters" }),
);

export type HttpParameters = typeof HttpParameters.Type;

export const SageMakerPipelineParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PipelineParameterList: Schema.optionalKey(
        Schema.Array(SageMakerPipelineParameter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(200).annotate({
            expected: "a value with a length of at most 200",
          }),
        ),
      ),
    }).annotate({ identifier: "SageMakerPipelineParameters" }),
);

export type SageMakerPipelineParameters =
  typeof SageMakerPipelineParameters.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    awsvpcConfiguration: Schema.optionalKey(AwsVpcConfiguration),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = typeof NetworkConfiguration.Type;

export const CreateConnectionOAuthRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientParameters: CreateConnectionOAuthClientRequestParameters,
      AuthorizationEndpoint: HttpsEndpoint,
      HttpMethod: ConnectionOAuthHttpMethod,
      OAuthHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
    }).annotate({ identifier: "CreateConnectionOAuthRequestParameters" }),
  );

export type CreateConnectionOAuthRequestParameters =
  typeof CreateConnectionOAuthRequestParameters.Type;

export const ConnectionOAuthResponseParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientParameters: Schema.optionalKey(
        ConnectionOAuthClientResponseParameters,
      ),
      AuthorizationEndpoint: Schema.optionalKey(HttpsEndpoint),
      HttpMethod: Schema.optionalKey(ConnectionOAuthHttpMethod),
      OAuthHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
    }).annotate({ identifier: "ConnectionOAuthResponseParameters" }),
  );

export type ConnectionOAuthResponseParameters =
  typeof ConnectionOAuthResponseParameters.Type;

export const UpdateConnectionOAuthRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      ClientParameters: Schema.optionalKey(
        UpdateConnectionOAuthClientRequestParameters,
      ),
      AuthorizationEndpoint: Schema.optionalKey(HttpsEndpoint),
      HttpMethod: Schema.optionalKey(ConnectionOAuthHttpMethod),
      OAuthHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
    }).annotate({ identifier: "UpdateConnectionOAuthRequestParameters" }),
  );

export type UpdateConnectionOAuthRequestParameters =
  typeof UpdateConnectionOAuthRequestParameters.Type;

export const RoutingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FailoverConfig: FailoverConfig,
  }).annotate({ identifier: "RoutingConfig" }),
);

export type RoutingConfig = typeof RoutingConfig.Type;

export const EcsParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TaskDefinitionArn: Arn,
    TaskCount: Schema.optionalKey(
      Schema.Number.annotate({ format: "int32" }).check(
        Schema.isInt().annotate({ expected: "an integer" }),
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ),
    LaunchType: Schema.optionalKey(LaunchType),
    NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
    PlatformVersion: Schema.optionalKey(Schema.String),
    Group: Schema.optionalKey(Schema.String),
    CapacityProviderStrategy: Schema.optionalKey(
      Schema.Array(CapacityProviderStrategyItem).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(6).annotate({
          expected: "a value with a length of at most 6",
        }),
      ),
    ),
    EnableECSManagedTags: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    EnableExecuteCommand: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    PlacementConstraints: Schema.optionalKey(
      Schema.Array(PlacementConstraint).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
    ),
    PlacementStrategy: Schema.optionalKey(
      Schema.Array(PlacementStrategy).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
    ),
    PropagateTags: Schema.optionalKey(PropagateTags),
    ReferenceId: Schema.optionalKey(ReferenceId),
    Tags: Schema.optionalKey(Schema.Array(Tag)),
  }).annotate({ identifier: "EcsParameters" }),
);

export type EcsParameters = typeof EcsParameters.Type;

export const CreateConnectionAuthRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BasicAuthParameters: Schema.optionalKey(
        CreateConnectionBasicAuthRequestParameters,
      ),
      OAuthParameters: Schema.optionalKey(
        CreateConnectionOAuthRequestParameters,
      ),
      ApiKeyAuthParameters: Schema.optionalKey(
        CreateConnectionApiKeyAuthRequestParameters,
      ),
      InvocationHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
      ConnectivityParameters: Schema.optionalKey(
        ConnectivityResourceParameters,
      ),
    }).annotate({ identifier: "CreateConnectionAuthRequestParameters" }),
  );

export type CreateConnectionAuthRequestParameters =
  typeof CreateConnectionAuthRequestParameters.Type;

export const ConnectionAuthResponseParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BasicAuthParameters: Schema.optionalKey(
        ConnectionBasicAuthResponseParameters,
      ),
      OAuthParameters: Schema.optionalKey(ConnectionOAuthResponseParameters),
      ApiKeyAuthParameters: Schema.optionalKey(
        ConnectionApiKeyAuthResponseParameters,
      ),
      InvocationHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
      ConnectivityParameters: Schema.optionalKey(
        DescribeConnectionConnectivityParameters,
      ),
    }).annotate({ identifier: "ConnectionAuthResponseParameters" }),
  );

export type ConnectionAuthResponseParameters =
  typeof ConnectionAuthResponseParameters.Type;

export const UpdateConnectionAuthRequestParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BasicAuthParameters: Schema.optionalKey(
        UpdateConnectionBasicAuthRequestParameters,
      ),
      OAuthParameters: Schema.optionalKey(
        UpdateConnectionOAuthRequestParameters,
      ),
      ApiKeyAuthParameters: Schema.optionalKey(
        UpdateConnectionApiKeyAuthRequestParameters,
      ),
      InvocationHttpParameters: Schema.optionalKey(ConnectionHttpParameters),
      ConnectivityParameters: Schema.optionalKey(
        ConnectivityResourceParameters,
      ),
    }).annotate({ identifier: "UpdateConnectionAuthRequestParameters" }),
  );

export type UpdateConnectionAuthRequestParameters =
  typeof UpdateConnectionAuthRequestParameters.Type;

export const CreateEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: EndpointName,
    Description: Schema.optionalKey(EndpointDescription),
    RoutingConfig: RoutingConfig,
    ReplicationConfig: Schema.optionalKey(ReplicationConfig),
    EventBuses: Schema.Array(EndpointEventBus).check(
      Schema.isMinLength(2).annotate({
        expected: "a value with a length of at least 2",
      }),
      Schema.isMaxLength(2).annotate({
        expected: "a value with a length of at most 2",
      }),
    ),
    RoleArn: Schema.optionalKey(IamRoleArn),
  }),
);

export type CreateEndpointRequest = typeof CreateEndpointRequest.Type;

export const CreateEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(EndpointName),
    Arn: Schema.optionalKey(EndpointArn),
    RoutingConfig: Schema.optionalKey(RoutingConfig),
    ReplicationConfig: Schema.optionalKey(ReplicationConfig),
    EventBuses: Schema.optionalKey(
      Schema.Array(EndpointEventBus).check(
        Schema.isMinLength(2).annotate({
          expected: "a value with a length of at least 2",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    ),
    RoleArn: Schema.optionalKey(IamRoleArn),
    State: Schema.optionalKey(EndpointState),
  }),
);

export type CreateEndpointResponse = typeof CreateEndpointResponse.Type;

export const DescribeEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(EndpointName),
    Description: Schema.optionalKey(EndpointDescription),
    Arn: Schema.optionalKey(EndpointArn),
    RoutingConfig: Schema.optionalKey(RoutingConfig),
    ReplicationConfig: Schema.optionalKey(ReplicationConfig),
    EventBuses: Schema.optionalKey(
      Schema.Array(EndpointEventBus).check(
        Schema.isMinLength(2).annotate({
          expected: "a value with a length of at least 2",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    ),
    RoleArn: Schema.optionalKey(IamRoleArn),
    EndpointId: Schema.optionalKey(EndpointId),
    EndpointUrl: Schema.optionalKey(EndpointUrl),
    State: Schema.optionalKey(EndpointState),
    StateReason: Schema.optionalKey(EndpointStateReason),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type DescribeEndpointResponse = typeof DescribeEndpointResponse.Type;

export const UpdateEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: EndpointName,
    Description: Schema.optionalKey(EndpointDescription),
    RoutingConfig: Schema.optionalKey(RoutingConfig),
    ReplicationConfig: Schema.optionalKey(ReplicationConfig),
    EventBuses: Schema.optionalKey(
      Schema.Array(EndpointEventBus).check(
        Schema.isMinLength(2).annotate({
          expected: "a value with a length of at least 2",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    ),
    RoleArn: Schema.optionalKey(IamRoleArn),
  }),
);

export type UpdateEndpointRequest = typeof UpdateEndpointRequest.Type;

export const UpdateEndpointResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(EndpointName),
    Arn: Schema.optionalKey(EndpointArn),
    RoutingConfig: Schema.optionalKey(RoutingConfig),
    ReplicationConfig: Schema.optionalKey(ReplicationConfig),
    EventBuses: Schema.optionalKey(
      Schema.Array(EndpointEventBus).check(
        Schema.isMinLength(2).annotate({
          expected: "a value with a length of at least 2",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    ),
    RoleArn: Schema.optionalKey(IamRoleArn),
    EndpointId: Schema.optionalKey(EndpointId),
    EndpointUrl: Schema.optionalKey(EndpointUrl),
    State: Schema.optionalKey(EndpointState),
  }),
);

export type UpdateEndpointResponse = typeof UpdateEndpointResponse.Type;

export const Endpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(EndpointName),
    Description: Schema.optionalKey(EndpointDescription),
    Arn: Schema.optionalKey(EndpointArn),
    RoutingConfig: Schema.optionalKey(RoutingConfig),
    ReplicationConfig: Schema.optionalKey(ReplicationConfig),
    EventBuses: Schema.optionalKey(
      Schema.Array(EndpointEventBus).check(
        Schema.isMinLength(2).annotate({
          expected: "a value with a length of at least 2",
        }),
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    ),
    RoleArn: Schema.optionalKey(IamRoleArn),
    EndpointId: Schema.optionalKey(EndpointId),
    EndpointUrl: Schema.optionalKey(EndpointUrl),
    State: Schema.optionalKey(EndpointState),
    StateReason: Schema.optionalKey(EndpointStateReason),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "Endpoint" }),
);

export type Endpoint = typeof Endpoint.Type;

export const Target = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Id: TargetId,
    Arn: TargetArn,
    RoleArn: Schema.optionalKey(RoleArn),
    Input: Schema.optionalKey(TargetInput),
    InputPath: Schema.optionalKey(TargetInputPath),
    InputTransformer: Schema.optionalKey(InputTransformer),
    KinesisParameters: Schema.optionalKey(KinesisParameters),
    RunCommandParameters: Schema.optionalKey(RunCommandParameters),
    EcsParameters: Schema.optionalKey(EcsParameters),
    BatchParameters: Schema.optionalKey(BatchParameters),
    SqsParameters: Schema.optionalKey(SqsParameters),
    HttpParameters: Schema.optionalKey(HttpParameters),
    RedshiftDataParameters: Schema.optionalKey(RedshiftDataParameters),
    SageMakerPipelineParameters: Schema.optionalKey(
      SageMakerPipelineParameters,
    ),
    DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
    RetryPolicy: Schema.optionalKey(RetryPolicy),
    AppSyncParameters: Schema.optionalKey(AppSyncParameters),
  }).annotate({ identifier: "Target" }),
);

export type Target = typeof Target.Type;

export const CreateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: ConnectionName,
    Description: Schema.optionalKey(ConnectionDescription),
    AuthorizationType: ConnectionAuthorizationType,
    AuthParameters: CreateConnectionAuthRequestParameters,
    InvocationConnectivityParameters: Schema.optionalKey(
      ConnectivityResourceParameters,
    ),
    KmsKeyIdentifier: Schema.optionalKey(KmsKeyIdentifier),
  }),
);

export type CreateConnectionRequest = typeof CreateConnectionRequest.Type;

export const DescribeConnectionResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ConnectionArn: Schema.optionalKey(ConnectionArn),
    Name: Schema.optionalKey(ConnectionName),
    Description: Schema.optionalKey(ConnectionDescription),
    InvocationConnectivityParameters: Schema.optionalKey(
      DescribeConnectionConnectivityParameters,
    ),
    ConnectionState: Schema.optionalKey(ConnectionState),
    StateReason: Schema.optionalKey(ConnectionStateReason),
    AuthorizationType: Schema.optionalKey(ConnectionAuthorizationType),
    SecretArn: Schema.optionalKey(SecretsManagerSecretArn),
    KmsKeyIdentifier: Schema.optionalKey(KmsKeyIdentifier),
    AuthParameters: Schema.optionalKey(ConnectionAuthResponseParameters),
    CreationTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastModifiedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    LastAuthorizedTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }),
);

export type DescribeConnectionResponse = typeof DescribeConnectionResponse.Type;

export const UpdateConnectionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: ConnectionName,
    Description: Schema.optionalKey(ConnectionDescription),
    AuthorizationType: Schema.optionalKey(ConnectionAuthorizationType),
    AuthParameters: Schema.optionalKey(UpdateConnectionAuthRequestParameters),
    InvocationConnectivityParameters: Schema.optionalKey(
      ConnectivityResourceParameters,
    ),
    KmsKeyIdentifier: Schema.optionalKey(KmsKeyIdentifier),
  }),
);

export type UpdateConnectionRequest = typeof UpdateConnectionRequest.Type;

export const ListEndpointsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Endpoints: Schema.optionalKey(Schema.Array(Endpoint)),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListEndpointsResponse = typeof ListEndpointsResponse.Type;

export const ListTargetsByRuleResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Targets: Schema.optionalKey(
      Schema.Array(Target).check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
    ),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListTargetsByRuleResponse = typeof ListTargetsByRuleResponse.Type;

export const PutTargetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Rule: RuleName,
    EventBusName: Schema.optionalKey(EventBusNameOrArn),
    Targets: Schema.Array(Target).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  }),
);

export type PutTargetsRequest = typeof PutTargetsRequest.Type;
