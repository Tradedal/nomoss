// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinLength as Schema_isMinLength,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const ApprovePaidSubscriptionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      ifMatch: Schema_String,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    }),
);

export type ApprovePaidSubscriptionInput =
  typeof ApprovePaidSubscriptionInput.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const AssociateResourcesToSubscriptionInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
      resourceArns: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(10),
      ),
      ifMatch: Schema_String,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    }),
  );

export type AssociateResourcesToSubscriptionInput =
  typeof AssociateResourcesToSubscriptionInput.Type;

export const CancelSubscriptionInput = ApprovePaidSubscriptionInput;

export type CancelSubscriptionInput = typeof CancelSubscriptionInput.Type;

export const CancelSubscriptionChangeInput = ApprovePaidSubscriptionInput;

export type CancelSubscriptionChangeInput =
  typeof CancelSubscriptionChangeInput.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DisassociateResourcesFromSubscriptionInput =
  AssociateResourcesToSubscriptionInput;

export type DisassociateResourcesFromSubscriptionInput =
  typeof DisassociateResourcesFromSubscriptionInput.Type;

export const GetSubscriptionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
  }),
);

export type GetSubscriptionInput = typeof GetSubscriptionInput.Type;

export const ListSubscriptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListSubscriptionsInput = typeof ListSubscriptionsInput.Type;

export const UpdateSubscriptionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    planTier: Schema_String,
    usageLevel: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ifMatch: Schema_String,
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type UpdateSubscriptionInput = typeof UpdateSubscriptionInput.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const ApprovalMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApprovalMode" }),
);

export type ApprovalMode = typeof ApprovalMode.Type;

export const ScheduledChangeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScheduledChangeType" }),
);

export type ScheduledChangeType = typeof ScheduledChangeType.Type;

export const CreateSubscriptionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    planFamily: Schema_String,
    planTier: Schema_String,
    usageLevel: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceArns: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    approvalMode: Schema_optionalKey(optionalRestJsonMember(ApprovalMode)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
  }),
);

export type CreateSubscriptionInput = typeof CreateSubscriptionInput.Type;

export const ScheduledChange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    changeType: ScheduledChangeType,
    effectiveDate: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    planTier: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    usageLevel: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ScheduledChange" }),
);

export type ScheduledChange = typeof ScheduledChange.Type;

export const Subscription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    planFamily: Schema_String,
    planTier: Schema_String,
    usageLevel: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    scheduledChange: Schema_optionalKey(
      optionalRestJsonMember(ScheduledChange),
    ),
    status: Status,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceArns: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }),
);

export type Subscription = typeof Subscription.Type;

export const SubscriptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
    ),
    planFamily: Schema_String,
    planTier: Schema_String,
    usageLevel: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    scheduledChange: Schema_optionalKey(
      optionalRestJsonMember(ScheduledChange),
    ),
    status: Status,
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceArns: Schema_Array(Schema_String).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    eTag: Schema_String,
  }).annotate({ identifier: "SubscriptionSummary" }),
);

export type SubscriptionSummary = typeof SubscriptionSummary.Type;

export const ListSubscriptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      subscriptionSummaries: Schema_Array(SubscriptionSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSubscriptionsResponseContent =
  typeof ListSubscriptionsResponseContent.Type;
