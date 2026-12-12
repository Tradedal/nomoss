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
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(.)+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:*/-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:aws-marketplace:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(assessment-[a-zA-Z0-9]+|arn:[a-zA-Z0-9-]+:[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:[0-9]*:[a-zA-Z0-9-]+\\/Assessment\\/assessment-[a-zA-Z0-9]+)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w+=.:@\\-\\/]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\-@.]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([\\d]{4})-(1[0-2]|0[1-9])-(3[01]|0[1-9]|[12][\\d])T(2[0-3]|[01][\\d]):([0-5][\\d]):([0-5][\\d])Z$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\s+=.:@-]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\-@]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s]*\\{[\\s\\S]*\\}[\\s]*$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][.a-zA-Z0-9/-]+[a-zA-Z0-9]$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z][\\w]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.\\/]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\\\S+[\\\\S\\\\s]*$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_]+$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z_]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^offerset-[a-zA-Z0-9][.a-zA-Z0-9/-]+[a-zA-Z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServiceException = AccessDeniedException;

export type InternalServiceException = typeof InternalServiceException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const CancelChangeSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    ChangeSetId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_3,
    ),
  }),
);

export type CancelChangeSetRequest = typeof CancelChangeSetRequest.Type;

export const CancelChangeSetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChangeSetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      ChangeSetArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type CancelChangeSetResponseContent =
  typeof CancelChangeSetResponseContent.Type;

export const ResourceInUseException = AccessDeniedException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_5,
      ),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DescribeAssessmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    AssessmentIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 50 }).check(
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type DescribeAssessmentRequest = typeof DescribeAssessmentRequest.Type;

export const DescribeChangeSetRequest = CancelChangeSetRequest;

export type DescribeChangeSetRequest = typeof DescribeChangeSetRequest.Type;

export const DescribeEntityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    EntityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_3,
    ),
  }),
);

export type DescribeEntityRequest = typeof DescribeEntityRequest.Type;

export const DescribeEntityResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EntityType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
      EntityIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_11,
          ),
        ),
      ),
      EntityArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      LastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      Details: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(16384),
            schemaPattern_12,
          ),
        ),
      ),
      DetailsDocument: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
    }),
);

export type DescribeEntityResponseContent =
  typeof DescribeEntityResponseContent.Type;

export const ResourceNotSupportedException = AccessDeniedException;

export type ResourceNotSupportedException =
  typeof ResourceNotSupportedException.Type;

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Policy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(10240),
            schemaPattern_13,
          ),
        ),
      ),
    }),
  );

export type GetResourcePolicyResponseContent =
  typeof GetResourcePolicyResponseContent.Type;

export const ListTagsForResourceRequest = DeleteResourcePolicyRequest;

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_5,
    ),
    Policy: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10240),
      schemaPattern_13,
    ),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const StartChangeSetResponseContent = CancelChangeSetResponseContent;

export type StartChangeSetResponseContent =
  typeof StartChangeSetResponseContent.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_5,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_15,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const EntityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    EntityId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_16,
    ),
  }).annotate({ identifier: "EntityRequest" }),
);

export type EntityRequest = typeof EntityRequest.Type;

export const AssessmentTargetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ChangeSetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "AssessmentTargetSummary" }),
);

export type AssessmentTargetSummary = typeof AssessmentTargetSummary.Type;

export const AssessmentResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssessmentResult" }),
);

export type AssessmentResult = typeof AssessmentResult.Type;

export const Intent = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Intent" }),
);

export type Intent = typeof Intent.Type;

export const ChangeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChangeStatus" }),
);

export type ChangeStatus = typeof ChangeStatus.Type;

export const FailureCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FailureCode" }),
);

export type FailureCode = typeof FailureCode.Type;

export const AssessmentTargetFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ChangeSetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "AssessmentTargetFilter" }),
);

export type AssessmentTargetFilter = typeof AssessmentTargetFilter.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const OwnershipType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OwnershipType" }),
);

export type OwnershipType = typeof OwnershipType.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_15,
    ),
    Value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_15,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const EntityDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    EntityArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    EntityIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_11,
        ),
      ),
    ),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    DetailsDocument: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "EntityDetail" }),
);

export type EntityDetail = typeof EntityDetail.Type;

export const BatchDescribeErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(72),
          schemaPattern_21,
        ),
      ),
    ),
    ErrorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "BatchDescribeErrorDetail" }),
);

export type BatchDescribeErrorDetail = typeof BatchDescribeErrorDetail.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const AMISecuritySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryOptionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "AMISecuritySummary" }),
);

export type AMISecuritySummary = typeof AMISecuritySummary.Type;

export const ContainerSecuritySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryOptionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "ContainerSecuritySummary" }),
);

export type ContainerSecuritySummary = typeof ContainerSecuritySummary.Type;

export const ControlAssessmentResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ControlAssessmentResult" }),
);

export type ControlAssessmentResult = typeof ControlAssessmentResult.Type;

export const Entity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    Identifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "Entity" }),
);

export type Entity = typeof Entity.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(72),
          schemaPattern_21,
        ),
      ),
    ),
    ErrorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = typeof ErrorDetail.Type;

export const AMISecurityFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryOptionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "AMISecurityFilters" }),
);

export type AMISecurityFilters = typeof AMISecurityFilters.Type;

export const ContainerSecurityFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryOptionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "ContainerSecurityFilters" }),
);

export type ContainerSecurityFilters = typeof ContainerSecurityFilters.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const SubsidiaryAuthorizationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      ResourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      ResourceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      SubsidiaryAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_25,
          ),
        ),
      ),
      CreatedDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "SubsidiaryAuthorizationSummary" }),
);

export type SubsidiaryAuthorizationSummary =
  typeof SubsidiaryAuthorizationSummary.Type;

export const ErrorScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(50)),
      ),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "ErrorScope" }),
);

export type ErrorScope = typeof ErrorScope.Type;

export const DataProductEntityIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_16,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "DataProductEntityIdFilter" }),
);

export type DataProductEntityIdFilter = typeof DataProductEntityIdFilter.Type;

export const DataProductTitleFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    WildCardValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "DataProductTitleFilter" }),
);

export type DataProductTitleFilter = typeof DataProductTitleFilter.Type;

export const SaaSProductEntityIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_16,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "SaaSProductEntityIdFilter" }),
);

export type SaaSProductEntityIdFilter = typeof SaaSProductEntityIdFilter.Type;

export const SaaSProductTitleFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    WildCardValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "SaaSProductTitleFilter" }),
);

export type SaaSProductTitleFilter = typeof SaaSProductTitleFilter.Type;

export const AmiProductEntityIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_16,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "AmiProductEntityIdFilter" }),
);

export type AmiProductEntityIdFilter = typeof AmiProductEntityIdFilter.Type;

export const AmiProductTitleFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    WildCardValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "AmiProductTitleFilter" }),
);

export type AmiProductTitleFilter = typeof AmiProductTitleFilter.Type;

export const OfferEntityIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_16,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "OfferEntityIdFilter" }),
);

export type OfferEntityIdFilter = typeof OfferEntityIdFilter.Type;

export const OfferNameFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(150),
            schemaPattern,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
    WildCardValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(150),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "OfferNameFilter" }),
);

export type OfferNameFilter = typeof OfferNameFilter.Type;

export const OfferProductIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "OfferProductIdFilter" }),
);

export type OfferProductIdFilter = typeof OfferProductIdFilter.Type;

export const OfferResaleAuthorizationIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_16,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "OfferResaleAuthorizationIdFilter" }),
  );

