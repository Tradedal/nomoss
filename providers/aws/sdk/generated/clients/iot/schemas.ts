// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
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
  Schema_isPattern(new globalThis.RegExp("^(0x)?[a-fA-F0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_.]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{36,64}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\p{C}]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w+=,.@-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z0-9_]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ -~]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w=,@-]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\p{C}]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w.-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-cn|-us-gov|-iso-b|-iso)?:acm:[a-z]{2}-(gov-|iso-|isob-)?[a-z]{4,9}-\\d{1}:\\d{12}:certificate\\/[a-zA-Z0-9/-]+$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-\\.]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:[!-~]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([1-9]|[12][0-9]|3[01])$|^LAST$", "u"),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w.:-]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[1-9]+.[0-9]+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9._-]+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9!_.*'()-\\/]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+/]+={0,2}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[.$a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.,@/:#-]+$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.,@/:#=\\[\\]-]*$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\x00-\\x1F\\x7F]*$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9-]+$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z0-9_-]+$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[.\\-_/#A-Za-z0-9]+$", "u")),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-fA-F0-9:]+$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]*$", "u")),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[$a-zA-Z0-9:_-]+$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-fA-F0-9:\\.\\/]+$", "u")),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(p0|p0\\.1|p0\\.01|p1|p10|p50|p90|p99|p99\\.9|p99\\.99|p100)$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:$.]+$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:.]+$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^([\\n\\t])|(\\r\\n)|(,)$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https?:\\/\\/", "u")),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/ingestion-[a-zA-Z0-9]{1,12}\\.[a-zA-Z0-9]+\\.((sfdc-matrix\\.net)|(sfdcnow\\.com))\\/streams\\/\\w{1,20}\\/\\w{1,20}\\/event$",
      "u",
    ),
  ),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp('^[^_"][^"]+$', "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^_].*$", "u")),
);

export const AcceptCertificateTransferRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateId: Schema_String.check(
        Schema_isMinCodePoints(64),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      setAsActive: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type AcceptCertificateTransferRequest =
  typeof AcceptCertificateTransferRequest.Type;

export const InternalFailureException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalFailureException = typeof InternalFailureException.Type;

export const InvalidRequestException = InternalFailureException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ResourceNotFoundException = InternalFailureException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceUnavailableException = InternalFailureException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ThrottlingException = InternalFailureException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const TransferAlreadyCompletedException = InternalFailureException;

export type TransferAlreadyCompletedException =
  typeof TransferAlreadyCompletedException.Type;

export const UnauthorizedException = InternalFailureException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const AddThingToBillingGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      billingGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      billingGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      thingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      thingArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type AddThingToBillingGroupRequest =
  typeof AddThingToBillingGroupRequest.Type;

export const AddThingToThingGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      thingGroupArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      thingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      thingArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      overrideDynamicGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type AddThingToThingGroupRequest =
  typeof AddThingToThingGroupRequest.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = InternalFailureException;

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceQuotaExceededException = InternalFailureException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = InternalFailureException;

export type ValidationException = typeof ValidationException.Type;

export const AssociateTargetsWithJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      targets: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ).check(Schema_isMinLength(1)),
      jobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      comment: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2028),
            schemaPattern_6,
          ),
        ),
      ),
      namespaceId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
    }),
);

export type AssociateTargetsWithJobRequest =
  typeof AssociateTargetsWithJobRequest.Type;

export const AssociateTargetsWithJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      jobId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2028),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type AssociateTargetsWithJobResponseContent =
  typeof AssociateTargetsWithJobResponseContent.Type;

export const LimitExceededException = InternalFailureException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const AttachPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_7,
    ),
    target: Schema_String,
  }),
);

export type AttachPolicyRequest = typeof AttachPolicyRequest.Type;

export const AttachPrincipalPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
      principal: Schema_String,
    }),
);

export type AttachPrincipalPolicyRequest =
  typeof AttachPrincipalPolicyRequest.Type;

export const AttachSecurityProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      securityProfileName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      securityProfileTargetArn: Schema_String,
    }),
);

export type AttachSecurityProfileRequest =
  typeof AttachSecurityProfileRequest.Type;

export const VersionConflictException = InternalFailureException;

export type VersionConflictException = typeof VersionConflictException.Type;

export const CancelAuditMitigationActionsTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
    }),
  );

export type CancelAuditMitigationActionsTaskRequest =
  typeof CancelAuditMitigationActionsTaskRequest.Type;

export const CancelAuditTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(40),
      schemaPattern_8,
    ),
  }),
);

export type CancelAuditTaskRequest = typeof CancelAuditTaskRequest.Type;

export const CancelCertificateTransferRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateId: Schema_String.check(
        Schema_isMinCodePoints(64),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
    }),
  );

export type CancelCertificateTransferRequest =
  typeof CancelCertificateTransferRequest.Type;

export const CancelDetectMitigationActionsTaskRequest =
  CancelAuditMitigationActionsTaskRequest;

export type CancelDetectMitigationActionsTaskRequest =
  typeof CancelDetectMitigationActionsTaskRequest.Type;

export const CancelJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    reasonCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_9,
        ),
      ),
    ),
    comment: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_6,
        ),
      ),
    ),
    force: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type CancelJobRequest = typeof CancelJobRequest.Type;

export const CancelJobResponseContent = AssociateTargetsWithJobResponseContent;

export type CancelJobResponseContent = typeof CancelJobResponseContent.Type;

export const InvalidStateTransitionException = InternalFailureException;

export type InvalidStateTransitionException =
  typeof InvalidStateTransitionException.Type;

export const ClearDefaultAuthorizerRequest = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Schema_Never),
);

export type ClearDefaultAuthorizerRequest =
  typeof ClearDefaultAuthorizerRequest.Type;

export const ConfirmTopicRuleDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      confirmationToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
      ),
    }),
  );

export type ConfirmTopicRuleDestinationRequest =
  typeof ConfirmTopicRuleDestinationRequest.Type;

export const ConflictingResourceUpdateException = InternalFailureException;

export type ConflictingResourceUpdateException =
  typeof ConflictingResourceUpdateException.Type;

export const InternalException = InternalFailureException;

export type InternalException = typeof InternalException.Type;

export const ResourceAlreadyExistsException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ResourceAlreadyExistsException =
  typeof ResourceAlreadyExistsException.Type;

export const CreateAuthorizerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      authorizerName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_12,
          ),
        ),
      ),
      authorizerArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type CreateAuthorizerResponseContent =
  typeof CreateAuthorizerResponseContent.Type;

export const CreateBillingGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billingGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      billingGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      billingGroupId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type CreateBillingGroupResponseContent =
  typeof CreateBillingGroupResponseContent.Type;

export const CreateCertificateFromCsrRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      certificateSigningRequest: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(4096),
        schemaPattern_13,
      ),
      setAsActive: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type CreateCertificateFromCsrRequest =
  typeof CreateCertificateFromCsrRequest.Type;

export const CreateCertificateFromCsrResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      certificateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(64),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      certificatePem: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65536),
            schemaPattern_13,
          ),
        ),
      ),
    }),
  );

export type CreateCertificateFromCsrResponseContent =
  typeof CreateCertificateFromCsrResponseContent.Type;

export const CreateCertificateProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateProviderName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_12,
          ),
        ),
      ),
      certificateProviderArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type CreateCertificateProviderResponseContent =
  typeof CreateCertificateProviderResponseContent.Type;

export const CreateCommandResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      commandId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      commandArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateCommandResponseContent =
  typeof CreateCommandResponseContent.Type;

export const CreateCustomMetricResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metricName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      metricArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateCustomMetricResponseContent =
  typeof CreateCustomMetricResponseContent.Type;

export const CreateDimensionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateDimensionResponseContent =
  typeof CreateDimensionResponseContent.Type;

export const CreateDomainConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainConfigurationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_15,
          ),
        ),
      ),
      domainConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateDomainConfigurationResponseContent =
  typeof CreateDomainConfigurationResponseContent.Type;

export const CertificateValidationException = InternalFailureException;

export type CertificateValidationException =
  typeof CertificateValidationException.Type;

export const CreateDynamicThingGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      thingGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      thingGroupArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      thingGroupId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
      indexName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      queryString: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      queryVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateDynamicThingGroupResponseContent =
  typeof CreateDynamicThingGroupResponseContent.Type;

export const InvalidQueryException = InternalFailureException;

export type InvalidQueryException = typeof InvalidQueryException.Type;

export const CreateFleetMetricResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metricName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_17,
          ),
        ),
      ),
      metricArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateFleetMetricResponseContent =
  typeof CreateFleetMetricResponseContent.Type;

export const IndexNotReadyException = InternalFailureException;

export type IndexNotReadyException = typeof IndexNotReadyException.Type;

export const InvalidAggregationException = InternalFailureException;

export type InvalidAggregationException =
  typeof InvalidAggregationException.Type;

export const CreateJobResponseContent = AssociateTargetsWithJobResponseContent;

export type CreateJobResponseContent = typeof CreateJobResponseContent.Type;

export const CreateJobTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobTemplateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_18,
          ),
        ),
      ),
      jobTemplateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type CreateJobTemplateResponseContent =
  typeof CreateJobTemplateResponseContent.Type;

export const CreateKeysAndCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      setAsActive: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type CreateKeysAndCertificateRequest =
  typeof CreateKeysAndCertificateRequest.Type;

export const CreateMitigationActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      actionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateMitigationActionResponseContent =
  typeof CreateMitigationActionResponseContent.Type;

export const CreatePackageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      packageName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      packageArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type CreatePackageResponseContent =
  typeof CreatePackageResponseContent.Type;

export const CreatePolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_7,
          ),
        ),
      ),
      policyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      policyDocument: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(404600),
            schemaPattern_13,
          ),
        ),
      ),
      policyVersionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
      ),
    }),
);

export type CreatePolicyResponseContent =
  typeof CreatePolicyResponseContent.Type;

export const MalformedPolicyException = InternalFailureException;

export type MalformedPolicyException = typeof MalformedPolicyException.Type;

export const CreatePolicyVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_7,
    ),
    policyDocument: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(404600),
      schemaPattern_13,
    ),
    setAsDefault: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type CreatePolicyVersionRequest = typeof CreatePolicyVersionRequest.Type;

export const CreatePolicyVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      policyDocument: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(404600),
            schemaPattern_13,
          ),
        ),
      ),
      policyVersionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
      ),
      isDefaultVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type CreatePolicyVersionResponseContent =
  typeof CreatePolicyVersionResponseContent.Type;

export const VersionsLimitExceededException = InternalFailureException;

export type VersionsLimitExceededException =
  typeof VersionsLimitExceededException.Type;

export const CreateProvisioningClaimRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      templateName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
    }),
);

export type CreateProvisioningClaimRequest =
  typeof CreateProvisioningClaimRequest.Type;

export const CreateProvisioningTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      templateName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      defaultVersionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type CreateProvisioningTemplateResponseContent =
  typeof CreateProvisioningTemplateResponseContent.Type;

export const CreateProvisioningTemplateVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      templateBody: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(10240),
        schemaPattern_13,
      ),
      setAsDefault: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type CreateProvisioningTemplateVersionRequest =
  typeof CreateProvisioningTemplateVersionRequest.Type;

export const CreateProvisioningTemplateVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      templateName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      versionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      isDefaultVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type CreateProvisioningTemplateVersionResponseContent =
  typeof CreateProvisioningTemplateVersionResponseContent.Type;

export const CreateRoleAliasResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      roleAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_12,
          ),
        ),
      ),
      roleAliasArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
);

export type CreateRoleAliasResponseContent =
  typeof CreateRoleAliasResponseContent.Type;

export const CreateScheduledAuditResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scheduledAuditArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateScheduledAuditResponseContent =
  typeof CreateScheduledAuditResponseContent.Type;

export const CreateSecurityProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      securityProfileName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      securityProfileArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type CreateSecurityProfileResponseContent =
  typeof CreateSecurityProfileResponseContent.Type;

export const CreateStreamResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      streamId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      streamArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2028),
            schemaPattern_6,
          ),
        ),
      ),
      streamVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(65535).annotate({
              expected: "a value less than or equal to 65535",
            }),
          ),
        ),
      ),
    }),
);

export type CreateStreamResponseContent =
  typeof CreateStreamResponseContent.Type;

export const CreateThingResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    thingArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    thingId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateThingResponseContent = typeof CreateThingResponseContent.Type;

export const CreateThingGroupResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      thingGroupArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      thingGroupId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
    }),
);

export type CreateThingGroupResponseContent =
  typeof CreateThingGroupResponseContent.Type;

export const CreateThingTypeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingTypeName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      thingTypeArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      thingTypeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type CreateThingTypeResponseContent =
  typeof CreateThingTypeResponseContent.Type;

export const SqlParseException = InternalFailureException;

export type SqlParseException = typeof SqlParseException.Type;

export const DeleteAccountAuditConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      deleteScheduledAudits: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type DeleteAccountAuditConfigurationRequest =
  typeof DeleteAccountAuditConfigurationRequest.Type;

export const DeleteAuthorizerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authorizerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_12,
    ),
  }),
);

export type DeleteAuthorizerRequest = typeof DeleteAuthorizerRequest.Type;

export const DeleteConflictException = InternalFailureException;

export type DeleteConflictException = typeof DeleteConflictException.Type;

export const DeleteBillingGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    billingGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    expectedVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type DeleteBillingGroupRequest = typeof DeleteBillingGroupRequest.Type;

export const DeleteCACertificateRequest = CancelCertificateTransferRequest;

export type DeleteCACertificateRequest = typeof DeleteCACertificateRequest.Type;

export const CertificateStateException = InternalFailureException;

export type CertificateStateException = typeof CertificateStateException.Type;

export const DeleteCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateId: Schema_String.check(
      Schema_isMinCodePoints(64),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    forceDelete: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteCertificateRequest = typeof DeleteCertificateRequest.Type;

export const DeleteCertificateProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateProviderName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_12,
      ),
    }),
  );

export type DeleteCertificateProviderRequest =
  typeof DeleteCertificateProviderRequest.Type;

export const DeleteCommandRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commandId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
  }),
);

export type DeleteCommandRequest = typeof DeleteCommandRequest.Type;

export const DeleteCommandResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statusCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type DeleteCommandResponse = typeof DeleteCommandResponse.Type;

export const DeleteCommandExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      executionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      targetArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
      ),
    }),
);

export type DeleteCommandExecutionRequest =
  typeof DeleteCommandExecutionRequest.Type;

export const DeleteCustomMetricRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metricName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
  }),
);

export type DeleteCustomMetricRequest = typeof DeleteCustomMetricRequest.Type;

export const DeleteDimensionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
  }),
);

export type DeleteDimensionRequest = typeof DeleteDimensionRequest.Type;

export const DeleteDomainConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainConfigurationName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_15,
      ),
    }),
  );

export type DeleteDomainConfigurationRequest =
  typeof DeleteDomainConfigurationRequest.Type;

export const DeleteDynamicThingGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingGroupName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      expectedVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type DeleteDynamicThingGroupRequest =
  typeof DeleteDynamicThingGroupRequest.Type;

export const DeleteFleetMetricRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metricName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_17,
    ),
    expectedVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type DeleteFleetMetricRequest = typeof DeleteFleetMetricRequest.Type;

export const DeleteJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    force: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    namespaceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }),
);

export type DeleteJobRequest = typeof DeleteJobRequest.Type;

export const DeleteJobExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    thingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    executionNumber: Schema_Number.check(Schema_isFinite()),
    force: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    namespaceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }),
);

export type DeleteJobExecutionRequest = typeof DeleteJobExecutionRequest.Type;

export const DeleteJobTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobTemplateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
  }),
);

export type DeleteJobTemplateRequest = typeof DeleteJobTemplateRequest.Type;

export const DeleteMitigationActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      actionName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
    }),
);

export type DeleteMitigationActionRequest =
  typeof DeleteMitigationActionRequest.Type;

export const DeleteOTAUpdateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    otaUpdateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    deleteStream: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    forceDeleteAWSJob: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteOTAUpdateRequest = typeof DeleteOTAUpdateRequest.Type;

export const DeletePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    packageName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type DeletePackageRequest = typeof DeletePackageRequest.Type;

export const DeletePackageVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      packageName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
      versionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type DeletePackageVersionRequest =
  typeof DeletePackageVersionRequest.Type;

export const DeletePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_7,
    ),
  }),
);

export type DeletePolicyRequest = typeof DeletePolicyRequest.Type;

export const DeletePolicyVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_7,
    ),
    policyVersionId: Schema_String.check(schemaPattern_19),
  }),
);

export type DeletePolicyVersionRequest = typeof DeletePolicyVersionRequest.Type;

export const DeleteProvisioningTemplateRequest = CreateProvisioningClaimRequest;

export type DeleteProvisioningTemplateRequest =
  typeof DeleteProvisioningTemplateRequest.Type;

export const DeleteProvisioningTemplateVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      versionId: Schema_Number.check(Schema_isFinite()),
    }),
  );

export type DeleteProvisioningTemplateVersionRequest =
  typeof DeleteProvisioningTemplateVersionRequest.Type;

export const DeleteRegistrationCodeRequest = ClearDefaultAuthorizerRequest;

export type DeleteRegistrationCodeRequest =
  typeof DeleteRegistrationCodeRequest.Type;

export const DeleteRoleAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleAlias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_12,
    ),
  }),
);

export type DeleteRoleAliasRequest = typeof DeleteRoleAliasRequest.Type;

export const DeleteScheduledAuditRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      scheduledAuditName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
    }),
);

export type DeleteScheduledAuditRequest =
  typeof DeleteScheduledAuditRequest.Type;

export const DeleteSecurityProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      securityProfileName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      expectedVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type DeleteSecurityProfileRequest =
  typeof DeleteSecurityProfileRequest.Type;

export const DeleteStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
  }),
);

export type DeleteStreamRequest = typeof DeleteStreamRequest.Type;

export const DeleteThingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    expectedVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type DeleteThingRequest = typeof DeleteThingRequest.Type;

export const DeleteThingGroupRequest = DeleteDynamicThingGroupRequest;

export type DeleteThingGroupRequest = typeof DeleteThingGroupRequest.Type;

export const DeleteThingTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingTypeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
  }),
);

export type DeleteThingTypeRequest = typeof DeleteThingTypeRequest.Type;

export const DeleteTopicRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_22,
    ),
  }),
);

export type DeleteTopicRuleRequest = typeof DeleteTopicRuleRequest.Type;

export const DeleteTopicRuleDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String,
    }),
  );

export type DeleteTopicRuleDestinationRequest =
  typeof DeleteTopicRuleDestinationRequest.Type;

export const DeprecateThingTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingTypeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    undoDeprecate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeprecateThingTypeRequest = typeof DeprecateThingTypeRequest.Type;

export const DescribeAccountAuditConfigurationRequest =
  ClearDefaultAuthorizerRequest;

export type DescribeAccountAuditConfigurationRequest =
  typeof DescribeAccountAuditConfigurationRequest.Type;

export const DescribeAuditFindingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      findingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
    }),
);

export type DescribeAuditFindingRequest =
  typeof DescribeAuditFindingRequest.Type;

export const DescribeAuditMitigationActionsTaskRequest =
  CancelAuditMitigationActionsTaskRequest;

export type DescribeAuditMitigationActionsTaskRequest =
  typeof DescribeAuditMitigationActionsTaskRequest.Type;

export const DescribeAuditTaskRequest = CancelAuditTaskRequest;

export type DescribeAuditTaskRequest = typeof DescribeAuditTaskRequest.Type;

export const DescribeAuthorizerRequest = DeleteAuthorizerRequest;

export type DescribeAuthorizerRequest = typeof DescribeAuthorizerRequest.Type;

export const DescribeBillingGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      billingGroupName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
    }),
);

export type DescribeBillingGroupRequest =
  typeof DescribeBillingGroupRequest.Type;

export const DescribeCACertificateRequest = CancelCertificateTransferRequest;

export type DescribeCACertificateRequest =
  typeof DescribeCACertificateRequest.Type;

export const DescribeCertificateRequest = CancelCertificateTransferRequest;

export type DescribeCertificateRequest = typeof DescribeCertificateRequest.Type;

export const DescribeCertificateProviderRequest =
  DeleteCertificateProviderRequest;

export type DescribeCertificateProviderRequest =
  typeof DescribeCertificateProviderRequest.Type;

export const DescribeCustomMetricRequest = DeleteCustomMetricRequest;

export type DescribeCustomMetricRequest =
  typeof DescribeCustomMetricRequest.Type;

export const DescribeDefaultAuthorizerRequest = ClearDefaultAuthorizerRequest;

export type DescribeDefaultAuthorizerRequest =
  typeof DescribeDefaultAuthorizerRequest.Type;

export const DescribeDetectMitigationActionsTaskRequest =
  CancelAuditMitigationActionsTaskRequest;

export type DescribeDetectMitigationActionsTaskRequest =
  typeof DescribeDetectMitigationActionsTaskRequest.Type;

export const DescribeDimensionRequest = DeleteDimensionRequest;

export type DescribeDimensionRequest = typeof DescribeDimensionRequest.Type;

export const DescribeDomainConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainConfigurationName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_23,
      ),
    }),
  );

export type DescribeDomainConfigurationRequest =
  typeof DescribeDomainConfigurationRequest.Type;

export const DescribeEncryptionConfigurationRequest =
  ClearDefaultAuthorizerRequest;

export type DescribeEncryptionConfigurationRequest =
  typeof DescribeEncryptionConfigurationRequest.Type;

export const DescribeEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    endpointType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
  }),
);

export type DescribeEndpointRequest = typeof DescribeEndpointRequest.Type;

export const DescribeEndpointResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      endpointAddress: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
);

export type DescribeEndpointResponseContent =
  typeof DescribeEndpointResponseContent.Type;

export const DescribeEventConfigurationsRequest = ClearDefaultAuthorizerRequest;

export type DescribeEventConfigurationsRequest =
  typeof DescribeEventConfigurationsRequest.Type;

export const DescribeFleetMetricRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metricName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_17,
    ),
  }),
);

export type DescribeFleetMetricRequest = typeof DescribeFleetMetricRequest.Type;

export const DescribeIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    indexName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
  }),
);

export type DescribeIndexRequest = typeof DescribeIndexRequest.Type;

export const DescribeJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    beforeSubstitution: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DescribeJobRequest = typeof DescribeJobRequest.Type;

export const DescribeJobExecutionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      thingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      executionNumber: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type DescribeJobExecutionRequest =
  typeof DescribeJobExecutionRequest.Type;

export const DescribeJobTemplateRequest = DeleteJobTemplateRequest;

export type DescribeJobTemplateRequest = typeof DescribeJobTemplateRequest.Type;

export const DescribeManagedJobTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
      ),
      templateVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
      ),
    }),
  );

export type DescribeManagedJobTemplateRequest =
  typeof DescribeManagedJobTemplateRequest.Type;

export const DescribeMitigationActionRequest = DeleteMitigationActionRequest;

export type DescribeMitigationActionRequest =
  typeof DescribeMitigationActionRequest.Type;

export const DescribeProvisioningTemplateRequest =
  CreateProvisioningClaimRequest;

export type DescribeProvisioningTemplateRequest =
  typeof DescribeProvisioningTemplateRequest.Type;

export const DescribeProvisioningTemplateVersionRequest =
  DeleteProvisioningTemplateVersionRequest;

export type DescribeProvisioningTemplateVersionRequest =
  typeof DescribeProvisioningTemplateVersionRequest.Type;

export const DescribeProvisioningTemplateVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      versionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      creationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      templateBody: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(10240),
            schemaPattern_13,
          ),
        ),
      ),
      isDefaultVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type DescribeProvisioningTemplateVersionResponseContent =
  typeof DescribeProvisioningTemplateVersionResponseContent.Type;

export const DescribeRoleAliasRequest = DeleteRoleAliasRequest;

export type DescribeRoleAliasRequest = typeof DescribeRoleAliasRequest.Type;

export const DescribeScheduledAuditRequest = DeleteScheduledAuditRequest;

export type DescribeScheduledAuditRequest =
  typeof DescribeScheduledAuditRequest.Type;

export const DescribeSecurityProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      securityProfileName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
    }),
);

export type DescribeSecurityProfileRequest =
  typeof DescribeSecurityProfileRequest.Type;

export const DescribeStreamRequest = DeleteStreamRequest;

export type DescribeStreamRequest = typeof DescribeStreamRequest.Type;

export const DescribeThingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
  }),
);

export type DescribeThingRequest = typeof DescribeThingRequest.Type;

export const DescribeThingGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
  }),
);

export type DescribeThingGroupRequest = typeof DescribeThingGroupRequest.Type;

export const DescribeThingRegistrationTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(40),
      ),
    }),
  );

export type DescribeThingRegistrationTaskRequest =
  typeof DescribeThingRegistrationTaskRequest.Type;

export const DescribeThingTypeRequest = DeleteThingTypeRequest;

export type DescribeThingTypeRequest = typeof DescribeThingTypeRequest.Type;

export const DetachPolicyRequest = AttachPolicyRequest;

export type DetachPolicyRequest = typeof DetachPolicyRequest.Type;

export const DetachPrincipalPolicyRequest = AttachPrincipalPolicyRequest;

export type DetachPrincipalPolicyRequest =
  typeof DetachPrincipalPolicyRequest.Type;

export const DetachSecurityProfileRequest = AttachSecurityProfileRequest;

