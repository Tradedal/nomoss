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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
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
  Schema_isPattern(new globalThis.RegExp("^[A-Z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^A[A-Z0-9]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+(\\.)?[0-9]{0,2}$", "u")),
);

export const AcceptQualificationRequestRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      QualificationRequestId: Schema_String,
      IntegerValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
  );

export type AcceptQualificationRequestRequest =
  typeof AcceptQualificationRequestRequest.Type;

export const RequestError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(Schema_String),
    TurkErrorCode: Schema_optionalKey(Schema_String),
  }),
);

export type RequestError = typeof RequestError.Type;

export const ServiceFault = RequestError;

export type ServiceFault = typeof ServiceFault.Type;

export const GetAccountBalanceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type GetAccountBalanceRequest = typeof GetAccountBalanceRequest.Type;

export const GetFileUploadURLResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FileUploadURL: Schema_optionalKey(Schema_String),
  }),
);

export type GetFileUploadURLResponse = typeof GetFileUploadURLResponse.Type;

export const RejectQualificationRequestRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      QualificationRequestId: Schema_String,
      Reason: Schema_optionalKey(Schema_String),
    }),
  );

export type RejectQualificationRequestRequest =
  typeof RejectQualificationRequestRequest.Type;

export const EntityId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern.annotate({ identifier: "EntityId" }),
  ),
);

export type EntityId = typeof EntityId.Type;

export const CustomerId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_2.annotate({ identifier: "CustomerId" }),
  ),
);

export type CustomerId = typeof CustomerId.Type;

export const IdempotencyToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "IdempotencyToken" }),
  ),
);

export type IdempotencyToken = typeof IdempotencyToken.Type;

export const CurrencyAmount = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_3.annotate({ identifier: "CurrencyAmount" }),
  ),
);

export type CurrencyAmount = typeof CurrencyAmount.Type;

export const HITLayoutParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "HITLayoutParameter" }),
);

export type HITLayoutParameter = typeof HITLayoutParameter.Type;

export const QualificationTypeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Active"), Schema_Literal("Inactive")]).annotate(
    { identifier: "QualificationTypeStatus" },
  ),
);

export type QualificationTypeStatus = typeof QualificationTypeStatus.Type;

export const PaginationToken = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(255).annotate({ identifier: "PaginationToken" }),
  ),
);

export type PaginationToken = typeof PaginationToken.Type;

export const AssignmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Submitted"),
    Schema_Literal("Approved"),
    Schema_Literal("Rejected"),
  ]).annotate({ identifier: "AssignmentStatus" }),
);

export type AssignmentStatus = typeof AssignmentStatus.Type;

export const ReviewPolicyLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Assignment"), Schema_Literal("HIT")]).annotate({
    identifier: "ReviewPolicyLevel",
  }),
);

export type ReviewPolicyLevel = typeof ReviewPolicyLevel.Type;

export const ReviewableHITStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Reviewable"),
    Schema_Literal("Reviewing"),
  ]).annotate({ identifier: "ReviewableHITStatus" }),
);

export type ReviewableHITStatus = typeof ReviewableHITStatus.Type;

export const QualificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Granted"), Schema_Literal("Revoked")]).annotate(
    { identifier: "QualificationStatus" },
  ),
);

export type QualificationStatus = typeof QualificationStatus.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("AssignmentAccepted"),
    Schema_Literal("AssignmentAbandoned"),
    Schema_Literal("AssignmentReturned"),
    Schema_Literal("AssignmentSubmitted"),
    Schema_Literal("AssignmentRejected"),
    Schema_Literal("AssignmentApproved"),
    Schema_Literal("HITCreated"),
    Schema_Literal("HITExpired"),
    Schema_Literal("HITReviewable"),
    Schema_Literal("HITExtended"),
    Schema_Literal("HITDisposed"),
    Schema_Literal("Ping"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const Comparator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("LessThan"),
    Schema_Literal("LessThanOrEqualTo"),
    Schema_Literal("GreaterThan"),
    Schema_Literal("GreaterThanOrEqualTo"),
    Schema_Literal("EqualTo"),
    Schema_Literal("NotEqualTo"),
    Schema_Literal("Exists"),
    Schema_Literal("DoesNotExist"),
    Schema_Literal("In"),
    Schema_Literal("NotIn"),
  ]).annotate({ identifier: "Comparator" }),
);