export type OfferResaleAuthorizationIdFilter =
  typeof OfferResaleAuthorizationIdFilter.Type;

export const OfferBuyerAccountsFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WildCardValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "OfferBuyerAccountsFilter" }),
);

export type OfferBuyerAccountsFilter = typeof OfferBuyerAccountsFilter.Type;

export const OfferSetIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_24,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "OfferSetIdFilter" }),
);

export type OfferSetIdFilter = typeof OfferSetIdFilter.Type;

export const OfferTargetAgreementIdFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "OfferTargetAgreementIdFilter" }),
);

export type OfferTargetAgreementIdFilter =
  typeof OfferTargetAgreementIdFilter.Type;

export const ContainerProductEntityIdFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_16,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ContainerProductEntityIdFilter" }),
);

export type ContainerProductEntityIdFilter =
  typeof ContainerProductEntityIdFilter.Type;

export const ContainerProductTitleFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
      WildCardValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "ContainerProductTitleFilter" }),
);

export type ContainerProductTitleFilter =
  typeof ContainerProductTitleFilter.Type;

export const ResaleAuthorizationEntityIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_16,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationEntityIdFilter" }),
  );

export type ResaleAuthorizationEntityIdFilter =
  typeof ResaleAuthorizationEntityIdFilter.Type;

export const ResaleAuthorizationNameFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
      WildCardValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationNameFilter" }),
);

export type ResaleAuthorizationNameFilter =
  typeof ResaleAuthorizationNameFilter.Type;

export const ResaleAuthorizationProductIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
      WildCardValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationProductIdFilter" }),
  );

export type ResaleAuthorizationProductIdFilter =
  typeof ResaleAuthorizationProductIdFilter.Type;

export const ResaleAuthorizationManufacturerAccountIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_23,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
      WildCardValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_23,
          ),
        ),
      ),
    }).annotate({
      identifier: "ResaleAuthorizationManufacturerAccountIdFilter",
    }),
  );

export type ResaleAuthorizationManufacturerAccountIdFilter =
  typeof ResaleAuthorizationManufacturerAccountIdFilter.Type;

export const ResaleAuthorizationProductNameFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
      WildCardValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationProductNameFilter" }),
  );

export type ResaleAuthorizationProductNameFilter =
  typeof ResaleAuthorizationProductNameFilter.Type;

export const ResaleAuthorizationManufacturerLegalNameFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
      WildCardValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({
      identifier: "ResaleAuthorizationManufacturerLegalNameFilter",
    }),
  );

export type ResaleAuthorizationManufacturerLegalNameFilter =
  typeof ResaleAuthorizationManufacturerLegalNameFilter.Type;

export const ResaleAuthorizationResellerAccountIDFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_23,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
      WildCardValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_23,
          ),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationResellerAccountIDFilter" }),
  );

export type ResaleAuthorizationResellerAccountIDFilter =
  typeof ResaleAuthorizationResellerAccountIDFilter.Type;

export const ResaleAuthorizationResellerLegalNameFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
      WildCardValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationResellerLegalNameFilter" }),
  );

export type ResaleAuthorizationResellerLegalNameFilter =
  typeof ResaleAuthorizationResellerLegalNameFilter.Type;

export const ResaleAuthorizationOfferExtendedStatusFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationOfferExtendedStatusFilter" }),
  );

export type ResaleAuthorizationOfferExtendedStatusFilter =
  typeof ResaleAuthorizationOfferExtendedStatusFilter.Type;

export const ResaleAuthorizationSourceAuthorizationFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationSourceAuthorizationFilter" }),
  );

export type ResaleAuthorizationSourceAuthorizationFilter =
  typeof ResaleAuthorizationSourceAuthorizationFilter.Type;

export const ResaleAuthorizationIssuerAccountIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_23,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationIssuerAccountIdFilter" }),
  );

export type ResaleAuthorizationIssuerAccountIdFilter =
  typeof ResaleAuthorizationIssuerAccountIdFilter.Type;

export const MachineLearningProductEntityIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_16,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "MachineLearningProductEntityIdFilter" }),
  );

export type MachineLearningProductEntityIdFilter =
  typeof MachineLearningProductEntityIdFilter.Type;

export const MachineLearningProductTitleFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
      WildCardValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "MachineLearningProductTitleFilter" }),
  );

export type MachineLearningProductTitleFilter =
  typeof MachineLearningProductTitleFilter.Type;

export const OfferSetEntityIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_24,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "OfferSetEntityIdFilter" }),
);

export type OfferSetEntityIdFilter = typeof OfferSetEntityIdFilter.Type;

export const OfferSetNameFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(150),
            schemaPattern,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "OfferSetNameFilter" }),
);

export type OfferSetNameFilter = typeof OfferSetNameFilter.Type;

export const OfferSetAssociatedOfferIdsFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_16,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "OfferSetAssociatedOfferIdsFilter" }),
  );

export type OfferSetAssociatedOfferIdsFilter =
  typeof OfferSetAssociatedOfferIdsFilter.Type;

export const OfferSetSolutionIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
            schemaPattern_16,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "OfferSetSolutionIdFilter" }),
);

export type OfferSetSolutionIdFilter = typeof OfferSetSolutionIdFilter.Type;

export const ExpressPrivateOfferConfigurationEntityIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_16,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({
      identifier: "ExpressPrivateOfferConfigurationEntityIdFilter",
    }),
  );

export type ExpressPrivateOfferConfigurationEntityIdFilter =
  typeof ExpressPrivateOfferConfigurationEntityIdFilter.Type;

export const ExpressPrivateOfferConfigurationProductIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_16,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({
      identifier: "ExpressPrivateOfferConfigurationProductIdFilter",
    }),
  );

export type ExpressPrivateOfferConfigurationProductIdFilter =
  typeof ExpressPrivateOfferConfigurationProductIdFilter.Type;

export const SubsidiaryAuthorizationEntityIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern_16,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "SubsidiaryAuthorizationEntityIdFilter" }),
  );

export type SubsidiaryAuthorizationEntityIdFilter =
  typeof SubsidiaryAuthorizationEntityIdFilter.Type;

export const SubsidiaryAuthorizationResourceIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "SubsidiaryAuthorizationResourceIdFilter" }),
  );

export type SubsidiaryAuthorizationResourceIdFilter =
  typeof SubsidiaryAuthorizationResourceIdFilter.Type;

export const SubsidiaryAuthorizationResourceNameFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
      WildCardValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "SubsidiaryAuthorizationResourceNameFilter" }),
  );

export type SubsidiaryAuthorizationResourceNameFilter =
  typeof SubsidiaryAuthorizationResourceNameFilter.Type;

export const SubsidiaryAuthorizationNameFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
      WildCardValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "SubsidiaryAuthorizationNameFilter" }),
  );

export type SubsidiaryAuthorizationNameFilter =
  typeof SubsidiaryAuthorizationNameFilter.Type;

export const SubsidiaryAuthorizationSubsidiaryAccountIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(12),
              schemaPattern_25,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({
      identifier: "SubsidiaryAuthorizationSubsidiaryAccountIdFilter",
    }),
  );

export type SubsidiaryAuthorizationSubsidiaryAccountIdFilter =
  typeof SubsidiaryAuthorizationSubsidiaryAccountIdFilter.Type;

export const DataProductSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataProductSortBy" }),
);

export type DataProductSortBy = typeof DataProductSortBy.Type;

export const SaaSProductSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SaaSProductSortBy" }),
);

export type SaaSProductSortBy = typeof SaaSProductSortBy.Type;

