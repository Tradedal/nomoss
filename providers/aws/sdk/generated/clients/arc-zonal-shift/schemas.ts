// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(Mon|Tue|Wed|Thu|Fri|Sat|Sun):[0-9]{2}:[0-9]{2}-(Mon|Tue|Wed|Thu|Fri|Sat|Sun):[0-9]{2}:[0-9]{2}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{4}-[0-9]{2}-[0-9]{2}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([1-9][0-9]*)(m|h)$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

export const CancelPracticeRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    zonalShiftId: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
  }),
);

export type CancelPracticeRunRequest = typeof CancelPracticeRunRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const CancelZonalShiftRequest = CancelPracticeRunRequest;

export type CancelZonalShiftRequest = typeof CancelZonalShiftRequest.Type;

export const DeletePracticeRunConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceIdentifier: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(1024),
      ),
    }),
  );

export type DeletePracticeRunConfigurationRequest =
  typeof DeletePracticeRunConfigurationRequest.Type;

export const GetAutoshiftObserverNotificationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type GetAutoshiftObserverNotificationStatusRequest =
  typeof GetAutoshiftObserverNotificationStatusRequest.Type;

export const GetManagedResourceRequest = DeletePracticeRunConfigurationRequest;

export type GetManagedResourceRequest = typeof GetManagedResourceRequest.Type;

export const ListManagedResourcesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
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

export type ListManagedResourcesRequest =
  typeof ListManagedResourcesRequest.Type;

export const StartPracticeRunRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceIdentifier: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(1024),
    ),
    awayFrom: Schema_String.check(Schema_isMaxCodePoints(20)),
    comment: Schema_String.check(Schema_isMaxCodePoints(128)),
  }),
);

export type StartPracticeRunRequest = typeof StartPracticeRunRequest.Type;

export const StartZonalShiftRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceIdentifier: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(1024),
    ),
    awayFrom: Schema_String.check(Schema_isMaxCodePoints(20)),
    expiresIn: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(5),
      schemaPattern_5,
    ),
    comment: Schema_String.check(Schema_isMaxCodePoints(128)),
  }),
);

export type StartZonalShiftRequest = typeof StartZonalShiftRequest.Type;

export const UpdateZonalShiftRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    zonalShiftId: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    comment: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(128))),
    ),
    expiresIn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(5),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type UpdateZonalShiftRequest = typeof UpdateZonalShiftRequest.Type;

export const ZonalShiftStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ZonalShiftStatus" }),
);

export type ZonalShiftStatus = typeof ZonalShiftStatus.Type;

export const ConflictExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConflictExceptionReason" }),
);

export type ConflictExceptionReason = typeof ConflictExceptionReason.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ZonalAutoshiftStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ZonalAutoshiftStatus" }),
);

export type ZonalAutoshiftStatus = typeof ZonalAutoshiftStatus.Type;

export const AutoshiftObserverNotificationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AutoshiftObserverNotificationStatus",
    }),
  );

export type AutoshiftObserverNotificationStatus =
  typeof AutoshiftObserverNotificationStatus.Type;

export const AppliedWeights = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMaxCodePoints(20)),
    ).annotate({
      identifier: "AppliedWeights",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AppliedWeights = typeof AppliedWeights.Type;

export const AutoshiftExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoshiftExecutionStatus" }),
);

export type AutoshiftExecutionStatus = typeof AutoshiftExecutionStatus.Type;

export const ControlConditionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlConditionType" }),
);

export type ControlConditionType = typeof ControlConditionType.Type;

export const AppliedStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AppliedStatus" }),
);

export type AppliedStatus = typeof AppliedStatus.Type;

export const ShiftType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ShiftType" }),
);

export type ShiftType = typeof ShiftType.Type;

export const PracticeRunOutcome = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PracticeRunOutcome" }),
);

export type PracticeRunOutcome = typeof PracticeRunOutcome.Type;

export const AutoshiftAppliedStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoshiftAppliedStatus" }),
);

export type AutoshiftAppliedStatus = typeof AutoshiftAppliedStatus.Type;

export const CancelPracticeRunResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      zonalShiftId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(36),
        schemaPattern,
      ),
      resourceIdentifier: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(1024),
      ),
      awayFrom: Schema_String.check(Schema_isMaxCodePoints(20)),
      expiryTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: ZonalShiftStatus,
      comment: Schema_String.check(Schema_isMaxCodePoints(128)),
    }),
  );

export type CancelPracticeRunResponseContent =
  typeof CancelPracticeRunResponseContent.Type;

export const CancelZonalShiftResponseContent = CancelPracticeRunResponseContent;

export type CancelZonalShiftResponseContent =
  typeof CancelZonalShiftResponseContent.Type;

export const ListZonalShiftsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(ZonalShiftStatus)),
    maxResults: Schema_optionalKey(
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
    resourceIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(8),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }),
);