export type DetachSecurityProfileRequest =
  typeof DetachSecurityProfileRequest.Type;

export const DetachThingPrincipalRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      principal: Schema_String,
    }),
);

export type DetachThingPrincipalRequest =
  typeof DetachThingPrincipalRequest.Type;

export const DisableTopicRuleRequest = DeleteTopicRuleRequest;

export type DisableTopicRuleRequest = typeof DisableTopicRuleRequest.Type;

export const DisassociateSbomFromPackageVersionRequest =
  DeletePackageVersionRequest;

export type DisassociateSbomFromPackageVersionRequest =
  typeof DisassociateSbomFromPackageVersionRequest.Type;

export const EnableTopicRuleRequest = DeleteTopicRuleRequest;

export type EnableTopicRuleRequest = typeof EnableTopicRuleRequest.Type;

export const GetBehaviorModelTrainingSummariesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      securityProfileName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetBehaviorModelTrainingSummariesRequest =
  typeof GetBehaviorModelTrainingSummariesRequest.Type;

export const GetCardinalityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    indexName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    queryString: Schema_String.check(Schema_isMinLength(1)),
    aggregationField: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    queryVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetCardinalityRequest = typeof GetCardinalityRequest.Type;

export const GetCardinalityResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      cardinality: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type GetCardinalityResponseContent =
  typeof GetCardinalityResponseContent.Type;

export const GetCommandRequest = DeleteCommandRequest;

export type GetCommandRequest = typeof GetCommandRequest.Type;

export const GetCommandExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    targetArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
    ),
    includeResult: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type GetCommandExecutionRequest = typeof GetCommandExecutionRequest.Type;

export const GetEffectivePoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      principal: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      cognitoIdentityPoolId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      thingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type GetEffectivePoliciesRequest =
  typeof GetEffectivePoliciesRequest.Type;

export const GetIndexingConfigurationRequest = ClearDefaultAuthorizerRequest;

export type GetIndexingConfigurationRequest =
  typeof GetIndexingConfigurationRequest.Type;

export const GetJobDocumentRequest = DescribeJobRequest;

export type GetJobDocumentRequest = typeof GetJobDocumentRequest.Type;

export const GetJobDocumentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      document: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(32768),
          ),
        ),
      ),
    }),
);

export type GetJobDocumentResponseContent =
  typeof GetJobDocumentResponseContent.Type;

export const GetLoggingOptionsRequest = ClearDefaultAuthorizerRequest;

export type GetLoggingOptionsRequest = typeof GetLoggingOptionsRequest.Type;

export const GetOTAUpdateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    otaUpdateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
  }),
);

export type GetOTAUpdateRequest = typeof GetOTAUpdateRequest.Type;

export const GetPackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    packageName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
  }),
);

export type GetPackageRequest = typeof GetPackageRequest.Type;

export const GetPackageResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    packageName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    packageArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    defaultVersionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type GetPackageResponseContent = typeof GetPackageResponseContent.Type;

export const GetPackageConfigurationRequest = ClearDefaultAuthorizerRequest;

export type GetPackageConfigurationRequest =
  typeof GetPackageConfigurationRequest.Type;

export const GetPackageVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    packageName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    versionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
  }),
);

export type GetPackageVersionRequest = typeof GetPackageVersionRequest.Type;

export const GetPercentilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    indexName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    queryString: Schema_String.check(Schema_isMinLength(1)),
    aggregationField: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    queryVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    percents: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    ),
  }),
);

export type GetPercentilesRequest = typeof GetPercentilesRequest.Type;

export const GetPolicyRequest = DeletePolicyRequest;

export type GetPolicyRequest = typeof GetPolicyRequest.Type;

export const GetPolicyResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
    policyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    policyDocument: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(404600),
          schemaPattern_13,
        ),
      ),
    ),
    defaultVersionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    generationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetPolicyResponseContent = typeof GetPolicyResponseContent.Type;

export const GetPolicyVersionRequest = DeletePolicyVersionRequest;

export type GetPolicyVersionRequest = typeof GetPolicyVersionRequest.Type;

export const GetPolicyVersionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      policyName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_7,
          ),
        ),
      ),
      policyDocument: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(404600),
            schemaPattern_13,
          ),
        ),
      ),
      policyVersionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
      ),
      isDefaultVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      creationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      generationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetPolicyVersionResponseContent =
  typeof GetPolicyVersionResponseContent.Type;

export const GetRegistrationCodeRequest = ClearDefaultAuthorizerRequest;

export type GetRegistrationCodeRequest = typeof GetRegistrationCodeRequest.Type;

export const GetRegistrationCodeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      registrationCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(64),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type GetRegistrationCodeResponseContent =
  typeof GetRegistrationCodeResponseContent.Type;

export const GetStatisticsRequest = GetCardinalityRequest;

export type GetStatisticsRequest = typeof GetStatisticsRequest.Type;

export const GetThingConnectivityDataRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingName: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      includeSocketInformation: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type GetThingConnectivityDataRequest =
  typeof GetThingConnectivityDataRequest.Type;

export const GetTopicRuleRequest = DeleteTopicRuleRequest;

export type GetTopicRuleRequest = typeof GetTopicRuleRequest.Type;

export const GetTopicRuleDestinationRequest = DeleteTopicRuleDestinationRequest;

export type GetTopicRuleDestinationRequest =
  typeof GetTopicRuleDestinationRequest.Type;

export const GetV2LoggingOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    verbose: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type GetV2LoggingOptionsRequest = typeof GetV2LoggingOptionsRequest.Type;

export const NotConfiguredException = InternalFailureException;

export type NotConfiguredException = typeof NotConfiguredException.Type;

export const ListAttachedPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      target: Schema_String,
      recursive: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
      pageSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
);

export type ListAttachedPoliciesRequest =
  typeof ListAttachedPoliciesRequest.Type;

export const ListBillingGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    namePrefixFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListBillingGroupsRequest = typeof ListBillingGroupsRequest.Type;

export const ListCACertificatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pageSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    marker: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_27,
        ),
      ),
    ),
    ascendingOrder: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    templateName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(36),
          schemaPattern_20,
        ),
      ),
    ),
  }),
);

export type ListCACertificatesRequest = typeof ListCACertificatesRequest.Type;

export const ListCertificateProvidersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
      ascendingOrder: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type ListCertificateProvidersRequest =
  typeof ListCertificateProvidersRequest.Type;

export const ListCertificatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pageSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    marker: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_27,
        ),
      ),
    ),
    ascendingOrder: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type ListCertificatesRequest = typeof ListCertificatesRequest.Type;

export const ListCertificatesByCARequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      caCertificateId: Schema_String.check(
        Schema_isMinCodePoints(64),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      pageSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
      ascendingOrder: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type ListCertificatesByCARequest =
  typeof ListCertificatesByCARequest.Type;

export const ListCustomMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListCustomMetricsRequest = typeof ListCustomMetricsRequest.Type;

export const ListCustomMetricsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metricNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCustomMetricsResponseContent =
  typeof ListCustomMetricsResponseContent.Type;

export const ListDetectMitigationActionsExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      violationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
      thingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      startTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDetectMitigationActionsExecutionsRequest =
  typeof ListDetectMitigationActionsExecutionsRequest.Type;

export const ListDetectMitigationActionsTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type ListDetectMitigationActionsTasksRequest =
  typeof ListDetectMitigationActionsTasksRequest.Type;

export const ListDimensionsRequest = ListCustomMetricsRequest;

export type ListDimensionsRequest = typeof ListDimensionsRequest.Type;

export const ListDimensionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dimensionNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListDimensionsResponseContent =
  typeof ListDimensionsResponseContent.Type;

export const ListFleetMetricsRequest = ListCustomMetricsRequest;

export type ListFleetMetricsRequest = typeof ListFleetMetricsRequest.Type;

export const ListIndicesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
  }),
);

export type ListIndicesRequest = typeof ListIndicesRequest.Type;

export const ListIndicesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    indexNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListIndicesResponseContent = typeof ListIndicesResponseContent.Type;

export const ListJobTemplatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListJobTemplatesRequest = typeof ListJobTemplatesRequest.Type;

export const ListManagedJobTemplatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      templateName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListManagedJobTemplatesRequest =
  typeof ListManagedJobTemplatesRequest.Type;

export const ListOutgoingCertificatesRequest = ListCertificatesRequest;

export type ListOutgoingCertificatesRequest =
  typeof ListOutgoingCertificatesRequest.Type;

export const ListPackagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListPackagesRequest = typeof ListPackagesRequest.Type;

export const ListPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    marker: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_27,
        ),
      ),
    ),
    pageSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    ascendingOrder: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type ListPoliciesRequest = typeof ListPoliciesRequest.Type;

export const ListPolicyPrincipalsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
      marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
      pageSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      ascendingOrder: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type ListPolicyPrincipalsRequest =
  typeof ListPolicyPrincipalsRequest.Type;

export const ListPolicyPrincipalsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      principals: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      nextMarker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
    }),
  );

export type ListPolicyPrincipalsResponseContent =
  typeof ListPolicyPrincipalsResponseContent.Type;

export const ListPolicyVersionsRequest = DeletePolicyRequest;

export type ListPolicyVersionsRequest = typeof ListPolicyVersionsRequest.Type;

export const ListPrincipalPoliciesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      principal: Schema_String,
      marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
      pageSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      ascendingOrder: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type ListPrincipalPoliciesRequest =
  typeof ListPrincipalPoliciesRequest.Type;

export const ListPrincipalThingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    principal: Schema_String,
  }),
);

export type ListPrincipalThingsRequest = typeof ListPrincipalThingsRequest.Type;

export const ListPrincipalThingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      things: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPrincipalThingsResponseContent =
  typeof ListPrincipalThingsResponseContent.Type;

export const ListProvisioningTemplateVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListProvisioningTemplateVersionsRequest =
  typeof ListProvisioningTemplateVersionsRequest.Type;

export const ListProvisioningTemplatesRequest = ListJobTemplatesRequest;

export type ListProvisioningTemplatesRequest =
  typeof ListProvisioningTemplatesRequest.Type;

export const ListRelatedResourcesForAuditFindingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      findingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
  );

export type ListRelatedResourcesForAuditFindingRequest =
  typeof ListRelatedResourcesForAuditFindingRequest.Type;

export const ListRoleAliasesRequest = ListCertificatesRequest;

export type ListRoleAliasesRequest = typeof ListRoleAliasesRequest.Type;

export const ListRoleAliasesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      roleAliases: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_12,
            ),
          ),
        ),
      ),
      nextMarker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
    }),
);

export type ListRoleAliasesResponseContent =
  typeof ListRoleAliasesResponseContent.Type;

export const ListScheduledAuditsRequest = ListCustomMetricsRequest;

export type ListScheduledAuditsRequest = typeof ListScheduledAuditsRequest.Type;

export const ListSecurityProfilesRequest = /* @__PURE__ */ initializeSchema(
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
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      dimensionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      metricName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListSecurityProfilesRequest =
  typeof ListSecurityProfilesRequest.Type;

export const ListSecurityProfilesForTargetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      recursive: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      securityProfileTargetArn: Schema_String,
    }),
  );

export type ListSecurityProfilesForTargetRequest =
  typeof ListSecurityProfilesForTargetRequest.Type;

export const ListStreamsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ascendingOrder: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type ListStreamsRequest = typeof ListStreamsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTargetsForPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policyName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
      marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
      pageSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
);

export type ListTargetsForPolicyRequest =
  typeof ListTargetsForPolicyRequest.Type;

export const ListTargetsForPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      targets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      nextMarker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
    }),
  );

export type ListTargetsForPolicyResponseContent =
  typeof ListTargetsForPolicyResponseContent.Type;

export const ListTargetsForSecurityProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      securityProfileName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
  );

export type ListTargetsForSecurityProfileRequest =
  typeof ListTargetsForSecurityProfileRequest.Type;

export const ListThingGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    parentGroup: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    namePrefixFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    recursive: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type ListThingGroupsRequest = typeof ListThingGroupsRequest.Type;

export const ListThingGroupsForThingRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
);

export type ListThingGroupsForThingRequest =
  typeof ListThingGroupsForThingRequest.Type;

export const ListThingPrincipalsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    thingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
  }),
);

export type ListThingPrincipalsRequest = typeof ListThingPrincipalsRequest.Type;

export const ListThingPrincipalsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      principals: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListThingPrincipalsResponseContent =
  typeof ListThingPrincipalsResponseContent.Type;

export const ListThingRegistrationTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(40),
            ),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListThingRegistrationTasksResponseContent =
  typeof ListThingRegistrationTasksResponseContent.Type;

export const ListThingTypesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    thingTypeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListThingTypesRequest = typeof ListThingTypesRequest.Type;

export const ListThingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    attributeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_29,
        ),
      ),
    ),
    attributeValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(800),
          schemaPattern_30,
        ),
      ),
    ),
    thingTypeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    usePrefixAttributeValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type ListThingsRequest = typeof ListThingsRequest.Type;

export const ListThingsInBillingGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      billingGroupName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
);

export type ListThingsInBillingGroupRequest =
  typeof ListThingsInBillingGroupRequest.Type;

export const ListThingsInBillingGroupResponseContent =
  ListPrincipalThingsResponseContent;

export type ListThingsInBillingGroupResponseContent =
  typeof ListThingsInBillingGroupResponseContent.Type;

export const ListThingsInThingGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingGroupName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      recursive: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
);

export type ListThingsInThingGroupRequest =
  typeof ListThingsInThingGroupRequest.Type;

export const ListThingsInThingGroupResponseContent =
  ListPrincipalThingsResponseContent;

export type ListThingsInThingGroupResponseContent =
  typeof ListThingsInThingGroupResponseContent.Type;

export const ListTopicRuleDestinationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTopicRuleDestinationsRequest =
  typeof ListTopicRuleDestinationsRequest.Type;

export const ListTopicRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topic: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ruleDisabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type ListTopicRulesRequest = typeof ListTopicRulesRequest.Type;

export const RegisterCACertificateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      certificateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(64),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type RegisterCACertificateResponseContent =
  typeof RegisterCACertificateResponseContent.Type;

export const RegistrationCodeValidationException = InternalFailureException;

export type RegistrationCodeValidationException =
  typeof RegistrationCodeValidationException.Type;

export const RegisterCertificateResponseContent =
  RegisterCACertificateResponseContent;

export type RegisterCertificateResponseContent =
  typeof RegisterCertificateResponseContent.Type;

export const CertificateConflictException = InternalFailureException;

export type CertificateConflictException =
  typeof CertificateConflictException.Type;

export const RegisterCertificateWithoutCAResponseContent =
  RegisterCACertificateResponseContent;

export type RegisterCertificateWithoutCAResponseContent =
  typeof RegisterCertificateWithoutCAResponseContent.Type;

export const ResourceRegistrationFailureException = InternalFailureException;

export type ResourceRegistrationFailureException =
  typeof ResourceRegistrationFailureException.Type;

export const RejectCertificateTransferRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateId: Schema_String.check(
        Schema_isMinCodePoints(64),
        Schema_isMaxCodePoints(64),
        schemaPattern,
      ),
      rejectReason: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_13,
          ),
        ),
      ),
    }),
  );

export type RejectCertificateTransferRequest =
  typeof RejectCertificateTransferRequest.Type;

export const RemoveThingFromBillingGroupRequest = AddThingToBillingGroupRequest;

export type RemoveThingFromBillingGroupRequest =
  typeof RemoveThingFromBillingGroupRequest.Type;

export const RemoveThingFromThingGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      thingGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      thingGroupArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      thingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      thingArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type RemoveThingFromThingGroupRequest =
  typeof RemoveThingFromThingGroupRequest.Type;

export const SearchIndexRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    indexName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    queryString: Schema_String.check(Schema_isMinLength(1)),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    queryVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type SearchIndexRequest = typeof SearchIndexRequest.Type;

export const SetDefaultAuthorizerRequest = DeleteAuthorizerRequest;

export type SetDefaultAuthorizerRequest =
  typeof SetDefaultAuthorizerRequest.Type;

export const SetDefaultAuthorizerResponseContent =
  CreateAuthorizerResponseContent;

export type SetDefaultAuthorizerResponseContent =
  typeof SetDefaultAuthorizerResponseContent.Type;

export const SetDefaultPolicyVersionRequest = DeletePolicyVersionRequest;

export type SetDefaultPolicyVersionRequest =
  typeof SetDefaultPolicyVersionRequest.Type;

export const StartAuditMitigationActionsTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type StartAuditMitigationActionsTaskResponseContent =
  typeof StartAuditMitigationActionsTaskResponseContent.Type;

export const TaskAlreadyExistsException = InternalFailureException;

export type TaskAlreadyExistsException = typeof TaskAlreadyExistsException.Type;

export const StartDetectMitigationActionsTaskResponseContent =
  StartAuditMitigationActionsTaskResponseContent;

export type StartDetectMitigationActionsTaskResponseContent =
  typeof StartDetectMitigationActionsTaskResponseContent.Type;

export const StartOnDemandAuditTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      targetCheckNames: Schema_Array(Schema_String),
    }),
);

export type StartOnDemandAuditTaskRequest =
  typeof StartOnDemandAuditTaskRequest.Type;

export const StartOnDemandAuditTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(40),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type StartOnDemandAuditTaskResponseContent =
  typeof StartOnDemandAuditTaskResponseContent.Type;

export const StartThingRegistrationTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateBody: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(10240),
        schemaPattern_13,
      ),
      inputFileBucket: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(256),
        schemaPattern_25,
      ),
      inputFileKey: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_26,
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
      ),
    }),
  );

export type StartThingRegistrationTaskRequest =
  typeof StartThingRegistrationTaskRequest.Type;

export const StartThingRegistrationTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(40),
          ),
        ),
      ),
    }),
  );

export type StartThingRegistrationTaskResponseContent =
  typeof StartThingRegistrationTaskResponseContent.Type;

export const StopThingRegistrationTaskRequest =
  DescribeThingRegistrationTaskRequest;

export type StopThingRegistrationTaskRequest =
  typeof StopThingRegistrationTaskRequest.Type;

export const TestInvokeAuthorizerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      isAuthenticated: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      principalId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_32,
          ),
        ),
      ),
      policyDocuments: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(404600),
              schemaPattern_13,
            ),
          ),
        ),
      ),
      refreshAfterInSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      disconnectAfterInSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type TestInvokeAuthorizerResponseContent =
  typeof TestInvokeAuthorizerResponseContent.Type;

export const InvalidResponseException = InternalFailureException;

export type InvalidResponseException = typeof InvalidResponseException.Type;

export const TransferCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateId: Schema_String.check(
      Schema_isMinCodePoints(64),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    targetAwsAccount: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(12),
      schemaPattern_19,
    ),
    transferMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
  }),
);

export type TransferCertificateRequest = typeof TransferCertificateRequest.Type;

export const TransferCertificateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      transferredCertificateArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type TransferCertificateResponseContent =
  typeof TransferCertificateResponseContent.Type;

export const TransferConflictException = InternalFailureException;

export type TransferConflictException = typeof TransferConflictException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_33,
      ),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateAuthorizerResponseContent = CreateAuthorizerResponseContent;

export type UpdateAuthorizerResponseContent =
  typeof UpdateAuthorizerResponseContent.Type;

export const UpdateBillingGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type UpdateBillingGroupResponseContent =
  typeof UpdateBillingGroupResponseContent.Type;

export const UpdateCertificateProviderResponseContent =
  CreateCertificateProviderResponseContent;

export type UpdateCertificateProviderResponseContent =
  typeof UpdateCertificateProviderResponseContent.Type;

export const UpdateCommandRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commandId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern_14,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_14,
        ),
      ),
    ),
    deprecated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type UpdateCommandRequest = typeof UpdateCommandRequest.Type;

export const UpdateCommandResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      commandId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_14,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2028),
            schemaPattern_14,
          ),
        ),
      ),
      deprecated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      lastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type UpdateCommandResponseContent =
  typeof UpdateCommandResponseContent.Type;

export const UpdateCustomMetricRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metricName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    displayName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern_10,
    ),
  }),
);

export type UpdateCustomMetricRequest = typeof UpdateCustomMetricRequest.Type;

export const UpdateDimensionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    stringValues: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
  }),
);

export type UpdateDimensionRequest = typeof UpdateDimensionRequest.Type;

export const UpdateDomainConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainConfigurationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_23,
          ),
        ),
      ),
      domainConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type UpdateDomainConfigurationResponseContent =
  typeof UpdateDomainConfigurationResponseContent.Type;

export const UpdateDynamicThingGroupResponseContent =
  UpdateBillingGroupResponseContent;

export type UpdateDynamicThingGroupResponseContent =
  typeof UpdateDynamicThingGroupResponseContent.Type;

export const UpdateMitigationActionResponseContent =
  CreateMitigationActionResponseContent;

export type UpdateMitigationActionResponseContent =
  typeof UpdateMitigationActionResponseContent.Type;

export const UpdatePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    packageName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    defaultVersionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    unsetDefaultVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type UpdatePackageRequest = typeof UpdatePackageRequest.Type;

export const UpdateRoleAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleAlias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_12,
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    credentialDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(900).annotate({
            expected: "a value greater than or equal to 900",
          }),
          Schema_isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
    ),
  }),
);

export type UpdateRoleAliasRequest = typeof UpdateRoleAliasRequest.Type;

export const UpdateRoleAliasResponseContent = CreateRoleAliasResponseContent;

export type UpdateRoleAliasResponseContent =
  typeof UpdateRoleAliasResponseContent.Type;

export const UpdateScheduledAuditResponseContent =
  CreateScheduledAuditResponseContent;

export type UpdateScheduledAuditResponseContent =
  typeof UpdateScheduledAuditResponseContent.Type;

export const UpdateStreamResponseContent = CreateStreamResponseContent;

export type UpdateStreamResponseContent =
  typeof UpdateStreamResponseContent.Type;

export const UpdateThingGroupResponseContent =
  UpdateBillingGroupResponseContent;

export type UpdateThingGroupResponseContent =
  typeof UpdateThingGroupResponseContent.Type;

export const UpdateThingGroupsForThingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      thingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      thingGroupsToAdd: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      thingGroupsToRemove: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_2,
            ),
          ),
        ),
      ),
      overrideDynamicGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type UpdateThingGroupsForThingRequest =
  typeof UpdateThingGroupsForThingRequest.Type;

export const SbomValidationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SbomValidationStatus" }),
);

export type SbomValidationStatus = typeof SbomValidationStatus.Type;

export const ThingPrincipalType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThingPrincipalType" }),
);

export type ThingPrincipalType = typeof ThingPrincipalType.Type;

export const DetailsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), schemaPattern_6),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "DetailsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DetailsMap = typeof DetailsMap.Type;

export const PublicKeyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(5120),
      schemaPattern_13,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "PublicKeyMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PublicKeyMap = typeof PublicKeyMap.Type;

export const AuthorizerStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthorizerStatus" }),
);

export type AuthorizerStatus = typeof AuthorizerStatus.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_33,
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
        ),
      ),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const BillingGroupProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    billingGroupDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "BillingGroupProperties" }),
);

export type BillingGroupProperties = typeof BillingGroupProperties.Type;

export const CertificateProviderOperation = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CertificateProviderOperation" }),
);

export type CertificateProviderOperation =
  typeof CertificateProviderOperation.Type;

export const CommandNamespace = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CommandNamespace" }),
);

export type CommandNamespace = typeof CommandNamespace.Type;

export const CommandPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    content: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    contentType: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
  }).annotate({ identifier: "CommandPayload" }),
);

export type CommandPayload = typeof CommandPayload.Type;

export const CustomMetricType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomMetricType" }),
);

export type CustomMetricType = typeof CustomMetricType.Type;

export const DimensionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DimensionType" }),
);

export type DimensionType = typeof DimensionType.Type;

export const AuthorizerConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    defaultAuthorizerName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    allowAuthorizerOverride: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "AuthorizerConfig" }),
);

export type AuthorizerConfig = typeof AuthorizerConfig.Type;

export const ServiceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceType" }),
);

export type ServiceType = typeof ServiceType.Type;

export const TlsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    securityPolicy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "TlsConfig" }),
);

export type TlsConfig = typeof TlsConfig.Type;

export const ServerCertificateConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enableOCSPCheck: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ocspLambdaArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(140),
        ),
      ),
    ),
    ocspAuthorizedResponderArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
  }).annotate({ identifier: "ServerCertificateConfig" }),
);

export type ServerCertificateConfig = typeof ServerCertificateConfig.Type;

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthenticationType" }),
);

export type AuthenticationType = typeof AuthenticationType.Type;

export const ApplicationProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApplicationProtocol" }),
);

export type ApplicationProtocol = typeof ApplicationProtocol.Type;

export const ClientCertificateConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientCertificateCallbackArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "ClientCertificateConfig" }),
);

export type ClientCertificateConfig = typeof ClientCertificateConfig.Type;

export const FleetMetricUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FleetMetricUnit" }),
);

export type FleetMetricUnit = typeof FleetMetricUnit.Type;

export const PresignedUrlConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    expiresInSec: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(3600).annotate({
            expected: "a value less than or equal to 3600",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "PresignedUrlConfig" }),
);

export type PresignedUrlConfig = typeof PresignedUrlConfig.Type;

export const TargetSelection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetSelection" }),
);

export type TargetSelection = typeof TargetSelection.Type;

export const TimeoutConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inProgressTimeoutInMinutes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TimeoutConfig" }),
);

export type TimeoutConfig = typeof TimeoutConfig.Type;