export type Comparator = typeof Comparator.Type;

export const HITAccessActions = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Accept"),
    Schema_Literal("PreviewAndAccept"),
    Schema_Literal("DiscoverPreviewAndAccept"),
  ]).annotate({ identifier: "HITAccessActions" }),
);

export type HITAccessActions = typeof HITAccessActions.Type;

export const HITStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Assignable"),
    Schema_Literal("Unassignable"),
    Schema_Literal("Reviewable"),
    Schema_Literal("Reviewing"),
    Schema_Literal("Disposed"),
  ]).annotate({ identifier: "HITStatus" }),
);

export type HITStatus = typeof HITStatus.Type;

export const HITReviewStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NotReviewed"),
    Schema_Literal("MarkedForReview"),
    Schema_Literal("ReviewedAppropriate"),
    Schema_Literal("ReviewedInappropriate"),
  ]).annotate({ identifier: "HITReviewStatus" }),
);

export type HITReviewStatus = typeof HITReviewStatus.Type;

export const NotifyWorkersFailureCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SoftFailure"),
    Schema_Literal("HardFailure"),
  ]).annotate({ identifier: "NotifyWorkersFailureCode" }),
);

export type NotifyWorkersFailureCode = typeof NotifyWorkersFailureCode.Type;

export const NotificationTransport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Email"),
    Schema_Literal("SQS"),
    Schema_Literal("SNS"),
  ]).annotate({ identifier: "NotificationTransport" }),
);

export type NotificationTransport = typeof NotificationTransport.Type;

export const CountryParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(2),
    Schema_isMaxCodePoints(2).annotate({ identifier: "CountryParameters" }),
  ),
);

export type CountryParameters = typeof CountryParameters.Type;

export const ParameterMapEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(Schema_String),
    Values: Schema_optionalKey(Schema_Array(Schema_String)),
  }).annotate({ identifier: "ParameterMapEntry" }),
);

export type ParameterMapEntry = typeof ParameterMapEntry.Type;

export const ReviewActionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Intended"),
    Schema_Literal("Succeeded"),
    Schema_Literal("Failed"),
    Schema_Literal("Cancelled"),
  ]).annotate({ identifier: "ReviewActionStatus" }),
);

export type ReviewActionStatus = typeof ReviewActionStatus.Type;

export const ApproveAssignmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssignmentId: EntityId,
    RequesterFeedback: Schema_optionalKey(Schema_String),
    OverrideRejection: Schema_optionalKey(Schema_Boolean),
  }),
);

export type ApproveAssignmentRequest = typeof ApproveAssignmentRequest.Type;

export const CreateHITTypeResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HITTypeId: Schema_optionalKey(EntityId),
  }),
);

export type CreateHITTypeResponse = typeof CreateHITTypeResponse.Type;

export const DeleteHITRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HITId: EntityId,
  }),
);

export type DeleteHITRequest = typeof DeleteHITRequest.Type;

export const DeleteQualificationTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      QualificationTypeId: EntityId,
    }),
);

export type DeleteQualificationTypeRequest =
  typeof DeleteQualificationTypeRequest.Type;

export const GetAssignmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssignmentId: EntityId,
  }),
);

export type GetAssignmentRequest = typeof GetAssignmentRequest.Type;

export const GetFileUploadURLRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssignmentId: EntityId,
    QuestionIdentifier: Schema_String,
  }),
);

export type GetFileUploadURLRequest = typeof GetFileUploadURLRequest.Type;

export const GetHITRequest = DeleteHITRequest;

export type GetHITRequest = typeof GetHITRequest.Type;

export const GetQualificationTypeRequest = DeleteQualificationTypeRequest;

export type GetQualificationTypeRequest =
  typeof GetQualificationTypeRequest.Type;

export const RejectAssignmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssignmentId: EntityId,
    RequesterFeedback: Schema_String,
  }),
);

export type RejectAssignmentRequest = typeof RejectAssignmentRequest.Type;

export const UpdateExpirationForHITRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HITId: EntityId,
      ExpireAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type UpdateExpirationForHITRequest =
  typeof UpdateExpirationForHITRequest.Type;

export const UpdateHITReviewStatusRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HITId: EntityId,
      Revert: Schema_optionalKey(Schema_Boolean),
    }),
);