export type ListZonalShiftsRequest = typeof ListZonalShiftsRequest.Type;

export const StartPracticeRunResponseContent = CancelPracticeRunResponseContent;

export type StartPracticeRunResponseContent =
  typeof StartPracticeRunResponseContent.Type;

export const StartZonalShiftResponseContent = CancelPracticeRunResponseContent;

export type StartZonalShiftResponseContent =
  typeof StartZonalShiftResponseContent.Type;

export const UpdateZonalShiftResponseContent = CancelPracticeRunResponseContent;

export type UpdateZonalShiftResponseContent =
  typeof UpdateZonalShiftResponseContent.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ConflictExceptionReason,
    zonalShiftId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const DeletePracticeRunConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      zonalAutoshiftStatus: ZonalAutoshiftStatus,
    }),
  );

export type DeletePracticeRunConfigurationResponseContent =
  typeof DeletePracticeRunConfigurationResponseContent.Type;

export const UpdateZonalAutoshiftConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceIdentifier: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(1024),
      ),
      zonalAutoshiftStatus: ZonalAutoshiftStatus,
    }),
  );

export type UpdateZonalAutoshiftConfigurationRequest =
  typeof UpdateZonalAutoshiftConfigurationRequest.Type;

export const UpdateZonalAutoshiftConfigurationResponseContent =
  UpdateZonalAutoshiftConfigurationRequest;

export type UpdateZonalAutoshiftConfigurationResponseContent =
  typeof UpdateZonalAutoshiftConfigurationResponseContent.Type;

export const GetAutoshiftObserverNotificationStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: AutoshiftObserverNotificationStatus,
    }),
  );

export type GetAutoshiftObserverNotificationStatusResponseContent =
  typeof GetAutoshiftObserverNotificationStatusResponseContent.Type;

export const UpdateAutoshiftObserverNotificationStatusRequest =
  GetAutoshiftObserverNotificationStatusResponseContent;

export type UpdateAutoshiftObserverNotificationStatusRequest =
  typeof UpdateAutoshiftObserverNotificationStatusRequest.Type;

export const UpdateAutoshiftObserverNotificationStatusResponseContent =
  GetAutoshiftObserverNotificationStatusResponseContent;

export type UpdateAutoshiftObserverNotificationStatusResponseContent =
  typeof UpdateAutoshiftObserverNotificationStatusResponseContent.Type;

export const ListAutoshiftsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(
      optionalRestJsonMember(AutoshiftExecutionStatus),
    ),
    maxResults: Schema_optionalKey(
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

export type ListAutoshiftsRequest = typeof ListAutoshiftsRequest.Type;

export const AutoshiftSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    awayFrom: Schema_String.check(Schema_isMaxCodePoints(20)),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: AutoshiftExecutionStatus,
  }).annotate({ identifier: "AutoshiftSummary" }),
);

export type AutoshiftSummary = typeof AutoshiftSummary.Type;

export const ControlCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: ControlConditionType,
    alarmIdentifier: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(1024),
      schemaPattern_6,
    ),
  }).annotate({ identifier: "ControlCondition" }),
);

export type ControlCondition = typeof ControlCondition.Type;

export const ZonalShiftInResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appliedStatus: AppliedStatus,
    zonalShiftId: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    resourceIdentifier: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(1024),
    ),
    awayFrom: Schema_String.check(Schema_isMaxCodePoints(20)),
    expiryTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    comment: Schema_String.check(Schema_isMaxCodePoints(128)),
    shiftType: Schema_optionalKey(optionalRestJsonMember(ShiftType)),
    practiceRunOutcome: Schema_optionalKey(
      optionalRestJsonMember(PracticeRunOutcome),
    ),
  }).annotate({ identifier: "ZonalShiftInResource" }),
);

export type ZonalShiftInResource = typeof ZonalShiftInResource.Type;

export const ZonalShiftSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    zonalShiftId: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(36),
      schemaPattern,
    ),
    resourceIdentifier: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(1024),
    ),
    awayFrom: Schema_String.check(Schema_isMaxCodePoints(20)),
    expiryTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: ZonalShiftStatus,
    comment: Schema_String.check(Schema_isMaxCodePoints(128)),
    shiftType: Schema_optionalKey(optionalRestJsonMember(ShiftType)),
    practiceRunOutcome: Schema_optionalKey(
      optionalRestJsonMember(PracticeRunOutcome),
    ),
  }).annotate({ identifier: "ZonalShiftSummary" }),
);

export type ZonalShiftSummary = typeof ZonalShiftSummary.Type;

export const AutoshiftInResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    appliedStatus: AutoshiftAppliedStatus,
    awayFrom: Schema_String.check(Schema_isMaxCodePoints(20)),
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "AutoshiftInResource" }),
);