export const ParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30720),
      schemaPattern_6,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "ParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ParameterMap = typeof ParameterMap.Type;

export const MaintenanceWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    durationInMinutes: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(1430).annotate({
        expected: "a value less than or equal to 1430",
      }),
    ),
  }).annotate({ identifier: "MaintenanceWindow" }),
);

export type MaintenanceWindow = typeof MaintenanceWindow.Type;

export const KeyPair = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PublicKey: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    PrivateKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
        ),
      ),
    ),
  }).annotate({ identifier: "KeyPair" }),
);

export type KeyPair = typeof KeyPair.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Protocol" }),
);

export type Protocol = typeof Protocol.Type;

export const AwsJobPresignedUrlConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    expiresInSec: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AwsJobPresignedUrlConfig" }),
);

export type AwsJobPresignedUrlConfig = typeof AwsJobPresignedUrlConfig.Type;

export const AwsJobTimeoutConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inProgressTimeoutInMinutes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AwsJobTimeoutConfig" }),
);

export type AwsJobTimeoutConfig = typeof AwsJobTimeoutConfig.Type;

export const AdditionalParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(4096),
      schemaPattern_13,
    ),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AdditionalParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AdditionalParameterMap = typeof AdditionalParameterMap.Type;

export const OTAUpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OTAUpdateStatus" }),
);

export type OTAUpdateStatus = typeof OTAUpdateStatus.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_33,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const ResourceAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), schemaPattern_6),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(Schema_isMinLength(1), schemaPattern_2),
      ).annotate({
        identifier: "ResourceAttributes",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type ResourceAttributes = typeof ResourceAttributes.Type;

export const PackageVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PackageVersionStatus" }),
);

export type PackageVersionStatus = typeof PackageVersionStatus.Type;

export const ProvisioningHook = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    payloadVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(32),
          schemaPattern_34,
        ),
      ),
    ),
    targetArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "ProvisioningHook" }),
);

export type ProvisioningHook = typeof ProvisioningHook.Type;

export const TemplateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TemplateType" }),
);

export type TemplateType = typeof TemplateType.Type;

export const AuditFrequency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuditFrequency" }),
);

export type AuditFrequency = typeof AuditFrequency.Type;

export const DayOfWeek = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DayOfWeek" }),
);

export type DayOfWeek = typeof DayOfWeek.Type;

export const MetricsExportConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mqttTopic: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "MetricsExportConfig" }),
);

export type MetricsExportConfig = typeof MetricsExportConfig.Type;

export const LogTargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogTargetType" }),
);

export type LogTargetType = typeof LogTargetType.Type;

export const AuditMitigationActionsTaskStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "AuditMitigationActionsTaskStatus" }),
  );

export type AuditMitigationActionsTaskStatus =
  typeof AuditMitigationActionsTaskStatus.Type;

export const AuditCheckToActionsMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AuditCheckToActionsMapping",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AuditCheckToActionsMapping = typeof AuditCheckToActionsMapping.Type;

export const AuditTaskStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuditTaskStatus" }),
);

export type AuditTaskStatus = typeof AuditTaskStatus.Type;

export const AuditTaskType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuditTaskType" }),
);

export type AuditTaskType = typeof AuditTaskType.Type;

export const TaskStatistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    totalChecks: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    inProgressChecks: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    waitingForDataCollectionChecks: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    compliantChecks: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nonCompliantChecks: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    failedChecks: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    canceledChecks: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "TaskStatistics" }),
);

export type TaskStatistics = typeof TaskStatistics.Type;

export const BillingGroupMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "BillingGroupMetadata" }),
);

export type BillingGroupMetadata = typeof BillingGroupMetadata.Type;

export const RegistrationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateBody: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(10240),
          schemaPattern_13,
        ),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    templateName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(36),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "RegistrationConfig" }),
);

export type RegistrationConfig = typeof RegistrationConfig.Type;

export const DomainConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainConfigurationStatus" }),
);

export type DomainConfigurationStatus = typeof DomainConfigurationStatus.Type;

export const DomainType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DomainType" }),
);

export type DomainType = typeof DomainType.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const IndexStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IndexStatus" }),
);

export type IndexStatus = typeof IndexStatus.Type;

export const DocumentParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_6,
        ),
      ),
    ),
    regex: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    example: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    optional: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "DocumentParameter" }),
);

export type DocumentParameter = typeof DocumentParameter.Type;

export const MitigationActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MitigationActionType" }),
);

export type MitigationActionType = typeof MitigationActionType.Type;

export const RoleAliasDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleAlias: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    roleAliasArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_19,
        ),
      ),
    ),
    credentialDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(900).annotate({
            expected: "a value greater than or equal to 900",
          }),
          Schema_isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RoleAliasDescription" }),
);

export type RoleAliasDescription = typeof RoleAliasDescription.Type;

export const Attributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(800),
      schemaPattern_30,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_29,
      ),
    ).annotate({
      identifier: "Attributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Attributes = typeof Attributes.Type;

export const DynamicGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DynamicGroupStatus" }),
);

export type DynamicGroupStatus = typeof DynamicGroupStatus.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const ThingTypeMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deprecated: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    deprecationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ThingTypeMetadata" }),
);

export type ThingTypeMetadata = typeof ThingTypeMetadata.Type;

export const Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    count: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Bucket" }),
);

export type Bucket = typeof Bucket.Type;

export const CommandExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CommandExecutionStatus" }),
);

export type CommandExecutionStatus = typeof CommandExecutionStatus.Type;

export const StatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reasonCode: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(64),
      schemaPattern_35,
    ),
    reasonDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_14,
        ),
      ),
    ),
  }).annotate({ identifier: "StatusReason" }),
);

export type StatusReason = typeof StatusReason.Type;

export const EffectivePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
    policyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    policyDocument: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(404600),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "EffectivePolicy" }),
);

export type EffectivePolicy = typeof EffectivePolicy.Type;

export const LogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogLevel" }),
);

export type LogLevel = typeof LogLevel.Type;

export const VersionUpdateByJobsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "VersionUpdateByJobsConfig" }),
);

export type VersionUpdateByJobsConfig = typeof VersionUpdateByJobsConfig.Type;

export const PercentPair = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    percent: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
  }).annotate({ identifier: "PercentPair" }),
);

export type PercentPair = typeof PercentPair.Type;

export const Statistics = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    count: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    average: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    sum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    minimum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    maximum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    sumOfSquares: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    variance: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    stdDeviation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Statistics" }),
);

export type Statistics = typeof Statistics.Type;

export const DisconnectReasonValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DisconnectReasonValue" }),
);

export type DisconnectReasonValue = typeof DisconnectReasonValue.Type;

export const BehaviorCriteriaType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BehaviorCriteriaType" }),
);

export type BehaviorCriteriaType = typeof BehaviorCriteriaType.Type;

export const VerificationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VerificationState" }),
);

export type VerificationState = typeof VerificationState.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
    policyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Policy" }),
);

export type Policy = typeof Policy.Type;

export const AuditMitigationActionsExecutionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "AuditMitigationActionsExecutionStatus",
    }),
  );

export type AuditMitigationActionsExecutionStatus =
  typeof AuditMitigationActionsExecutionStatus.Type;

export const AuthorizerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authorizerName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    authorizerArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "AuthorizerSummary" }),
);

export type AuthorizerSummary = typeof AuthorizerSummary.Type;

export const GroupNameAndArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    groupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    groupArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "GroupNameAndArn" }),
);

export type GroupNameAndArn = typeof GroupNameAndArn.Type;

export const CertificateProviderSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateProviderName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    certificateProviderArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "CertificateProviderSummary" }),
);

export type CertificateProviderSummary = typeof CertificateProviderSummary.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const TimeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    after: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    before: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
  }).annotate({ identifier: "TimeFilter" }),
);

export type TimeFilter = typeof TimeFilter.Type;

export const CommandSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commandArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    commandId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern_14,
        ),
      ),
    ),
    deprecated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    pendingDeletion: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "CommandSummary" }),
);

export type CommandSummary = typeof CommandSummary.Type;

export const FleetMetricNameAndArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metricName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_17,
        ),
      ),
    ),
    metricArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "FleetMetricNameAndArn" }),
);

export type FleetMetricNameAndArn = typeof FleetMetricNameAndArn.Type;

export const JobExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobExecutionStatus" }),
);

export type JobExecutionStatus = typeof JobExecutionStatus.Type;

export const JobTemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobTemplateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_18,
        ),
      ),
    ),
    jobTemplateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_6,
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "JobTemplateSummary" }),
);

export type JobTemplateSummary = typeof JobTemplateSummary.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const ManagedJobTemplateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_18,
        ),
      ),
    ),
    templateName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_6,
        ),
      ),
    ),
    environments: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_6)),
      ),
    ),
    templateVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
    ),
  }).annotate({ identifier: "ManagedJobTemplateSummary" }),
);

export type ManagedJobTemplateSummary = typeof ManagedJobTemplateSummary.Type;

export const DimensionValueOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DimensionValueOperator" }),
);

export type DimensionValueOperator = typeof DimensionValueOperator.Type;

export const MitigationActionIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    actionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "MitigationActionIdentifier" }),
);

export type MitigationActionIdentifier = typeof MitigationActionIdentifier.Type;

export const OTAUpdateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    otaUpdateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    otaUpdateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "OTAUpdateSummary" }),
);

export type OTAUpdateSummary = typeof OTAUpdateSummary.Type;

export const OutgoingCertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    certificateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(64),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    transferredTo: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_19,
        ),
      ),
    ),
    transferDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    transferMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "OutgoingCertificate" }),
);

export type OutgoingCertificate = typeof OutgoingCertificate.Type;

export const PackageSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    packageName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    defaultVersionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PackageSummary" }),
);

export type PackageSummary = typeof PackageSummary.Type;

export const PolicyVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    versionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
    isDefaultVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    createDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PolicyVersion" }),
);

export type PolicyVersion = typeof PolicyVersion.Type;

export const ProvisioningTemplateVersionSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      versionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      creationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      isDefaultVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "ProvisioningTemplateVersionSummary" }),
  );

export type ProvisioningTemplateVersionSummary =
  typeof ProvisioningTemplateVersionSummary.Type;

export const SbomValidationResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SbomValidationResult" }),
);

export type SbomValidationResult = typeof SbomValidationResult.Type;

export const SecurityProfileIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    arn: Schema_String,
  }).annotate({ identifier: "SecurityProfileIdentifier" }),
);

export type SecurityProfileIdentifier = typeof SecurityProfileIdentifier.Type;

export const StreamSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    streamArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    streamVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "StreamSummary" }),
);

export type StreamSummary = typeof StreamSummary.Type;

export const SecurityProfileTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String,
  }).annotate({ identifier: "SecurityProfileTarget" }),
);

export type SecurityProfileTarget = typeof SecurityProfileTarget.Type;

export const ReportType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReportType" }),
);

export type ReportType = typeof ReportType.Type;

export const TopicRuleListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ruleName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_22,
        ),
      ),
    ),
    topicPattern: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ruleDisabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "TopicRuleListItem" }),
);

export type TopicRuleListItem = typeof TopicRuleListItem.Type;

export const CertificateMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CertificateMode" }),
);

export type CertificateMode = typeof CertificateMode.Type;

export const CertificateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CertificateStatus" }),
);

export type CertificateStatus = typeof CertificateStatus.Type;

export const Parameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(4096),
      schemaPattern_13,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "Parameters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Parameters = typeof Parameters.Type;

export const ResourceArns = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ResourceArns",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResourceArns = typeof ResourceArns.Type;

export const DetectMitigationActionsTaskTarget =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      violationIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_8,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
        ),
      ),
      securityProfileName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      behaviorName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "DetectMitigationActionsTaskTarget" }),
  );

export type DetectMitigationActionsTaskTarget =
  typeof DetectMitigationActionsTaskTarget.Type;

export const ViolationEventOccurrenceRange = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "ViolationEventOccurrenceRange" }),
);

export type ViolationEventOccurrenceRange =
  typeof ViolationEventOccurrenceRange.Type;

export const MqttContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    username: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65535),
          schemaPattern_13,
        ),
      ),
    ),
    password: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65535),
        ),
      ),
    ),
    clientId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65535),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "MqttContext" }),
);

export type MqttContext = typeof MqttContext.Type;

export const TlsContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serverName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(253),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "TlsContext" }),
);

export type TlsContext = typeof TlsContext.Type;

export const CACertificateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CACertificateStatus" }),
);

export type CACertificateStatus = typeof CACertificateStatus.Type;

export const AutoRegistrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AutoRegistrationStatus" }),
);

export type AutoRegistrationStatus = typeof AutoRegistrationStatus.Type;

export const PackageVersionAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PackageVersionAction" }),
);

export type PackageVersionAction = typeof PackageVersionAction.Type;

export const TopicRuleDestinationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TopicRuleDestinationStatus" }),
);

export type TopicRuleDestinationStatus = typeof TopicRuleDestinationStatus.Type;

export const ValidationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "ValidationError" }),
);

export type ValidationError = typeof ValidationError.Type;

export const S3Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    key: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3Location" }),
);

export type S3Location = typeof S3Location.Type;

export const PolicyVersionIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_7,
        ),
      ),
    ),
    policyVersionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_19)),
    ),
  }).annotate({ identifier: "PolicyVersionIdentifier" }),
);

export type PolicyVersionIdentifier = typeof PolicyVersionIdentifier.Type;

export const IssuerCertificateIdentifier = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      issuerCertificateSubject: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      issuerId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      issuerCertificateSerialNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(20),
            schemaPattern_37,
          ),
        ),
      ),
    }).annotate({ identifier: "IssuerCertificateIdentifier" }),
);

export type IssuerCertificateIdentifier =
  typeof IssuerCertificateIdentifier.Type;

export const CommandParameterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CommandParameterType" }),
);

export type CommandParameterType = typeof CommandParameterType.Type;

export const CommandParameterValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    B: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    I: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    L: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    D: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    BIN: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    UL: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_38,
        ),
      ),
    ),
  }).annotate({ identifier: "CommandParameterValue" }),
);

export type CommandParameterValue = typeof CommandParameterValue.Type;

export const AggregationTypeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AggregationTypeName" }),
);

export type AggregationTypeName = typeof AggregationTypeName.Type;

export const JobEndBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobEndBehavior" }),
);

export type JobEndBehavior = typeof JobEndBehavior.Type;

export const AddThingsToThingGroupParams = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingGroupNames: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      overrideDynamicGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "AddThingsToThingGroupParams" }),
);

export type AddThingsToThingGroupParams =
  typeof AddThingsToThingGroupParams.Type;

export const PublishFindingToSnsParams = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    topicArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(350),
    ),
  }).annotate({ identifier: "PublishFindingToSnsParams" }),
);

export type PublishFindingToSnsParams = typeof PublishFindingToSnsParams.Type;

export const AttributesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(4096),
      schemaPattern_13,
    ),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AttributesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AttributesMap = typeof AttributesMap.Type;

export const AlertTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    alertTargetArn: Schema_String,
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "AlertTarget" }),
);

export type AlertTarget = typeof AlertTarget.Type;

export const HttpUrlDestinationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      confirmationUrl: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2000),
      ),
    }).annotate({ identifier: "HttpUrlDestinationConfiguration" }),
);

export type HttpUrlDestinationConfiguration =
  typeof HttpUrlDestinationConfiguration.Type;

export const VpcDestinationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      subnetIds: Schema_Array(Schema_String),
      securityGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      vpcId: Schema_String,
      roleArn: Schema_String,
    }).annotate({ identifier: "VpcDestinationConfiguration" }),
);

export type VpcDestinationConfiguration =
  typeof VpcDestinationConfiguration.Type;

export const HttpUrlDestinationProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      confirmationUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
    }).annotate({ identifier: "HttpUrlDestinationProperties" }),
);

export type HttpUrlDestinationProperties =
  typeof HttpUrlDestinationProperties.Type;

export const VpcDestinationProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subnetIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    securityGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    vpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VpcDestinationProperties" }),
);

export type VpcDestinationProperties = typeof VpcDestinationProperties.Type;

export const AuditNotificationTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    enabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "AuditNotificationTarget" }),
);

export type AuditNotificationTarget = typeof AuditNotificationTarget.Type;

export const AuditFindingSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuditFindingSeverity" }),
);

export type AuditFindingSeverity = typeof AuditFindingSeverity.Type;

export const TaskStatisticsForAuditCheck = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      totalFindingsCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      failedFindingsCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      succeededFindingsCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      skippedFindingsCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      canceledFindingsCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "TaskStatisticsForAuditCheck" }),
);

export type TaskStatisticsForAuditCheck =
  typeof TaskStatisticsForAuditCheck.Type;

export const AuditCheckToReasonCodeFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(25),
      ),
    ).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "AuditCheckToReasonCodeFilter",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type AuditCheckToReasonCodeFilter =
  typeof AuditCheckToReasonCodeFilter.Type;

export const CertificateValidity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    notBefore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    notAfter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CertificateValidity" }),
);

export type CertificateValidity = typeof CertificateValidity.Type;

export const TransferData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    transferMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    rejectReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_13,
        ),
      ),
    ),
    transferDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    acceptDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    rejectDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TransferData" }),
);

export type TransferData = typeof TransferData.Type;

export const DetectMitigationActionsTaskStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DetectMitigationActionsTaskStatus" }),
  );

export type DetectMitigationActionsTaskStatus =
  typeof DetectMitigationActionsTaskStatus.Type;

export const DetectMitigationActionsTaskStatistics =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actionsExecuted: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      actionsSkipped: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      actionsFailed: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "DetectMitigationActionsTaskStatistics" }),
  );

export type DetectMitigationActionsTaskStatistics =
  typeof DetectMitigationActionsTaskStatistics.Type;

export const ServerCertificateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServerCertificateStatus" }),
);

export type ServerCertificateStatus = typeof ServerCertificateStatus.Type;

export const ConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigurationStatus" }),
);

export type ConfigurationStatus = typeof ConfigurationStatus.Type;

export const Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "Configuration" }),
);

export type Configuration = typeof Configuration.Type;

export const JobProcessDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    processingTargets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    numberOfCanceledThings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfSucceededThings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfFailedThings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfRejectedThings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfQueuedThings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfInProgressThings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfRemovedThings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfTimedOutThings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "JobProcessDetails" }),
);

export type JobProcessDetails = typeof JobProcessDetails.Type;

export const ScheduledJobRollout = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
  }).annotate({ identifier: "ScheduledJobRollout" }),
);

export type ScheduledJobRollout = typeof ScheduledJobRollout.Type;

export const ModelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ModelStatus" }),
);

export type ModelStatus = typeof ModelStatus.Type;

export const TermsAggregation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxBuckets: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "TermsAggregation" }),
);

export type TermsAggregation = typeof TermsAggregation.Type;

export const CommandExecutionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    B: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    BIN: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
  }).annotate({ identifier: "CommandExecutionResult" }),
);

export type CommandExecutionResult = typeof CommandExecutionResult.Type;

export const ThingIndexingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThingIndexingMode" }),
);

export type ThingIndexingMode = typeof ThingIndexingMode.Type;

export const ThingConnectivityIndexingMode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ThingConnectivityIndexingMode" }),
);

export type ThingConnectivityIndexingMode =
  typeof ThingConnectivityIndexingMode.Type;

export const DeviceDefenderIndexingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeviceDefenderIndexingMode" }),
);

export type DeviceDefenderIndexingMode = typeof DeviceDefenderIndexingMode.Type;

export const NamedShadowIndexingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NamedShadowIndexingMode" }),
);

export type NamedShadowIndexingMode = typeof NamedShadowIndexingMode.Type;

export const ThingGroupIndexingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ThingGroupIndexingMode" }),
);

export type ThingGroupIndexingMode = typeof ThingGroupIndexingMode.Type;

export const ErrorInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ErrorInfo" }),
);

export type ErrorInfo = typeof ErrorInfo.Type;

export const MetricValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    count: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    cidrs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(43),
            schemaPattern_40,
          ),
        ),
      ),
    ),
    ports: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(65535).annotate({
              expected: "a value less than or equal to 65535",
            }),
          ),
        ),
      ),
    ),
    number: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    numbers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    ),
    strings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "MetricValue" }),
);

export type MetricValue = typeof MetricValue.Type;

export const DetectMitigationActionExecutionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DetectMitigationActionExecutionStatus",
    }),
  );

export type DetectMitigationActionExecutionStatus =
  typeof DetectMitigationActionExecutionStatus.Type;

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof ResourceType.Type;

export const StringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "StringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type StringMap = typeof StringMap.Type;

export const SbomValidationErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SbomValidationErrorCode" }),
);

export type SbomValidationErrorCode = typeof SbomValidationErrorCode.Type;

export const HttpUrlDestinationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    confirmationUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
  }).annotate({ identifier: "HttpUrlDestinationSummary" }),
);

export type HttpUrlDestinationSummary = typeof HttpUrlDestinationSummary.Type;

export const VpcDestinationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    subnetIds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    securityGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    vpcId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VpcDestinationSummary" }),
);

export type VpcDestinationSummary = typeof VpcDestinationSummary.Type;

export const ViolationEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ViolationEventType" }),
);

export type ViolationEventType = typeof ViolationEventType.Type;

export const ThingConnectivity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connected: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    timestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    disconnectReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    keepAliveDuration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    cleanSession: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    sessionExpiry: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    clientId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ThingConnectivity" }),
);

export type ThingConnectivity = typeof ThingConnectivity.Type;

export const ActionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ActionType" }),
);

export type ActionType = typeof ActionType.Type;

export const AuthDecision = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthDecision" }),
);

export type AuthDecision = typeof AuthDecision.Type;

export const HttpHeaders = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(8192),
      schemaPattern_13,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(8192),
        schemaPattern_13,
      ),
    ).annotate({
      identifier: "HttpHeaders",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type HttpHeaders = typeof HttpHeaders.Type;

export const OutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputFormat" }),
);

export type OutputFormat = typeof OutputFormat.Type;

export const CommandParameterValueComparisonOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CommandParameterValueComparisonOperator",
    }),
  );

export type CommandParameterValueComparisonOperator =
  typeof CommandParameterValueComparisonOperator.Type;

export const RateIncreaseCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    numberOfNotifiedThings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    numberOfSucceededThings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RateIncreaseCriteria" }),
);

export type RateIncreaseCriteria = typeof RateIncreaseCriteria.Type;

export const JobExecutionFailureType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "JobExecutionFailureType" }),
);

export type JobExecutionFailureType = typeof JobExecutionFailureType.Type;

export const AbortAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AbortAction" }),
);

export type AbortAction = typeof AbortAction.Type;

export const RetryableFailureType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RetryableFailureType" }),
);

export type RetryableFailureType = typeof RetryableFailureType.Type;

export const DeviceCertificateUpdateAction = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DeviceCertificateUpdateAction" }),
);

export type DeviceCertificateUpdateAction =
  typeof DeviceCertificateUpdateAction.Type;

export const CACertificateUpdateAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CACertificateUpdateAction" }),
);

export type CACertificateUpdateAction = typeof CACertificateUpdateAction.Type;

export const PolicyTemplateName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PolicyTemplateName" }),
);

export type PolicyTemplateName = typeof PolicyTemplateName.Type;

export const AwsJobRateIncreaseCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    numberOfNotifiedThings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    numberOfSucceededThings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AwsJobRateIncreaseCriteria" }),
);

export type AwsJobRateIncreaseCriteria = typeof AwsJobRateIncreaseCriteria.Type;

export const AwsJobAbortCriteriaFailureType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AwsJobAbortCriteriaFailureType" }),
);

export type AwsJobAbortCriteriaFailureType =
  typeof AwsJobAbortCriteriaFailureType.Type;

export const AwsJobAbortCriteriaAbortAction = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "AwsJobAbortCriteriaAbortAction" }),
);

export type AwsJobAbortCriteriaAbortAction =
  typeof AwsJobAbortCriteriaAbortAction.Type;

export const Stream = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    fileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Stream" }),
);

export type Stream = typeof Stream.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = typeof ComparisonOperator.Type;

export const StatisticalThreshold = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    statistic: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_41)),
    ),
  }).annotate({ identifier: "StatisticalThreshold" }),
);

export type StatisticalThreshold = typeof StatisticalThreshold.Type;

export const PropagatingAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userPropertyKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_42,
        ),
      ),
    ),
    thingAttribute: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_29,
        ),
      ),
    ),
    connectionAttribute: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_43,
        ),
      ),
    ),
  }).annotate({ identifier: "PropagatingAttribute" }),
);

export type PropagatingAttribute = typeof PropagatingAttribute.Type;

export const LambdaAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    functionArn: Schema_String,
  }).annotate({ identifier: "LambdaAction" }),
);

export type LambdaAction = typeof LambdaAction.Type;

export const SqsAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String,
    queueUrl: Schema_String,
    useBase64: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "SqsAction" }),
);

export type SqsAction = typeof SqsAction.Type;

export const KinesisAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String,
    streamName: Schema_String,
    partitionKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KinesisAction" }),
);

export type KinesisAction = typeof KinesisAction.Type;

export const FirehoseAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String,
    deliveryStreamName: Schema_String,
    separator: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_44)),
    ),
    batchMode: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "FirehoseAction" }),
);

export type FirehoseAction = typeof FirehoseAction.Type;

export const CloudwatchMetricAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String,
    metricNamespace: Schema_String,
    metricName: Schema_String,
    metricValue: Schema_String,
    metricUnit: Schema_String,
    metricTimestamp: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CloudwatchMetricAction" }),
);

