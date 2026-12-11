// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[-A-Za-z0-9+/=]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}::[A-Za-z0-9]{2,64}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[A-Za-z0-9-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^arn:.+:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^arn:aws.*:.+:.*:.*:.+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[-A-Za-z_]+$", "u")),
);

export const RequestToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern.annotate({ identifier: "RequestToken" }),
  ),
);

export type RequestToken = typeof RequestToken.Type;

export const ErrorMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_2.annotate({ identifier: "ErrorMessage" }),
  ),
);

export type ErrorMessage = typeof ErrorMessage.Type;

export const TypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(10).annotate({
      expected: "a string with at least 10 code points",
    }),
    Schema.isMaxCodePoints(196).annotate({
      expected: "a string with at most 196 code points",
    }),
    schemaPattern_3.annotate({ identifier: "TypeName" }),
  ),
);

export type TypeName = typeof TypeName.Type;

export const TypeVersionId = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_4.annotate({ identifier: "TypeVersionId" }),
  ),
);

export type TypeVersionId = typeof TypeVersionId.Type;

export const RoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(20).annotate({
      expected: "a string with at least 20 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_5.annotate({ identifier: "RoleArn" }),
  ),
);

export type RoleArn = typeof RoleArn.Type;

export const ClientToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern.annotate({ identifier: "ClientToken" }),
  ),
);

export type ClientToken = typeof ClientToken.Type;

export const Properties = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(262144).annotate({
      expected: "a string with at most 262144 code points",
    }),
    schemaPattern_6.annotate({ identifier: "Properties" }),
  ),
);

export type Properties = typeof Properties.Type;

export const Identifier = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
    schemaPattern_2.annotate({ identifier: "Identifier" }),
  ),
);

export type Identifier = typeof Identifier.Type;

export const NextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern.annotate({ identifier: "NextToken" }),
  ),
);

export type NextToken = typeof NextToken.Type;

export const HandlerNextToken = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(4096).annotate({
      expected: "a string with at most 4096 code points",
    }),
    schemaPattern_2.annotate({ identifier: "HandlerNextToken" }),
  ),
);

export type HandlerNextToken = typeof HandlerNextToken.Type;

export const PatchDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ format: "password" }).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(262144).annotate({
      expected: "a string with at most 262144 code points",
    }),
    schemaPattern_6.annotate({ identifier: "PatchDocument" }),
  ),
);

export type PatchDocument = typeof PatchDocument.Type;

export const Operation = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("CREATE"),
    Schema.Literal("DELETE"),
    Schema.Literal("UPDATE"),
  ]).annotate({ identifier: "Operation" }),
);

export type Operation = typeof Operation.Type;

export const OperationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("PENDING"),
    Schema.Literal("IN_PROGRESS"),
    Schema.Literal("SUCCESS"),
    Schema.Literal("FAILED"),
    Schema.Literal("CANCEL_IN_PROGRESS"),
    Schema.Literal("CANCEL_COMPLETE"),
  ]).annotate({ identifier: "OperationStatus" }),
);

export type OperationStatus = typeof OperationStatus.Type;

export const StatusMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_6.annotate({ identifier: "StatusMessage" }),
  ),
);

export type StatusMessage = typeof StatusMessage.Type;

export const HandlerErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union([
    Schema.Literal("NotUpdatable"),
    Schema.Literal("InvalidRequest"),
    Schema.Literal("AccessDenied"),
    Schema.Literal("UnauthorizedTaggingOperation"),
    Schema.Literal("InvalidCredentials"),
    Schema.Literal("AlreadyExists"),
    Schema.Literal("NotFound"),
    Schema.Literal("ResourceConflict"),
    Schema.Literal("Throttling"),
    Schema.Literal("ServiceLimitExceeded"),
    Schema.Literal("NotStabilized"),
    Schema.Literal("GeneralServiceException"),
    Schema.Literal("ServiceInternalError"),
    Schema.Literal("ServiceTimeout"),
    Schema.Literal("NetworkFailure"),
    Schema.Literal("InternalFailure"),
  ]).annotate({ identifier: "HandlerErrorCode" }),
);

export type HandlerErrorCode = typeof HandlerErrorCode.Type;

export const HookTypeArn = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
    schemaPattern_7.annotate({ identifier: "HookTypeArn" }),
  ),
);

export type HookTypeArn = typeof HookTypeArn.Type;

export const HookInvocationPoint = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_8.annotate({ identifier: "HookInvocationPoint" }),
  ),
);

export type HookInvocationPoint = typeof HookInvocationPoint.Type;

export const HookStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_8.annotate({ identifier: "HookStatus" }),
  ),
);