export type AutoshiftInResource = typeof AutoshiftInResource.Type;

export const ListAutoshiftsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AutoshiftSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAutoshiftsResponseContent =
  typeof ListAutoshiftsResponseContent.Type;

export const CreatePracticeRunConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceIdentifier: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(1024),
      ),
      blockedWindows: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(19),
              Schema_isMaxCodePoints(19),
              schemaPattern_2,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(15)),
        ),
      ),
      blockedDates: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(10),
              Schema_isMaxCodePoints(10),
              schemaPattern_3,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(15)),
        ),
      ),
      blockingAlarms: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ControlCondition).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      allowedWindows: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(19),
              Schema_isMaxCodePoints(19),
              schemaPattern_2,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(15)),
        ),
      ),
      outcomeAlarms: Schema_Array(ControlCondition).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
    }),
  );

export type CreatePracticeRunConfigurationRequest =
  typeof CreatePracticeRunConfigurationRequest.Type;

export const UpdatePracticeRunConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceIdentifier: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(1024),
      ),
      blockedWindows: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(19),
              Schema_isMaxCodePoints(19),
              schemaPattern_2,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(15)),
        ),
      ),
      blockedDates: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(10),
              Schema_isMaxCodePoints(10),
              schemaPattern_3,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(15)),
        ),
      ),
      blockingAlarms: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ControlCondition).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      allowedWindows: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(19),
              Schema_isMaxCodePoints(19),
              schemaPattern_2,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(15)),
        ),
      ),
      outcomeAlarms: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ControlCondition).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }),
  );

export type UpdatePracticeRunConfigurationRequest =
  typeof UpdatePracticeRunConfigurationRequest.Type;

export const PracticeRunConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blockingAlarms: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ControlCondition).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    outcomeAlarms: Schema_Array(ControlCondition).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    blockedWindows: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(19),
            schemaPattern_2,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(15)),
      ),
    ),
    allowedWindows: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(19),
            schemaPattern_2,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(15)),
      ),
    ),
    blockedDates: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(10),
            schemaPattern_3,
          ),
        )
          .annotate({ default: [] })
          .check(Schema_isMinLength(0), Schema_isMaxLength(15)),
      ),
    ),
  }).annotate({ identifier: "PracticeRunConfiguration" }),
);

export type PracticeRunConfiguration = typeof PracticeRunConfiguration.Type;

export const ListZonalShiftsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ZonalShiftSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListZonalShiftsResponseContent =
  typeof ListZonalShiftsResponseContent.Type;

export const ManagedResourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(8),
          Schema_isMaxCodePoints(1024),
          schemaPattern_4,
        ),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    availabilityZones: Schema_Array(
      Schema_String.check(Schema_isMaxCodePoints(20)),
    ),
    appliedWeights: Schema_optionalKey(optionalRestJsonMember(AppliedWeights)),
    zonalShifts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ZonalShiftInResource)),
    ),
    autoshifts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AutoshiftInResource)),
    ),
    zonalAutoshiftStatus: Schema_optionalKey(
      optionalRestJsonMember(ZonalAutoshiftStatus),
    ),
    practiceRunStatus: Schema_optionalKey(
      optionalRestJsonMember(ZonalAutoshiftStatus),
    ),
  }).annotate({ identifier: "ManagedResourceSummary" }),
);

export type ManagedResourceSummary = typeof ManagedResourceSummary.Type;

export const CreatePracticeRunConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      zonalAutoshiftStatus: ZonalAutoshiftStatus,
      practiceRunConfiguration: PracticeRunConfiguration,
    }),
  );

export type CreatePracticeRunConfigurationResponseContent =
  typeof CreatePracticeRunConfigurationResponseContent.Type;

export const GetManagedResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(8),
            Schema_isMaxCodePoints(1024),
            schemaPattern_4,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      appliedWeights: AppliedWeights,
      zonalShifts: Schema_Array(ZonalShiftInResource),
      autoshifts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AutoshiftInResource)),
      ),
      practiceRunConfiguration: Schema_optionalKey(
        optionalRestJsonMember(PracticeRunConfiguration),
      ),
      zonalAutoshiftStatus: Schema_optionalKey(
        optionalRestJsonMember(ZonalAutoshiftStatus),
      ),
    }),
  );

export type GetManagedResourceResponseContent =
  typeof GetManagedResourceResponseContent.Type;

export const UpdatePracticeRunConfigurationResponseContent =
  CreatePracticeRunConfigurationResponseContent;

export type UpdatePracticeRunConfigurationResponseContent =
  typeof UpdatePracticeRunConfigurationResponseContent.Type;

export const ListManagedResourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      items: Schema_Array(ManagedResourceSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListManagedResourcesResponseContent =
  typeof ListManagedResourcesResponseContent.Type;