export type CloudwatchMetricAction = typeof CloudwatchMetricAction.Type;

export const CloudwatchAlarmAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String,
    alarmName: Schema_String,
    stateReason: Schema_String,
    stateValue: Schema_String,
  }).annotate({ identifier: "CloudwatchAlarmAction" }),
);

export type CloudwatchAlarmAction = typeof CloudwatchAlarmAction.Type;

export const CloudwatchLogsAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String,
    logGroupName: Schema_String,
    batchMode: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "CloudwatchLogsAction" }),
);

export type CloudwatchLogsAction = typeof CloudwatchLogsAction.Type;

export const ElasticsearchAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String,
    endpoint: Schema_String.check(schemaPattern_45),
    index: Schema_String,
    type: Schema_String,
    id: Schema_String,
  }).annotate({ identifier: "ElasticsearchAction" }),
);

export type ElasticsearchAction = typeof ElasticsearchAction.Type;

export const SalesforceAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    token: Schema_String.check(Schema_isMinCodePoints(40)),
    url: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2000),
      schemaPattern_46,
    ),
  }).annotate({ identifier: "SalesforceAction" }),
);

export type SalesforceAction = typeof SalesforceAction.Type;

export const IotAnalyticsAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    channelArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    channelName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    batchMode: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    roleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IotAnalyticsAction" }),
);

export type IotAnalyticsAction = typeof IotAnalyticsAction.Type;

export const IotEventsAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inputName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    messageId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    batchMode: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    roleArn: Schema_String,
  }).annotate({ identifier: "IotEventsAction" }),
);

export type IotEventsAction = typeof IotEventsAction.Type;

export const StepFunctionsAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executionNamePrefix: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    stateMachineName: Schema_String,
    roleArn: Schema_String,
  }).annotate({ identifier: "StepFunctionsAction" }),
);

export type StepFunctionsAction = typeof StepFunctionsAction.Type;

export const OpenSearchAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String,
    endpoint: Schema_String.check(schemaPattern_45),
    index: Schema_String,
    type: Schema_String,
    id: Schema_String,
  }).annotate({ identifier: "OpenSearchAction" }),
);

export type OpenSearchAction = typeof OpenSearchAction.Type;

export const InfluxDBVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InfluxDBVersion" }),
);

export type InfluxDBVersion = typeof InfluxDBVersion.Type;

export const InfluxDBSecretType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InfluxDBSecretType" }),
);

export type InfluxDBSecretType = typeof InfluxDBSecretType.Type;

export const CheckCustomConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "CheckCustomConfiguration",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CheckCustomConfiguration = typeof CheckCustomConfiguration.Type;

export const AuditCheckRunStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuditCheckRunStatus" }),
);

export type AuditCheckRunStatus = typeof AuditCheckRunStatus.Type;

export const FieldType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FieldType" }),
);

export type FieldType = typeof FieldType.Type;

export const ConfidenceLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfidenceLevel" }),
);

export type ConfidenceLevel = typeof ConfidenceLevel.Type;

export const CommandParameterValueNumberRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      min: Schema_String.check(Schema_isMinLength(1)),
      max: Schema_String.check(Schema_isMinLength(1)),
    }).annotate({ identifier: "CommandParameterValueNumberRange" }),
  );

export type CommandParameterValueNumberRange =
  typeof CommandParameterValueNumberRange.Type;

export const SigningProfileParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    platform: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    certificatePathOnDevice: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "SigningProfileParameter" }),
);

export type SigningProfileParameter = typeof SigningProfileParameter.Type;

export const CodeSigningSignature = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    inlineDocument: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CodeSigningSignature" }),
);

export type CodeSigningSignature = typeof CodeSigningSignature.Type;

export const CodeSigningCertificateChain = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      certificateName: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      inlineDocument: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "CodeSigningCertificateChain" }),
);

export type CodeSigningCertificateChain =
  typeof CodeSigningCertificateChain.Type;

export const DynamoKeyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DynamoKeyType" }),
);

export type DynamoKeyType = typeof DynamoKeyType.Type;

export const PutItemInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tableName: Schema_String,
  }).annotate({ identifier: "PutItemInput" }),
);

export type PutItemInput = typeof PutItemInput.Type;

export const MessageFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MessageFormat" }),
);

export type MessageFormat = typeof MessageFormat.Type;

export const CannedAccessControlList = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CannedAccessControlList" }),
);

export type CannedAccessControlList = typeof CannedAccessControlList.Type;

export const TimestreamDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    value: Schema_String,
  }).annotate({ identifier: "TimestreamDimension" }),
);

export type TimestreamDimension = typeof TimestreamDimension.Type;

export const TimestreamTimestamp = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_String,
    unit: Schema_String,
  }).annotate({ identifier: "TimestreamTimestamp" }),
);

export type TimestreamTimestamp = typeof TimestreamTimestamp.Type;

export const HttpActionHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    value: Schema_String,
  }).annotate({ identifier: "HttpActionHeader" }),
);

export type HttpActionHeader = typeof HttpActionHeader.Type;

export const BatchConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxBatchOpenMs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(200).annotate({
            expected: "a value less than or equal to 200",
          }),
        ),
      ),
    ),
    maxBatchSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    maxBatchSizeBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(131072).annotate({
            expected: "a value less than or equal to 131072",
          }),
        ),
      ),
    ),
    batchAcrossTopics: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "BatchConfig" }),
);

export type BatchConfig = typeof BatchConfig.Type;

export const ClientProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ClientProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ClientProperties = typeof ClientProperties.Type;

export const KafkaActionHeader = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(16384),
    ),
    value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(16384),
    ),
  }).annotate({ identifier: "KafkaActionHeader" }),
);

export type KafkaActionHeader = typeof KafkaActionHeader.Type;

export const LocationTimestamp = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_String,
    unit: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LocationTimestamp" }),
);

export type LocationTimestamp = typeof LocationTimestamp.Type;

export const InfluxDBTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(1024)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(498).annotate({
      expected: "a value with at most 498 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_48,
      ),
    ).annotate({
      identifier: "InfluxDBTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type InfluxDBTagMap = typeof InfluxDBTagMap.Type;

export const InfluxDBTimestampUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InfluxDBTimestampUnit" }),
);

export type InfluxDBTimestampUnit = typeof InfluxDBTimestampUnit.Type;

export const InfluxDBBatchConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxBatchSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    ),
    maxBatchOpenMs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    maxBatchSizeBytes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(131072).annotate({
            expected: "a value less than or equal to 131072",
          }),
        ),
      ),
    ),
    batchAcrossTopics: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "InfluxDBBatchConfig" }),
);

export type InfluxDBBatchConfig = typeof InfluxDBBatchConfig.Type;

export const TargetFieldOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetFieldOrder" }),
);

export type TargetFieldOrder = typeof TargetFieldOrder.Type;

export const FleetIndexingApi = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FleetIndexingApi" }),
);

export type FleetIndexingApi = typeof FleetIndexingApi.Type;

export const S3Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    prefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "S3Destination" }),
);

export type S3Destination = typeof S3Destination.Type;

export const UserProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
    ),
    value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "UserProperty" }),
);

export type UserProperty = typeof UserProperty.Type;

export const SigV4Authorization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    signingRegion: Schema_String,
    serviceName: Schema_String,
    roleArn: Schema_String,
  }).annotate({ identifier: "SigV4Authorization" }),
);

export type SigV4Authorization = typeof SigV4Authorization.Type;

export const AssetPropertyVariant = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        stringValue: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      }).annotate({ title: "stringValue" }),
      Schema_Struct({
        integerValue: Schema_String,
      }).annotate({ title: "integerValue" }),
      Schema_Struct({
        doubleValue: Schema_String,
      }).annotate({ title: "doubleValue" }),
      Schema_Struct({
        booleanValue: Schema_String,
      }).annotate({ title: "booleanValue" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AssetPropertyVariant" }),
);

export type AssetPropertyVariant = typeof AssetPropertyVariant.Type;

export const AssetPropertyTimestamp = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timeInSeconds: Schema_String,
    offsetInNanos: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssetPropertyTimestamp" }),
);

export type AssetPropertyTimestamp = typeof AssetPropertyTimestamp.Type;

export const AttachThingPrincipalRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      principal: Schema_String,
      thingPrincipalType: Schema_optionalKey(
        optionalRestJsonMember(ThingPrincipalType),
      ),
    }),
);

export type AttachThingPrincipalRequest =
  typeof AttachThingPrincipalRequest.Type;

export const ListPrincipalThingsV2Request = /* @__PURE__ */ initializeSchema(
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
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      principal: Schema_String,
      thingPrincipalType: Schema_optionalKey(
        optionalRestJsonMember(ThingPrincipalType),
      ),
    }),
);

export type ListPrincipalThingsV2Request =
  typeof ListPrincipalThingsV2Request.Type;

export const ListThingPrincipalsV2Request = /* @__PURE__ */ initializeSchema(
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
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      thingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      thingPrincipalType: Schema_optionalKey(
        optionalRestJsonMember(ThingPrincipalType),
      ),
    }),
);

export type ListThingPrincipalsV2Request =
  typeof ListThingPrincipalsV2Request.Type;

export const PrincipalThingObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    thingPrincipalType: Schema_optionalKey(
      optionalRestJsonMember(ThingPrincipalType),
    ),
  }).annotate({ identifier: "PrincipalThingObject" }),
);

export type PrincipalThingObject = typeof PrincipalThingObject.Type;

export const ThingPrincipalObject = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    principal: Schema_String,
    thingPrincipalType: Schema_optionalKey(
      optionalRestJsonMember(ThingPrincipalType),
    ),
  }).annotate({ identifier: "ThingPrincipalObject" }),
);

export type ThingPrincipalObject = typeof ThingPrincipalObject.Type;

export const CancelJobExecutionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    thingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    force: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    expectedVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    statusDetails: Schema_optionalKey(optionalRestJsonMember(DetailsMap)),
  }),
);

export type CancelJobExecutionRequest = typeof CancelJobExecutionRequest.Type;

export const JobExecutionStatusDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    detailsMap: Schema_optionalKey(optionalRestJsonMember(DetailsMap)),
  }).annotate({ identifier: "JobExecutionStatusDetails" }),
);

export type JobExecutionStatusDetails = typeof JobExecutionStatusDetails.Type;

export const ListAuthorizersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pageSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    marker: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_27,
        ),
      ),
    ),
    ascendingOrder: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(AuthorizerStatus)),
  }),
);

export type ListAuthorizersRequest = typeof ListAuthorizersRequest.Type;

export const UpdateAuthorizerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authorizerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_12,
    ),
    authorizerFunctionArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_13,
        ),
      ),
    ),
    tokenKeyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    tokenSigningPublicKeys: Schema_optionalKey(
      optionalRestJsonMember(PublicKeyMap),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(AuthorizerStatus)),
    enableCachingForHttp: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type UpdateAuthorizerRequest = typeof UpdateAuthorizerRequest.Type;

export const AuthorizerDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authorizerName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    authorizerArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    authorizerFunctionArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_13,
        ),
      ),
    ),
    tokenKeyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    tokenSigningPublicKeys: Schema_optionalKey(
      optionalRestJsonMember(PublicKeyMap),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(AuthorizerStatus)),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    signingDisabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enableCachingForHttp: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "AuthorizerDescription" }),
);

export type AuthorizerDescription = typeof AuthorizerDescription.Type;

export const CreateAuthorizerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authorizerName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_12,
    ),
    authorizerFunctionArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_13,
    ),
    tokenKeyName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    tokenSigningPublicKeys: Schema_optionalKey(
      optionalRestJsonMember(PublicKeyMap),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(AuthorizerStatus)),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    signingDisabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    enableCachingForHttp: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type CreateAuthorizerRequest = typeof CreateAuthorizerRequest.Type;

export const CreatePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policyName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_7,
    ),
    policyDocument: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(404600),
      schemaPattern_13,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreatePolicyRequest = typeof CreatePolicyRequest.Type;

export const CreateRoleAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleAlias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_12,
    ),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    credentialDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(900).annotate({
            expected: "a value greater than or equal to 900",
          }),
          Schema_isLessThanOrEqualTo(43200).annotate({
            expected: "a value less than or equal to 43200",
          }),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateRoleAliasRequest = typeof CreateRoleAliasRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String,
    tags: Schema_Array(Tag),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateBillingGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    billingGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    billingGroupProperties: Schema_optionalKey(
      optionalRestJsonMember(BillingGroupProperties),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateBillingGroupRequest = typeof CreateBillingGroupRequest.Type;

export const UpdateBillingGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    billingGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    billingGroupProperties: BillingGroupProperties,
    expectedVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type UpdateBillingGroupRequest = typeof UpdateBillingGroupRequest.Type;

export const CreateCertificateProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateProviderName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_12,
      ),
      lambdaFunctionArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
        schemaPattern_13,
      ),
      accountDefaultForOperations: Schema_Array(
        CertificateProviderOperation,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type CreateCertificateProviderRequest =
  typeof CreateCertificateProviderRequest.Type;

export const DescribeCertificateProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateProviderName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_12,
          ),
        ),
      ),
      certificateProviderArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      lambdaFunctionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
      accountDefaultForOperations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CertificateProviderOperation).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      creationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeCertificateProviderResponseContent =
  typeof DescribeCertificateProviderResponseContent.Type;

export const UpdateCertificateProviderRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateProviderName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_12,
      ),
      lambdaFunctionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
      accountDefaultForOperations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CertificateProviderOperation).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
    }),
  );

export type UpdateCertificateProviderRequest =
  typeof UpdateCertificateProviderRequest.Type;

export const CreateCustomMetricRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metricName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_10,
        ),
      ),
    ),
    metricType: CustomMetricType,
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    clientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_11,
    ),
  }),
);

export type CreateCustomMetricRequest = typeof CreateCustomMetricRequest.Type;

export const DescribeCustomMetricResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metricName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      metricArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      metricType: Schema_optionalKey(optionalRestJsonMember(CustomMetricType)),
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_10,
          ),
        ),
      ),
      creationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeCustomMetricResponseContent =
  typeof DescribeCustomMetricResponseContent.Type;

export const UpdateCustomMetricResponseContent =
  DescribeCustomMetricResponseContent;

export type UpdateCustomMetricResponseContent =
  typeof UpdateCustomMetricResponseContent.Type;

export const CreateDimensionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    type: DimensionType,
    stringValues: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    clientRequestToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_11,
    ),
  }),
);

export type CreateDimensionRequest = typeof CreateDimensionRequest.Type;

export const DescribeDimensionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      type: Schema_optionalKey(optionalRestJsonMember(DimensionType)),
      stringValues: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
        ),
      ),
      creationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeDimensionResponseContent =
  typeof DescribeDimensionResponseContent.Type;

export const UpdateDimensionResponseContent = DescribeDimensionResponseContent;

export type UpdateDimensionResponseContent =
  typeof UpdateDimensionResponseContent.Type;

export const ListDomainConfigurationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      marker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
      pageSize: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      serviceType: Schema_optionalKey(optionalRestJsonMember(ServiceType)),
    }),
);

export type ListDomainConfigurationsRequest =
  typeof ListDomainConfigurationsRequest.Type;

export const DomainConfigurationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainConfigurationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_23,
        ),
      ),
    ),
    domainConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    serviceType: Schema_optionalKey(optionalRestJsonMember(ServiceType)),
  }).annotate({ identifier: "DomainConfigurationSummary" }),
);

export type DomainConfigurationSummary = typeof DomainConfigurationSummary.Type;

export const CreateDomainConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainConfigurationName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_15,
      ),
      domainName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(253),
            schemaPattern_13,
          ),
        ),
      ),
      serverCertificateArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(2048),
              schemaPattern_16,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(1)),
        ),
      ),
      validationCertificateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
      authorizerConfig: Schema_optionalKey(
        optionalRestJsonMember(AuthorizerConfig),
      ),
      serviceType: Schema_optionalKey(optionalRestJsonMember(ServiceType)),
      tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      tlsConfig: Schema_optionalKey(optionalRestJsonMember(TlsConfig)),
      serverCertificateConfig: Schema_optionalKey(
        optionalRestJsonMember(ServerCertificateConfig),
      ),
      authenticationType: Schema_optionalKey(
        optionalRestJsonMember(AuthenticationType),
      ),
      applicationProtocol: Schema_optionalKey(
        optionalRestJsonMember(ApplicationProtocol),
      ),
      clientCertificateConfig: Schema_optionalKey(
        optionalRestJsonMember(ClientCertificateConfig),
      ),
    }),
  );

export type CreateDomainConfigurationRequest =
  typeof CreateDomainConfigurationRequest.Type;

export const CreateKeysAndCertificateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      certificateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(64),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      certificatePem: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65536),
            schemaPattern_13,
          ),
        ),
      ),
      keyPair: Schema_optionalKey(optionalRestJsonMember(KeyPair)),
    }),
  );

export type CreateKeysAndCertificateResponseContent =
  typeof CreateKeysAndCertificateResponseContent.Type;

export const CreateProvisioningClaimResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(64),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      certificatePem: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65536),
            schemaPattern_13,
          ),
        ),
      ),
      keyPair: Schema_optionalKey(optionalRestJsonMember(KeyPair)),
      expiration: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateProvisioningClaimResponseContent =
  typeof CreateProvisioningClaimResponseContent.Type;

export const CreateOTAUpdateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      otaUpdateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      awsIotJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      otaUpdateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      awsIotJobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      otaUpdateStatus: Schema_optionalKey(
        optionalRestJsonMember(OTAUpdateStatus),
      ),
    }),
);

export type CreateOTAUpdateResponseContent =
  typeof CreateOTAUpdateResponseContent.Type;

export const ListOTAUpdatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    otaUpdateStatus: Schema_optionalKey(
      optionalRestJsonMember(OTAUpdateStatus),
    ),
  }),
);

export type ListOTAUpdatesRequest = typeof ListOTAUpdatesRequest.Type;

export const CreatePackageRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    packageName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type CreatePackageRequest = typeof CreatePackageRequest.Type;

export const CreatePackageVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packageVersionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_18,
          ),
        ),
      ),
      packageName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      versionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ),
      ),
      attributes: Schema_optionalKey(
        optionalRestJsonMember(ResourceAttributes),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(PackageVersionStatus)),
      errorReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreatePackageVersionResponseContent =
  typeof CreatePackageVersionResponseContent.Type;

export const ListPackageVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    packageName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    status: Schema_optionalKey(optionalRestJsonMember(PackageVersionStatus)),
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListPackageVersionsRequest = typeof ListPackageVersionsRequest.Type;

export const PackageVersionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    packageName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    versionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(PackageVersionStatus)),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PackageVersionSummary" }),
);

export type PackageVersionSummary = typeof PackageVersionSummary.Type;

export const UpdateProvisioningTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_14,
          ),
        ),
      ),
      enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      defaultVersionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      provisioningRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      preProvisioningHook: Schema_optionalKey(
        optionalRestJsonMember(ProvisioningHook),
      ),
      removePreProvisioningHook: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type UpdateProvisioningTemplateRequest =
  typeof UpdateProvisioningTemplateRequest.Type;

export const CreateProvisioningTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(36),
        schemaPattern_20,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_14,
          ),
        ),
      ),
      templateBody: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(10240),
        schemaPattern_13,
      ),
      enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      provisioningRoleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
      ),
      preProvisioningHook: Schema_optionalKey(
        optionalRestJsonMember(ProvisioningHook),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      type: Schema_optionalKey(optionalRestJsonMember(TemplateType)),
    }),
  );

export type CreateProvisioningTemplateRequest =
  typeof CreateProvisioningTemplateRequest.Type;

export const DescribeProvisioningTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      templateName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_14,
          ),
        ),
      ),
      creationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      defaultVersionId: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      templateBody: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(10240),
            schemaPattern_13,
          ),
        ),
      ),
      enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      provisioningRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      preProvisioningHook: Schema_optionalKey(
        optionalRestJsonMember(ProvisioningHook),
      ),
      type: Schema_optionalKey(optionalRestJsonMember(TemplateType)),
    }),
  );

export type DescribeProvisioningTemplateResponseContent =
  typeof DescribeProvisioningTemplateResponseContent.Type;

export const ProvisioningTemplateSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      templateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      templateName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(36),
            schemaPattern_20,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(500),
            schemaPattern_14,
          ),
        ),
      ),
      creationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      type: Schema_optionalKey(optionalRestJsonMember(TemplateType)),
    }).annotate({ identifier: "ProvisioningTemplateSummary" }),
);

export type ProvisioningTemplateSummary =
  typeof ProvisioningTemplateSummary.Type;

export const CreateScheduledAuditRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      frequency: AuditFrequency,
      dayOfMonth: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
      ),
      dayOfWeek: Schema_optionalKey(optionalRestJsonMember(DayOfWeek)),
      targetCheckNames: Schema_Array(Schema_String),
      scheduledAuditName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
);

export type CreateScheduledAuditRequest =
  typeof CreateScheduledAuditRequest.Type;

export const DescribeScheduledAuditResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      frequency: Schema_optionalKey(optionalRestJsonMember(AuditFrequency)),
      dayOfMonth: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
      ),
      dayOfWeek: Schema_optionalKey(optionalRestJsonMember(DayOfWeek)),
      targetCheckNames: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      scheduledAuditName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      scheduledAuditArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }),
  );

export type DescribeScheduledAuditResponseContent =
  typeof DescribeScheduledAuditResponseContent.Type;

export const UpdateScheduledAuditRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      frequency: Schema_optionalKey(optionalRestJsonMember(AuditFrequency)),
      dayOfMonth: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
      ),
      dayOfWeek: Schema_optionalKey(optionalRestJsonMember(DayOfWeek)),
      targetCheckNames: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      scheduledAuditName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
    }),
);

export type UpdateScheduledAuditRequest =
  typeof UpdateScheduledAuditRequest.Type;

export const ScheduledAuditMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scheduledAuditName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    scheduledAuditArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    frequency: Schema_optionalKey(optionalRestJsonMember(AuditFrequency)),
    dayOfMonth: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_21)),
    ),
    dayOfWeek: Schema_optionalKey(optionalRestJsonMember(DayOfWeek)),
  }).annotate({ identifier: "ScheduledAuditMetadata" }),
);

export type ScheduledAuditMetadata = typeof ScheduledAuditMetadata.Type;

export const DeleteV2LoggingLevelRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      targetType: LogTargetType,
      targetName: Schema_String,
    }),
);

export type DeleteV2LoggingLevelRequest =
  typeof DeleteV2LoggingLevelRequest.Type;

export const ListV2LoggingLevelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetType: Schema_optionalKey(optionalRestJsonMember(LogTargetType)),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListV2LoggingLevelsRequest = typeof ListV2LoggingLevelsRequest.Type;

export const LogTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetType: LogTargetType,
    targetName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "LogTarget" }),
);

export type LogTarget = typeof LogTarget.Type;

export const ListAuditMitigationActionsTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      auditTaskId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(40),
            schemaPattern_8,
          ),
        ),
      ),
      findingId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      taskStatus: Schema_optionalKey(
        optionalRestJsonMember(AuditMitigationActionsTaskStatus),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      startTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type ListAuditMitigationActionsTasksRequest =
  typeof ListAuditMitigationActionsTasksRequest.Type;

export const AuditMitigationActionsTaskMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      startTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      taskStatus: Schema_optionalKey(
        optionalRestJsonMember(AuditMitigationActionsTaskStatus),
      ),
    }).annotate({ identifier: "AuditMitigationActionsTaskMetadata" }),
  );

export type AuditMitigationActionsTaskMetadata =
  typeof AuditMitigationActionsTaskMetadata.Type;

export const ListAuditTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    taskType: Schema_optionalKey(optionalRestJsonMember(AuditTaskType)),
    taskStatus: Schema_optionalKey(optionalRestJsonMember(AuditTaskStatus)),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListAuditTasksRequest = typeof ListAuditTasksRequest.Type;

export const AuditTaskMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(40),
          schemaPattern_8,
        ),
      ),
    ),
    taskStatus: Schema_optionalKey(optionalRestJsonMember(AuditTaskStatus)),
    taskType: Schema_optionalKey(optionalRestJsonMember(AuditTaskType)),
  }).annotate({ identifier: "AuditTaskMetadata" }),
);

export type AuditTaskMetadata = typeof AuditTaskMetadata.Type;

export const DescribeBillingGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billingGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      billingGroupId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
      billingGroupArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      billingGroupProperties: Schema_optionalKey(
        optionalRestJsonMember(BillingGroupProperties),
      ),
      billingGroupMetadata: Schema_optionalKey(
        optionalRestJsonMember(BillingGroupMetadata),
      ),
    }),
  );

export type DescribeBillingGroupResponseContent =
  typeof DescribeBillingGroupResponseContent.Type;

export const UpdateDomainConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainConfigurationName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_23,
      ),
      authorizerConfig: Schema_optionalKey(
        optionalRestJsonMember(AuthorizerConfig),
      ),
      domainConfigurationStatus: Schema_optionalKey(
        optionalRestJsonMember(DomainConfigurationStatus),
      ),
      removeAuthorizerConfig: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      tlsConfig: Schema_optionalKey(optionalRestJsonMember(TlsConfig)),
      serverCertificateConfig: Schema_optionalKey(
        optionalRestJsonMember(ServerCertificateConfig),
      ),
      authenticationType: Schema_optionalKey(
        optionalRestJsonMember(AuthenticationType),
      ),
      applicationProtocol: Schema_optionalKey(
        optionalRestJsonMember(ApplicationProtocol),
      ),
      clientCertificateConfig: Schema_optionalKey(
        optionalRestJsonMember(ClientCertificateConfig),
      ),
    }),
  );