export type HookStatus = typeof HookStatus.Type;

export const HookFailureMode = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
    schemaPattern_8.annotate({ identifier: "HookFailureMode" }),
  ),
);

export type HookFailureMode = typeof HookFailureMode.Type;

export const CancelResourceRequestInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    RequestToken: RequestToken,
  }),
);

export type CancelResourceRequestInput = typeof CancelResourceRequestInput.Type;

export const GetResourceRequestStatusInput = CancelResourceRequestInput;

export type GetResourceRequestStatusInput =
  typeof GetResourceRequestStatusInput.Type;

export const RequestTokenNotFoundException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Message: Schema.optionalKey(ErrorMessage),
    }),
);

export type RequestTokenNotFoundException =
  typeof RequestTokenNotFoundException.Type;

export const ConcurrentModificationException = RequestTokenNotFoundException;

export type ConcurrentModificationException =
  typeof ConcurrentModificationException.Type;

export const AlreadyExistsException = RequestTokenNotFoundException;

export type AlreadyExistsException = typeof AlreadyExistsException.Type;

export const GeneralServiceException = RequestTokenNotFoundException;

export type GeneralServiceException = typeof GeneralServiceException.Type;

export const InvalidRequestException = RequestTokenNotFoundException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const NotStabilizedException = RequestTokenNotFoundException;

export type NotStabilizedException = typeof NotStabilizedException.Type;

export const NotUpdatableException = RequestTokenNotFoundException;

export type NotUpdatableException = typeof NotUpdatableException.Type;

export const PrivateTypeException = RequestTokenNotFoundException;

export type PrivateTypeException = typeof PrivateTypeException.Type;

export const ServiceLimitExceededException = RequestTokenNotFoundException;

export type ServiceLimitExceededException =
  typeof ServiceLimitExceededException.Type;

export const InvalidCredentialsException = RequestTokenNotFoundException;

export type InvalidCredentialsException =
  typeof InvalidCredentialsException.Type;

export const ResourceNotFoundException = RequestTokenNotFoundException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const TypeNotFoundException = RequestTokenNotFoundException;

export type TypeNotFoundException = typeof TypeNotFoundException.Type;

export const UnsupportedActionException = RequestTokenNotFoundException;

export type UnsupportedActionException = typeof UnsupportedActionException.Type;

export const ClientTokenConflictException = RequestTokenNotFoundException;

export type ClientTokenConflictException =
  typeof ClientTokenConflictException.Type;

export const ConcurrentOperationException = RequestTokenNotFoundException;

export type ConcurrentOperationException =
  typeof ConcurrentOperationException.Type;

export const ResourceConflictException = RequestTokenNotFoundException;

export type ResourceConflictException = typeof ResourceConflictException.Type;

export const ThrottlingException = RequestTokenNotFoundException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const HandlerFailureException = RequestTokenNotFoundException;

export type HandlerFailureException = typeof HandlerFailureException.Type;

export const HandlerInternalFailureException = RequestTokenNotFoundException;

export type HandlerInternalFailureException =
  typeof HandlerInternalFailureException.Type;

export const NetworkFailureException = RequestTokenNotFoundException;

export type NetworkFailureException = typeof NetworkFailureException.Type;

export const ServiceInternalErrorException = RequestTokenNotFoundException;

export type ServiceInternalErrorException =
  typeof ServiceInternalErrorException.Type;

export const CreateResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TypeName: TypeName,
    TypeVersionId: Schema.optionalKey(TypeVersionId),
    RoleArn: Schema.optionalKey(RoleArn),
    ClientToken: Schema.optionalKey(ClientToken),
    DesiredState: Properties,
  }),
);

export type CreateResourceInput = typeof CreateResourceInput.Type;

export const DeleteResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TypeName: TypeName,
    TypeVersionId: Schema.optionalKey(TypeVersionId),
    RoleArn: Schema.optionalKey(RoleArn),
    ClientToken: Schema.optionalKey(ClientToken),
    Identifier: Identifier,
  }),
);

export type DeleteResourceInput = typeof DeleteResourceInput.Type;

export const GetResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TypeName: TypeName,
    TypeVersionId: Schema.optionalKey(TypeVersionId),
    RoleArn: Schema.optionalKey(RoleArn),
    Identifier: Identifier,
  }),
);

export type GetResourceInput = typeof GetResourceInput.Type;

export const ResourceDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Identifier: Schema.optionalKey(Identifier),
    Properties: Schema.optionalKey(Properties),
  }).annotate({ identifier: "ResourceDescription" }),
);

export type ResourceDescription = typeof ResourceDescription.Type;