export const AmiProductSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AmiProductSortBy" }),
);

export type AmiProductSortBy = typeof AmiProductSortBy.Type;

export const OfferSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OfferSortBy" }),
);

export type OfferSortBy = typeof OfferSortBy.Type;

export const ContainerProductSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContainerProductSortBy" }),
);

export type ContainerProductSortBy = typeof ContainerProductSortBy.Type;

export const ResaleAuthorizationSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResaleAuthorizationSortBy" }),
);

export type ResaleAuthorizationSortBy = typeof ResaleAuthorizationSortBy.Type;

export const MachineLearningProductSortBy = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MachineLearningProductSortBy" }),
);

export type MachineLearningProductSortBy =
  typeof MachineLearningProductSortBy.Type;

export const OfferSetSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OfferSetSortBy" }),
);

export type OfferSetSortBy = typeof OfferSetSortBy.Type;

export const ExpressPrivateOfferConfigurationSortBy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ExpressPrivateOfferConfigurationSortBy",
    }),
  );

export type ExpressPrivateOfferConfigurationSortBy =
  typeof ExpressPrivateOfferConfigurationSortBy.Type;

export const SubsidiaryAuthorizationSortBy = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SubsidiaryAuthorizationSortBy" }),
);

export type SubsidiaryAuthorizationSortBy =
  typeof SubsidiaryAuthorizationSortBy.Type;

export const AmiProductVisibilityString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AmiProductVisibilityString" }),
);

export type AmiProductVisibilityString = typeof AmiProductVisibilityString.Type;

export const ContainerProductVisibilityString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ContainerProductVisibilityString" }),
  );

export type ContainerProductVisibilityString =
  typeof ContainerProductVisibilityString.Type;

export const DataProductVisibilityString = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DataProductVisibilityString" }),
);

export type DataProductVisibilityString =
  typeof DataProductVisibilityString.Type;

export const SaaSProductVisibilityString = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SaaSProductVisibilityString" }),
);

export type SaaSProductVisibilityString =
  typeof SaaSProductVisibilityString.Type;

export const OfferStateString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OfferStateString" }),
);

export type OfferStateString = typeof OfferStateString.Type;

export const OfferTargetingString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OfferTargetingString" }),
);

export type OfferTargetingString = typeof OfferTargetingString.Type;

export const OfferTargetAgreementIntentString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "OfferTargetAgreementIntentString" }),
  );

export type OfferTargetAgreementIntentString =
  typeof OfferTargetAgreementIntentString.Type;

export const OfferCreatedBySourceString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OfferCreatedBySourceString" }),
);

export type OfferCreatedBySourceString = typeof OfferCreatedBySourceString.Type;

export const ResaleAuthorizationStatusString = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ResaleAuthorizationStatusString" }),
);

export type ResaleAuthorizationStatusString =
  typeof ResaleAuthorizationStatusString.Type;

export const ResaleAuthorizationResellerRoleString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ResaleAuthorizationResellerRoleString",
    }),
  );

export type ResaleAuthorizationResellerRoleString =
  typeof ResaleAuthorizationResellerRoleString.Type;

export const MachineLearningProductVisibilityString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "MachineLearningProductVisibilityString",
    }),
  );

export type MachineLearningProductVisibilityString =
  typeof MachineLearningProductVisibilityString.Type;

export const OfferSetStateString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OfferSetStateString" }),
);

export type OfferSetStateString = typeof OfferSetStateString.Type;

export const ExpressPrivateOfferConfigurationStateString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ExpressPrivateOfferConfigurationStateString",
    }),
  );

export type ExpressPrivateOfferConfigurationStateString =
  typeof ExpressPrivateOfferConfigurationStateString.Type;

export const DataProductLastModifiedDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AfterValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "DataProductLastModifiedDateFilterDateRange" }),
  );

export type DataProductLastModifiedDateFilterDateRange =
  typeof DataProductLastModifiedDateFilterDateRange.Type;

export const SaaSProductLastModifiedDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AfterValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "SaaSProductLastModifiedDateFilterDateRange" }),
  );

export type SaaSProductLastModifiedDateFilterDateRange =
  typeof SaaSProductLastModifiedDateFilterDateRange.Type;

export const AmiProductLastModifiedDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AfterValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "AmiProductLastModifiedDateFilterDateRange" }),
  );

export type AmiProductLastModifiedDateFilterDateRange =
  typeof AmiProductLastModifiedDateFilterDateRange.Type;

export const OfferReleaseDateFilterDateRange = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AfterValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "OfferReleaseDateFilterDateRange" }),
);

export type OfferReleaseDateFilterDateRange =
  typeof OfferReleaseDateFilterDateRange.Type;

export const OfferAvailabilityEndDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AfterValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "OfferAvailabilityEndDateFilterDateRange" }),
  );

export type OfferAvailabilityEndDateFilterDateRange =
  typeof OfferAvailabilityEndDateFilterDateRange.Type;

export const OfferLastModifiedDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AfterValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "OfferLastModifiedDateFilterDateRange" }),
  );

export type OfferLastModifiedDateFilterDateRange =
  typeof OfferLastModifiedDateFilterDateRange.Type;

export const ContainerProductLastModifiedDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AfterValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({
      identifier: "ContainerProductLastModifiedDateFilterDateRange",
    }),
  );

export type ContainerProductLastModifiedDateFilterDateRange =
  typeof ContainerProductLastModifiedDateFilterDateRange.Type;

export const ResaleAuthorizationCreatedDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AfterValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({
      identifier: "ResaleAuthorizationCreatedDateFilterDateRange",
    }),
  );

export type ResaleAuthorizationCreatedDateFilterDateRange =
  typeof ResaleAuthorizationCreatedDateFilterDateRange.Type;

export const ResaleAuthorizationAvailabilityEndDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AfterValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({
      identifier: "ResaleAuthorizationAvailabilityEndDateFilterDateRange",
    }),
  );

export type ResaleAuthorizationAvailabilityEndDateFilterDateRange =
  typeof ResaleAuthorizationAvailabilityEndDateFilterDateRange.Type;

export const ResaleAuthorizationLastModifiedDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AfterValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({
      identifier: "ResaleAuthorizationLastModifiedDateFilterDateRange",
    }),
  );

export type ResaleAuthorizationLastModifiedDateFilterDateRange =
  typeof ResaleAuthorizationLastModifiedDateFilterDateRange.Type;

export const MachineLearningProductLastModifiedDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AfterValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({
      identifier: "MachineLearningProductLastModifiedDateFilterDateRange",
    }),
  );

export type MachineLearningProductLastModifiedDateFilterDateRange =
  typeof MachineLearningProductLastModifiedDateFilterDateRange.Type;

export const OfferSetReleaseDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AfterValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "OfferSetReleaseDateFilterDateRange" }),
  );

export type OfferSetReleaseDateFilterDateRange =
  typeof OfferSetReleaseDateFilterDateRange.Type;

export const OfferSetLastModifiedDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AfterValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "OfferSetLastModifiedDateFilterDateRange" }),
  );

export type OfferSetLastModifiedDateFilterDateRange =
  typeof OfferSetLastModifiedDateFilterDateRange.Type;

export const SubsidiaryAuthorizationStatusString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64).annotate({
        identifier: "SubsidiaryAuthorizationStatusString",
      }),
    ),
  );

export type SubsidiaryAuthorizationStatusString =
  typeof SubsidiaryAuthorizationStatusString.Type;

export const SubsidiaryAuthorizationCreatedDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AfterValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({
      identifier: "SubsidiaryAuthorizationCreatedDateFilterDateRange",
    }),
  );