export type UpdateDomainConfigurationRequest =
  typeof UpdateDomainConfigurationRequest.Type;

export const UpdateEncryptionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      encryptionType: EncryptionType,
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      kmsAccessRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }),
  );

export type UpdateEncryptionConfigurationRequest =
  typeof UpdateEncryptionConfigurationRequest.Type;

export const DescribeIndexResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      indexName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      indexStatus: Schema_optionalKey(optionalRestJsonMember(IndexStatus)),
      schema: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type DescribeIndexResponseContent =
  typeof DescribeIndexResponseContent.Type;

export const DescribeManagedJobTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      templateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_18,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2028),
            schemaPattern_6,
          ),
        ),
      ),
      templateVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_24)),
      ),
      environments: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_6)),
        ),
      ),
      documentParameters: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DocumentParameter)),
      ),
      document: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(32768),
          ),
        ),
      ),
    }),
  );

export type DescribeManagedJobTemplateResponseContent =
  typeof DescribeManagedJobTemplateResponseContent.Type;

export const ListMitigationActionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      actionType: Schema_optionalKey(
        optionalRestJsonMember(MitigationActionType),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMitigationActionsRequest =
  typeof ListMitigationActionsRequest.Type;

export const DescribeRoleAliasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      roleAliasDescription: Schema_optionalKey(
        optionalRestJsonMember(RoleAliasDescription),
      ),
    }),
  );

export type DescribeRoleAliasResponseContent =
  typeof DescribeRoleAliasResponseContent.Type;

export const DescribeThingResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      defaultClientId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      thingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      thingId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      thingArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      thingTypeName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
      version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      billingGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DescribeThingResponseContent =
  typeof DescribeThingResponseContent.Type;

export const AttributePayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
    merge: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "AttributePayload" }),
);

export type AttributePayload = typeof AttributePayload.Type;

export const ThingAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    thingTypeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    thingArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ThingAttribute" }),
);

export type ThingAttribute = typeof ThingAttribute.Type;

export const ThingGroupDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingGroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    thingGroupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    thingGroupDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_10,
        ),
      ),
    ),
    attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
    parentGroupNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ThingGroupDocument" }),
);

export type ThingGroupDocument = typeof ThingGroupDocument.Type;

export const DescribeThingRegistrationTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(40),
          ),
        ),
      ),
      creationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      templateBody: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(10240),
            schemaPattern_13,
          ),
        ),
      ),
      inputFileBucket: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(256),
            schemaPattern_25,
          ),
        ),
      ),
      inputFileKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_26,
          ),
        ),
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(Status)),
      message: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      successCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      failureCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      percentageProgress: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }),
  );

export type DescribeThingRegistrationTaskResponseContent =
  typeof DescribeThingRegistrationTaskResponseContent.Type;

export const ListThingRegistrationTasksRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(Status)),
    }),
  );

export type ListThingRegistrationTasksRequest =
  typeof ListThingRegistrationTasksRequest.Type;

export const GetBucketsAggregationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      totalCount: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      buckets: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Bucket))),
    }),
  );

export type GetBucketsAggregationResponseContent =
  typeof GetBucketsAggregationResponseContent.Type;

export const CommandExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commandArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    executionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    targetArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(CommandExecutionStatus)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    completedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CommandExecutionSummary" }),
);

export type CommandExecutionSummary = typeof CommandExecutionSummary.Type;

export const GetEffectivePoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      effectivePolicies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EffectivePolicy)),
      ),
    }),
  );

export type GetEffectivePoliciesResponseContent =
  typeof GetEffectivePoliciesResponseContent.Type;

export const GetLoggingOptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      roleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      logLevel: Schema_optionalKey(optionalRestJsonMember(LogLevel)),
    }),
  );

export type GetLoggingOptionsResponseContent =
  typeof GetLoggingOptionsResponseContent.Type;

export const LogEventConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
    ),
    logLevel: Schema_optionalKey(optionalRestJsonMember(LogLevel)),
    logDestination: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_36,
        ),
      ),
    ),
  }).annotate({ identifier: "LogEventConfiguration" }),
);

export type LogEventConfiguration = typeof LogEventConfiguration.Type;

export const LoggingOptionsPayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String,
    logLevel: Schema_optionalKey(optionalRestJsonMember(LogLevel)),
  }).annotate({ identifier: "LoggingOptionsPayload" }),
);

export type LoggingOptionsPayload = typeof LoggingOptionsPayload.Type;

export const EnableIoTLoggingParams = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArnForLogging: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    logLevel: LogLevel,
  }).annotate({ identifier: "EnableIoTLoggingParams" }),
);

export type EnableIoTLoggingParams = typeof EnableIoTLoggingParams.Type;

export const GetPackageConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      versionUpdateByJobsConfig: Schema_optionalKey(
        optionalRestJsonMember(VersionUpdateByJobsConfig),
      ),
    }),
  );

export type GetPackageConfigurationResponseContent =
  typeof GetPackageConfigurationResponseContent.Type;

export const UpdatePackageConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      versionUpdateByJobsConfig: Schema_optionalKey(
        optionalRestJsonMember(VersionUpdateByJobsConfig),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type UpdatePackageConfigurationRequest =
  typeof UpdatePackageConfigurationRequest.Type;

export const GetPercentilesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      percentiles: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PercentPair)),
      ),
    }),
);

export type GetPercentilesResponseContent =
  typeof GetPercentilesResponseContent.Type;

export const GetStatisticsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      statistics: Schema_optionalKey(optionalRestJsonMember(Statistics)),
    }),
);

export type GetStatisticsResponseContent =
  typeof GetStatisticsResponseContent.Type;

export const GetThingConnectivityDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      thingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      connected: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      timestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      disconnectReason: Schema_optionalKey(
        optionalRestJsonMember(DisconnectReasonValue),
      ),
      sourceIp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      sourcePort: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "password" }).check(
            Schema_isFinite(),
          ),
        ),
      ),
      targetIp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      targetPort: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "password" }).check(
            Schema_isFinite(),
          ),
        ),
      ),
      vpcEndpointId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      keepAliveDuration: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      cleanSession: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      sessionExpiry: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      clientId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetThingConnectivityDataResponseContent =
  typeof GetThingConnectivityDataResponseContent.Type;

export const ListActiveViolationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      securityProfileName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      behaviorCriteriaType: Schema_optionalKey(
        optionalRestJsonMember(BehaviorCriteriaType),
      ),
      listSuppressedAlerts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      verificationState: Schema_optionalKey(
        optionalRestJsonMember(VerificationState),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
);

export type ListActiveViolationsRequest =
  typeof ListActiveViolationsRequest.Type;

export const ListViolationEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    thingName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    securityProfileName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    behaviorCriteriaType: Schema_optionalKey(
      optionalRestJsonMember(BehaviorCriteriaType),
    ),
    listSuppressedAlerts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    verificationState: Schema_optionalKey(
      optionalRestJsonMember(VerificationState),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
  }),
);

export type ListViolationEventsRequest = typeof ListViolationEventsRequest.Type;

export const PutVerificationStateOnViolationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      violationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_8,
      ),
      verificationState: VerificationState,
      verificationStateDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_31,
          ),
        ),
      ),
    }),
  );

export type PutVerificationStateOnViolationRequest =
  typeof PutVerificationStateOnViolationRequest.Type;

export const ListAttachedPoliciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Policy)),
      ),
      nextMarker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
    }),
  );

export type ListAttachedPoliciesResponseContent =
  typeof ListAttachedPoliciesResponseContent.Type;

export const ListPoliciesResponseContent = ListAttachedPoliciesResponseContent;

export type ListPoliciesResponseContent =
  typeof ListPoliciesResponseContent.Type;

export const ListPrincipalPoliciesResponseContent =
  ListAttachedPoliciesResponseContent;

export type ListPrincipalPoliciesResponseContent =
  typeof ListPrincipalPoliciesResponseContent.Type;

export const Allowed = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policies: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Policy))),
  }).annotate({ identifier: "Allowed" }),
);

export type Allowed = typeof Allowed.Type;

export const ImplicitDeny = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policies: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Policy))),
  }).annotate({ identifier: "ImplicitDeny" }),
);

export type ImplicitDeny = typeof ImplicitDeny.Type;

export const ExplicitDeny = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    policies: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Policy))),
  }).annotate({ identifier: "ExplicitDeny" }),
);

export type ExplicitDeny = typeof ExplicitDeny.Type;

export const ListAuditMitigationActionsExecutionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
      actionStatus: Schema_optionalKey(
        optionalRestJsonMember(AuditMitigationActionsExecutionStatus),
      ),
      findingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAuditMitigationActionsExecutionsRequest =
  typeof ListAuditMitigationActionsExecutionsRequest.Type;

export const AuditMitigationActionExecutionMetadata =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      findingId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      actionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      actionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(
        optionalRestJsonMember(AuditMitigationActionsExecutionStatus),
      ),
      startTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      errorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      message: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }).annotate({ identifier: "AuditMitigationActionExecutionMetadata" }),
  );

export type AuditMitigationActionExecutionMetadata =
  typeof AuditMitigationActionExecutionMetadata.Type;

export const ListAuthorizersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      authorizers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AuthorizerSummary)),
      ),
      nextMarker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
    }),
);

export type ListAuthorizersResponseContent =
  typeof ListAuthorizersResponseContent.Type;

export const ListBillingGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      billingGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GroupNameAndArn)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListBillingGroupsResponseContent =
  typeof ListBillingGroupsResponseContent.Type;

export const ListThingGroupsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(GroupNameAndArn)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListThingGroupsResponseContent =
  typeof ListThingGroupsResponseContent.Type;

export const ListThingGroupsForThingResponseContent =
  ListThingGroupsResponseContent;

export type ListThingGroupsForThingResponseContent =
  typeof ListThingGroupsForThingResponseContent.Type;

export const ThingGroupMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    parentGroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    rootToParentThingGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GroupNameAndArn)),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ThingGroupMetadata" }),
);

export type ThingGroupMetadata = typeof ThingGroupMetadata.Type;

export const ListCertificateProvidersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateProviders: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CertificateProviderSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
    }),
  );

export type ListCertificateProvidersResponseContent =
  typeof ListCertificateProvidersResponseContent.Type;

export const ListCommandsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    namespace: Schema_optionalKey(optionalRestJsonMember(CommandNamespace)),
    commandParameterName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(192),
          schemaPattern_28,
        ),
      ),
    ),
    sortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
  }),
);

export type ListCommandsRequest = typeof ListCommandsRequest.Type;

export const ListCommandExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      namespace: Schema_optionalKey(optionalRestJsonMember(CommandNamespace)),
      status: Schema_optionalKey(
        optionalRestJsonMember(CommandExecutionStatus),
      ),
      sortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
      startedTimeFilter: Schema_optionalKey(optionalRestJsonMember(TimeFilter)),
      completedTimeFilter: Schema_optionalKey(
        optionalRestJsonMember(TimeFilter),
      ),
      targetArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      commandArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListCommandExecutionsRequest =
  typeof ListCommandExecutionsRequest.Type;

export const ListCommandsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      commands: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CommandSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListCommandsResponseContent =
  typeof ListCommandsResponseContent.Type;

export const ListFleetMetricsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      fleetMetrics: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(FleetMetricNameAndArn)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListFleetMetricsResponseContent =
  typeof ListFleetMetricsResponseContent.Type;

export const ListJobExecutionsForJobRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      status: Schema_optionalKey(optionalRestJsonMember(JobExecutionStatus)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListJobExecutionsForJobRequest =
  typeof ListJobExecutionsForJobRequest.Type;

export const ListJobExecutionsForThingRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      thingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      status: Schema_optionalKey(optionalRestJsonMember(JobExecutionStatus)),
      namespaceId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      jobId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
    }),
  );

export type ListJobExecutionsForThingRequest =
  typeof ListJobExecutionsForThingRequest.Type;

export const JobExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(JobExecutionStatus)),
    queuedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    executionNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    retryAttempt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "JobExecutionSummary" }),
);

export type JobExecutionSummary = typeof JobExecutionSummary.Type;

export const ListJobTemplatesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobTemplates: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(JobTemplateSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListJobTemplatesResponseContent =
  typeof ListJobTemplatesResponseContent.Type;

export const ListJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    targetSelection: Schema_optionalKey(
      optionalRestJsonMember(TargetSelection),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    thingGroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    thingGroupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    namespaceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }),
);

export type ListJobsRequest = typeof ListJobsRequest.Type;

export const JobSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    jobId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    thingGroupId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    targetSelection: Schema_optionalKey(
      optionalRestJsonMember(TargetSelection),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    completedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    isConcurrent: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "JobSummary" }),
);

export type JobSummary = typeof JobSummary.Type;

export const ListManagedJobTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      managedJobTemplates: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ManagedJobTemplateSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListManagedJobTemplatesResponseContent =
  typeof ListManagedJobTemplatesResponseContent.Type;

export const ListMetricValuesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    metricName: Schema_String,
    dimensionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    dimensionValueOperator: Schema_optionalKey(
      optionalRestJsonMember(DimensionValueOperator),
    ),
    startTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMetricValuesRequest = typeof ListMetricValuesRequest.Type;

export const MetricDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dimensionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    operator: Schema_optionalKey(
      optionalRestJsonMember(DimensionValueOperator),
    ),
  }).annotate({ identifier: "MetricDimension" }),
);

export type MetricDimension = typeof MetricDimension.Type;

export const ListMitigationActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actionIdentifiers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MitigationActionIdentifier)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListMitigationActionsResponseContent =
  typeof ListMitigationActionsResponseContent.Type;

export const ListOTAUpdatesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      otaUpdates: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(OTAUpdateSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListOTAUpdatesResponseContent =
  typeof ListOTAUpdatesResponseContent.Type;

export const ListOutgoingCertificatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outgoingCertificates: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(OutgoingCertificate)),
      ),
      nextMarker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
    }),
  );

export type ListOutgoingCertificatesResponseContent =
  typeof ListOutgoingCertificatesResponseContent.Type;

export const ListPackagesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      packageSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PackageSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListPackagesResponseContent =
  typeof ListPackagesResponseContent.Type;

export const ListPolicyVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyVersions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PolicyVersion)),
      ),
    }),
  );

export type ListPolicyVersionsResponseContent =
  typeof ListPolicyVersionsResponseContent.Type;

export const ListProvisioningTemplateVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      versions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ProvisioningTemplateVersionSummary),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListProvisioningTemplateVersionsResponseContent =
  typeof ListProvisioningTemplateVersionsResponseContent.Type;

export const ListSbomValidationResultsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packageName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
      versionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      validationResult: Schema_optionalKey(
        optionalRestJsonMember(SbomValidationResult),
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
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSbomValidationResultsRequest =
  typeof ListSbomValidationResultsRequest.Type;

export const ListSecurityProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      securityProfileIdentifiers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SecurityProfileIdentifier)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSecurityProfilesResponseContent =
  typeof ListSecurityProfilesResponseContent.Type;

export const ListStreamsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streams: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StreamSummary)),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListStreamsResponseContent = typeof ListStreamsResponseContent.Type;

export const ListTargetsForSecurityProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      securityProfileTargets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SecurityProfileTarget)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTargetsForSecurityProfileResponseContent =
  typeof ListTargetsForSecurityProfileResponseContent.Type;

export const SecurityProfileTargetMapping = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      securityProfileIdentifier: Schema_optionalKey(
        optionalRestJsonMember(SecurityProfileIdentifier),
      ),
      target: Schema_optionalKey(optionalRestJsonMember(SecurityProfileTarget)),
    }).annotate({ identifier: "SecurityProfileTargetMapping" }),
);

export type SecurityProfileTargetMapping =
  typeof SecurityProfileTargetMapping.Type;

export const ListThingRegistrationTaskReportsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(40),
      ),
      reportType: ReportType,
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
  );

export type ListThingRegistrationTaskReportsRequest =
  typeof ListThingRegistrationTaskReportsRequest.Type;

export const ListThingRegistrationTaskReportsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      resourceLinks: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(65535),
            ),
          ),
        ),
      ),
      reportType: Schema_optionalKey(optionalRestJsonMember(ReportType)),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListThingRegistrationTaskReportsResponseContent =
  typeof ListThingRegistrationTaskReportsResponseContent.Type;

export const ListTopicRulesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      rules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TopicRuleListItem)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListTopicRulesResponseContent =
  typeof ListTopicRulesResponseContent.Type;

export const RegisterCACertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      caCertificate: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(65536),
        schemaPattern_13,
      ),
      verificationCertificate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65536),
            schemaPattern_13,
          ),
        ),
      ),
      setAsActive: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      allowAutoRegistration: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      registrationConfig: Schema_optionalKey(
        optionalRestJsonMember(RegistrationConfig),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      certificateMode: Schema_optionalKey(
        optionalRestJsonMember(CertificateMode),
      ),
    }),
);

export type RegisterCACertificateRequest =
  typeof RegisterCACertificateRequest.Type;

export const RegisterCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificatePem: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(65536),
      schemaPattern_13,
    ),
    caCertificatePem: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65536),
          schemaPattern_13,
        ),
      ),
    ),
    setAsActive: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    status: Schema_optionalKey(optionalRestJsonMember(CertificateStatus)),
  }),
);

export type RegisterCertificateRequest = typeof RegisterCertificateRequest.Type;

export const RegisterCertificateWithoutCARequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificatePem: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(65536),
        schemaPattern_13,
      ),
      status: Schema_optionalKey(optionalRestJsonMember(CertificateStatus)),
    }),
  );

export type RegisterCertificateWithoutCARequest =
  typeof RegisterCertificateWithoutCARequest.Type;

export const UpdateCertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateId: Schema_String.check(
      Schema_isMinCodePoints(64),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    newStatus: CertificateStatus,
  }),
);

export type UpdateCertificateRequest = typeof UpdateCertificateRequest.Type;

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    certificateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(64),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(CertificateStatus)),
    certificateMode: Schema_optionalKey(
      optionalRestJsonMember(CertificateMode),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Certificate" }),
);

export type Certificate = typeof Certificate.Type;

export const RegisterThingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    templateBody: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(10240),
      schemaPattern_13,
    ),
    parameters: Schema_optionalKey(optionalRestJsonMember(Parameters)),
  }),
);

export type RegisterThingRequest = typeof RegisterThingRequest.Type;

export const RegisterThingResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      certificatePem: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65536),
            schemaPattern_13,
          ),
        ),
      ),
      resourceArns: Schema_optionalKey(optionalRestJsonMember(ResourceArns)),
    }),
);

export type RegisterThingResponseContent =
  typeof RegisterThingResponseContent.Type;

export const StartDetectMitigationActionsTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
      target: DetectMitigationActionsTaskTarget,
      actions: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      violationEventOccurrenceRange: Schema_optionalKey(
        optionalRestJsonMember(ViolationEventOccurrenceRange),
      ),
      includeOnlyActiveViolations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      includeSuppressedAlerts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      clientRequestToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_11,
      ),
    }),
  );

export type StartDetectMitigationActionsTaskRequest =
  typeof StartDetectMitigationActionsTaskRequest.Type;

export const CACertificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    certificateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(64),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(CACertificateStatus)),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CACertificate" }),
);

export type CACertificate = typeof CACertificate.Type;

export const UpdateCACertificateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateId: Schema_String.check(
      Schema_isMinCodePoints(64),
      Schema_isMaxCodePoints(64),
      schemaPattern,
    ),
    newStatus: Schema_optionalKey(optionalRestJsonMember(CACertificateStatus)),
    newAutoRegistrationStatus: Schema_optionalKey(
      optionalRestJsonMember(AutoRegistrationStatus),
    ),
    registrationConfig: Schema_optionalKey(
      optionalRestJsonMember(RegistrationConfig),
    ),
    removeAutoRegistration: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type UpdateCACertificateRequest = typeof UpdateCACertificateRequest.Type;

export const UpdateTopicRuleDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String,
      status: TopicRuleDestinationStatus,
    }),
  );

export type UpdateTopicRuleDestinationRequest =
  typeof UpdateTopicRuleDestinationRequest.Type;

export const ValidateSecurityProfileBehaviorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      valid: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      validationErrors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ValidationError)),
      ),
    }),
  );

export type ValidateSecurityProfileBehaviorsResponseContent =
  typeof ValidateSecurityProfileBehaviorsResponseContent.Type;

export const Sbom = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Location: Schema_optionalKey(optionalRestJsonMember(S3Location)),
  }).annotate({ identifier: "Sbom" }),
);

export type Sbom = typeof Sbom.Type;

export const PackageVersionArtifact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Location: Schema_optionalKey(optionalRestJsonMember(S3Location)),
  }).annotate({ identifier: "PackageVersionArtifact" }),
);

export type PackageVersionArtifact = typeof PackageVersionArtifact.Type;

export const StreamFile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    s3Location: Schema_optionalKey(optionalRestJsonMember(S3Location)),
  }).annotate({ identifier: "StreamFile" }),
);

export type StreamFile = typeof StreamFile.Type;

export const ResourceIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deviceCertificateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(64),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    caCertificateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(64),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    cognitoIdentityPoolId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    clientId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    policyVersionIdentifier: Schema_optionalKey(
      optionalRestJsonMember(PolicyVersionIdentifier),
    ),
    account: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_19,
        ),
      ),
    ),
    iamRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    roleAliasArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    issuerCertificateIdentifier: Schema_optionalKey(
      optionalRestJsonMember(IssuerCertificateIdentifier),
    ),
    deviceCertificateArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "ResourceIdentifier" }),
);

export type ResourceIdentifier = typeof ResourceIdentifier.Type;

export const CommandExecutionParameterMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(Schema_String, CommandParameterValue).check(
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(192),
          schemaPattern_28,
        ),
      ).annotate({
        identifier: "CommandExecutionParameterMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type CommandExecutionParameterMap =
  typeof CommandExecutionParameterMap.Type;

export const AggregationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: AggregationTypeName,
    values: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(12),
            schemaPattern_32,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "AggregationType" }),
);

export type AggregationType = typeof AggregationType.Type;

export const SchedulingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    endBehavior: Schema_optionalKey(optionalRestJsonMember(JobEndBehavior)),
    maintenanceWindows: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MaintenanceWindow)),
    ),
  }).annotate({ identifier: "SchedulingConfig" }),
);

export type SchedulingConfig = typeof SchedulingConfig.Type;

export const AlertTargets = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AlertTarget).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AlertTargets",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AlertTargets = typeof AlertTargets.Type;

export const AuditNotificationTargetConfigurations =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, AuditNotificationTarget).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "AuditNotificationTargetConfigurations",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type AuditNotificationTargetConfigurations =
  typeof AuditNotificationTargetConfigurations.Type;

export const AuditMitigationActionsTaskStatistics =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, TaskStatisticsForAuditCheck).check(
      Schema_isPropertyNames(Schema_String).annotate({
        identifier: "AuditMitigationActionsTaskStatistics",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type AuditMitigationActionsTaskStatistics =
  typeof AuditMitigationActionsTaskStatistics.Type;

export const AuditMitigationActionsTaskTarget =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      auditTaskId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(40),
            schemaPattern_8,
          ),
        ),
      ),
      findingIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_5,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(25)),
        ),
      ),
      auditCheckToReasonCodeFilter: Schema_optionalKey(
        optionalRestJsonMember(AuditCheckToReasonCodeFilter),
      ),
    }).annotate({ identifier: "AuditMitigationActionsTaskTarget" }),
  );

export type AuditMitigationActionsTaskTarget =
  typeof AuditMitigationActionsTaskTarget.Type;

export const CACertificateDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    certificateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(64),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(CACertificateStatus)),
    certificatePem: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65536),
          schemaPattern_13,
        ),
      ),
    ),
    ownedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_19,
        ),
      ),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    autoRegistrationStatus: Schema_optionalKey(
      optionalRestJsonMember(AutoRegistrationStatus),
    ),
    lastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    customerVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    generationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    validity: Schema_optionalKey(optionalRestJsonMember(CertificateValidity)),
    certificateMode: Schema_optionalKey(
      optionalRestJsonMember(CertificateMode),
    ),
  }).annotate({ identifier: "CACertificateDescription" }),
);

export type CACertificateDescription = typeof CACertificateDescription.Type;

export const CertificateDescription = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    certificateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(64),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    caCertificateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(64),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(CertificateStatus)),
    certificatePem: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65536),
          schemaPattern_13,
        ),
      ),
    ),
    ownedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_19,
        ),
      ),
    ),
    previousOwnedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_19,
        ),
      ),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    customerVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    transferData: Schema_optionalKey(optionalRestJsonMember(TransferData)),
    generationId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    validity: Schema_optionalKey(optionalRestJsonMember(CertificateValidity)),
    certificateMode: Schema_optionalKey(
      optionalRestJsonMember(CertificateMode),
    ),
  }).annotate({ identifier: "CertificateDescription" }),
);

export type CertificateDescription = typeof CertificateDescription.Type;

export const ServerCertificateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    serverCertificateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
    serverCertificateStatus: Schema_optionalKey(
      optionalRestJsonMember(ServerCertificateStatus),
    ),
    serverCertificateStatusDetail: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "ServerCertificateSummary" }),
);

export type ServerCertificateSummary = typeof ServerCertificateSummary.Type;

export const ConfigurationDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    configurationStatus: Schema_optionalKey(
      optionalRestJsonMember(ConfigurationStatus),
    ),
    errorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    errorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "ConfigurationDetails" }),
);