export const ListResourcesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TypeName: TypeName,
    TypeVersionId: Schema.optionalKey(TypeVersionId),
    RoleArn: Schema.optionalKey(RoleArn),
    NextToken: Schema.optionalKey(HandlerNextToken),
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
    ResourceModel: Schema.optionalKey(Properties),
  }),
);

export type ListResourcesInput = typeof ListResourcesInput.Type;

export const UpdateResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TypeName: TypeName,
    TypeVersionId: Schema.optionalKey(TypeVersionId),
    RoleArn: Schema.optionalKey(RoleArn),
    ClientToken: Schema.optionalKey(ClientToken),
    Identifier: Identifier,
    PatchDocument: PatchDocument,
  }),
);

export type UpdateResourceInput = typeof UpdateResourceInput.Type;

export const ResourceRequestStatusFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Operations: Schema.optionalKey(Schema.Array(Operation)),
      OperationStatuses: Schema.optionalKey(Schema.Array(OperationStatus)),
    }).annotate({ identifier: "ResourceRequestStatusFilter" }),
);

export type ResourceRequestStatusFilter =
  typeof ResourceRequestStatusFilter.Type;

export const ProgressEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TypeName: Schema.optionalKey(TypeName),
    Identifier: Schema.optionalKey(Identifier),
    RequestToken: Schema.optionalKey(RequestToken),
    HooksRequestToken: Schema.optionalKey(RequestToken),
    Operation: Schema.optionalKey(Operation),
    OperationStatus: Schema.optionalKey(OperationStatus),
    EventTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    ResourceModel: Schema.optionalKey(Properties),
    StatusMessage: Schema.optionalKey(StatusMessage),
    ErrorCode: Schema.optionalKey(HandlerErrorCode),
    RetryAfter: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ProgressEvent" }),
);

export type ProgressEvent = typeof ProgressEvent.Type;

export const HookProgressEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    HookTypeName: Schema.optionalKey(TypeName),
    HookTypeVersionId: Schema.optionalKey(TypeVersionId),
    HookTypeArn: Schema.optionalKey(HookTypeArn),
    InvocationPoint: Schema.optionalKey(HookInvocationPoint),
    HookStatus: Schema.optionalKey(HookStatus),
    HookEventTime: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
    HookStatusMessage: Schema.optionalKey(StatusMessage),
    FailureMode: Schema.optionalKey(HookFailureMode),
  }).annotate({ identifier: "HookProgressEvent" }),
);

export type HookProgressEvent = typeof HookProgressEvent.Type;

export const GetResourceOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TypeName: Schema.optionalKey(TypeName),
    ResourceDescription: Schema.optionalKey(ResourceDescription),
  }),
);

export type GetResourceOutput = typeof GetResourceOutput.Type;

export const ListResourcesOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    TypeName: Schema.optionalKey(TypeName),
    ResourceDescriptions: Schema.optionalKey(Schema.Array(ResourceDescription)),
    NextToken: Schema.optionalKey(HandlerNextToken),
  }),
);

export type ListResourcesOutput = typeof ListResourcesOutput.Type;

export const ListResourceRequestsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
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
    NextToken: Schema.optionalKey(NextToken),
    ResourceRequestStatusFilter: Schema.optionalKey(
      ResourceRequestStatusFilter,
    ),
  }),
);

export type ListResourceRequestsInput = typeof ListResourceRequestsInput.Type;

export const CancelResourceRequestOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ProgressEvent: Schema.optionalKey(ProgressEvent),
    }),
);

export type CancelResourceRequestOutput =
  typeof CancelResourceRequestOutput.Type;

export const CreateResourceOutput = CancelResourceRequestOutput;

export type CreateResourceOutput = typeof CreateResourceOutput.Type;

export const DeleteResourceOutput = CancelResourceRequestOutput;

export type DeleteResourceOutput = typeof DeleteResourceOutput.Type;

export const ListResourceRequestsOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ResourceRequestStatusSummaries: Schema.optionalKey(
      Schema.Array(ProgressEvent),
    ),
    NextToken: Schema.optionalKey(NextToken),
  }),
);

export type ListResourceRequestsOutput = typeof ListResourceRequestsOutput.Type;

export const UpdateResourceOutput = CancelResourceRequestOutput;

export type UpdateResourceOutput = typeof UpdateResourceOutput.Type;

export const GetResourceRequestStatusOutput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      ProgressEvent: Schema.optionalKey(ProgressEvent),
      HooksProgressEvent: Schema.optionalKey(Schema.Array(HookProgressEvent)),
    }),
);

export type GetResourceRequestStatusOutput =
  typeof GetResourceRequestStatusOutput.Type;