export type SubsidiaryAuthorizationCreatedDateFilterDateRange =
  typeof SubsidiaryAuthorizationCreatedDateFilterDateRange.Type;

export const SubsidiaryAuthorizationLastModifiedDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AfterValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({
      identifier: "SubsidiaryAuthorizationLastModifiedDateFilterDateRange",
    }),
  );

export type SubsidiaryAuthorizationLastModifiedDateFilterDateRange =
  typeof SubsidiaryAuthorizationLastModifiedDateFilterDateRange.Type;

export const BatchDescribeEntitiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EntityRequestList: Schema_Array(EntityRequest).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(20),
      ),
    }),
);

export type BatchDescribeEntitiesRequest =
  typeof BatchDescribeEntitiesRequest.Type;

export const ChangeSetSummaryListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChangeSetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ChangeSetArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    ChangeSetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_10,
        ),
      ),
    ),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ChangeStatus)),
    EntityIdList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
    ),
    FailureCode: Schema_optionalKey(optionalRestJsonMember(FailureCode)),
  }).annotate({ identifier: "ChangeSetSummaryListItem" }),
);

export type ChangeSetSummaryListItem = typeof ChangeSetSummaryListItem.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_5,
    ),
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const EntityDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, EntityDetail).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_16,
      ),
    ).annotate({
      identifier: "EntityDetails",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EntityDetails = typeof EntityDetails.Type;

export const Errors = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, BatchDescribeErrorDetail).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_16,
      ),
    ).annotate({
      identifier: "Errors",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Errors = typeof Errors.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
    EntityType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    EntityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_16,
        ),
      ),
    ),
    ChangeType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_17,
        ),
      ),
    ),
    Field: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_18,
        ),
      ),
    ),
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const FrameworkSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        AMISecuritySummary: AMISecuritySummary,
      }).annotate({ title: "AMISecuritySummary" }),
      Schema_Struct({
        ContainerSecuritySummary: ContainerSecuritySummary,
      }).annotate({ title: "ContainerSecuritySummary" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FrameworkSummary" }),
);

export type FrameworkSummary = typeof FrameworkSummary.Type;

export const Change = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChangeType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_17,
    ),
    Entity: Entity,
    EntityTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
    Details: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(16384),
          schemaPattern_12,
        ),
      ),
    ),
    DetailsDocument: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    ChangeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(72),
          schemaPattern_19,
        ),
      ),
    ),
  }).annotate({ identifier: "Change" }),
);

export type Change = typeof Change.Type;

export const ChangeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChangeType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_17,
        ),
      ),
    ),
    Entity: Schema_optionalKey(optionalRestJsonMember(Entity)),
    Details: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(16384),
          schemaPattern_12,
        ),
      ),
    ),
    DetailsDocument: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    ErrorDetailList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ErrorDetail)),
    ),
    ChangeName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(72),
          schemaPattern_19,
        ),
      ),
    ),
  }).annotate({ identifier: "ChangeSummary" }),
);

export type ChangeSummary = typeof ChangeSummary.Type;

export const FrameworkFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        AMISecurityFilters: AMISecurityFilters,
      }).annotate({ title: "AMISecurityFilters" }),
      Schema_Struct({
        ContainerSecurityFilters: ContainerSecurityFilters,
      }).annotate({ title: "ContainerSecurityFilters" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FrameworkFilters" }),
);

export type FrameworkFilters = typeof FrameworkFilters.Type;

export const Sort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "Sort" }),
);

export type Sort = typeof Sort.Type;

export const ControlError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_22,
        ),
      ),
    ),
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Scope: Schema_optionalKey(optionalRestJsonMember(Schema_Array(ErrorScope))),
  }).annotate({ identifier: "ControlError" }),
);

export type ControlError = typeof ControlError.Type;

export const DataProductSort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortBy: Schema_optionalKey(optionalRestJsonMember(DataProductSortBy)),
    SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "DataProductSort" }),
);

export type DataProductSort = typeof DataProductSort.Type;

export const SaaSProductSort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortBy: Schema_optionalKey(optionalRestJsonMember(SaaSProductSortBy)),
    SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "SaaSProductSort" }),
);

export type SaaSProductSort = typeof SaaSProductSort.Type;

export const AmiProductSort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortBy: Schema_optionalKey(optionalRestJsonMember(AmiProductSortBy)),
    SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "AmiProductSort" }),
);

export type AmiProductSort = typeof AmiProductSort.Type;

export const OfferSort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortBy: Schema_optionalKey(optionalRestJsonMember(OfferSortBy)),
    SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "OfferSort" }),
);

export type OfferSort = typeof OfferSort.Type;

export const ContainerProductSort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortBy: Schema_optionalKey(optionalRestJsonMember(ContainerProductSortBy)),
    SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "ContainerProductSort" }),
);

export type ContainerProductSort = typeof ContainerProductSort.Type;

export const ResaleAuthorizationSort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortBy: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationSortBy),
    ),
    SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "ResaleAuthorizationSort" }),
);

export type ResaleAuthorizationSort = typeof ResaleAuthorizationSort.Type;

export const MachineLearningProductSort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortBy: Schema_optionalKey(
      optionalRestJsonMember(MachineLearningProductSortBy),
    ),
    SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "MachineLearningProductSort" }),
);

export type MachineLearningProductSort = typeof MachineLearningProductSort.Type;

export const OfferSetSort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SortBy: Schema_optionalKey(optionalRestJsonMember(OfferSetSortBy)),
    SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "OfferSetSort" }),
);

export type OfferSetSort = typeof OfferSetSort.Type;

export const ExpressPrivateOfferConfigurationSort =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SortBy: Schema_optionalKey(
        optionalRestJsonMember(ExpressPrivateOfferConfigurationSortBy),
      ),
      SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
    }).annotate({ identifier: "ExpressPrivateOfferConfigurationSort" }),
  );

export type ExpressPrivateOfferConfigurationSort =
  typeof ExpressPrivateOfferConfigurationSort.Type;

export const SubsidiaryAuthorizationSort = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SortBy: Schema_optionalKey(
        optionalRestJsonMember(SubsidiaryAuthorizationSortBy),
      ),
      SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
    }).annotate({ identifier: "SubsidiaryAuthorizationSort" }),
);

export type SubsidiaryAuthorizationSort =
  typeof SubsidiaryAuthorizationSort.Type;

export const AmiProductSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Visibility: Schema_optionalKey(
      optionalRestJsonMember(AmiProductVisibilityString),
    ),
  }).annotate({ identifier: "AmiProductSummary" }),
);

export type AmiProductSummary = typeof AmiProductSummary.Type;

export const AmiProductVisibilityFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AmiProductVisibilityString).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "AmiProductVisibilityFilter" }),
);

export type AmiProductVisibilityFilter = typeof AmiProductVisibilityFilter.Type;

export const ContainerProductSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Visibility: Schema_optionalKey(
      optionalRestJsonMember(ContainerProductVisibilityString),
    ),
  }).annotate({ identifier: "ContainerProductSummary" }),
);

export type ContainerProductSummary = typeof ContainerProductSummary.Type;

export const ContainerProductVisibilityFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ContainerProductVisibilityString).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "ContainerProductVisibilityFilter" }),
  );

export type ContainerProductVisibilityFilter =
  typeof ContainerProductVisibilityFilter.Type;

export const DataProductSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Visibility: Schema_optionalKey(
      optionalRestJsonMember(DataProductVisibilityString),
    ),
  }).annotate({ identifier: "DataProductSummary" }),
);