export type ConfigurationDetails = typeof ConfigurationDetails.Type;

export const EventConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Configuration).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "EventConfigurations",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EventConfigurations = typeof EventConfigurations.Type;

export const BehaviorModelTrainingSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      securityProfileName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      behaviorName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      trainingDataCollectionStartDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      modelStatus: Schema_optionalKey(optionalRestJsonMember(ModelStatus)),
      datapointsCollectionPercentage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      lastModelRefreshDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "BehaviorModelTrainingSummary" }),
);

export type BehaviorModelTrainingSummary =
  typeof BehaviorModelTrainingSummary.Type;

export const BucketsAggregationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    termsAggregation: Schema_optionalKey(
      optionalRestJsonMember(TermsAggregation),
    ),
  }).annotate({ identifier: "BucketsAggregationType" }),
);

export type BucketsAggregationType = typeof BucketsAggregationType.Type;

export const CommandExecutionResultMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, CommandExecutionResult).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "CommandExecutionResultMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CommandExecutionResultMap = typeof CommandExecutionResultMap.Type;

export const MetricDatum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    timestamp: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    value: Schema_optionalKey(optionalRestJsonMember(MetricValue)),
  }).annotate({ identifier: "MetricDatum" }),
);

export type MetricDatum = typeof MetricDatum.Type;

export const DetectMitigationActionExecution = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      taskId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      violationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
      actionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      thingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      executionStartDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      executionEndDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(DetectMitigationActionExecutionStatus),
      ),
      errorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      message: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
    }).annotate({ identifier: "DetectMitigationActionExecution" }),
);

export type DetectMitigationActionExecution =
  typeof DetectMitigationActionExecution.Type;

export const SbomValidationResultSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      fileName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      validationResult: Schema_optionalKey(
        optionalRestJsonMember(SbomValidationResult),
      ),
      errorCode: Schema_optionalKey(
        optionalRestJsonMember(SbomValidationErrorCode),
      ),
      errorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "SbomValidationResultSummary" }),
);

export type SbomValidationResultSummary =
  typeof SbomValidationResultSummary.Type;

export const ThingDocument = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    thingId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    thingTypeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    thingGroupNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    attributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
    shadow: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    deviceDefender: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    connectivity: Schema_optionalKey(optionalRestJsonMember(ThingConnectivity)),
  }).annotate({ identifier: "ThingDocument" }),
);

export type ThingDocument = typeof ThingDocument.Type;

export const AuthInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    actionType: Schema_optionalKey(optionalRestJsonMember(ActionType)),
    resources: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
        schemaPattern_13,
      ),
    ),
  }).annotate({ identifier: "AuthInfo" }),
);

export type AuthInfo = typeof AuthInfo.Type;

export const HttpContext = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    headers: Schema_optionalKey(optionalRestJsonMember(HttpHeaders)),
    queryString: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "HttpContext" }),
);

export type HttpContext = typeof HttpContext.Type;

export const AwsJsonSubstitutionCommandPreprocessorConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      outputFormat: OutputFormat,
    }).annotate({ identifier: "AwsJsonSubstitutionCommandPreprocessorConfig" }),
  );

export type AwsJsonSubstitutionCommandPreprocessorConfig =
  typeof AwsJsonSubstitutionCommandPreprocessorConfig.Type;

export const ExponentialRolloutRate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    baseRatePerMinute: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
    incrementFactor: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1.1).annotate({
        expected: "a value greater than or equal to 1.1",
      }),
      Schema_isLessThanOrEqualTo(5).annotate({
        expected: "a value less than or equal to 5",
      }),
    ),
    rateIncreaseCriteria: RateIncreaseCriteria,
  }).annotate({ identifier: "ExponentialRolloutRate" }),
);

export type ExponentialRolloutRate = typeof ExponentialRolloutRate.Type;

export const AbortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    failureType: JobExecutionFailureType,
    action: AbortAction,
    thresholdPercentage: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    minNumberOfExecutedThings: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "AbortCriteria" }),
);

export type AbortCriteria = typeof AbortCriteria.Type;

export const RetryCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    failureType: RetryableFailureType,
    numberOfRetries: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  }).annotate({ identifier: "RetryCriteria" }),
);

export type RetryCriteria = typeof RetryCriteria.Type;

export const UpdateDeviceCertificateParams = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      action: DeviceCertificateUpdateAction,
    }).annotate({ identifier: "UpdateDeviceCertificateParams" }),
);

export type UpdateDeviceCertificateParams =
  typeof UpdateDeviceCertificateParams.Type;

export const UpdateCACertificateParams = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: CACertificateUpdateAction,
  }).annotate({ identifier: "UpdateCACertificateParams" }),
);

export type UpdateCACertificateParams = typeof UpdateCACertificateParams.Type;

export const ReplaceDefaultPolicyVersionParams =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templateName: PolicyTemplateName,
    }).annotate({ identifier: "ReplaceDefaultPolicyVersionParams" }),
  );

export type ReplaceDefaultPolicyVersionParams =
  typeof ReplaceDefaultPolicyVersionParams.Type;

export const AwsJobExponentialRolloutRate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      baseRatePerMinute: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      incrementFactor: Schema_Number.annotate({
        format: "double",
        default: 0,
      }).check(Schema_isFinite()),
      rateIncreaseCriteria: AwsJobRateIncreaseCriteria,
    }).annotate({ identifier: "AwsJobExponentialRolloutRate" }),
);

export type AwsJobExponentialRolloutRate =
  typeof AwsJobExponentialRolloutRate.Type;

export const AwsJobAbortCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    failureType: AwsJobAbortCriteriaFailureType,
    action: AwsJobAbortCriteriaAbortAction,
    thresholdPercentage: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    minNumberOfExecutedThings: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "AwsJobAbortCriteria" }),
);

export type AwsJobAbortCriteria = typeof AwsJobAbortCriteria.Type;

export const FileLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    stream: Schema_optionalKey(optionalRestJsonMember(Stream)),
    s3Location: Schema_optionalKey(optionalRestJsonMember(S3Location)),
  }).annotate({ identifier: "FileLocation" }),
);

export type FileLocation = typeof FileLocation.Type;

export const Mqtt5Configuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    propagatingAttributes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PropagatingAttribute)),
    ),
  }).annotate({ identifier: "Mqtt5Configuration" }),
);

export type Mqtt5Configuration = typeof Mqtt5Configuration.Type;

export const InfluxDBDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      endpoint: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2000),
      ),
      influxDBVersion: InfluxDBVersion,
      secretId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(512),
      ),
      secretType: Schema_optionalKey(
        optionalRestJsonMember(InfluxDBSecretType),
      ),
      secretKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
    }).annotate({ identifier: "InfluxDBDestinationConfiguration" }),
  );

export type InfluxDBDestinationConfiguration =
  typeof InfluxDBDestinationConfiguration.Type;

export const InfluxDBDestinationProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      endpoint: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2000),
          ),
        ),
      ),
      influxDBVersion: Schema_optionalKey(
        optionalRestJsonMember(InfluxDBVersion),
      ),
      secretId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      secretType: Schema_optionalKey(
        optionalRestJsonMember(InfluxDBSecretType),
      ),
      secretKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
    }).annotate({ identifier: "InfluxDBDestinationProperties" }),
);

export type InfluxDBDestinationProperties =
  typeof InfluxDBDestinationProperties.Type;

export const InfluxDBDestinationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    endpoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    influxDBVersion: Schema_optionalKey(
      optionalRestJsonMember(InfluxDBVersion),
    ),
    secretId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    secretType: Schema_optionalKey(optionalRestJsonMember(InfluxDBSecretType)),
    secretKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
  }).annotate({ identifier: "InfluxDBDestinationSummary" }),
);

export type InfluxDBDestinationSummary = typeof InfluxDBDestinationSummary.Type;

export const AuditCheckConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    enabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    configuration: Schema_optionalKey(
      optionalRestJsonMember(CheckCustomConfiguration),
    ),
  }).annotate({ identifier: "AuditCheckConfiguration" }),
);

export type AuditCheckConfiguration = typeof AuditCheckConfiguration.Type;

export const AuditCheckDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    checkRunStatus: Schema_optionalKey(
      optionalRestJsonMember(AuditCheckRunStatus),
    ),
    checkCompliant: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    totalResourcesCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nonCompliantResourcesCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    suppressedNonCompliantResourcesCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    errorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "AuditCheckDetails" }),
);

export type AuditCheckDetails = typeof AuditCheckDetails.Type;

export const Field = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    type: Schema_optionalKey(optionalRestJsonMember(FieldType)),
  }).annotate({ identifier: "Field" }),
);

export type Field = typeof Field.Type;

export const ViolationEventAdditionalInfo = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      confidenceLevel: Schema_optionalKey(
        optionalRestJsonMember(ConfidenceLevel),
      ),
    }).annotate({ identifier: "ViolationEventAdditionalInfo" }),
);

export type ViolationEventAdditionalInfo =
  typeof ViolationEventAdditionalInfo.Type;

export const MachineLearningDetectionConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      confidenceLevel: ConfidenceLevel,
    }).annotate({ identifier: "MachineLearningDetectionConfig" }),
);

export type MachineLearningDetectionConfig =
  typeof MachineLearningDetectionConfig.Type;

export const CommandParameterValueComparisonOperand =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      number: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      numbers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(Schema_isMinLength(1))).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      string: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      strings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(Schema_isMinLength(1))).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      numberRange: Schema_optionalKey(
        optionalRestJsonMember(CommandParameterValueNumberRange),
      ),
    }).annotate({ identifier: "CommandParameterValueComparisonOperand" }),
  );

export type CommandParameterValueComparisonOperand =
  typeof CommandParameterValueComparisonOperand.Type;

export const CustomCodeSigning = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    signature: Schema_optionalKey(optionalRestJsonMember(CodeSigningSignature)),
    certificateChain: Schema_optionalKey(
      optionalRestJsonMember(CodeSigningCertificateChain),
    ),
    hashAlgorithm: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    signatureAlgorithm: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "CustomCodeSigning" }),
);

export type CustomCodeSigning = typeof CustomCodeSigning.Type;

export const DynamoDBAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tableName: Schema_String,
    roleArn: Schema_String,
    operation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    hashKeyField: Schema_String,
    hashKeyValue: Schema_String,
    hashKeyType: Schema_optionalKey(optionalRestJsonMember(DynamoKeyType)),
    rangeKeyField: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    rangeKeyValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    rangeKeyType: Schema_optionalKey(optionalRestJsonMember(DynamoKeyType)),
    payloadField: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DynamoDBAction" }),
);

export type DynamoDBAction = typeof DynamoDBAction.Type;

export const DynamoDBv2Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String,
    putItem: PutItemInput,
  }).annotate({ identifier: "DynamoDBv2Action" }),
);

export type DynamoDBv2Action = typeof DynamoDBv2Action.Type;

export const SnsAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetArn: Schema_String,
    roleArn: Schema_String,
    messageFormat: Schema_optionalKey(optionalRestJsonMember(MessageFormat)),
  }).annotate({ identifier: "SnsAction" }),
);

export type SnsAction = typeof SnsAction.Type;

export const S3Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String,
    bucketName: Schema_String,
    key: Schema_String,
    cannedAcl: Schema_optionalKey(
      optionalRestJsonMember(CannedAccessControlList),
    ),
  }).annotate({ identifier: "S3Action" }),
);

export type S3Action = typeof S3Action.Type;

export const TimestreamAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String,
    databaseName: Schema_String,
    tableName: Schema_String,
    dimensions: Schema_Array(TimestreamDimension).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(128),
    ),
    timestamp: Schema_optionalKey(optionalRestJsonMember(TimestreamTimestamp)),
  }).annotate({ identifier: "TimestreamAction" }),
);

export type TimestreamAction = typeof TimestreamAction.Type;

export const KafkaAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    destinationArn: Schema_String,
    topic: Schema_String,
    key: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    partition: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    clientProperties: ClientProperties,
    headers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(KafkaActionHeader).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "KafkaAction" }),
);

export type KafkaAction = typeof KafkaAction.Type;

export const LocationAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String,
    trackerName: Schema_String,
    deviceId: Schema_String,
    timestamp: Schema_optionalKey(optionalRestJsonMember(LocationTimestamp)),
    latitude: Schema_String,
    longitude: Schema_String,
  }).annotate({ identifier: "LocationAction" }),
);

export type LocationAction = typeof LocationAction.Type;

export const InfluxDBAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    destinationArn: Schema_String,
    roleArn: Schema_String,
    databaseName: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(64),
      schemaPattern_47,
    ),
    tableName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_48,
    ),
    organization: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(InfluxDBTagMap)),
    timestampUnit: Schema_optionalKey(
      optionalRestJsonMember(InfluxDBTimestampUnit),
    ),
    batchConfig: Schema_optionalKey(
      optionalRestJsonMember(InfluxDBBatchConfig),
    ),
  }).annotate({ identifier: "InfluxDBAction" }),
);

export type InfluxDBAction = typeof InfluxDBAction.Type;

export const GeoLocationTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    order: Schema_optionalKey(optionalRestJsonMember(TargetFieldOrder)),
  }).annotate({ identifier: "GeoLocationTarget" }),
);

export type GeoLocationTarget = typeof GeoLocationTarget.Type;

export const ConnectivityFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    includeSocketInformation: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FleetIndexingApi)),
    ),
  }).annotate({ identifier: "ConnectivityFilter" }),
);

export type ConnectivityFilter = typeof ConnectivityFilter.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3Destination: Schema_optionalKey(optionalRestJsonMember(S3Destination)),
  }).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const MqttHeaders = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    payloadFormatIndicator: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    contentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    responseTopic: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    correlationData: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    messageExpiry: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    userProperties: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(UserProperty).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
        ),
      ),
    ),
  }).annotate({ identifier: "MqttHeaders" }),
);

export type MqttHeaders = typeof MqttHeaders.Type;

export const HttpAuthorization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sigv4: Schema_optionalKey(optionalRestJsonMember(SigV4Authorization)),
  }).annotate({ identifier: "HttpAuthorization" }),
);

export type HttpAuthorization = typeof HttpAuthorization.Type;

export const AssetPropertyValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: AssetPropertyVariant,
    timestamp: AssetPropertyTimestamp,
    quality: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AssetPropertyValue" }),
);

export type AssetPropertyValue = typeof AssetPropertyValue.Type;

export const ListPrincipalThingsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      principalThingObjects: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PrincipalThingObject)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPrincipalThingsV2ResponseContent =
  typeof ListPrincipalThingsV2ResponseContent.Type;

export const ListThingPrincipalsV2ResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      thingPrincipalObjects: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ThingPrincipalObject)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListThingPrincipalsV2ResponseContent =
  typeof ListThingPrincipalsV2ResponseContent.Type;

export const JobExecution = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(JobExecutionStatus)),
    forceCanceled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    statusDetails: Schema_optionalKey(
      optionalRestJsonMember(JobExecutionStatusDetails),
    ),
    thingArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    queuedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    executionNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    versionNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    approximateSecondsBeforeTimedOut: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "JobExecution" }),
);

export type JobExecution = typeof JobExecution.Type;

export const DescribeAuthorizerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      authorizerDescription: Schema_optionalKey(
        optionalRestJsonMember(AuthorizerDescription),
      ),
    }),
  );

export type DescribeAuthorizerResponseContent =
  typeof DescribeAuthorizerResponseContent.Type;

export const DescribeDefaultAuthorizerResponseContent =
  DescribeAuthorizerResponseContent;

export type DescribeDefaultAuthorizerResponseContent =
  typeof DescribeDefaultAuthorizerResponseContent.Type;

export const ListDomainConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DomainConfigurationSummary)),
      ),
      nextMarker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
    }),
  );

export type ListDomainConfigurationsResponseContent =
  typeof ListDomainConfigurationsResponseContent.Type;

export const ListPackageVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packageVersionSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PackageVersionSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPackageVersionsResponseContent =
  typeof ListPackageVersionsResponseContent.Type;

export const ListProvisioningTemplatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      templates: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProvisioningTemplateSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListProvisioningTemplatesResponseContent =
  typeof ListProvisioningTemplatesResponseContent.Type;

export const ListScheduledAuditsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scheduledAudits: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ScheduledAuditMetadata)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListScheduledAuditsResponseContent =
  typeof ListScheduledAuditsResponseContent.Type;

export const SetV2LoggingLevelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logTarget: LogTarget,
    logLevel: LogLevel,
  }),
);

export type SetV2LoggingLevelRequest = typeof SetV2LoggingLevelRequest.Type;

export const LogTargetConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logTarget: Schema_optionalKey(optionalRestJsonMember(LogTarget)),
    logLevel: Schema_optionalKey(optionalRestJsonMember(LogLevel)),
  }).annotate({ identifier: "LogTargetConfiguration" }),
);

export type LogTargetConfiguration = typeof LogTargetConfiguration.Type;

export const ListAuditMitigationActionsTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tasks: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AuditMitigationActionsTaskMetadata),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAuditMitigationActionsTasksResponseContent =
  typeof ListAuditMitigationActionsTasksResponseContent.Type;

export const ListAuditTasksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tasks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AuditTaskMetadata)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAuditTasksResponseContent =
  typeof ListAuditTasksResponseContent.Type;

export const CreateThingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    thingTypeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    attributePayload: Schema_optionalKey(
      optionalRestJsonMember(AttributePayload),
    ),
    billingGroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateThingRequest = typeof CreateThingRequest.Type;

export const UpdateThingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    thingTypeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    attributePayload: Schema_optionalKey(
      optionalRestJsonMember(AttributePayload),
    ),
    expectedVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    removeThingType: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type UpdateThingRequest = typeof UpdateThingRequest.Type;

export const ThingGroupProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingGroupDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_10,
        ),
      ),
    ),
    attributePayload: Schema_optionalKey(
      optionalRestJsonMember(AttributePayload),
    ),
  }).annotate({ identifier: "ThingGroupProperties" }),
);

export type ThingGroupProperties = typeof ThingGroupProperties.Type;

export const ListThingsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    things: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ThingAttribute)),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListThingsResponseContent = typeof ListThingsResponseContent.Type;

export const ListCommandExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      commandExecutions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CommandExecutionSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCommandExecutionsResponseContent =
  typeof ListCommandExecutionsResponseContent.Type;

export const GetV2LoggingOptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      roleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      defaultLogLevel: Schema_optionalKey(optionalRestJsonMember(LogLevel)),
      disableAllLogs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      eventConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LogEventConfiguration)),
      ),
    }),
  );

export type GetV2LoggingOptionsResponseContent =
  typeof GetV2LoggingOptionsResponseContent.Type;

export const SetV2LoggingOptionsRequest = GetV2LoggingOptionsResponseContent;

export type SetV2LoggingOptionsRequest = typeof SetV2LoggingOptionsRequest.Type;

export const SetLoggingOptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    loggingOptionsPayload: LoggingOptionsPayload,
  }),
);

export type SetLoggingOptionsRequest = typeof SetLoggingOptionsRequest.Type;

export const Denied = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    implicitDeny: Schema_optionalKey(optionalRestJsonMember(ImplicitDeny)),
    explicitDeny: Schema_optionalKey(optionalRestJsonMember(ExplicitDeny)),
  }).annotate({ identifier: "Denied" }),
);

export type Denied = typeof Denied.Type;

export const ListAuditMitigationActionsExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actionsExecutions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(AuditMitigationActionExecutionMetadata),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAuditMitigationActionsExecutionsResponseContent =
  typeof ListAuditMitigationActionsExecutionsResponseContent.Type;

export const JobExecutionSummaryForJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    jobExecutionSummary: Schema_optionalKey(
      optionalRestJsonMember(JobExecutionSummary),
    ),
  }).annotate({ identifier: "JobExecutionSummaryForJob" }),
);

export type JobExecutionSummaryForJob = typeof JobExecutionSummaryForJob.Type;

export const JobExecutionSummaryForThing = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      jobId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      jobExecutionSummary: Schema_optionalKey(
        optionalRestJsonMember(JobExecutionSummary),
      ),
    }).annotate({ identifier: "JobExecutionSummaryForThing" }),
);

export type JobExecutionSummaryForThing =
  typeof JobExecutionSummaryForThing.Type;

export const ListJobsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobs: Schema_optionalKey(optionalRestJsonMember(Schema_Array(JobSummary))),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListJobsResponseContent = typeof ListJobsResponseContent.Type;

export const MetricToRetain = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metric: Schema_String,
    metricDimension: Schema_optionalKey(
      optionalRestJsonMember(MetricDimension),
    ),
    exportMetric: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "MetricToRetain" }),
);

export type MetricToRetain = typeof MetricToRetain.Type;

export const ListSecurityProfilesForTargetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      securityProfileTargetMappings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SecurityProfileTargetMapping)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSecurityProfilesForTargetResponseContent =
  typeof ListSecurityProfilesForTargetResponseContent.Type;

export const ListCertificatesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      certificates: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Certificate)),
      ),
      nextMarker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
    }),
);

export type ListCertificatesResponseContent =
  typeof ListCertificatesResponseContent.Type;

export const ListCertificatesByCAResponseContent =
  ListCertificatesResponseContent;

export type ListCertificatesByCAResponseContent =
  typeof ListCertificatesByCAResponseContent.Type;

export const ListCACertificatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificates: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CACertificate)),
      ),
      nextMarker: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_27,
          ),
        ),
      ),
    }),
  );

export type ListCACertificatesResponseContent =
  typeof ListCACertificatesResponseContent.Type;

export const AssociateSbomWithPackageVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packageName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
      versionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      sbom: Sbom,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
    }),
  );

export type AssociateSbomWithPackageVersionRequest =
  typeof AssociateSbomWithPackageVersionRequest.Type;

export const AssociateSbomWithPackageVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packageName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      versionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      sbom: Schema_optionalKey(optionalRestJsonMember(Sbom)),
      sbomValidationStatus: Schema_optionalKey(
        optionalRestJsonMember(SbomValidationStatus),
      ),
    }),
  );

export type AssociateSbomWithPackageVersionResponseContent =
  typeof AssociateSbomWithPackageVersionResponseContent.Type;

export const CreatePackageVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      packageName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
      versionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ),
      ),
      attributes: Schema_optionalKey(
        optionalRestJsonMember(ResourceAttributes),
      ),
      artifact: Schema_optionalKey(
        optionalRestJsonMember(PackageVersionArtifact),
      ),
      recipe: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(3072),
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type CreatePackageVersionRequest =
  typeof CreatePackageVersionRequest.Type;

export const GetPackageVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      packageVersionArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_18,
          ),
        ),
      ),
      packageName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      versionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ),
      ),
      attributes: Schema_optionalKey(
        optionalRestJsonMember(ResourceAttributes),
      ),
      artifact: Schema_optionalKey(
        optionalRestJsonMember(PackageVersionArtifact),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(PackageVersionStatus)),
      errorReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      creationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      sbom: Schema_optionalKey(optionalRestJsonMember(Sbom)),
      sbomValidationStatus: Schema_optionalKey(
        optionalRestJsonMember(SbomValidationStatus),
      ),
      recipe: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(3072),
          ),
        ),
      ),
    }),
  );

export type GetPackageVersionResponseContent =
  typeof GetPackageVersionResponseContent.Type;

export const UpdatePackageVersionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      packageName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
      versionName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ),
      ),
      attributes: Schema_optionalKey(
        optionalRestJsonMember(ResourceAttributes),
      ),
      artifact: Schema_optionalKey(
        optionalRestJsonMember(PackageVersionArtifact),
      ),
      action: Schema_optionalKey(optionalRestJsonMember(PackageVersionAction)),
      recipe: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(3072),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type UpdatePackageVersionRequest =
  typeof UpdatePackageVersionRequest.Type;

export const CreateStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_6,
        ),
      ),
    ),
    files: Schema_Array(StreamFile).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateStreamRequest = typeof CreateStreamRequest.Type;

export const UpdateStreamRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_6,
        ),
      ),
    ),
    files: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(StreamFile).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type UpdateStreamRequest = typeof UpdateStreamRequest.Type;

export const StreamInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    streamArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    streamVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_6,
        ),
      ),
    ),
    files: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(StreamFile).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(50),
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }).annotate({ identifier: "StreamInfo" }),
);

export type StreamInfo = typeof StreamInfo.Type;

export const CreateAuditSuppressionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      checkName: Schema_String,
      resourceIdentifier: ResourceIdentifier,
      expirationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      suppressIndefinitely: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      clientRequestToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_11,
      ),
    }),
);

export type CreateAuditSuppressionRequest =
  typeof CreateAuditSuppressionRequest.Type;

export const DeleteAuditSuppressionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      checkName: Schema_String,
      resourceIdentifier: ResourceIdentifier,
    }),
);

export type DeleteAuditSuppressionRequest =
  typeof DeleteAuditSuppressionRequest.Type;

export const DescribeAuditSuppressionRequest = DeleteAuditSuppressionRequest;

export type DescribeAuditSuppressionRequest =
  typeof DescribeAuditSuppressionRequest.Type;

export const DescribeAuditSuppressionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      checkName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceIdentifier: Schema_optionalKey(
        optionalRestJsonMember(ResourceIdentifier),
      ),
      expirationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      suppressIndefinitely: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type DescribeAuditSuppressionResponseContent =
  typeof DescribeAuditSuppressionResponseContent.Type;