export type UpdateHITReviewStatusRequest =
  typeof UpdateHITReviewStatusRequest.Type;

export const UpdateHITTypeOfHITRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HITId: EntityId,
    HITTypeId: EntityId,
  }),
);

export type UpdateHITTypeOfHITRequest = typeof UpdateHITTypeOfHITRequest.Type;

export const ReviewResultDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionId: Schema_optionalKey(EntityId),
    SubjectId: Schema_optionalKey(EntityId),
    SubjectType: Schema_optionalKey(Schema_String),
    QuestionId: Schema_optionalKey(EntityId),
    Key: Schema_optionalKey(Schema_String),
    Value: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ReviewResultDetail" }),
);

export type ReviewResultDetail = typeof ReviewResultDetail.Type;

export const AssociateQualificationWithWorkerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      QualificationTypeId: EntityId,
      WorkerId: CustomerId,
      IntegerValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      SendNotification: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type AssociateQualificationWithWorkerRequest =
  typeof AssociateQualificationWithWorkerRequest.Type;

export const CreateWorkerBlockRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkerId: CustomerId,
    Reason: Schema_String,
  }),
);

export type CreateWorkerBlockRequest = typeof CreateWorkerBlockRequest.Type;

export const DeleteWorkerBlockRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkerId: CustomerId,
    Reason: Schema_optionalKey(Schema_String),
  }),
);

export type DeleteWorkerBlockRequest = typeof DeleteWorkerBlockRequest.Type;

export const DisassociateQualificationFromWorkerRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WorkerId: CustomerId,
      QualificationTypeId: EntityId,
      Reason: Schema_optionalKey(Schema_String),
    }),
  );

export type DisassociateQualificationFromWorkerRequest =
  typeof DisassociateQualificationFromWorkerRequest.Type;

export const GetQualificationScoreRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      QualificationTypeId: EntityId,
      WorkerId: CustomerId,
    }),
);

export type GetQualificationScoreRequest =
  typeof GetQualificationScoreRequest.Type;

export const NotifyWorkersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Subject: Schema_String,
    MessageText: Schema_String,
    WorkerIds: Schema_Array(CustomerId),
  }),
);

export type NotifyWorkersRequest = typeof NotifyWorkersRequest.Type;

export const QualificationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QualificationRequestId: Schema_optionalKey(Schema_String),
    QualificationTypeId: Schema_optionalKey(EntityId),
    WorkerId: Schema_optionalKey(CustomerId),
    Test: Schema_optionalKey(Schema_String),
    Answer: Schema_optionalKey(Schema_String),
    SubmitTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "QualificationRequest" }),
);

export type QualificationRequest = typeof QualificationRequest.Type;

export const WorkerBlock = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkerId: Schema_optionalKey(CustomerId),
    Reason: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "WorkerBlock" }),
);

export type WorkerBlock = typeof WorkerBlock.Type;

export const CreateAdditionalAssignmentsForHITRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HITId: EntityId,
      NumberOfAdditionalAssignments: Schema_Number.annotate({
        format: "int32",
      }).check(Schema_isInt()),
      UniqueRequestToken: Schema_optionalKey(IdempotencyToken),
    }),
  );

export type CreateAdditionalAssignmentsForHITRequest =
  typeof CreateAdditionalAssignmentsForHITRequest.Type;

export const GetAccountBalanceResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvailableBalance: Schema_optionalKey(CurrencyAmount),
    OnHoldBalance: Schema_optionalKey(CurrencyAmount),
  }),
);

export type GetAccountBalanceResponse = typeof GetAccountBalanceResponse.Type;

export const SendBonusRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkerId: CustomerId,
    BonusAmount: CurrencyAmount,
    AssignmentId: EntityId,
    Reason: Schema_String,
    UniqueRequestToken: Schema_optionalKey(IdempotencyToken),
  }),
);

export type SendBonusRequest = typeof SendBonusRequest.Type;

export const BonusPayment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WorkerId: Schema_optionalKey(CustomerId),
    BonusAmount: Schema_optionalKey(CurrencyAmount),
    AssignmentId: Schema_optionalKey(EntityId),
    Reason: Schema_optionalKey(Schema_String),
    GrantTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "BonusPayment" }),
);

export type BonusPayment = typeof BonusPayment.Type;