export type DataProductSummary = typeof DataProductSummary.Type;

export const DataProductVisibilityFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataProductVisibilityString).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "DataProductVisibilityFilter" }),
);

export type DataProductVisibilityFilter =
  typeof DataProductVisibilityFilter.Type;

export const SaaSProductSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ProductTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Visibility: Schema_optionalKey(
      optionalRestJsonMember(SaaSProductVisibilityString),
    ),
  }).annotate({ identifier: "SaaSProductSummary" }),
);

export type SaaSProductSummary = typeof SaaSProductSummary.Type;

export const SaaSProductVisibilityFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SaaSProductVisibilityString).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "SaaSProductVisibilityFilter" }),
);

export type SaaSProductVisibilityFilter =
  typeof SaaSProductVisibilityFilter.Type;

export const OfferStateFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OfferStateString).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
  }).annotate({ identifier: "OfferStateFilter" }),
);

export type OfferStateFilter = typeof OfferStateFilter.Type;

export const OfferTargetingFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OfferTargetingString).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(4),
        ),
      ),
    ),
  }).annotate({ identifier: "OfferTargetingFilter" }),
);

export type OfferTargetingFilter = typeof OfferTargetingFilter.Type;

export const OfferTargetAgreementIntentFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(OfferTargetAgreementIntentString).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(2),
          ),
        ),
      ),
    }).annotate({ identifier: "OfferTargetAgreementIntentFilter" }),
  );

export type OfferTargetAgreementIntentFilter =
  typeof OfferTargetAgreementIntentFilter.Type;

export const OfferSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(150),
          schemaPattern,
        ),
      ),
    ),
    ProductId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ResaleAuthorizationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_16,
        ),
      ),
    ),
    ReleaseDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    AvailabilityEndDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    BuyerAccounts: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_23,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(26)),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(OfferStateString)),
    Targeting: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OfferTargetingString).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(4),
        ),
      ),
    ),
    OfferSetId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_24,
        ),
      ),
    ),
    TargetAgreementId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    TargetAgreementIntent: Schema_optionalKey(
      optionalRestJsonMember(OfferTargetAgreementIntentString),
    ),
    CreatedBySource: Schema_optionalKey(
      optionalRestJsonMember(OfferCreatedBySourceString),
    ),
  }).annotate({ identifier: "OfferSummary" }),
);

export type OfferSummary = typeof OfferSummary.Type;

export const OfferCreatedBySourceFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OfferCreatedBySourceString).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
  }).annotate({ identifier: "OfferCreatedBySourceFilter" }),
);

export type OfferCreatedBySourceFilter = typeof OfferCreatedBySourceFilter.Type;

export const ResaleAuthorizationStatusFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResaleAuthorizationStatusString).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationStatusFilter" }),
);

export type ResaleAuthorizationStatusFilter =
  typeof ResaleAuthorizationStatusFilter.Type;

export const ResaleAuthorizationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ProductId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ProductName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ManufacturerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_23,
        ),
      ),
    ),
    ManufacturerLegalName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ResellerAccountID: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_23,
        ),
      ),
    ),
    ResellerLegalName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Status: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationStatusString),
    ),
    OfferExtendedStatus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    CreatedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    AvailabilityEndDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    ResellerRole: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationResellerRoleString),
    ),
    SourceAuthorization: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    IssuerAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
          schemaPattern_23,
        ),
      ),
    ),
  }).annotate({ identifier: "ResaleAuthorizationSummary" }),
);

export type ResaleAuthorizationSummary = typeof ResaleAuthorizationSummary.Type;

export const ResaleAuthorizationResellerRoleFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResaleAuthorizationResellerRoleString).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationResellerRoleFilter" }),
  );

export type ResaleAuthorizationResellerRoleFilter =
  typeof ResaleAuthorizationResellerRoleFilter.Type;

export const MachineLearningProductSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProductTitle: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      Visibility: Schema_optionalKey(
        optionalRestJsonMember(MachineLearningProductVisibilityString),
      ),
    }).annotate({ identifier: "MachineLearningProductSummary" }),
);

export type MachineLearningProductSummary =
  typeof MachineLearningProductSummary.Type;

export const MachineLearningProductVisibilityFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(MachineLearningProductVisibilityString).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "MachineLearningProductVisibilityFilter" }),
  );

export type MachineLearningProductVisibilityFilter =
  typeof MachineLearningProductVisibilityFilter.Type;

export const OfferSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(150),
          schemaPattern,
        ),
      ),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(OfferSetStateString)),
    ReleaseDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    AssociatedOfferIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_16,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(10)),
      ),
    ),
    SolutionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_16,
        ),
      ),
    ),
  }).annotate({ identifier: "OfferSetSummary" }),
);

export type OfferSetSummary = typeof OfferSetSummary.Type;

export const OfferSetStateFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ValueList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(OfferSetStateString).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
  }).annotate({ identifier: "OfferSetStateFilter" }),
);

export type OfferSetStateFilter = typeof OfferSetStateFilter.Type;

export const ExpressPrivateOfferConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProductId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_16,
          ),
        ),
      ),
      State: Schema_optionalKey(
        optionalRestJsonMember(ExpressPrivateOfferConfigurationStateString),
      ),
    }).annotate({ identifier: "ExpressPrivateOfferConfigurationSummary" }),
  );

export type ExpressPrivateOfferConfigurationSummary =
  typeof ExpressPrivateOfferConfigurationSummary.Type;

export const ExpressPrivateOfferConfigurationStateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ExpressPrivateOfferConfigurationStateString).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "ExpressPrivateOfferConfigurationStateFilter" }),
  );

export type ExpressPrivateOfferConfigurationStateFilter =
  typeof ExpressPrivateOfferConfigurationStateFilter.Type;

export const DataProductLastModifiedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DateRange: Schema_optionalKey(
        optionalRestJsonMember(DataProductLastModifiedDateFilterDateRange),
      ),
    }).annotate({ identifier: "DataProductLastModifiedDateFilter" }),
  );

export type DataProductLastModifiedDateFilter =
  typeof DataProductLastModifiedDateFilter.Type;

export const SaaSProductLastModifiedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DateRange: Schema_optionalKey(
        optionalRestJsonMember(SaaSProductLastModifiedDateFilterDateRange),
      ),
    }).annotate({ identifier: "SaaSProductLastModifiedDateFilter" }),
  );

export type SaaSProductLastModifiedDateFilter =
  typeof SaaSProductLastModifiedDateFilter.Type;

export const AmiProductLastModifiedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DateRange: Schema_optionalKey(
        optionalRestJsonMember(AmiProductLastModifiedDateFilterDateRange),
      ),
    }).annotate({ identifier: "AmiProductLastModifiedDateFilter" }),
  );

export type AmiProductLastModifiedDateFilter =
  typeof AmiProductLastModifiedDateFilter.Type;

export const OfferReleaseDateFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DateRange: Schema_optionalKey(
      optionalRestJsonMember(OfferReleaseDateFilterDateRange),
    ),
  }).annotate({ identifier: "OfferReleaseDateFilter" }),
);

export type OfferReleaseDateFilter = typeof OfferReleaseDateFilter.Type;

export const OfferAvailabilityEndDateFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DateRange: Schema_optionalKey(
        optionalRestJsonMember(OfferAvailabilityEndDateFilterDateRange),
      ),
    }).annotate({ identifier: "OfferAvailabilityEndDateFilter" }),
);

export type OfferAvailabilityEndDateFilter =
  typeof OfferAvailabilityEndDateFilter.Type;