export const ListAuditFindingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    taskId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(40),
          schemaPattern_8,
        ),
      ),
    ),
    checkName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceIdentifier: Schema_optionalKey(
      optionalRestJsonMember(ResourceIdentifier),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    listSuppressedFindings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type ListAuditFindingsRequest = typeof ListAuditFindingsRequest.Type;

export const ListAuditSuppressionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      checkName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceIdentifier: Schema_optionalKey(
        optionalRestJsonMember(ResourceIdentifier),
      ),
      ascendingOrder: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(250).annotate({
              expected: "a value less than or equal to 250",
            }),
          ),
        ),
      ),
    }),
);

export type ListAuditSuppressionsRequest =
  typeof ListAuditSuppressionsRequest.Type;

export const UpdateAuditSuppressionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      checkName: Schema_String,
      resourceIdentifier: ResourceIdentifier,
      expirationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      suppressIndefinitely: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
    }),
);

export type UpdateAuditSuppressionRequest =
  typeof UpdateAuditSuppressionRequest.Type;

export const AuditSuppression = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    checkName: Schema_String,
    resourceIdentifier: ResourceIdentifier,
    expirationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    suppressIndefinitely: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "AuditSuppression" }),
);

export type AuditSuppression = typeof AuditSuppression.Type;

export const RelatedResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    resourceIdentifier: Schema_optionalKey(
      optionalRestJsonMember(ResourceIdentifier),
    ),
    additionalInfo: Schema_optionalKey(optionalRestJsonMember(StringMap)),
  }).annotate({ identifier: "RelatedResource" }),
);

export type RelatedResource = typeof RelatedResource.Type;

export const NonCompliantResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    resourceIdentifier: Schema_optionalKey(
      optionalRestJsonMember(ResourceIdentifier),
    ),
    additionalInfo: Schema_optionalKey(optionalRestJsonMember(StringMap)),
  }).annotate({ identifier: "NonCompliantResource" }),
);

export type NonCompliantResource = typeof NonCompliantResource.Type;

export const CreateFleetMetricRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metricName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_17,
    ),
    queryString: Schema_String.check(Schema_isMinLength(1)),
    aggregationType: AggregationType,
    period: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
      Schema_isLessThanOrEqualTo(86400).annotate({
        expected: "a value less than or equal to 86400",
      }),
    ),
    aggregationField: Schema_String.check(Schema_isMinLength(1)),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_10,
        ),
      ),
    ),
    queryVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    indexName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    unit: Schema_optionalKey(optionalRestJsonMember(FleetMetricUnit)),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateFleetMetricRequest = typeof CreateFleetMetricRequest.Type;

export const DescribeFleetMetricResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      metricName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_17,
          ),
        ),
      ),
      queryString: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      aggregationType: Schema_optionalKey(
        optionalRestJsonMember(AggregationType),
      ),
      period: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            Schema_isLessThanOrEqualTo(86400).annotate({
              expected: "a value less than or equal to 86400",
            }),
          ),
        ),
      ),
      aggregationField: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_10,
          ),
        ),
      ),
      queryVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      indexName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      creationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      unit: Schema_optionalKey(optionalRestJsonMember(FleetMetricUnit)),
      version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      metricArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type DescribeFleetMetricResponseContent =
  typeof DescribeFleetMetricResponseContent.Type;

export const UpdateFleetMetricRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    metricName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_17,
    ),
    queryString: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    aggregationType: Schema_optionalKey(
      optionalRestJsonMember(AggregationType),
    ),
    period: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          Schema_isLessThanOrEqualTo(86400).annotate({
            expected: "a value less than or equal to 86400",
          }),
        ),
      ),
    ),
    aggregationField: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_10,
        ),
      ),
    ),
    queryVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    indexName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    unit: Schema_optionalKey(optionalRestJsonMember(FleetMetricUnit)),
    expectedVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type UpdateFleetMetricRequest = typeof UpdateFleetMetricRequest.Type;

export const StartAuditMitigationActionsTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
      target: AuditMitigationActionsTaskTarget,
      auditCheckToActionsMapping: AuditCheckToActionsMapping,
      clientRequestToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_11,
      ),
    }),
  );

export type StartAuditMitigationActionsTaskRequest =
  typeof StartAuditMitigationActionsTaskRequest.Type;

export const DescribeCACertificateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateDescription: Schema_optionalKey(
        optionalRestJsonMember(CACertificateDescription),
      ),
      registrationConfig: Schema_optionalKey(
        optionalRestJsonMember(RegistrationConfig),
      ),
    }),
  );

export type DescribeCACertificateResponseContent =
  typeof DescribeCACertificateResponseContent.Type;

export const DescribeCertificateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateDescription: Schema_optionalKey(
        optionalRestJsonMember(CertificateDescription),
      ),
    }),
  );

export type DescribeCertificateResponseContent =
  typeof DescribeCertificateResponseContent.Type;

export const DescribeDomainConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainConfigurationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_23,
          ),
        ),
      ),
      domainConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      domainName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(253),
            schemaPattern_13,
          ),
        ),
      ),
      serverCertificates: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServerCertificateSummary)),
      ),
      authorizerConfig: Schema_optionalKey(
        optionalRestJsonMember(AuthorizerConfig),
      ),
      domainConfigurationStatus: Schema_optionalKey(
        optionalRestJsonMember(DomainConfigurationStatus),
      ),
      serviceType: Schema_optionalKey(optionalRestJsonMember(ServiceType)),
      domainType: Schema_optionalKey(optionalRestJsonMember(DomainType)),
      lastStatusChangeDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      tlsConfig: Schema_optionalKey(optionalRestJsonMember(TlsConfig)),
      serverCertificateConfig: Schema_optionalKey(
        optionalRestJsonMember(ServerCertificateConfig),
      ),
      authenticationType: Schema_optionalKey(
        optionalRestJsonMember(AuthenticationType),
      ),
      applicationProtocol: Schema_optionalKey(
        optionalRestJsonMember(ApplicationProtocol),
      ),
      clientCertificateConfig: Schema_optionalKey(
        optionalRestJsonMember(ClientCertificateConfig),
      ),
    }),
  );

export type DescribeDomainConfigurationResponseContent =
  typeof DescribeDomainConfigurationResponseContent.Type;

export const DescribeEncryptionConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      encryptionType: Schema_optionalKey(
        optionalRestJsonMember(EncryptionType),
      ),
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      kmsAccessRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      configurationDetails: Schema_optionalKey(
        optionalRestJsonMember(ConfigurationDetails),
      ),
      lastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeEncryptionConfigurationResponseContent =
  typeof DescribeEncryptionConfigurationResponseContent.Type;

export const DescribeEventConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      eventConfigurations: Schema_optionalKey(
        optionalRestJsonMember(EventConfigurations),
      ),
      creationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeEventConfigurationsResponseContent =
  typeof DescribeEventConfigurationsResponseContent.Type;

export const UpdateEventConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      eventConfigurations: Schema_optionalKey(
        optionalRestJsonMember(EventConfigurations),
      ),
    }),
  );

export type UpdateEventConfigurationsRequest =
  typeof UpdateEventConfigurationsRequest.Type;

export const GetBehaviorModelTrainingSummariesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      summaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BehaviorModelTrainingSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetBehaviorModelTrainingSummariesResponseContent =
  typeof GetBehaviorModelTrainingSummariesResponseContent.Type;

export const GetBucketsAggregationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      indexName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      queryString: Schema_String.check(Schema_isMinLength(1)),
      aggregationField: Schema_String.check(Schema_isMinLength(1)),
      queryVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      bucketsAggregationType: BucketsAggregationType,
    }),
);

export type GetBucketsAggregationRequest =
  typeof GetBucketsAggregationRequest.Type;

export const GetCommandExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      executionId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      commandArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      targetArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      status: Schema_optionalKey(
        optionalRestJsonMember(CommandExecutionStatus),
      ),
      statusReason: Schema_optionalKey(optionalRestJsonMember(StatusReason)),
      result: Schema_optionalKey(
        optionalRestJsonMember(CommandExecutionResultMap),
      ),
      parameters: Schema_optionalKey(
        optionalRestJsonMember(CommandExecutionParameterMap),
      ),
      executionTimeoutSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      startedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      completedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      timeToLive: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetCommandExecutionResponseContent =
  typeof GetCommandExecutionResponseContent.Type;

export const ListMetricValuesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      metricDatumList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MetricDatum)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMetricValuesResponseContent =
  typeof ListMetricValuesResponseContent.Type;

export const ListDetectMitigationActionsExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actionsExecutions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DetectMitigationActionExecution)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDetectMitigationActionsExecutionsResponseContent =
  typeof ListDetectMitigationActionsExecutionsResponseContent.Type;

export const ListSbomValidationResultsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      validationResultSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SbomValidationResultSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSbomValidationResultsResponseContent =
  typeof ListSbomValidationResultsResponseContent.Type;

export const SearchIndexResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    things: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ThingDocument)),
    ),
    thingGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ThingGroupDocument)),
    ),
  }),
);

export type SearchIndexResponseContent = typeof SearchIndexResponseContent.Type;

export const TestAuthorizationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    principal: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    cognitoIdentityPoolId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    authInfos: Schema_Array(AuthInfo).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    clientId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    policyNamesToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_7,
          ),
        ),
      ),
    ),
    policyNamesToSkip: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_7,
          ),
        ),
      ),
    ),
  }),
);

export type TestAuthorizationRequest = typeof TestAuthorizationRequest.Type;

export const TestInvokeAuthorizerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      authorizerName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_12,
      ),
      token: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(6144),
            schemaPattern_13,
          ),
        ),
      ),
      tokenSignature: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2560),
            schemaPattern_27,
          ),
        ),
      ),
      httpContext: Schema_optionalKey(optionalRestJsonMember(HttpContext)),
      mqttContext: Schema_optionalKey(optionalRestJsonMember(MqttContext)),
      tlsContext: Schema_optionalKey(optionalRestJsonMember(TlsContext)),
    }),
);

export type TestInvokeAuthorizerRequest =
  typeof TestInvokeAuthorizerRequest.Type;

export const CommandPreprocessor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    awsJsonSubstitution: Schema_optionalKey(
      optionalRestJsonMember(AwsJsonSubstitutionCommandPreprocessorConfig),
    ),
  }).annotate({ identifier: "CommandPreprocessor" }),
);

export type CommandPreprocessor = typeof CommandPreprocessor.Type;

export const JobExecutionsRolloutConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maximumPerMinute: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    exponentialRate: Schema_optionalKey(
      optionalRestJsonMember(ExponentialRolloutRate),
    ),
  }).annotate({ identifier: "JobExecutionsRolloutConfig" }),
);

export type JobExecutionsRolloutConfig = typeof JobExecutionsRolloutConfig.Type;

export const AbortConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    criteriaList: Schema_Array(AbortCriteria).check(Schema_isMinLength(1)),
  }).annotate({ identifier: "AbortConfig" }),
);

export type AbortConfig = typeof AbortConfig.Type;

export const JobExecutionsRetryConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    criteriaList: Schema_Array(RetryCriteria).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
  }).annotate({ identifier: "JobExecutionsRetryConfig" }),
);

export type JobExecutionsRetryConfig = typeof JobExecutionsRetryConfig.Type;

export const MitigationActionParams = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    updateDeviceCertificateParams: Schema_optionalKey(
      optionalRestJsonMember(UpdateDeviceCertificateParams),
    ),
    updateCACertificateParams: Schema_optionalKey(
      optionalRestJsonMember(UpdateCACertificateParams),
    ),
    addThingsToThingGroupParams: Schema_optionalKey(
      optionalRestJsonMember(AddThingsToThingGroupParams),
    ),
    replaceDefaultPolicyVersionParams: Schema_optionalKey(
      optionalRestJsonMember(ReplaceDefaultPolicyVersionParams),
    ),
    enableIoTLoggingParams: Schema_optionalKey(
      optionalRestJsonMember(EnableIoTLoggingParams),
    ),
    publishFindingToSnsParams: Schema_optionalKey(
      optionalRestJsonMember(PublishFindingToSnsParams),
    ),
  }).annotate({ identifier: "MitigationActionParams" }),
);

export type MitigationActionParams = typeof MitigationActionParams.Type;

export const AwsJobExecutionsRolloutConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maximumPerMinute: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      exponentialRate: Schema_optionalKey(
        optionalRestJsonMember(AwsJobExponentialRolloutRate),
      ),
    }).annotate({ identifier: "AwsJobExecutionsRolloutConfig" }),
);

export type AwsJobExecutionsRolloutConfig =
  typeof AwsJobExecutionsRolloutConfig.Type;

export const AwsJobAbortConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    abortCriteriaList: Schema_Array(AwsJobAbortCriteria).check(
      Schema_isMinLength(1),
    ),
  }).annotate({ identifier: "AwsJobAbortConfig" }),
);

export type AwsJobAbortConfig = typeof AwsJobAbortConfig.Type;

export const ThingTypeProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingTypeDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_10,
        ),
      ),
    ),
    searchableAttributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_29,
          ),
        ),
      ),
    ),
    mqtt5Configuration: Schema_optionalKey(
      optionalRestJsonMember(Mqtt5Configuration),
    ),
  }).annotate({ identifier: "ThingTypeProperties" }),
);

export type ThingTypeProperties = typeof ThingTypeProperties.Type;

export const TopicRuleDestinationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      httpUrlConfiguration: Schema_optionalKey(
        optionalRestJsonMember(HttpUrlDestinationConfiguration),
      ),
      vpcConfiguration: Schema_optionalKey(
        optionalRestJsonMember(VpcDestinationConfiguration),
      ),
      influxDBConfiguration: Schema_optionalKey(
        optionalRestJsonMember(InfluxDBDestinationConfiguration),
      ),
    }).annotate({ identifier: "TopicRuleDestinationConfiguration" }),
  );

export type TopicRuleDestinationConfiguration =
  typeof TopicRuleDestinationConfiguration.Type;

export const TopicRuleDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(
      optionalRestJsonMember(TopicRuleDestinationStatus),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    httpUrlProperties: Schema_optionalKey(
      optionalRestJsonMember(HttpUrlDestinationProperties),
    ),
    vpcProperties: Schema_optionalKey(
      optionalRestJsonMember(VpcDestinationProperties),
    ),
    influxDBProperties: Schema_optionalKey(
      optionalRestJsonMember(InfluxDBDestinationProperties),
    ),
  }).annotate({ identifier: "TopicRuleDestination" }),
);

export type TopicRuleDestination = typeof TopicRuleDestination.Type;

export const TopicRuleDestinationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(
        optionalRestJsonMember(TopicRuleDestinationStatus),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      statusReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      httpUrlSummary: Schema_optionalKey(
        optionalRestJsonMember(HttpUrlDestinationSummary),
      ),
      vpcDestinationSummary: Schema_optionalKey(
        optionalRestJsonMember(VpcDestinationSummary),
      ),
      influxDBSummary: Schema_optionalKey(
        optionalRestJsonMember(InfluxDBDestinationSummary),
      ),
    }).annotate({ identifier: "TopicRuleDestinationSummary" }),
);

export type TopicRuleDestinationSummary =
  typeof TopicRuleDestinationSummary.Type;

export const AuditCheckConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AuditCheckConfiguration).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AuditCheckConfigurations",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AuditCheckConfigurations = typeof AuditCheckConfigurations.Type;

export const AuditDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AuditCheckDetails).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AuditDetails",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AuditDetails = typeof AuditDetails.Type;

export const ThingGroupIndexingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingGroupIndexingMode: ThingGroupIndexingMode,
      managedFields: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Field)),
      ),
      customFields: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Field)),
      ),
    }).annotate({ identifier: "ThingGroupIndexingConfiguration" }),
);

export type ThingGroupIndexingConfiguration =
  typeof ThingGroupIndexingConfiguration.Type;

export const BehaviorCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    comparisonOperator: Schema_optionalKey(
      optionalRestJsonMember(ComparisonOperator),
    ),
    value: Schema_optionalKey(optionalRestJsonMember(MetricValue)),
    durationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    consecutiveDatapointsToAlarm: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    consecutiveDatapointsToClear: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    statisticalThreshold: Schema_optionalKey(
      optionalRestJsonMember(StatisticalThreshold),
    ),
    mlDetectionConfig: Schema_optionalKey(
      optionalRestJsonMember(MachineLearningDetectionConfig),
    ),
  }).annotate({ identifier: "BehaviorCriteria" }),
);

export type BehaviorCriteria = typeof BehaviorCriteria.Type;

export const CommandParameterValueCondition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      comparisonOperator: CommandParameterValueComparisonOperator,
      operand: CommandParameterValueComparisonOperand,
    }).annotate({ identifier: "CommandParameterValueCondition" }),
);

export type CommandParameterValueCondition =
  typeof CommandParameterValueCondition.Type;

export const IndexingFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    namedShadowNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_39,
          ),
        ),
      ),
    ),
    geoLocations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(GeoLocationTarget)),
    ),
    connectivity: Schema_optionalKey(
      optionalRestJsonMember(ConnectivityFilter),
    ),
  }).annotate({ identifier: "IndexingFilter" }),
);

export type IndexingFilter = typeof IndexingFilter.Type;

export const StartSigningJobParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    signingProfileParameter: Schema_optionalKey(
      optionalRestJsonMember(SigningProfileParameter),
    ),
    signingProfileName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    destination: Schema_optionalKey(optionalRestJsonMember(Destination)),
  }).annotate({ identifier: "StartSigningJobParameter" }),
);

export type StartSigningJobParameter = typeof StartSigningJobParameter.Type;

export const RepublishAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String,
    topic: Schema_String,
    qos: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    headers: Schema_optionalKey(optionalRestJsonMember(MqttHeaders)),
  }).annotate({ identifier: "RepublishAction" }),
);

export type RepublishAction = typeof RepublishAction.Type;

export const HttpAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    url: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2000),
    ),
    confirmationUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
        ),
      ),
    ),
    headers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(HttpActionHeader).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    auth: Schema_optionalKey(optionalRestJsonMember(HttpAuthorization)),
    enableBatching: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    batchConfig: Schema_optionalKey(optionalRestJsonMember(BatchConfig)),
  }).annotate({ identifier: "HttpAction" }),
);

export type HttpAction = typeof HttpAction.Type;

export const PutAssetPropertyValueEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    entryId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    assetId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    propertyId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    propertyAlias: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
    ),
    propertyValues: Schema_Array(AssetPropertyValue).check(
      Schema_isMinLength(1),
    ),
  }).annotate({ identifier: "PutAssetPropertyValueEntry" }),
);

export type PutAssetPropertyValueEntry = typeof PutAssetPropertyValueEntry.Type;

export const DescribeJobExecutionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      execution: Schema_optionalKey(optionalRestJsonMember(JobExecution)),
    }),
  );

export type DescribeJobExecutionResponseContent =
  typeof DescribeJobExecutionResponseContent.Type;

export const ListV2LoggingLevelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      logTargetConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LogTargetConfiguration)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListV2LoggingLevelsResponseContent =
  typeof ListV2LoggingLevelsResponseContent.Type;

export const CreateDynamicThingGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingGroupName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      thingGroupProperties: Schema_optionalKey(
        optionalRestJsonMember(ThingGroupProperties),
      ),
      indexName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      queryString: Schema_String.check(Schema_isMinLength(1)),
      queryVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
);

export type CreateDynamicThingGroupRequest =
  typeof CreateDynamicThingGroupRequest.Type;

export const CreateThingGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    parentGroupName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    thingGroupProperties: Schema_optionalKey(
      optionalRestJsonMember(ThingGroupProperties),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateThingGroupRequest = typeof CreateThingGroupRequest.Type;

export const DescribeThingGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      thingGroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      thingGroupId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_8,
          ),
        ),
      ),
      thingGroupArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      thingGroupProperties: Schema_optionalKey(
        optionalRestJsonMember(ThingGroupProperties),
      ),
      thingGroupMetadata: Schema_optionalKey(
        optionalRestJsonMember(ThingGroupMetadata),
      ),
      indexName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      queryString: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      queryVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(DynamicGroupStatus)),
    }),
  );

export type DescribeThingGroupResponseContent =
  typeof DescribeThingGroupResponseContent.Type;

export const UpdateDynamicThingGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingGroupName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      thingGroupProperties: ThingGroupProperties,
      expectedVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      indexName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      queryString: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(Schema_isMinLength(1))),
      ),
      queryVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type UpdateDynamicThingGroupRequest =
  typeof UpdateDynamicThingGroupRequest.Type;

export const UpdateThingGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    thingGroupProperties: ThingGroupProperties,
    expectedVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type UpdateThingGroupRequest = typeof UpdateThingGroupRequest.Type;

export const AuthResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authInfo: Schema_optionalKey(optionalRestJsonMember(AuthInfo)),
    allowed: Schema_optionalKey(optionalRestJsonMember(Allowed)),
    denied: Schema_optionalKey(optionalRestJsonMember(Denied)),
    authDecision: Schema_optionalKey(optionalRestJsonMember(AuthDecision)),
    missingContextValues: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "AuthResult" }),
);

export type AuthResult = typeof AuthResult.Type;

export const ListJobExecutionsForJobResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      executionSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(JobExecutionSummaryForJob)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListJobExecutionsForJobResponseContent =
  typeof ListJobExecutionsForJobResponseContent.Type;

export const ListJobExecutionsForThingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      executionSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(JobExecutionSummaryForThing)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListJobExecutionsForThingResponseContent =
  typeof ListJobExecutionsForThingResponseContent.Type;

export const DescribeStreamResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      streamInfo: Schema_optionalKey(optionalRestJsonMember(StreamInfo)),
    }),
);

export type DescribeStreamResponseContent =
  typeof DescribeStreamResponseContent.Type;

export const ListAuditSuppressionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      suppressions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AuditSuppression)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAuditSuppressionsResponseContent =
  typeof ListAuditSuppressionsResponseContent.Type;

export const ListRelatedResourcesForAuditFindingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      relatedResources: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RelatedResource)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRelatedResourcesForAuditFindingResponseContent =
  typeof ListRelatedResourcesForAuditFindingResponseContent.Type;

export const AuditFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    findingId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    taskId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(40),
          schemaPattern_8,
        ),
      ),
    ),
    checkName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    taskStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    findingTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    severity: Schema_optionalKey(optionalRestJsonMember(AuditFindingSeverity)),
    nonCompliantResource: Schema_optionalKey(
      optionalRestJsonMember(NonCompliantResource),
    ),
    relatedResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(RelatedResource)),
    ),
    reasonForNonCompliance: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    reasonForNonComplianceCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    isSuppressed: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AuditFinding" }),
);

export type AuditFinding = typeof AuditFinding.Type;

export const CreateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    targets: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
      ),
    ).check(Schema_isMinLength(1)),
    documentSource: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1350),
        ),
      ),
    ),
    document: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(32768),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_6,
        ),
      ),
    ),
    presignedUrlConfig: Schema_optionalKey(
      optionalRestJsonMember(PresignedUrlConfig),
    ),
    targetSelection: Schema_optionalKey(
      optionalRestJsonMember(TargetSelection),
    ),
    jobExecutionsRolloutConfig: Schema_optionalKey(
      optionalRestJsonMember(JobExecutionsRolloutConfig),
    ),
    abortConfig: Schema_optionalKey(optionalRestJsonMember(AbortConfig)),
    timeoutConfig: Schema_optionalKey(optionalRestJsonMember(TimeoutConfig)),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    namespaceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    jobTemplateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_18,
        ),
      ),
    ),
    jobExecutionsRetryConfig: Schema_optionalKey(
      optionalRestJsonMember(JobExecutionsRetryConfig),
    ),
    documentParameters: Schema_optionalKey(
      optionalRestJsonMember(ParameterMap),
    ),
    schedulingConfig: Schema_optionalKey(
      optionalRestJsonMember(SchedulingConfig),
    ),
    destinationPackageVersions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_18,
          ),
        ),
      ),
    ),
  }),
);

export type CreateJobRequest = typeof CreateJobRequest.Type;

export const CreateJobTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobTemplateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    jobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    documentSource: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1350),
        ),
      ),
    ),
    document: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(32768),
        ),
      ),
    ),
    description: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2028),
      schemaPattern_6,
    ),
    presignedUrlConfig: Schema_optionalKey(
      optionalRestJsonMember(PresignedUrlConfig),
    ),
    jobExecutionsRolloutConfig: Schema_optionalKey(
      optionalRestJsonMember(JobExecutionsRolloutConfig),
    ),
    abortConfig: Schema_optionalKey(optionalRestJsonMember(AbortConfig)),
    timeoutConfig: Schema_optionalKey(optionalRestJsonMember(TimeoutConfig)),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    jobExecutionsRetryConfig: Schema_optionalKey(
      optionalRestJsonMember(JobExecutionsRetryConfig),
    ),
    maintenanceWindows: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MaintenanceWindow)),
    ),
    destinationPackageVersions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_18,
          ),
        ),
      ),
    ),
  }),
);

export type CreateJobTemplateRequest = typeof CreateJobTemplateRequest.Type;

export const DescribeJobTemplateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      jobTemplateArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_18,
          ),
        ),
      ),
      jobTemplateId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2028),
            schemaPattern_6,
          ),
        ),
      ),
      documentSource: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1350),
          ),
        ),
      ),
      document: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(32768),
          ),
        ),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      presignedUrlConfig: Schema_optionalKey(
        optionalRestJsonMember(PresignedUrlConfig),
      ),
      jobExecutionsRolloutConfig: Schema_optionalKey(
        optionalRestJsonMember(JobExecutionsRolloutConfig),
      ),
      abortConfig: Schema_optionalKey(optionalRestJsonMember(AbortConfig)),
      timeoutConfig: Schema_optionalKey(optionalRestJsonMember(TimeoutConfig)),
      jobExecutionsRetryConfig: Schema_optionalKey(
        optionalRestJsonMember(JobExecutionsRetryConfig),
      ),
      maintenanceWindows: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MaintenanceWindow)),
      ),
      destinationPackageVersions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(1600),
              schemaPattern_18,
            ),
          ),
        ),
      ),
    }),
  );