export const CreateQualificationTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String,
      Keywords: Schema_optionalKey(Schema_String),
      Description: Schema_String,
      QualificationTypeStatus: QualificationTypeStatus,
      RetryDelayInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      Test: Schema_optionalKey(Schema_String),
      AnswerKey: Schema_optionalKey(Schema_String),
      TestDurationInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      AutoGranted: Schema_optionalKey(Schema_Boolean),
      AutoGrantedValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
);

export type CreateQualificationTypeRequest =
  typeof CreateQualificationTypeRequest.Type;

export const UpdateQualificationTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      QualificationTypeId: EntityId,
      Description: Schema_optionalKey(Schema_String),
      QualificationTypeStatus: Schema_optionalKey(QualificationTypeStatus),
      Test: Schema_optionalKey(Schema_String),
      AnswerKey: Schema_optionalKey(Schema_String),
      TestDurationInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      RetryDelayInSeconds: Schema_optionalKey(
        Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
      ),
      AutoGranted: Schema_optionalKey(Schema_Boolean),
      AutoGrantedValue: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    }),
);

export type UpdateQualificationTypeRequest =
  typeof UpdateQualificationTypeRequest.Type;

export const QualificationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QualificationTypeId: Schema_optionalKey(EntityId),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Name: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    Keywords: Schema_optionalKey(Schema_String),
    QualificationTypeStatus: Schema_optionalKey(QualificationTypeStatus),
    Test: Schema_optionalKey(Schema_String),
    TestDurationInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    AnswerKey: Schema_optionalKey(Schema_String),
    RetryDelayInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    IsRequestable: Schema_optionalKey(Schema_Boolean),
    AutoGranted: Schema_optionalKey(Schema_Boolean),
    AutoGrantedValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "QualificationType" }),
);

export type QualificationType = typeof QualificationType.Type;

export const ListBonusPaymentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HITId: Schema_optionalKey(EntityId),
    AssignmentId: Schema_optionalKey(EntityId),
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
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

export type ListBonusPaymentsRequest = typeof ListBonusPaymentsRequest.Type;

export const ListHITsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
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

export type ListHITsRequest = typeof ListHITsRequest.Type;

export const ListHITsForQualificationTypeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      QualificationTypeId: EntityId,
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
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

export type ListHITsForQualificationTypeRequest =
  typeof ListHITsForQualificationTypeRequest.Type;

export const ListQualificationRequestsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      QualificationTypeId: Schema_optionalKey(EntityId),
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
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

export type ListQualificationRequestsRequest =
  typeof ListQualificationRequestsRequest.Type;

export const ListQualificationTypesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Query: Schema_optionalKey(Schema_String),
      MustBeRequestable: Schema_Boolean,
      MustBeOwnedByCaller: Schema_optionalKey(Schema_Boolean),
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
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

export type ListQualificationTypesRequest =
  typeof ListQualificationTypesRequest.Type;

export const ListWorkerBlocksRequest = ListHITsRequest;

export type ListWorkerBlocksRequest = typeof ListWorkerBlocksRequest.Type;

export const ListAssignmentsForHITRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HITId: EntityId,
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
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
      AssignmentStatuses: Schema_optionalKey(Schema_Array(AssignmentStatus)),
    }),
);

export type ListAssignmentsForHITRequest =
  typeof ListAssignmentsForHITRequest.Type;

export const Assignment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssignmentId: Schema_optionalKey(EntityId),
    WorkerId: Schema_optionalKey(CustomerId),
    HITId: Schema_optionalKey(EntityId),
    AssignmentStatus: Schema_optionalKey(AssignmentStatus),
    AutoApprovalTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AcceptTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    SubmitTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    ApprovalTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    RejectionTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Deadline: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Answer: Schema_optionalKey(Schema_String),
    RequesterFeedback: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Assignment" }),
);

export type Assignment = typeof Assignment.Type;

export const ListReviewPolicyResultsForHITRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HITId: EntityId,
      PolicyLevels: Schema_optionalKey(Schema_Array(ReviewPolicyLevel)),
      RetrieveActions: Schema_optionalKey(Schema_Boolean),
      RetrieveResults: Schema_optionalKey(Schema_Boolean),
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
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

export type ListReviewPolicyResultsForHITRequest =
  typeof ListReviewPolicyResultsForHITRequest.Type;