export const OfferLastModifiedDateFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DateRange: Schema_optionalKey(
        optionalRestJsonMember(OfferLastModifiedDateFilterDateRange),
      ),
    }).annotate({ identifier: "OfferLastModifiedDateFilter" }),
);

export type OfferLastModifiedDateFilter =
  typeof OfferLastModifiedDateFilter.Type;

export const ContainerProductLastModifiedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DateRange: Schema_optionalKey(
        optionalRestJsonMember(ContainerProductLastModifiedDateFilterDateRange),
      ),
    }).annotate({ identifier: "ContainerProductLastModifiedDateFilter" }),
  );

export type ContainerProductLastModifiedDateFilter =
  typeof ContainerProductLastModifiedDateFilter.Type;

export const ResaleAuthorizationCreatedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DateRange: Schema_optionalKey(
        optionalRestJsonMember(ResaleAuthorizationCreatedDateFilterDateRange),
      ),
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(20),
              Schema_isMaxCodePoints(20),
              schemaPattern_9,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationCreatedDateFilter" }),
  );

export type ResaleAuthorizationCreatedDateFilter =
  typeof ResaleAuthorizationCreatedDateFilter.Type;

export const ResaleAuthorizationAvailabilityEndDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DateRange: Schema_optionalKey(
        optionalRestJsonMember(
          ResaleAuthorizationAvailabilityEndDateFilterDateRange,
        ),
      ),
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(20),
              Schema_isMaxCodePoints(20),
              schemaPattern_9,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationAvailabilityEndDateFilter" }),
  );

export type ResaleAuthorizationAvailabilityEndDateFilter =
  typeof ResaleAuthorizationAvailabilityEndDateFilter.Type;

export const ResaleAuthorizationLastModifiedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DateRange: Schema_optionalKey(
        optionalRestJsonMember(
          ResaleAuthorizationLastModifiedDateFilterDateRange,
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationLastModifiedDateFilter" }),
  );

export type ResaleAuthorizationLastModifiedDateFilter =
  typeof ResaleAuthorizationLastModifiedDateFilter.Type;

export const MachineLearningProductLastModifiedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DateRange: Schema_optionalKey(
        optionalRestJsonMember(
          MachineLearningProductLastModifiedDateFilterDateRange,
        ),
      ),
    }).annotate({ identifier: "MachineLearningProductLastModifiedDateFilter" }),
  );

export type MachineLearningProductLastModifiedDateFilter =
  typeof MachineLearningProductLastModifiedDateFilter.Type;

export const OfferSetReleaseDateFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DateRange: Schema_optionalKey(
      optionalRestJsonMember(OfferSetReleaseDateFilterDateRange),
    ),
  }).annotate({ identifier: "OfferSetReleaseDateFilter" }),
);

export type OfferSetReleaseDateFilter = typeof OfferSetReleaseDateFilter.Type;

export const OfferSetLastModifiedDateFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DateRange: Schema_optionalKey(
        optionalRestJsonMember(OfferSetLastModifiedDateFilterDateRange),
      ),
    }).annotate({ identifier: "OfferSetLastModifiedDateFilter" }),
);

export type OfferSetLastModifiedDateFilter =
  typeof OfferSetLastModifiedDateFilter.Type;

export const SubsidiaryAuthorizationStatusFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValueList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SubsidiaryAuthorizationStatusString).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "SubsidiaryAuthorizationStatusFilter" }),
  );

export type SubsidiaryAuthorizationStatusFilter =
  typeof SubsidiaryAuthorizationStatusFilter.Type;

export const SubsidiaryAuthorizationCreatedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DateRange: Schema_optionalKey(
        optionalRestJsonMember(
          SubsidiaryAuthorizationCreatedDateFilterDateRange,
        ),
      ),
    }).annotate({ identifier: "SubsidiaryAuthorizationCreatedDateFilter" }),
  );

export type SubsidiaryAuthorizationCreatedDateFilter =
  typeof SubsidiaryAuthorizationCreatedDateFilter.Type;

export const SubsidiaryAuthorizationLastModifiedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DateRange: Schema_optionalKey(
        optionalRestJsonMember(
          SubsidiaryAuthorizationLastModifiedDateFilterDateRange,
        ),
      ),
    }).annotate({
      identifier: "SubsidiaryAuthorizationLastModifiedDateFilter",
    }),
  );

export type SubsidiaryAuthorizationLastModifiedDateFilter =
  typeof SubsidiaryAuthorizationLastModifiedDateFilter.Type;

export const ListChangeSetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChangeSetSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChangeSetSummaryListItem)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListChangeSetsResponseContent =
  typeof ListChangeSetsResponseContent.Type;

export const BatchDescribeEntitiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EntityDetails: Schema_optionalKey(optionalRestJsonMember(EntityDetails)),
      Errors: Schema_optionalKey(optionalRestJsonMember(Errors)),
    }),
  );

export type BatchDescribeEntitiesResponseContent =
  typeof BatchDescribeEntitiesResponseContent.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    ValidationExceptionFieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const AssessmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AssessmentArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    AssessmentId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    FrameworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_8,
        ),
      ),
    ),
    AssessmentTargetSummary: Schema_optionalKey(
      optionalRestJsonMember(AssessmentTargetSummary),
    ),
    FrameworkSummary: Schema_optionalKey(
      optionalRestJsonMember(FrameworkSummary),
    ),
    AssessmentResult: Schema_optionalKey(
      optionalRestJsonMember(AssessmentResult),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    ExpiresAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "AssessmentSummary" }),
);

export type AssessmentSummary = typeof AssessmentSummary.Type;

export const StartChangeSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    ChangeSet: Schema_Array(Change).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(20),
    ),
    ChangeSetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_10,
        ),
      ),
    ),
    ClientRequestToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_14,
        ),
      ),
    ),
    ChangeSetTags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(1), Schema_isMaxLength(200)),
      ),
    ),
    Intent: Schema_optionalKey(optionalRestJsonMember(Intent)),
  }),
);

export type StartChangeSetRequest = typeof StartChangeSetRequest.Type;

export const DescribeChangeSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChangeSetId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      ChangeSetArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      ChangeSetName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(100),
            schemaPattern_10,
          ),
        ),
      ),
      Intent: Schema_optionalKey(optionalRestJsonMember(Intent)),
      StartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      EndTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      Status: Schema_optionalKey(optionalRestJsonMember(ChangeStatus)),
      FailureCode: Schema_optionalKey(optionalRestJsonMember(FailureCode)),
      FailureDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      ChangeSet: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChangeSummary)),
      ),
    }),
  );

export type DescribeChangeSetResponseContent =
  typeof DescribeChangeSetResponseContent.Type;

export const ListAssessmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    FrameworkId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_11,
        ),
      ),
    ),
    AssessmentTargetFilter: Schema_optionalKey(
      optionalRestJsonMember(AssessmentTargetFilter),
    ),
    FrameworkFilters: Schema_optionalKey(
      optionalRestJsonMember(FrameworkFilters),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type ListAssessmentsRequest = typeof ListAssessmentsRequest.Type;

export const ListChangeSetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    FilterList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Filter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(8),
        ),
      ),
    ),
    Sort: Schema_optionalKey(optionalRestJsonMember(Sort)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type ListChangeSetsRequest = typeof ListChangeSetsRequest.Type;

export const ControlAssessment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ControlId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ControlAssessmentResult: Schema_optionalKey(
      optionalRestJsonMember(ControlAssessmentResult),
    ),
    Errors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ControlError)),
    ),
  }).annotate({ identifier: "ControlAssessment" }),
);

export type ControlAssessment = typeof ControlAssessment.Type;