export type DescribeJobTemplateResponseContent =
  typeof DescribeJobTemplateResponseContent.Type;

export const UpdateJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_6,
        ),
      ),
    ),
    presignedUrlConfig: Schema_optionalKey(
      optionalRestJsonMember(PresignedUrlConfig),
    ),
    jobExecutionsRolloutConfig: Schema_optionalKey(
      optionalRestJsonMember(JobExecutionsRolloutConfig),
    ),
    abortConfig: Schema_optionalKey(optionalRestJsonMember(AbortConfig)),
    timeoutConfig: Schema_optionalKey(optionalRestJsonMember(TimeoutConfig)),
    namespaceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    jobExecutionsRetryConfig: Schema_optionalKey(
      optionalRestJsonMember(JobExecutionsRetryConfig),
    ),
  }),
);

export type UpdateJobRequest = typeof UpdateJobRequest.Type;

export const Job = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    jobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    jobId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    targetSelection: Schema_optionalKey(
      optionalRestJsonMember(TargetSelection),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(JobStatus)),
    forceCanceled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    reasonCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_9,
        ),
      ),
    ),
    comment: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_6,
        ),
      ),
    ),
    targets: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
          ),
        ).check(Schema_isMinLength(1)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_6,
        ),
      ),
    ),
    presignedUrlConfig: Schema_optionalKey(
      optionalRestJsonMember(PresignedUrlConfig),
    ),
    jobExecutionsRolloutConfig: Schema_optionalKey(
      optionalRestJsonMember(JobExecutionsRolloutConfig),
    ),
    abortConfig: Schema_optionalKey(optionalRestJsonMember(AbortConfig)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    completedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    jobProcessDetails: Schema_optionalKey(
      optionalRestJsonMember(JobProcessDetails),
    ),
    timeoutConfig: Schema_optionalKey(optionalRestJsonMember(TimeoutConfig)),
    namespaceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    jobTemplateArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1600),
          schemaPattern_18,
        ),
      ),
    ),
    jobExecutionsRetryConfig: Schema_optionalKey(
      optionalRestJsonMember(JobExecutionsRetryConfig),
    ),
    documentParameters: Schema_optionalKey(
      optionalRestJsonMember(ParameterMap),
    ),
    isConcurrent: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    schedulingConfig: Schema_optionalKey(
      optionalRestJsonMember(SchedulingConfig),
    ),
    scheduledJobRollouts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ScheduledJobRollout)),
    ),
    destinationPackageVersions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1600),
            schemaPattern_18,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "Job" }),
);

export type Job = typeof Job.Type;

export const CreateMitigationActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      actionName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
      ),
      actionParams: MitigationActionParams,
      tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
);

export type CreateMitigationActionRequest =
  typeof CreateMitigationActionRequest.Type;

export const DescribeMitigationActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      actionName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      actionType: Schema_optionalKey(
        optionalRestJsonMember(MitigationActionType),
      ),
      actionArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      actionId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      actionParams: Schema_optionalKey(
        optionalRestJsonMember(MitigationActionParams),
      ),
      creationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type DescribeMitigationActionResponseContent =
  typeof DescribeMitigationActionResponseContent.Type;

export const UpdateMitigationActionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      actionName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      actionParams: Schema_optionalKey(
        optionalRestJsonMember(MitigationActionParams),
      ),
    }),
);

export type UpdateMitigationActionRequest =
  typeof UpdateMitigationActionRequest.Type;

export const MitigationAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    actionParams: Schema_optionalKey(
      optionalRestJsonMember(MitigationActionParams),
    ),
  }).annotate({ identifier: "MitigationAction" }),
);

export type MitigationAction = typeof MitigationAction.Type;

export const CreateThingTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingTypeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    thingTypeProperties: Schema_optionalKey(
      optionalRestJsonMember(ThingTypeProperties),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateThingTypeRequest = typeof CreateThingTypeRequest.Type;

export const DescribeThingTypeResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      thingTypeName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      thingTypeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      thingTypeArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      thingTypeProperties: Schema_optionalKey(
        optionalRestJsonMember(ThingTypeProperties),
      ),
      thingTypeMetadata: Schema_optionalKey(
        optionalRestJsonMember(ThingTypeMetadata),
      ),
    }),
  );

export type DescribeThingTypeResponseContent =
  typeof DescribeThingTypeResponseContent.Type;

export const UpdateThingTypeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingTypeName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    thingTypeProperties: Schema_optionalKey(
      optionalRestJsonMember(ThingTypeProperties),
    ),
  }),
);

export type UpdateThingTypeRequest = typeof UpdateThingTypeRequest.Type;

export const ThingTypeDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingTypeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    thingTypeArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    thingTypeProperties: Schema_optionalKey(
      optionalRestJsonMember(ThingTypeProperties),
    ),
    thingTypeMetadata: Schema_optionalKey(
      optionalRestJsonMember(ThingTypeMetadata),
    ),
  }).annotate({ identifier: "ThingTypeDefinition" }),
);

export type ThingTypeDefinition = typeof ThingTypeDefinition.Type;

export const CreateTopicRuleDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      destinationConfiguration: TopicRuleDestinationConfiguration,
    }),
  );

export type CreateTopicRuleDestinationRequest =
  typeof CreateTopicRuleDestinationRequest.Type;

export const CreateTopicRuleDestinationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      topicRuleDestination: Schema_optionalKey(
        optionalRestJsonMember(TopicRuleDestination),
      ),
    }),
  );

export type CreateTopicRuleDestinationResponseContent =
  typeof CreateTopicRuleDestinationResponseContent.Type;

export const GetTopicRuleDestinationResponseContent =
  CreateTopicRuleDestinationResponseContent;

export type GetTopicRuleDestinationResponseContent =
  typeof GetTopicRuleDestinationResponseContent.Type;

export const ListTopicRuleDestinationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      destinationSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TopicRuleDestinationSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListTopicRuleDestinationsResponseContent =
  typeof ListTopicRuleDestinationsResponseContent.Type;

export const DescribeAccountAuditConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      roleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
          ),
        ),
      ),
      auditNotificationTargetConfigurations: Schema_optionalKey(
        optionalRestJsonMember(AuditNotificationTargetConfigurations),
      ),
      auditCheckConfigurations: Schema_optionalKey(
        optionalRestJsonMember(AuditCheckConfigurations),
      ),
    }),
  );

export type DescribeAccountAuditConfigurationResponseContent =
  typeof DescribeAccountAuditConfigurationResponseContent.Type;

export const UpdateAccountAuditConfigurationRequest =
  DescribeAccountAuditConfigurationResponseContent;

export type UpdateAccountAuditConfigurationRequest =
  typeof UpdateAccountAuditConfigurationRequest.Type;

export const DescribeAuditTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskStatus: Schema_optionalKey(optionalRestJsonMember(AuditTaskStatus)),
      taskType: Schema_optionalKey(optionalRestJsonMember(AuditTaskType)),
      taskStartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      taskStatistics: Schema_optionalKey(
        optionalRestJsonMember(TaskStatistics),
      ),
      scheduledAuditName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      auditDetails: Schema_optionalKey(optionalRestJsonMember(AuditDetails)),
    }),
  );

export type DescribeAuditTaskResponseContent =
  typeof DescribeAuditTaskResponseContent.Type;

export const Behavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    metric: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    metricDimension: Schema_optionalKey(
      optionalRestJsonMember(MetricDimension),
    ),
    criteria: Schema_optionalKey(optionalRestJsonMember(BehaviorCriteria)),
    suppressAlerts: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    exportMetric: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Behavior" }),
);

export type Behavior = typeof Behavior.Type;

export const CommandParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(192),
      schemaPattern_28,
    ),
    type: Schema_optionalKey(optionalRestJsonMember(CommandParameterType)),
    value: Schema_optionalKey(optionalRestJsonMember(CommandParameterValue)),
    defaultValue: Schema_optionalKey(
      optionalRestJsonMember(CommandParameterValue),
    ),
    valueConditions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CommandParameterValueCondition).check(
          Schema_isMinLength(1),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_14,
        ),
      ),
    ),
  }).annotate({ identifier: "CommandParameter" }),
);

export type CommandParameter = typeof CommandParameter.Type;

export const ThingIndexingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thingIndexingMode: ThingIndexingMode,
    thingConnectivityIndexingMode: Schema_optionalKey(
      optionalRestJsonMember(ThingConnectivityIndexingMode),
    ),
    deviceDefenderIndexingMode: Schema_optionalKey(
      optionalRestJsonMember(DeviceDefenderIndexingMode),
    ),
    namedShadowIndexingMode: Schema_optionalKey(
      optionalRestJsonMember(NamedShadowIndexingMode),
    ),
    managedFields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Field)),
    ),
    customFields: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Field)),
    ),
    filter: Schema_optionalKey(optionalRestJsonMember(IndexingFilter)),
  }).annotate({ identifier: "ThingIndexingConfiguration" }),
);

export type ThingIndexingConfiguration = typeof ThingIndexingConfiguration.Type;

export const CodeSigning = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    awsSignerJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    startSigningJobParameter: Schema_optionalKey(
      optionalRestJsonMember(StartSigningJobParameter),
    ),
    customCodeSigning: Schema_optionalKey(
      optionalRestJsonMember(CustomCodeSigning),
    ),
  }).annotate({ identifier: "CodeSigning" }),
);

export type CodeSigning = typeof CodeSigning.Type;

export const IotSiteWiseAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    putAssetPropertyValueEntries: Schema_Array(
      PutAssetPropertyValueEntry,
    ).check(Schema_isMinLength(1)),
    roleArn: Schema_String,
  }).annotate({ identifier: "IotSiteWiseAction" }),
);

export type IotSiteWiseAction = typeof IotSiteWiseAction.Type;

export const TestAuthorizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      authResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AuthResult)),
      ),
    }),
  );

export type TestAuthorizationResponseContent =
  typeof TestAuthorizationResponseContent.Type;

export const DescribeAuditFindingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      finding: Schema_optionalKey(optionalRestJsonMember(AuditFinding)),
    }),
  );

export type DescribeAuditFindingResponseContent =
  typeof DescribeAuditFindingResponseContent.Type;

export const ListAuditFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      findings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AuditFinding)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAuditFindingsResponseContent =
  typeof ListAuditFindingsResponseContent.Type;

export const DescribeJobResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    documentSource: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1350),
        ),
      ),
    ),
    job: Schema_optionalKey(optionalRestJsonMember(Job)),
  }),
);

export type DescribeJobResponseContent = typeof DescribeJobResponseContent.Type;

export const DescribeAuditMitigationActionsTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskStatus: Schema_optionalKey(
        optionalRestJsonMember(AuditMitigationActionsTaskStatus),
      ),
      startTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      endTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      taskStatistics: Schema_optionalKey(
        optionalRestJsonMember(AuditMitigationActionsTaskStatistics),
      ),
      target: Schema_optionalKey(
        optionalRestJsonMember(AuditMitigationActionsTaskTarget),
      ),
      auditCheckToActionsMapping: Schema_optionalKey(
        optionalRestJsonMember(AuditCheckToActionsMapping),
      ),
      actionsDefinition: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MitigationAction)),
      ),
    }),
  );

export type DescribeAuditMitigationActionsTaskResponseContent =
  typeof DescribeAuditMitigationActionsTaskResponseContent.Type;

export const DetectMitigationActionsTaskSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_5,
          ),
        ),
      ),
      taskStatus: Schema_optionalKey(
        optionalRestJsonMember(DetectMitigationActionsTaskStatus),
      ),
      taskStartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      taskEndTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      target: Schema_optionalKey(
        optionalRestJsonMember(DetectMitigationActionsTaskTarget),
      ),
      violationEventOccurrenceRange: Schema_optionalKey(
        optionalRestJsonMember(ViolationEventOccurrenceRange),
      ),
      onlyActiveViolationsIncluded: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      suppressedAlertsIncluded: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      actionsDefinition: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MitigationAction)),
      ),
      taskStatistics: Schema_optionalKey(
        optionalRestJsonMember(DetectMitigationActionsTaskStatistics),
      ),
    }).annotate({ identifier: "DetectMitigationActionsTaskSummary" }),
  );

export type DetectMitigationActionsTaskSummary =
  typeof DetectMitigationActionsTaskSummary.Type;

export const ListThingTypesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      thingTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ThingTypeDefinition)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListThingTypesResponseContent =
  typeof ListThingTypesResponseContent.Type;

export const CreateSecurityProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      securityProfileName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      securityProfileDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      behaviors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Behavior).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      alertTargets: Schema_optionalKey(optionalRestJsonMember(AlertTargets)),
      additionalMetricsToRetain: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      additionalMetricsToRetainV2: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MetricToRetain)),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
      metricsExportConfig: Schema_optionalKey(
        optionalRestJsonMember(MetricsExportConfig),
      ),
    }),
);

export type CreateSecurityProfileRequest =
  typeof CreateSecurityProfileRequest.Type;

export const DescribeSecurityProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      securityProfileName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
      securityProfileArn: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      securityProfileDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      behaviors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Behavior).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      alertTargets: Schema_optionalKey(optionalRestJsonMember(AlertTargets)),
      additionalMetricsToRetain: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      additionalMetricsToRetainV2: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MetricToRetain)),
      ),
      version: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      creationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      metricsExportConfig: Schema_optionalKey(
        optionalRestJsonMember(MetricsExportConfig),
      ),
    }),
  );

export type DescribeSecurityProfileResponseContent =
  typeof DescribeSecurityProfileResponseContent.Type;

export const UpdateSecurityProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      securityProfileName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
      securityProfileDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      behaviors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Behavior).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      alertTargets: Schema_optionalKey(optionalRestJsonMember(AlertTargets)),
      additionalMetricsToRetain: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      additionalMetricsToRetainV2: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MetricToRetain)),
      ),
      deleteBehaviors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      deleteAlertTargets: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      deleteAdditionalMetricsToRetain: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      expectedVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      metricsExportConfig: Schema_optionalKey(
        optionalRestJsonMember(MetricsExportConfig),
      ),
      deleteMetricsExportConfig: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type UpdateSecurityProfileRequest =
  typeof UpdateSecurityProfileRequest.Type;

export const UpdateSecurityProfileResponseContent =
  DescribeSecurityProfileResponseContent;

export type UpdateSecurityProfileResponseContent =
  typeof UpdateSecurityProfileResponseContent.Type;

export const ValidateSecurityProfileBehaviorsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      behaviors: Schema_Array(Behavior).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
    }),
  );

export type ValidateSecurityProfileBehaviorsRequest =
  typeof ValidateSecurityProfileBehaviorsRequest.Type;

export const ActiveViolation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    violationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    thingName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    securityProfileName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    behavior: Schema_optionalKey(optionalRestJsonMember(Behavior)),
    lastViolationValue: Schema_optionalKey(optionalRestJsonMember(MetricValue)),
    violationEventAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(ViolationEventAdditionalInfo),
    ),
    verificationState: Schema_optionalKey(
      optionalRestJsonMember(VerificationState),
    ),
    verificationStateDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_31,
        ),
      ),
    ),
    lastViolationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    violationStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ActiveViolation" }),
);

export type ActiveViolation = typeof ActiveViolation.Type;

export const ViolationEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    violationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    thingName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    securityProfileName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    behavior: Schema_optionalKey(optionalRestJsonMember(Behavior)),
    metricValue: Schema_optionalKey(optionalRestJsonMember(MetricValue)),
    violationEventAdditionalInfo: Schema_optionalKey(
      optionalRestJsonMember(ViolationEventAdditionalInfo),
    ),
    violationEventType: Schema_optionalKey(
      optionalRestJsonMember(ViolationEventType),
    ),
    verificationState: Schema_optionalKey(
      optionalRestJsonMember(VerificationState),
    ),
    verificationStateDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1000),
          schemaPattern_31,
        ),
      ),
    ),
    violationEventTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ViolationEvent" }),
);

export type ViolationEvent = typeof ViolationEvent.Type;

export const CreateCommandRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commandId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    namespace: Schema_optionalKey(optionalRestJsonMember(CommandNamespace)),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern_14,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_14,
        ),
      ),
    ),
    payload: Schema_optionalKey(optionalRestJsonMember(CommandPayload)),
    payloadTemplate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(32768),
        ),
      ),
    ),
    preprocessor: Schema_optionalKey(
      optionalRestJsonMember(CommandPreprocessor),
    ),
    mandatoryParameters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CommandParameter).check(Schema_isMinLength(1)),
      ),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateCommandRequest = typeof CreateCommandRequest.Type;

export const GetCommandResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    commandId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    commandArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    namespace: Schema_optionalKey(optionalRestJsonMember(CommandNamespace)),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern_14,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_14,
        ),
      ),
    ),
    mandatoryParameters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CommandParameter).check(Schema_isMinLength(1)),
      ),
    ),
    payload: Schema_optionalKey(optionalRestJsonMember(CommandPayload)),
    payloadTemplate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(32768),
        ),
      ),
    ),
    preprocessor: Schema_optionalKey(
      optionalRestJsonMember(CommandPreprocessor),
    ),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    deprecated: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    pendingDeletion: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type GetCommandResponseContent = typeof GetCommandResponseContent.Type;

export const GetIndexingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      thingIndexingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ThingIndexingConfiguration),
      ),
      thingGroupIndexingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ThingGroupIndexingConfiguration),
      ),
    }),
  );

export type GetIndexingConfigurationResponseContent =
  typeof GetIndexingConfigurationResponseContent.Type;

export const UpdateIndexingConfigurationRequest =
  GetIndexingConfigurationResponseContent;

export type UpdateIndexingConfigurationRequest =
  typeof UpdateIndexingConfigurationRequest.Type;

export const OTAUpdateFile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    fileType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    fileVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    fileLocation: Schema_optionalKey(optionalRestJsonMember(FileLocation)),
    codeSigning: Schema_optionalKey(optionalRestJsonMember(CodeSigning)),
    attributes: Schema_optionalKey(optionalRestJsonMember(AttributesMap)),
  }).annotate({ identifier: "OTAUpdateFile" }),
);

export type OTAUpdateFile = typeof OTAUpdateFile.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dynamoDB: Schema_optionalKey(optionalRestJsonMember(DynamoDBAction)),
    dynamoDBv2: Schema_optionalKey(optionalRestJsonMember(DynamoDBv2Action)),
    lambda: Schema_optionalKey(optionalRestJsonMember(LambdaAction)),
    sns: Schema_optionalKey(optionalRestJsonMember(SnsAction)),
    sqs: Schema_optionalKey(optionalRestJsonMember(SqsAction)),
    kinesis: Schema_optionalKey(optionalRestJsonMember(KinesisAction)),
    republish: Schema_optionalKey(optionalRestJsonMember(RepublishAction)),
    s3: Schema_optionalKey(optionalRestJsonMember(S3Action)),
    firehose: Schema_optionalKey(optionalRestJsonMember(FirehoseAction)),
    cloudwatchMetric: Schema_optionalKey(
      optionalRestJsonMember(CloudwatchMetricAction),
    ),
    cloudwatchAlarm: Schema_optionalKey(
      optionalRestJsonMember(CloudwatchAlarmAction),
    ),
    cloudwatchLogs: Schema_optionalKey(
      optionalRestJsonMember(CloudwatchLogsAction),
    ),
    elasticsearch: Schema_optionalKey(
      optionalRestJsonMember(ElasticsearchAction),
    ),
    salesforce: Schema_optionalKey(optionalRestJsonMember(SalesforceAction)),
    iotAnalytics: Schema_optionalKey(
      optionalRestJsonMember(IotAnalyticsAction),
    ),
    iotEvents: Schema_optionalKey(optionalRestJsonMember(IotEventsAction)),
    iotSiteWise: Schema_optionalKey(optionalRestJsonMember(IotSiteWiseAction)),
    stepFunctions: Schema_optionalKey(
      optionalRestJsonMember(StepFunctionsAction),
    ),
    timestream: Schema_optionalKey(optionalRestJsonMember(TimestreamAction)),
    http: Schema_optionalKey(optionalRestJsonMember(HttpAction)),
    kafka: Schema_optionalKey(optionalRestJsonMember(KafkaAction)),
    openSearch: Schema_optionalKey(optionalRestJsonMember(OpenSearchAction)),
    location: Schema_optionalKey(optionalRestJsonMember(LocationAction)),
    influxDB: Schema_optionalKey(optionalRestJsonMember(InfluxDBAction)),
  }).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const DescribeDetectMitigationActionsTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      taskSummary: Schema_optionalKey(
        optionalRestJsonMember(DetectMitigationActionsTaskSummary),
      ),
    }),
  );

export type DescribeDetectMitigationActionsTaskResponseContent =
  typeof DescribeDetectMitigationActionsTaskResponseContent.Type;

export const ListDetectMitigationActionsTasksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tasks: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DetectMitigationActionsTaskSummary),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListDetectMitigationActionsTasksResponseContent =
  typeof ListDetectMitigationActionsTasksResponseContent.Type;

export const ListActiveViolationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      activeViolations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ActiveViolation)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListActiveViolationsResponseContent =
  typeof ListActiveViolationsResponseContent.Type;

export const ListViolationEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      violationEvents: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ViolationEvent)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListViolationEventsResponseContent =
  typeof ListViolationEventsResponseContent.Type;

export const CreateOTAUpdateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    otaUpdateId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_5,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_6,
        ),
      ),
    ),
    targets: Schema_Array(Schema_String).check(Schema_isMinLength(1)),
    protocols: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Protocol).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    targetSelection: Schema_optionalKey(
      optionalRestJsonMember(TargetSelection),
    ),
    awsJobExecutionsRolloutConfig: Schema_optionalKey(
      optionalRestJsonMember(AwsJobExecutionsRolloutConfig),
    ),
    awsJobPresignedUrlConfig: Schema_optionalKey(
      optionalRestJsonMember(AwsJobPresignedUrlConfig),
    ),
    awsJobAbortConfig: Schema_optionalKey(
      optionalRestJsonMember(AwsJobAbortConfig),
    ),
    awsJobTimeoutConfig: Schema_optionalKey(
      optionalRestJsonMember(AwsJobTimeoutConfig),
    ),
    files: Schema_Array(OTAUpdateFile).check(Schema_isMinLength(1)),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    additionalParameters: Schema_optionalKey(
      optionalRestJsonMember(AdditionalParameterMap),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
  }),
);

export type CreateOTAUpdateRequest = typeof CreateOTAUpdateRequest.Type;

export const OTAUpdateInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    otaUpdateId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    otaUpdateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2028),
          schemaPattern_6,
        ),
      ),
    ),
    targets: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(Schema_isMinLength(1)),
      ),
    ),
    protocols: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Protocol).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    awsJobExecutionsRolloutConfig: Schema_optionalKey(
      optionalRestJsonMember(AwsJobExecutionsRolloutConfig),
    ),
    awsJobPresignedUrlConfig: Schema_optionalKey(
      optionalRestJsonMember(AwsJobPresignedUrlConfig),
    ),
    targetSelection: Schema_optionalKey(
      optionalRestJsonMember(TargetSelection),
    ),
    otaUpdateFiles: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OTAUpdateFile).check(Schema_isMinLength(1)),
      ),
    ),
    otaUpdateStatus: Schema_optionalKey(
      optionalRestJsonMember(OTAUpdateStatus),
    ),
    awsIotJobId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    awsIotJobArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    errorInfo: Schema_optionalKey(optionalRestJsonMember(ErrorInfo)),
    additionalParameters: Schema_optionalKey(
      optionalRestJsonMember(AdditionalParameterMap),
    ),
  }).annotate({ identifier: "OTAUpdateInfo" }),
);

export type OTAUpdateInfo = typeof OTAUpdateInfo.Type;

export const TopicRulePayload = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sql: Schema_String,
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    actions: Schema_Array(Action).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(10),
    ),
    ruleDisabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    awsIotSqlVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    errorAction: Schema_optionalKey(optionalRestJsonMember(Action)),
  }).annotate({ identifier: "TopicRulePayload" }),
);

export type TopicRulePayload = typeof TopicRulePayload.Type;

export const TopicRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_22,
        ),
      ),
    ),
    sql: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    actions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Action).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    ruleDisabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    awsIotSqlVersion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    errorAction: Schema_optionalKey(optionalRestJsonMember(Action)),
  }).annotate({ identifier: "TopicRule" }),
);

export type TopicRule = typeof TopicRule.Type;

export const GetOTAUpdateResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      otaUpdateInfo: Schema_optionalKey(optionalRestJsonMember(OTAUpdateInfo)),
    }),
);

export type GetOTAUpdateResponseContent =
  typeof GetOTAUpdateResponseContent.Type;

export const CreateTopicRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_22,
    ),
    topicRulePayload: TopicRulePayload,
    tags: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type CreateTopicRuleRequest = typeof CreateTopicRuleRequest.Type;

export const ReplaceTopicRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_22,
    ),
    topicRulePayload: TopicRulePayload,
  }),
);

export type ReplaceTopicRuleRequest = typeof ReplaceTopicRuleRequest.Type;

export const GetTopicRuleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ruleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      rule: Schema_optionalKey(optionalRestJsonMember(TopicRule)),
    }),
);

export type GetTopicRuleResponseContent =
  typeof GetTopicRuleResponseContent.Type;