export const ListReviewableHITsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HITTypeId: Schema_optionalKey(EntityId),
    Status: Schema_optionalKey(ReviewableHITStatus),
    NextToken: Schema_optionalKey(PaginationToken),
    MaxResults: Schema_optionalKey(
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

export type ListReviewableHITsRequest = typeof ListReviewableHITsRequest.Type;

export const ListWorkersWithQualificationTypeRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      QualificationTypeId: EntityId,
      Status: Schema_optionalKey(QualificationStatus),
      NextToken: Schema_optionalKey(PaginationToken),
      MaxResults: Schema_optionalKey(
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

export type ListWorkersWithQualificationTypeRequest =
  typeof ListWorkersWithQualificationTypeRequest.Type;

export const NotifyWorkersFailureStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NotifyWorkersFailureCode: Schema_optionalKey(NotifyWorkersFailureCode),
    NotifyWorkersFailureMessage: Schema_optionalKey(Schema_String),
    WorkerId: Schema_optionalKey(CustomerId),
  }).annotate({ identifier: "NotifyWorkersFailureStatus" }),
);

export type NotifyWorkersFailureStatus = typeof NotifyWorkersFailureStatus.Type;

export const NotificationSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Destination: Schema_String,
    Transport: NotificationTransport,
    Version: Schema_String,
    EventTypes: Schema_Array(EventType),
  }).annotate({ identifier: "NotificationSpecification" }),
);

export type NotificationSpecification = typeof NotificationSpecification.Type;

export const Locale = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Country: CountryParameters,
    Subdivision: Schema_optionalKey(CountryParameters),
  }).annotate({ identifier: "Locale" }),
);

export type Locale = typeof Locale.Type;

export const PolicyParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_optionalKey(Schema_String),
    Values: Schema_optionalKey(Schema_Array(Schema_String)),
    MapEntries: Schema_optionalKey(Schema_Array(ParameterMapEntry)),
  }).annotate({ identifier: "PolicyParameter" }),
);

export type PolicyParameter = typeof PolicyParameter.Type;

export const ReviewActionDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ActionId: Schema_optionalKey(EntityId),
    ActionName: Schema_optionalKey(Schema_String),
    TargetId: Schema_optionalKey(EntityId),
    TargetType: Schema_optionalKey(Schema_String),
    Status: Schema_optionalKey(ReviewActionStatus),
    CompleteTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Result: Schema_optionalKey(Schema_String),
    ErrorCode: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "ReviewActionDetail" }),
);

export type ReviewActionDetail = typeof ReviewActionDetail.Type;

export const ListQualificationRequestsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NumResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
      QualificationRequests: Schema_optionalKey(
        Schema_Array(QualificationRequest),
      ),
    }),
  );

export type ListQualificationRequestsResponse =
  typeof ListQualificationRequestsResponse.Type;

export const ListWorkerBlocksResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    NumResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    WorkerBlocks: Schema_optionalKey(Schema_Array(WorkerBlock)),
  }),
);

export type ListWorkerBlocksResponse = typeof ListWorkerBlocksResponse.Type;

export const ListBonusPaymentsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NumResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NextToken: Schema_optionalKey(PaginationToken),
    BonusPayments: Schema_optionalKey(Schema_Array(BonusPayment)),
  }),
);

export type ListBonusPaymentsResponse = typeof ListBonusPaymentsResponse.Type;

export const CreateQualificationTypeResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      QualificationType: Schema_optionalKey(QualificationType),
    }),
);

export type CreateQualificationTypeResponse =
  typeof CreateQualificationTypeResponse.Type;

export const GetQualificationTypeResponse = CreateQualificationTypeResponse;

export type GetQualificationTypeResponse =
  typeof GetQualificationTypeResponse.Type;

export const ListQualificationTypesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NumResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      NextToken: Schema_optionalKey(PaginationToken),
      QualificationTypes: Schema_optionalKey(Schema_Array(QualificationType)),
    }),
);

export type ListQualificationTypesResponse =
  typeof ListQualificationTypesResponse.Type;

export const UpdateQualificationTypeResponse = CreateQualificationTypeResponse;

export type UpdateQualificationTypeResponse =
  typeof UpdateQualificationTypeResponse.Type;

export const ListAssignmentsForHITResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(PaginationToken),
      NumResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Assignments: Schema_optionalKey(Schema_Array(Assignment)),
    }),
);

export type ListAssignmentsForHITResponse =
  typeof ListAssignmentsForHITResponse.Type;