export const EntityTypeSort = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        DataProductSort: DataProductSort,
      }).annotate({ title: "DataProductSort" }),
      Schema_Struct({
        SaaSProductSort: SaaSProductSort,
      }).annotate({ title: "SaaSProductSort" }),
      Schema_Struct({
        AmiProductSort: AmiProductSort,
      }).annotate({ title: "AmiProductSort" }),
      Schema_Struct({
        OfferSort: OfferSort,
      }).annotate({ title: "OfferSort" }),
      Schema_Struct({
        ContainerProductSort: ContainerProductSort,
      }).annotate({ title: "ContainerProductSort" }),
      Schema_Struct({
        ResaleAuthorizationSort: ResaleAuthorizationSort,
      }).annotate({ title: "ResaleAuthorizationSort" }),
      Schema_Struct({
        MachineLearningProductSort: MachineLearningProductSort,
      }).annotate({ title: "MachineLearningProductSort" }),
      Schema_Struct({
        OfferSetSort: OfferSetSort,
      }).annotate({ title: "OfferSetSort" }),
      Schema_Struct({
        ExpressPrivateOfferConfigurationSort:
          ExpressPrivateOfferConfigurationSort,
      }).annotate({ title: "ExpressPrivateOfferConfigurationSort" }),
      Schema_Struct({
        SubsidiaryAuthorizationSort: SubsidiaryAuthorizationSort,
      }).annotate({ title: "SubsidiaryAuthorizationSort" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EntityTypeSort" }),
);

export type EntityTypeSort = typeof EntityTypeSort.Type;

export const EntitySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_20,
        ),
      ),
    ),
    EntityType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_2,
        ),
      ),
    ),
    EntityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    EntityArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    Visibility: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    AmiProductSummary: Schema_optionalKey(
      optionalRestJsonMember(AmiProductSummary),
    ),
    ContainerProductSummary: Schema_optionalKey(
      optionalRestJsonMember(ContainerProductSummary),
    ),
    DataProductSummary: Schema_optionalKey(
      optionalRestJsonMember(DataProductSummary),
    ),
    SaaSProductSummary: Schema_optionalKey(
      optionalRestJsonMember(SaaSProductSummary),
    ),
    OfferSummary: Schema_optionalKey(optionalRestJsonMember(OfferSummary)),
    ResaleAuthorizationSummary: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationSummary),
    ),
    MachineLearningProductSummary: Schema_optionalKey(
      optionalRestJsonMember(MachineLearningProductSummary),
    ),
    OfferSetSummary: Schema_optionalKey(
      optionalRestJsonMember(OfferSetSummary),
    ),
    ExpressPrivateOfferConfigurationSummary: Schema_optionalKey(
      optionalRestJsonMember(ExpressPrivateOfferConfigurationSummary),
    ),
    SubsidiaryAuthorizationSummary: Schema_optionalKey(
      optionalRestJsonMember(SubsidiaryAuthorizationSummary),
    ),
  }).annotate({ identifier: "EntitySummary" }),
);

export type EntitySummary = typeof EntitySummary.Type;

export const ExpressPrivateOfferConfigurationFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EntityId: Schema_optionalKey(
        optionalRestJsonMember(ExpressPrivateOfferConfigurationEntityIdFilter),
      ),
      ProductId: Schema_optionalKey(
        optionalRestJsonMember(ExpressPrivateOfferConfigurationProductIdFilter),
      ),
      State: Schema_optionalKey(
        optionalRestJsonMember(ExpressPrivateOfferConfigurationStateFilter),
      ),
    }).annotate({ identifier: "ExpressPrivateOfferConfigurationFilters" }),
  );

export type ExpressPrivateOfferConfigurationFilters =
  typeof ExpressPrivateOfferConfigurationFilters.Type;

export const DataProductFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityId: Schema_optionalKey(
      optionalRestJsonMember(DataProductEntityIdFilter),
    ),
    ProductTitle: Schema_optionalKey(
      optionalRestJsonMember(DataProductTitleFilter),
    ),
    Visibility: Schema_optionalKey(
      optionalRestJsonMember(DataProductVisibilityFilter),
    ),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(DataProductLastModifiedDateFilter),
    ),
  }).annotate({ identifier: "DataProductFilters" }),
);

export type DataProductFilters = typeof DataProductFilters.Type;

export const SaaSProductFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityId: Schema_optionalKey(
      optionalRestJsonMember(SaaSProductEntityIdFilter),
    ),
    ProductTitle: Schema_optionalKey(
      optionalRestJsonMember(SaaSProductTitleFilter),
    ),
    Visibility: Schema_optionalKey(
      optionalRestJsonMember(SaaSProductVisibilityFilter),
    ),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(SaaSProductLastModifiedDateFilter),
    ),
  }).annotate({ identifier: "SaaSProductFilters" }),
);

export type SaaSProductFilters = typeof SaaSProductFilters.Type;

export const AmiProductFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityId: Schema_optionalKey(
      optionalRestJsonMember(AmiProductEntityIdFilter),
    ),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(AmiProductLastModifiedDateFilter),
    ),
    ProductTitle: Schema_optionalKey(
      optionalRestJsonMember(AmiProductTitleFilter),
    ),
    Visibility: Schema_optionalKey(
      optionalRestJsonMember(AmiProductVisibilityFilter),
    ),
  }).annotate({ identifier: "AmiProductFilters" }),
);

export type AmiProductFilters = typeof AmiProductFilters.Type;

export const OfferFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityId: Schema_optionalKey(optionalRestJsonMember(OfferEntityIdFilter)),
    Name: Schema_optionalKey(optionalRestJsonMember(OfferNameFilter)),
    ProductId: Schema_optionalKey(optionalRestJsonMember(OfferProductIdFilter)),
    ResaleAuthorizationId: Schema_optionalKey(
      optionalRestJsonMember(OfferResaleAuthorizationIdFilter),
    ),
    ReleaseDate: Schema_optionalKey(
      optionalRestJsonMember(OfferReleaseDateFilter),
    ),
    AvailabilityEndDate: Schema_optionalKey(
      optionalRestJsonMember(OfferAvailabilityEndDateFilter),
    ),
    BuyerAccounts: Schema_optionalKey(
      optionalRestJsonMember(OfferBuyerAccountsFilter),
    ),
    State: Schema_optionalKey(optionalRestJsonMember(OfferStateFilter)),
    Targeting: Schema_optionalKey(optionalRestJsonMember(OfferTargetingFilter)),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(OfferLastModifiedDateFilter),
    ),
    OfferSetId: Schema_optionalKey(optionalRestJsonMember(OfferSetIdFilter)),
    TargetAgreementId: Schema_optionalKey(
      optionalRestJsonMember(OfferTargetAgreementIdFilter),
    ),
    TargetAgreementIntent: Schema_optionalKey(
      optionalRestJsonMember(OfferTargetAgreementIntentFilter),
    ),
    CreatedBySource: Schema_optionalKey(
      optionalRestJsonMember(OfferCreatedBySourceFilter),
    ),
  }).annotate({ identifier: "OfferFilters" }),
);

export type OfferFilters = typeof OfferFilters.Type;

export const ContainerProductFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityId: Schema_optionalKey(
      optionalRestJsonMember(ContainerProductEntityIdFilter),
    ),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(ContainerProductLastModifiedDateFilter),
    ),
    ProductTitle: Schema_optionalKey(
      optionalRestJsonMember(ContainerProductTitleFilter),
    ),
    Visibility: Schema_optionalKey(
      optionalRestJsonMember(ContainerProductVisibilityFilter),
    ),
  }).annotate({ identifier: "ContainerProductFilters" }),
);