export const NotifyWorkersResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NotifyWorkersFailureStatuses: Schema_optionalKey(
      Schema_Array(NotifyWorkersFailureStatus),
    ),
  }),
);

export type NotifyWorkersResponse = typeof NotifyWorkersResponse.Type;

export const SendTestEventNotificationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Notification: NotificationSpecification,
      TestEventType: EventType,
    }),
  );

export type SendTestEventNotificationRequest =
  typeof SendTestEventNotificationRequest.Type;

export const UpdateNotificationSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HITTypeId: EntityId,
      Notification: Schema_optionalKey(NotificationSpecification),
      Active: Schema_optionalKey(Schema_Boolean),
    }),
  );

export type UpdateNotificationSettingsRequest =
  typeof UpdateNotificationSettingsRequest.Type;

export const QualificationRequirement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QualificationTypeId: Schema_String,
    Comparator: Comparator,
    IntegerValues: Schema_optionalKey(
      Schema_Array(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
    ),
    LocaleValues: Schema_optionalKey(Schema_Array(Locale)),
    RequiredToPreview: Schema_optionalKey(Schema_Boolean),
    ActionsGuarded: Schema_optionalKey(HITAccessActions),
  }).annotate({ identifier: "QualificationRequirement" }),
);

export type QualificationRequirement = typeof QualificationRequirement.Type;

export const Qualification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QualificationTypeId: Schema_optionalKey(EntityId),
    WorkerId: Schema_optionalKey(CustomerId),
    GrantTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    IntegerValue: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    LocaleValue: Schema_optionalKey(Locale),
    Status: Schema_optionalKey(QualificationStatus),
  }).annotate({ identifier: "Qualification" }),
);

export type Qualification = typeof Qualification.Type;

export const ReviewPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PolicyName: Schema_String,
    Parameters: Schema_optionalKey(Schema_Array(PolicyParameter)),
  }).annotate({ identifier: "ReviewPolicy" }),
);

export type ReviewPolicy = typeof ReviewPolicy.Type;

export const ReviewReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReviewResults: Schema_optionalKey(Schema_Array(ReviewResultDetail)),
    ReviewActions: Schema_optionalKey(Schema_Array(ReviewActionDetail)),
  }).annotate({ identifier: "ReviewReport" }),
);

export type ReviewReport = typeof ReviewReport.Type;

export const CreateHITTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AutoApprovalDelayInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    AssignmentDurationInSeconds: Schema_Number.annotate({
      format: "int64",
    }).check(Schema_isInt()),
    Reward: CurrencyAmount,
    Title: Schema_String,
    Keywords: Schema_optionalKey(Schema_String),
    Description: Schema_String,
    QualificationRequirements: Schema_optionalKey(
      Schema_Array(QualificationRequirement),
    ),
  }),
);

export type CreateHITTypeRequest = typeof CreateHITTypeRequest.Type;

export const HIT = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HITId: Schema_optionalKey(EntityId),
    HITTypeId: Schema_optionalKey(EntityId),
    HITGroupId: Schema_optionalKey(EntityId),
    HITLayoutId: Schema_optionalKey(EntityId),
    CreationTime: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    Title: Schema_optionalKey(Schema_String),
    Description: Schema_optionalKey(Schema_String),
    Question: Schema_optionalKey(Schema_String),
    Keywords: Schema_optionalKey(Schema_String),
    HITStatus: Schema_optionalKey(HITStatus),
    MaxAssignments: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Reward: Schema_optionalKey(CurrencyAmount),
    AutoApprovalDelayInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    Expiration: Schema_optionalKey(
      Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ),
    AssignmentDurationInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    RequesterAnnotation: Schema_optionalKey(Schema_String),
    QualificationRequirements: Schema_optionalKey(
      Schema_Array(QualificationRequirement),
    ),
    HITReviewStatus: Schema_optionalKey(HITReviewStatus),
    NumberOfAssignmentsPending: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NumberOfAssignmentsAvailable: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    NumberOfAssignmentsCompleted: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "HIT" }),
);

export type HIT = typeof HIT.Type;

export const GetQualificationScoreResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Qualification: Schema_optionalKey(Qualification),
    }),
);

export type GetQualificationScoreResponse =
  typeof GetQualificationScoreResponse.Type;

export const ListWorkersWithQualificationTypeResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(PaginationToken),
      NumResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      Qualifications: Schema_optionalKey(Schema_Array(Qualification)),
    }),
  );

export type ListWorkersWithQualificationTypeResponse =
  typeof ListWorkersWithQualificationTypeResponse.Type;

export const CreateHITRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxAssignments: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    AutoApprovalDelayInSeconds: Schema_optionalKey(
      Schema_Number.annotate({ format: "int64" }).check(Schema_isInt()),
    ),
    LifetimeInSeconds: Schema_Number.annotate({ format: "int64" }).check(
      Schema_isInt(),
    ),
    AssignmentDurationInSeconds: Schema_Number.annotate({
      format: "int64",
    }).check(Schema_isInt()),
    Reward: CurrencyAmount,
    Title: Schema_String,
    Keywords: Schema_optionalKey(Schema_String),
    Description: Schema_String,
    Question: Schema_optionalKey(Schema_String),
    RequesterAnnotation: Schema_optionalKey(Schema_String),
    QualificationRequirements: Schema_optionalKey(
      Schema_Array(QualificationRequirement),
    ),
    UniqueRequestToken: Schema_optionalKey(IdempotencyToken),
    AssignmentReviewPolicy: Schema_optionalKey(ReviewPolicy),
    HITReviewPolicy: Schema_optionalKey(ReviewPolicy),
    HITLayoutId: Schema_optionalKey(EntityId),
    HITLayoutParameters: Schema_optionalKey(Schema_Array(HITLayoutParameter)),
  }),
);

export type CreateHITRequest = typeof CreateHITRequest.Type;

export const CreateHITWithHITTypeRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HITTypeId: EntityId,
      MaxAssignments: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
      ),
      LifetimeInSeconds: Schema_Number.annotate({ format: "int64" }).check(
        Schema_isInt(),
      ),
      Question: Schema_optionalKey(Schema_String),
      RequesterAnnotation: Schema_optionalKey(Schema_String),
      UniqueRequestToken: Schema_optionalKey(IdempotencyToken),
      AssignmentReviewPolicy: Schema_optionalKey(ReviewPolicy),
      HITReviewPolicy: Schema_optionalKey(ReviewPolicy),
      HITLayoutId: Schema_optionalKey(EntityId),
      HITLayoutParameters: Schema_optionalKey(Schema_Array(HITLayoutParameter)),
    }),
);

export type CreateHITWithHITTypeRequest =
  typeof CreateHITWithHITTypeRequest.Type;

export const ListReviewPolicyResultsForHITResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HITId: Schema_optionalKey(EntityId),
      AssignmentReviewPolicy: Schema_optionalKey(ReviewPolicy),
      HITReviewPolicy: Schema_optionalKey(ReviewPolicy),
      AssignmentReviewReport: Schema_optionalKey(ReviewReport),
      HITReviewReport: Schema_optionalKey(ReviewReport),
      NextToken: Schema_optionalKey(PaginationToken),
    }),
  );

export type ListReviewPolicyResultsForHITResponse =
  typeof ListReviewPolicyResultsForHITResponse.Type;

export const CreateHITResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HIT: Schema_optionalKey(HIT),
  }),
);

export type CreateHITResponse = typeof CreateHITResponse.Type;

export const CreateHITWithHITTypeResponse = CreateHITResponse;

export type CreateHITWithHITTypeResponse =
  typeof CreateHITWithHITTypeResponse.Type;

export const GetAssignmentResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Assignment: Schema_optionalKey(Assignment),
    HIT: Schema_optionalKey(HIT),
  }),
);

export type GetAssignmentResponse = typeof GetAssignmentResponse.Type;

export const GetHITResponse = CreateHITResponse;

export type GetHITResponse = typeof GetHITResponse.Type;

export const ListHITsResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(PaginationToken),
    NumResults: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    HITs: Schema_optionalKey(Schema_Array(HIT)),
  }),
);

export type ListHITsResponse = typeof ListHITsResponse.Type;

export const ListHITsForQualificationTypeResponse = ListHITsResponse;

export type ListHITsForQualificationTypeResponse =
  typeof ListHITsForQualificationTypeResponse.Type;

export const ListReviewableHITsResponse = ListHITsResponse;

export type ListReviewableHITsResponse = typeof ListReviewableHITsResponse.Type;