export type ContainerProductFilters = typeof ContainerProductFilters.Type;

export const ResaleAuthorizationFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityId: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationEntityIdFilter),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationNameFilter),
    ),
    ProductId: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationProductIdFilter),
    ),
    CreatedDate: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationCreatedDateFilter),
    ),
    AvailabilityEndDate: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationAvailabilityEndDateFilter),
    ),
    ManufacturerAccountId: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationManufacturerAccountIdFilter),
    ),
    ProductName: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationProductNameFilter),
    ),
    ManufacturerLegalName: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationManufacturerLegalNameFilter),
    ),
    ResellerAccountID: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationResellerAccountIDFilter),
    ),
    ResellerLegalName: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationResellerLegalNameFilter),
    ),
    Status: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationStatusFilter),
    ),
    OfferExtendedStatus: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationOfferExtendedStatusFilter),
    ),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationLastModifiedDateFilter),
    ),
    ResellerRole: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationResellerRoleFilter),
    ),
    SourceAuthorization: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationSourceAuthorizationFilter),
    ),
    IssuerAccountId: Schema_optionalKey(
      optionalRestJsonMember(ResaleAuthorizationIssuerAccountIdFilter),
    ),
  }).annotate({ identifier: "ResaleAuthorizationFilters" }),
);

export type ResaleAuthorizationFilters = typeof ResaleAuthorizationFilters.Type;

export const MachineLearningProductFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EntityId: Schema_optionalKey(
        optionalRestJsonMember(MachineLearningProductEntityIdFilter),
      ),
      LastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(MachineLearningProductLastModifiedDateFilter),
      ),
      ProductTitle: Schema_optionalKey(
        optionalRestJsonMember(MachineLearningProductTitleFilter),
      ),
      Visibility: Schema_optionalKey(
        optionalRestJsonMember(MachineLearningProductVisibilityFilter),
      ),
    }).annotate({ identifier: "MachineLearningProductFilters" }),
);

export type MachineLearningProductFilters =
  typeof MachineLearningProductFilters.Type;

export const OfferSetFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EntityId: Schema_optionalKey(
      optionalRestJsonMember(OfferSetEntityIdFilter),
    ),
    Name: Schema_optionalKey(optionalRestJsonMember(OfferSetNameFilter)),
    State: Schema_optionalKey(optionalRestJsonMember(OfferSetStateFilter)),
    ReleaseDate: Schema_optionalKey(
      optionalRestJsonMember(OfferSetReleaseDateFilter),
    ),
    AssociatedOfferIds: Schema_optionalKey(
      optionalRestJsonMember(OfferSetAssociatedOfferIdsFilter),
    ),
    SolutionId: Schema_optionalKey(
      optionalRestJsonMember(OfferSetSolutionIdFilter),
    ),
    LastModifiedDate: Schema_optionalKey(
      optionalRestJsonMember(OfferSetLastModifiedDateFilter),
    ),
  }).annotate({ identifier: "OfferSetFilters" }),
);

export type OfferSetFilters = typeof OfferSetFilters.Type;

export const SubsidiaryAuthorizationFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EntityId: Schema_optionalKey(
        optionalRestJsonMember(SubsidiaryAuthorizationEntityIdFilter),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(SubsidiaryAuthorizationStatusFilter),
      ),
      ResourceId: Schema_optionalKey(
        optionalRestJsonMember(SubsidiaryAuthorizationResourceIdFilter),
      ),
      ResourceName: Schema_optionalKey(
        optionalRestJsonMember(SubsidiaryAuthorizationResourceNameFilter),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(SubsidiaryAuthorizationNameFilter),
      ),
      SubsidiaryAccountId: Schema_optionalKey(
        optionalRestJsonMember(
          SubsidiaryAuthorizationSubsidiaryAccountIdFilter,
        ),
      ),
      CreatedDate: Schema_optionalKey(
        optionalRestJsonMember(SubsidiaryAuthorizationCreatedDateFilter),
      ),
      LastModifiedDate: Schema_optionalKey(
        optionalRestJsonMember(SubsidiaryAuthorizationLastModifiedDateFilter),
      ),
    }).annotate({ identifier: "SubsidiaryAuthorizationFilters" }),
);

export type SubsidiaryAuthorizationFilters =
  typeof SubsidiaryAuthorizationFilters.Type;

export const ListAssessmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AssessmentSummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AssessmentSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListAssessmentsResponseContent =
  typeof ListAssessmentsResponseContent.Type;

export const DescribeAssessmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AssessmentArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      AssessmentId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      FrameworkId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_8,
          ),
        ),
      ),
      AssessmentTargetSummary: Schema_optionalKey(
        optionalRestJsonMember(AssessmentTargetSummary),
      ),
      FrameworkSummary: Schema_optionalKey(
        optionalRestJsonMember(FrameworkSummary),
      ),
      AssessmentResult: Schema_optionalKey(
        optionalRestJsonMember(AssessmentResult),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      ExpiresAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      ControlAssessments: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ControlAssessment)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type DescribeAssessmentResponseContent =
  typeof DescribeAssessmentResponseContent.Type;

export const ListEntitiesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EntitySummaryList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EntitySummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListEntitiesResponseContent =
  typeof ListEntitiesResponseContent.Type;

export const EntityTypeFilters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        DataProductFilters: DataProductFilters,
      }).annotate({ title: "DataProductFilters" }),
      Schema_Struct({
        SaaSProductFilters: SaaSProductFilters,
      }).annotate({ title: "SaaSProductFilters" }),
      Schema_Struct({
        AmiProductFilters: AmiProductFilters,
      }).annotate({ title: "AmiProductFilters" }),
      Schema_Struct({
        OfferFilters: OfferFilters,
      }).annotate({ title: "OfferFilters" }),
      Schema_Struct({
        ContainerProductFilters: ContainerProductFilters,
      }).annotate({ title: "ContainerProductFilters" }),
      Schema_Struct({
        ResaleAuthorizationFilters: ResaleAuthorizationFilters,
      }).annotate({ title: "ResaleAuthorizationFilters" }),
      Schema_Struct({
        MachineLearningProductFilters: MachineLearningProductFilters,
      }).annotate({ title: "MachineLearningProductFilters" }),
      Schema_Struct({
        OfferSetFilters: OfferSetFilters,
      }).annotate({ title: "OfferSetFilters" }),
      Schema_Struct({
        ExpressPrivateOfferConfigurationFilters:
          ExpressPrivateOfferConfigurationFilters,
      }).annotate({ title: "ExpressPrivateOfferConfigurationFilters" }),
      Schema_Struct({
        SubsidiaryAuthorizationFilters: SubsidiaryAuthorizationFilters,
      }).annotate({ title: "SubsidiaryAuthorizationFilters" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EntityTypeFilters" }),
);

export type EntityTypeFilters = typeof EntityTypeFilters.Type;

export const ListEntitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Catalog: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    EntityType: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    FilterList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Filter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(8),
        ),
      ),
    ),
    Sort: Schema_optionalKey(optionalRestJsonMember(Sort)),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_7,
        ),
      ),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    OwnershipType: Schema_optionalKey(optionalRestJsonMember(OwnershipType)),
    EntityTypeFilters: Schema_optionalKey(
      optionalRestJsonMember(EntityTypeFilters),
    ),
    EntityTypeSort: Schema_optionalKey(optionalRestJsonMember(EntityTypeSort)),
  }),
);

export type ListEntitiesRequest = typeof ListEntitiesRequest.Type;
