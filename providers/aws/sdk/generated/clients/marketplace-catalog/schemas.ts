// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  Json,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(.)+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?![.-])(?!.*[.-]{2})(?![0-9]+\\.[0-9.]+$)[a-zA-Z0-9.-]{1,47}(?<![.-])$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:*/-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:aws-marketplace:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(\\/[\\w+=,.@-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(assessment-[a-zA-Z0-9]+|arn:[a-zA-Z0-9-]+:[a-zA-Z0-9-]+:[a-zA-Z0-9-]*:[0-9]*:[a-zA-Z0-9-]+\\/Assessment\\/assessment-[a-zA-Z0-9]+)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+=.:@\\-\\/]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\-@.]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([\\d]{4})-(1[0-2]|0[1-9])-(3[01]|0[1-9]|[12][\\d])T(2[0-3]|[01][\\d]):([0-5][\\d]):([0-5][\\d])Z$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\s+=.:@-]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\-@]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s]*\\{[\\s\\S]*\\}[\\s]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[\\u0009\\u000A\\u000D\\u0020-\\u00FF]+$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][.a-zA-Z0-9/-]+[a-zA-Z0-9]$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z][\\w]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-_\\.\\/]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z]$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\\\S+[\\\\S\\\\s]*$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z_]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z_]+$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subauthz-[a-zA-Z0-9]{13}$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^offerset-[a-zA-Z0-9][.a-zA-Z0-9/-]+[a-zA-Z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/\\S+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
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
  Struct({
    Catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    ChangeSetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
  }),
);

export type CancelChangeSetRequest = typeof CancelChangeSetRequest.Type;

export const CancelChangeSetResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ChangeSetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      ChangeSetArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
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
    Struct({
      ResourceArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_5,
      ),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DescribeAssessmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    AssessmentIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 50 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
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
  Struct({
    Catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    EntityId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
  }),
);

export type DescribeEntityRequest = typeof DescribeEntityRequest.Type;

export const DescribeEntityResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EntityType: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_11,
          ),
        ),
      ),
      EntityIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_12,
          ),
        ),
      ),
      EntityArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      LastModifiedDate: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      Details: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(2),
            isMaxCodePoints(16384),
            schemaPattern_13,
          ),
        ),
      ),
      DetailsDocument: optionalKey(
        optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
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
    Struct({
      Policy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(10240),
            schemaPattern_14,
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
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    Policy: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10240),
      schemaPattern_14,
    ),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const StartAssessmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AssessmentId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type StartAssessmentResponseContent =
  typeof StartAssessmentResponseContent.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const StartChangeSetResponseContent = CancelChangeSetResponseContent;

export type StartChangeSetResponseContent =
  typeof StartChangeSetResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_16,
      ),
    ).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const EntityRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    EntityId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_17,
    ),
  }).annotate({ identifier: "EntityRequest" }),
);

export type EntityRequest = typeof EntityRequest.Type;

export const AssessmentTargetSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EntityId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ChangeSetId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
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
  Struct({
    EntityId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ChangeSetId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    EntityIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ).check(isMinLength(1), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "AssessmentTargetFilter" }),
);

export type AssessmentTargetFilter = typeof AssessmentTargetFilter.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_11,
        ),
      ),
    ),
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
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
  Struct({
    Key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_16,
    ),
    Value: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_16,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ControlInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ControlId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    Input: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "ControlInput" }),
);

export type ControlInput = typeof ControlInput.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_16,
    ),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_16,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const EntityDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EntityType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_11,
        ),
      ),
    ),
    EntityArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    EntityIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_12,
        ),
      ),
    ),
    LastModifiedDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    DetailsDocument: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "EntityDetail" }),
);

export type EntityDetail = typeof EntityDetail.Type;

export const BatchDescribeErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(72),
          schemaPattern_22,
        ),
      ),
    ),
    ErrorMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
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
  Struct({
    DeliveryOptionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "AMISecuritySummary" }),
);

export type AMISecuritySummary = typeof AMISecuritySummary.Type;

export const ContainerSecuritySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeliveryOptionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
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

export const VerificationSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VerificationSource" }),
);

export type VerificationSource = typeof VerificationSource.Type;

export const Entity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_11,
    ),
    Identifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_12,
        ),
      ),
    ),
  }).annotate({ identifier: "Entity" }),
);

export type Entity = typeof Entity.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ErrorCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(72),
          schemaPattern_22,
        ),
      ),
    ),
    ErrorMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = typeof ErrorDetail.Type;

export const AMISecurityFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeliveryOptionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "AMISecurityFilters" }),
);

export type AMISecurityFilters = typeof AMISecurityFilters.Type;

export const ContainerSecurityFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeliveryOptionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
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
    Struct({
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      Status: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
      ResourceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      ResourceName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      SubsidiaryAccountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_27,
          ),
        ),
      ),
      CreatedDate: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "SubsidiaryAuthorizationSummary" }),
);

export type SubsidiaryAuthorizationSummary =
  typeof SubsidiaryAuthorizationSummary.Type;

export const ListingQualityTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListingQualityTier" }),
);

export type ListingQualityTier = typeof ListingQualityTier.Type;

export const ErrorScope = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
      ),
    ),
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "ErrorScope" }),
);

export type ErrorScope = typeof ErrorScope.Type;

export const DataProductEntityIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_17,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "DataProductEntityIdFilter" }),
);

export type DataProductEntityIdFilter = typeof DataProductEntityIdFilter.Type;

export const DataProductTitleFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    WildCardValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "DataProductTitleFilter" }),
);

export type DataProductTitleFilter = typeof DataProductTitleFilter.Type;

export const SaaSProductEntityIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_17,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "SaaSProductEntityIdFilter" }),
);

export type SaaSProductEntityIdFilter = typeof SaaSProductEntityIdFilter.Type;

export const SaaSProductTitleFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    WildCardValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "SaaSProductTitleFilter" }),
);

export type SaaSProductTitleFilter = typeof SaaSProductTitleFilter.Type;

export const AmiProductEntityIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_17,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "AmiProductEntityIdFilter" }),
);

export type AmiProductEntityIdFilter = typeof AmiProductEntityIdFilter.Type;

export const AmiProductTitleFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    WildCardValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "AmiProductTitleFilter" }),
);

export type AmiProductTitleFilter = typeof AmiProductTitleFilter.Type;

export const OfferEntityIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_17,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "OfferEntityIdFilter" }),
);

export type OfferEntityIdFilter = typeof OfferEntityIdFilter.Type;

export const OfferNameFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(150),
            schemaPattern,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    WildCardValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(150),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "OfferNameFilter" }),
);

export type OfferNameFilter = typeof OfferNameFilter.Type;

export const OfferProductIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "OfferProductIdFilter" }),
);

export type OfferProductIdFilter = typeof OfferProductIdFilter.Type;

export const OfferResaleAuthorizationIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_17,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "OfferResaleAuthorizationIdFilter" }),
  );

export type OfferResaleAuthorizationIdFilter =
  typeof OfferResaleAuthorizationIdFilter.Type;

export const OfferSubsidiaryAuthorizationIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(22),
              schemaPattern_24,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "OfferSubsidiaryAuthorizationIdFilter" }),
  );

export type OfferSubsidiaryAuthorizationIdFilter =
  typeof OfferSubsidiaryAuthorizationIdFilter.Type;

export const OfferBuyerAccountsFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    WildCardValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "OfferBuyerAccountsFilter" }),
);

export type OfferBuyerAccountsFilter = typeof OfferBuyerAccountsFilter.Type;

export const OfferSetIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(50),
            schemaPattern_26,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "OfferSetIdFilter" }),
);

export type OfferSetIdFilter = typeof OfferSetIdFilter.Type;

export const OfferTargetAgreementIdFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(64),
              schemaPattern,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "OfferTargetAgreementIdFilter" }),
);

export type OfferTargetAgreementIdFilter =
  typeof OfferTargetAgreementIdFilter.Type;

export const PrincipalOfferEntityIdFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_17,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "PrincipalOfferEntityIdFilter" }),
);

export type PrincipalOfferEntityIdFilter =
  typeof PrincipalOfferEntityIdFilter.Type;

export const PrincipalOfferNameFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(150),
            schemaPattern,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
    WildCardValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(150),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "PrincipalOfferNameFilter" }),
);

export type PrincipalOfferNameFilter = typeof PrincipalOfferNameFilter.Type;

export const PrincipalOfferBuyerAccountsFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      WildCardValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "PrincipalOfferBuyerAccountsFilter" }),
  );

export type PrincipalOfferBuyerAccountsFilter =
  typeof PrincipalOfferBuyerAccountsFilter.Type;

export const PrincipalOfferTargetAgreementIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(64),
              schemaPattern,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "PrincipalOfferTargetAgreementIdFilter" }),
  );

export type PrincipalOfferTargetAgreementIdFilter =
  typeof PrincipalOfferTargetAgreementIdFilter.Type;

export const ContainerProductEntityIdFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_17,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ContainerProductEntityIdFilter" }),
);

export type ContainerProductEntityIdFilter =
  typeof ContainerProductEntityIdFilter.Type;

export const ContainerProductTitleFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      WildCardValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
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
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_17,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationEntityIdFilter" }),
  );

export type ResaleAuthorizationEntityIdFilter =
  typeof ResaleAuthorizationEntityIdFilter.Type;

export const ResaleAuthorizationNameFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      WildCardValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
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
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      WildCardValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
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
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(12),
              isMaxCodePoints(12),
              schemaPattern_25,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      WildCardValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_25,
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
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      WildCardValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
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
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      WildCardValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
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
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(12),
              isMaxCodePoints(12),
              schemaPattern_25,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      WildCardValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_25,
          ),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationResellerAccountIDFilter" }),
  );

export type ResaleAuthorizationResellerAccountIDFilter =
  typeof ResaleAuthorizationResellerAccountIDFilter.Type;

export const ResaleAuthorizationResellerLegalNameFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      WildCardValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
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
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationOfferExtendedStatusFilter" }),
  );

export type ResaleAuthorizationOfferExtendedStatusFilter =
  typeof ResaleAuthorizationOfferExtendedStatusFilter.Type;

export const ResaleAuthorizationSourceAuthorizationFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationSourceAuthorizationFilter" }),
  );

export type ResaleAuthorizationSourceAuthorizationFilter =
  typeof ResaleAuthorizationSourceAuthorizationFilter.Type;

export const ResaleAuthorizationIssuerAccountIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(12),
              isMaxCodePoints(12),
              schemaPattern_25,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationIssuerAccountIdFilter" }),
  );

export type ResaleAuthorizationIssuerAccountIdFilter =
  typeof ResaleAuthorizationIssuerAccountIdFilter.Type;

export const MachineLearningProductEntityIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_17,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "MachineLearningProductEntityIdFilter" }),
  );

export type MachineLearningProductEntityIdFilter =
  typeof MachineLearningProductEntityIdFilter.Type;

export const MachineLearningProductTitleFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      WildCardValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
    }).annotate({ identifier: "MachineLearningProductTitleFilter" }),
  );

export type MachineLearningProductTitleFilter =
  typeof MachineLearningProductTitleFilter.Type;

export const OfferSetEntityIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_26,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "OfferSetEntityIdFilter" }),
);

export type OfferSetEntityIdFilter = typeof OfferSetEntityIdFilter.Type;

export const OfferSetNameFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(150),
            schemaPattern,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "OfferSetNameFilter" }),
);

export type OfferSetNameFilter = typeof OfferSetNameFilter.Type;

export const OfferSetAssociatedOfferIdsFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_17,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "OfferSetAssociatedOfferIdsFilter" }),
  );

export type OfferSetAssociatedOfferIdsFilter =
  typeof OfferSetAssociatedOfferIdsFilter.Type;

export const OfferSetSolutionIdFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(50),
            schemaPattern_17,
          ),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "OfferSetSolutionIdFilter" }),
);

export type OfferSetSolutionIdFilter = typeof OfferSetSolutionIdFilter.Type;

export const ExpressPrivateOfferConfigurationEntityIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_17,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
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
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_17,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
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
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern_17,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "SubsidiaryAuthorizationEntityIdFilter" }),
  );

export type SubsidiaryAuthorizationEntityIdFilter =
  typeof SubsidiaryAuthorizationEntityIdFilter.Type;

export const SubsidiaryAuthorizationResourceIdFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "SubsidiaryAuthorizationResourceIdFilter" }),
  );

export type SubsidiaryAuthorizationResourceIdFilter =
  typeof SubsidiaryAuthorizationResourceIdFilter.Type;

export const SubsidiaryAuthorizationResourceNameFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      WildCardValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(255),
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
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(255),
              schemaPattern,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
      WildCardValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(255),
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
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(12),
              isMaxCodePoints(12),
              schemaPattern_27,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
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

export const PrincipalOfferSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrincipalOfferSortBy" }),
);

export type PrincipalOfferSortBy = typeof PrincipalOfferSortBy.Type;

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

export const PrincipalOfferStateString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrincipalOfferStateString" }),
);

export type PrincipalOfferStateString = typeof PrincipalOfferStateString.Type;

export const PrincipalOfferTargetAgreementIntentString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "PrincipalOfferTargetAgreementIntentString",
    }),
  );

export type PrincipalOfferTargetAgreementIntentString =
  typeof PrincipalOfferTargetAgreementIntentString.Type;

export const PrincipalOfferAcceptanceStrategyString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "PrincipalOfferAcceptanceStrategyString",
    }),
  );

export type PrincipalOfferAcceptanceStrategyString =
  typeof PrincipalOfferAcceptanceStrategyString.Type;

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
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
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
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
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
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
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
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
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
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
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
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "OfferLastModifiedDateFilterDateRange" }),
  );

export type OfferLastModifiedDateFilterDateRange =
  typeof OfferLastModifiedDateFilterDateRange.Type;

export const PrincipalOfferReleaseDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "PrincipalOfferReleaseDateFilterDateRange" }),
  );

export type PrincipalOfferReleaseDateFilterDateRange =
  typeof PrincipalOfferReleaseDateFilterDateRange.Type;

export const PrincipalOfferAvailabilityEndDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({
      identifier: "PrincipalOfferAvailabilityEndDateFilterDateRange",
    }),
  );

export type PrincipalOfferAvailabilityEndDateFilterDateRange =
  typeof PrincipalOfferAvailabilityEndDateFilterDateRange.Type;

export const PrincipalOfferLastModifiedDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({
      identifier: "PrincipalOfferLastModifiedDateFilterDateRange",
    }),
  );

export type PrincipalOfferLastModifiedDateFilterDateRange =
  typeof PrincipalOfferLastModifiedDateFilterDateRange.Type;

export const ContainerProductLastModifiedDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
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
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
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
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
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
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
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
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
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
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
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
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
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
      isMinLength(1),
      isMaxCodePoints(64).annotate({
        identifier: "SubsidiaryAuthorizationStatusString",
      }),
    ),
  );

export type SubsidiaryAuthorizationStatusString =
  typeof SubsidiaryAuthorizationStatusString.Type;

export const SubsidiaryAuthorizationCreatedDateFilterDateRange =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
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
    Struct({
      AfterValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      BeforeValue: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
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

export const RecommendationCitation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Url: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_28,
    ),
  }).annotate({ identifier: "RecommendationCitation" }),
);

export type RecommendationCitation = typeof RecommendationCitation.Type;

export const ContentRecommendationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ContentRecommendationStatus" }),
);

export type ContentRecommendationStatus =
  typeof ContentRecommendationStatus.Type;

export const FollowUpQuestion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Question: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    Justification: Schema_String.check(isMinLength(1), isMaxCodePoints(5000)),
  }).annotate({ identifier: "FollowUpQuestion" }),
);

export type FollowUpQuestion = typeof FollowUpQuestion.Type;

export const RecommendedFeatureId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendedFeatureId" }),
);

export type RecommendedFeatureId = typeof RecommendedFeatureId.Type;

export const RecommendationSeverity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationSeverity" }),
);

export type RecommendationSeverity = typeof RecommendationSeverity.Type;

export const RecommendedFeatureStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendedFeatureStatus" }),
);

export type RecommendedFeatureStatus = typeof RecommendedFeatureStatus.Type;

export const TextAlternative = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: Schema_String.check(isMinLength(1), isMaxCodePoints(5000)),
    Rationale: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
  }).annotate({ identifier: "TextAlternative" }),
);

export type TextAlternative = typeof TextAlternative.Type;

export const TextListAlternative = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    ).check(isMinLength(1), isMaxLength(15)),
    Rationale: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
  }).annotate({ identifier: "TextListAlternative" }),
);

export type TextListAlternative = typeof TextListAlternative.Type;

export const ListingFindingStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListingFindingStatus" }),
);

export type ListingFindingStatus = typeof ListingFindingStatus.Type;

export const AdditionalResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    Text: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    Url: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
  }).annotate({ identifier: "AdditionalResource" }),
);

export type AdditionalResource = typeof AdditionalResource.Type;

export const ListingUseCase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Rank: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(5).annotate({
        expected: "a value less than or equal to 5",
      }),
    ),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Group: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    Subgroup: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    UseCaseDetails: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
      ),
    ),
    Rationale: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
  }).annotate({ identifier: "ListingUseCase" }),
);

export type ListingUseCase = typeof ListingUseCase.Type;

export const ListingCaseStudy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_17,
    ),
    Title: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    Rationale: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
  }).annotate({ identifier: "ListingCaseStudy" }),
);

export type ListingCaseStudy = typeof ListingCaseStudy.Type;

export const BatchDescribeEntitiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EntityRequestList: Schema_Array(EntityRequest).check(
        isMinLength(1),
        isMaxLength(20),
      ),
    }),
);

export type BatchDescribeEntitiesRequest =
  typeof BatchDescribeEntitiesRequest.Type;

export const ChangeSetSummaryListItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChangeSetId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ChangeSetArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    ChangeSetName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_10,
        ),
      ),
    ),
    StartTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    EndTime: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(ChangeStatus)),
    EntityIdList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
    ),
    FailureCode: optionalKey(optionalRestJsonMember(FailureCode)),
  }).annotate({ identifier: "ChangeSetSummaryListItem" }),
);

export type ChangeSetSummaryListItem = typeof ChangeSetSummaryListItem.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_5,
          ),
        ),
      ),
      Tags: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_5,
    ),
    Tags: Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const StartAssessmentRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_15,
        ),
      ),
    ),
    FrameworkId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_12,
    ),
    EntityId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_3,
    ),
    Controls: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ControlInput).check(isMinLength(1), isMaxLength(100)),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type StartAssessmentRequest = typeof StartAssessmentRequest.Type;

export const EntityDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, EntityDetail).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_17,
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
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_17,
      ),
    ).annotate({
      identifier: "Errors",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Errors = typeof Errors.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Reason: optionalKey(optionalRestJsonMember(ValidationExceptionReason)),
    EntityType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_11,
        ),
      ),
    ),
    EntityId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_17,
        ),
      ),
    ),
    ChangeType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_18,
        ),
      ),
    ),
    Field: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_19,
        ),
      ),
    ),
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const Change = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChangeType: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_18,
    ),
    Entity: Entity,
    EntityTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
    Details: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(16384),
          schemaPattern_13,
        ),
      ),
    ),
    DetailsDocument: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    ChangeName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(72),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "Change" }),
);

export type Change = typeof Change.Type;

export const ChangeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChangeType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_18,
        ),
      ),
    ),
    Entity: optionalKey(optionalRestJsonMember(Entity)),
    Details: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(16384),
          schemaPattern_13,
        ),
      ),
    ),
    DetailsDocument: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    ErrorDetailList: optionalKey(
      optionalRestJsonMember(Schema_Array(ErrorDetail)),
    ),
    ChangeName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(72),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "ChangeSummary" }),
);

export type ChangeSummary = typeof ChangeSummary.Type;

export const FrameworkFilters = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        AMISecurityFilters: AMISecurityFilters,
      }).annotate({ title: "AMISecurityFilters" }),
      Struct({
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
  Struct({
    SortBy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_11,
        ),
      ),
    ),
    SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "Sort" }),
);

export type Sort = typeof Sort.Type;

export const ListingQualitySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Tier: ListingQualityTier,
    EntityRevision: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "ListingQualitySummary" }),
);

export type ListingQualitySummary = typeof ListingQualitySummary.Type;

export const ListingRecommendationsSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Tier: ListingQualityTier,
      EntityRevision: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }).annotate({ identifier: "ListingRecommendationsSummary" }),
);

export type ListingRecommendationsSummary =
  typeof ListingRecommendationsSummary.Type;

export const ControlError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Code: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_23,
        ),
      ),
    ),
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    Scope: optionalKey(optionalRestJsonMember(Schema_Array(ErrorScope))),
  }).annotate({ identifier: "ControlError" }),
);

export type ControlError = typeof ControlError.Type;

export const DataProductSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: optionalKey(optionalRestJsonMember(DataProductSortBy)),
    SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "DataProductSort" }),
);

export type DataProductSort = typeof DataProductSort.Type;

export const SaaSProductSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: optionalKey(optionalRestJsonMember(SaaSProductSortBy)),
    SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "SaaSProductSort" }),
);

export type SaaSProductSort = typeof SaaSProductSort.Type;

export const AmiProductSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: optionalKey(optionalRestJsonMember(AmiProductSortBy)),
    SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "AmiProductSort" }),
);

export type AmiProductSort = typeof AmiProductSort.Type;

export const OfferSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: optionalKey(optionalRestJsonMember(OfferSortBy)),
    SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "OfferSort" }),
);

export type OfferSort = typeof OfferSort.Type;

export const PrincipalOfferSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: optionalKey(optionalRestJsonMember(PrincipalOfferSortBy)),
    SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "PrincipalOfferSort" }),
);

export type PrincipalOfferSort = typeof PrincipalOfferSort.Type;

export const ContainerProductSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: optionalKey(optionalRestJsonMember(ContainerProductSortBy)),
    SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "ContainerProductSort" }),
);

export type ContainerProductSort = typeof ContainerProductSort.Type;

export const ResaleAuthorizationSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: optionalKey(optionalRestJsonMember(ResaleAuthorizationSortBy)),
    SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "ResaleAuthorizationSort" }),
);

export type ResaleAuthorizationSort = typeof ResaleAuthorizationSort.Type;

export const MachineLearningProductSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: optionalKey(optionalRestJsonMember(MachineLearningProductSortBy)),
    SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "MachineLearningProductSort" }),
);

export type MachineLearningProductSort = typeof MachineLearningProductSort.Type;

export const OfferSetSort = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SortBy: optionalKey(optionalRestJsonMember(OfferSetSortBy)),
    SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
  }).annotate({ identifier: "OfferSetSort" }),
);

export type OfferSetSort = typeof OfferSetSort.Type;

export const ExpressPrivateOfferConfigurationSort =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SortBy: optionalKey(
        optionalRestJsonMember(ExpressPrivateOfferConfigurationSortBy),
      ),
      SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    }).annotate({ identifier: "ExpressPrivateOfferConfigurationSort" }),
  );

export type ExpressPrivateOfferConfigurationSort =
  typeof ExpressPrivateOfferConfigurationSort.Type;

export const SubsidiaryAuthorizationSort = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      SortBy: optionalKey(
        optionalRestJsonMember(SubsidiaryAuthorizationSortBy),
      ),
      SortOrder: optionalKey(optionalRestJsonMember(SortOrder)),
    }).annotate({ identifier: "SubsidiaryAuthorizationSort" }),
);

export type SubsidiaryAuthorizationSort =
  typeof SubsidiaryAuthorizationSort.Type;

export const AmiProductSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductTitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Visibility: optionalKey(optionalRestJsonMember(AmiProductVisibilityString)),
  }).annotate({ identifier: "AmiProductSummary" }),
);

export type AmiProductSummary = typeof AmiProductSummary.Type;

export const AmiProductVisibilityFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(AmiProductVisibilityString).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
  }).annotate({ identifier: "AmiProductVisibilityFilter" }),
);

export type AmiProductVisibilityFilter = typeof AmiProductVisibilityFilter.Type;

export const ContainerProductSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductTitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Visibility: optionalKey(
      optionalRestJsonMember(ContainerProductVisibilityString),
    ),
  }).annotate({ identifier: "ContainerProductSummary" }),
);

export type ContainerProductSummary = typeof ContainerProductSummary.Type;

export const ContainerProductVisibilityFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ContainerProductVisibilityString).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "ContainerProductVisibilityFilter" }),
  );

export type ContainerProductVisibilityFilter =
  typeof ContainerProductVisibilityFilter.Type;

export const DataProductSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductTitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Visibility: optionalKey(
      optionalRestJsonMember(DataProductVisibilityString),
    ),
  }).annotate({ identifier: "DataProductSummary" }),
);

export type DataProductSummary = typeof DataProductSummary.Type;

export const DataProductVisibilityFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DataProductVisibilityString).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "DataProductVisibilityFilter" }),
);

export type DataProductVisibilityFilter =
  typeof DataProductVisibilityFilter.Type;

export const SaaSProductSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ProductTitle: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Visibility: optionalKey(
      optionalRestJsonMember(SaaSProductVisibilityString),
    ),
  }).annotate({ identifier: "SaaSProductSummary" }),
);

export type SaaSProductSummary = typeof SaaSProductSummary.Type;

export const SaaSProductVisibilityFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SaaSProductVisibilityString).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "SaaSProductVisibilityFilter" }),
);

export type SaaSProductVisibilityFilter =
  typeof SaaSProductVisibilityFilter.Type;

export const OfferStateFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(OfferStateString).check(isMinLength(1), isMaxLength(2)),
      ),
    ),
  }).annotate({ identifier: "OfferStateFilter" }),
);

export type OfferStateFilter = typeof OfferStateFilter.Type;

export const OfferTargetingFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(OfferTargetingString).check(
          isMinLength(1),
          isMaxLength(4),
        ),
      ),
    ),
  }).annotate({ identifier: "OfferTargetingFilter" }),
);

export type OfferTargetingFilter = typeof OfferTargetingFilter.Type;

export const OfferTargetAgreementIntentFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(OfferTargetAgreementIntentString).check(
            isMinLength(1),
            isMaxLength(2),
          ),
        ),
      ),
    }).annotate({ identifier: "OfferTargetAgreementIntentFilter" }),
  );

export type OfferTargetAgreementIntentFilter =
  typeof OfferTargetAgreementIntentFilter.Type;

export const OfferSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(150),
          schemaPattern,
        ),
      ),
    ),
    ProductId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ResaleAuthorizationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_17,
        ),
      ),
    ),
    SubsidiaryAuthorizationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(22),
          schemaPattern_24,
        ),
      ),
    ),
    ReleaseDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    AvailabilityEndDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    BuyerAccounts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_25,
          ),
        ).check(isMinLength(0), isMaxLength(26)),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(OfferStateString)),
    Targeting: optionalKey(
      optionalRestJsonMember(
        Schema_Array(OfferTargetingString).check(
          isMinLength(0),
          isMaxLength(4),
        ),
      ),
    ),
    OfferSetId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_26,
        ),
      ),
    ),
    TargetAgreementId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    TargetAgreementIntent: optionalKey(
      optionalRestJsonMember(OfferTargetAgreementIntentString),
    ),
    CreatedBySource: optionalKey(
      optionalRestJsonMember(OfferCreatedBySourceString),
    ),
  }).annotate({ identifier: "OfferSummary" }),
);

export type OfferSummary = typeof OfferSummary.Type;

export const OfferCreatedBySourceFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(OfferCreatedBySourceString).check(
          isMinLength(1),
          isMaxLength(2),
        ),
      ),
    ),
  }).annotate({ identifier: "OfferCreatedBySourceFilter" }),
);

export type OfferCreatedBySourceFilter = typeof OfferCreatedBySourceFilter.Type;

export const PrincipalOfferStateFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PrincipalOfferStateString).check(
          isMinLength(1),
          isMaxLength(2),
        ),
      ),
    ),
  }).annotate({ identifier: "PrincipalOfferStateFilter" }),
);

export type PrincipalOfferStateFilter = typeof PrincipalOfferStateFilter.Type;

export const PrincipalOfferTargetAgreementIntentFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PrincipalOfferTargetAgreementIntentString).check(
            isMinLength(1),
            isMaxLength(1),
          ),
        ),
      ),
    }).annotate({ identifier: "PrincipalOfferTargetAgreementIntentFilter" }),
  );

export type PrincipalOfferTargetAgreementIntentFilter =
  typeof PrincipalOfferTargetAgreementIntentFilter.Type;

export const PrincipalOfferSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(150),
          schemaPattern,
        ),
      ),
    ),
    ReleaseDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    AvailabilityEndDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    BuyerAccounts: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_25,
          ),
        ).check(isMinLength(0), isMaxLength(26)),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(PrincipalOfferStateString)),
    TargetAgreementId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    TargetAgreementIntent: optionalKey(
      optionalRestJsonMember(PrincipalOfferTargetAgreementIntentString),
    ),
    AcceptanceStrategy: optionalKey(
      optionalRestJsonMember(PrincipalOfferAcceptanceStrategyString),
    ),
  }).annotate({ identifier: "PrincipalOfferSummary" }),
);

export type PrincipalOfferSummary = typeof PrincipalOfferSummary.Type;

export const PrincipalOfferAcceptanceStrategyFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PrincipalOfferAcceptanceStrategyString).check(
            isMinLength(1),
            isMaxLength(1),
          ),
        ),
      ),
    }).annotate({ identifier: "PrincipalOfferAcceptanceStrategyFilter" }),
  );

export type PrincipalOfferAcceptanceStrategyFilter =
  typeof PrincipalOfferAcceptanceStrategyFilter.Type;

export const ResaleAuthorizationStatusFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResaleAuthorizationStatusString).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationStatusFilter" }),
);

export type ResaleAuthorizationStatusFilter =
  typeof ResaleAuthorizationStatusFilter.Type;

export const ResaleAuthorizationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ProductId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ProductName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ManufacturerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_25,
        ),
      ),
    ),
    ManufacturerLegalName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    ResellerAccountID: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_25,
        ),
      ),
    ),
    ResellerLegalName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Status: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationStatusString),
    ),
    OfferExtendedStatus: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    CreatedDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    AvailabilityEndDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    ResellerRole: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationResellerRoleString),
    ),
    SourceAuthorization: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    IssuerAccountId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(12),
          isMaxCodePoints(12),
          schemaPattern_25,
        ),
      ),
    ),
  }).annotate({ identifier: "ResaleAuthorizationSummary" }),
);

export type ResaleAuthorizationSummary = typeof ResaleAuthorizationSummary.Type;

export const ResaleAuthorizationResellerRoleFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ResaleAuthorizationResellerRoleString).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationResellerRoleFilter" }),
  );

export type ResaleAuthorizationResellerRoleFilter =
  typeof ResaleAuthorizationResellerRoleFilter.Type;

export const MachineLearningProductSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProductTitle: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern,
          ),
        ),
      ),
      Visibility: optionalKey(
        optionalRestJsonMember(MachineLearningProductVisibilityString),
      ),
    }).annotate({ identifier: "MachineLearningProductSummary" }),
);

export type MachineLearningProductSummary =
  typeof MachineLearningProductSummary.Type;

export const MachineLearningProductVisibilityFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MachineLearningProductVisibilityString).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "MachineLearningProductVisibilityFilter" }),
  );

export type MachineLearningProductVisibilityFilter =
  typeof MachineLearningProductVisibilityFilter.Type;

export const OfferSetSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(150),
          schemaPattern,
        ),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(OfferSetStateString)),
    ReleaseDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    AssociatedOfferIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_17,
          ),
        ).check(isMinLength(0), isMaxLength(10)),
      ),
    ),
    SolutionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_17,
        ),
      ),
    ),
  }).annotate({ identifier: "OfferSetSummary" }),
);

export type OfferSetSummary = typeof OfferSetSummary.Type;

export const OfferSetStateFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ValueList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(OfferSetStateString).check(isMinLength(1), isMaxLength(2)),
      ),
    ),
  }).annotate({ identifier: "OfferSetStateFilter" }),
);

export type OfferSetStateFilter = typeof OfferSetStateFilter.Type;

export const ExpressPrivateOfferConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ProductId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_17,
          ),
        ),
      ),
      State: optionalKey(
        optionalRestJsonMember(ExpressPrivateOfferConfigurationStateString),
      ),
    }).annotate({ identifier: "ExpressPrivateOfferConfigurationSummary" }),
  );

export type ExpressPrivateOfferConfigurationSummary =
  typeof ExpressPrivateOfferConfigurationSummary.Type;

export const ExpressPrivateOfferConfigurationStateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ExpressPrivateOfferConfigurationStateString).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "ExpressPrivateOfferConfigurationStateFilter" }),
  );

export type ExpressPrivateOfferConfigurationStateFilter =
  typeof ExpressPrivateOfferConfigurationStateFilter.Type;

export const DataProductLastModifiedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DateRange: optionalKey(
        optionalRestJsonMember(DataProductLastModifiedDateFilterDateRange),
      ),
    }).annotate({ identifier: "DataProductLastModifiedDateFilter" }),
  );

export type DataProductLastModifiedDateFilter =
  typeof DataProductLastModifiedDateFilter.Type;

export const SaaSProductLastModifiedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DateRange: optionalKey(
        optionalRestJsonMember(SaaSProductLastModifiedDateFilterDateRange),
      ),
    }).annotate({ identifier: "SaaSProductLastModifiedDateFilter" }),
  );

export type SaaSProductLastModifiedDateFilter =
  typeof SaaSProductLastModifiedDateFilter.Type;

export const AmiProductLastModifiedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DateRange: optionalKey(
        optionalRestJsonMember(AmiProductLastModifiedDateFilterDateRange),
      ),
    }).annotate({ identifier: "AmiProductLastModifiedDateFilter" }),
  );

export type AmiProductLastModifiedDateFilter =
  typeof AmiProductLastModifiedDateFilter.Type;

export const OfferReleaseDateFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DateRange: optionalKey(
      optionalRestJsonMember(OfferReleaseDateFilterDateRange),
    ),
  }).annotate({ identifier: "OfferReleaseDateFilter" }),
);

export type OfferReleaseDateFilter = typeof OfferReleaseDateFilter.Type;

export const OfferAvailabilityEndDateFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DateRange: optionalKey(
        optionalRestJsonMember(OfferAvailabilityEndDateFilterDateRange),
      ),
    }).annotate({ identifier: "OfferAvailabilityEndDateFilter" }),
);

export type OfferAvailabilityEndDateFilter =
  typeof OfferAvailabilityEndDateFilter.Type;

export const OfferLastModifiedDateFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DateRange: optionalKey(
        optionalRestJsonMember(OfferLastModifiedDateFilterDateRange),
      ),
    }).annotate({ identifier: "OfferLastModifiedDateFilter" }),
);

export type OfferLastModifiedDateFilter =
  typeof OfferLastModifiedDateFilter.Type;

export const PrincipalOfferReleaseDateFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DateRange: optionalKey(
        optionalRestJsonMember(PrincipalOfferReleaseDateFilterDateRange),
      ),
    }).annotate({ identifier: "PrincipalOfferReleaseDateFilter" }),
);

export type PrincipalOfferReleaseDateFilter =
  typeof PrincipalOfferReleaseDateFilter.Type;

export const PrincipalOfferAvailabilityEndDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DateRange: optionalKey(
        optionalRestJsonMember(
          PrincipalOfferAvailabilityEndDateFilterDateRange,
        ),
      ),
    }).annotate({ identifier: "PrincipalOfferAvailabilityEndDateFilter" }),
  );

export type PrincipalOfferAvailabilityEndDateFilter =
  typeof PrincipalOfferAvailabilityEndDateFilter.Type;

export const PrincipalOfferLastModifiedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DateRange: optionalKey(
        optionalRestJsonMember(PrincipalOfferLastModifiedDateFilterDateRange),
      ),
    }).annotate({ identifier: "PrincipalOfferLastModifiedDateFilter" }),
  );

export type PrincipalOfferLastModifiedDateFilter =
  typeof PrincipalOfferLastModifiedDateFilter.Type;

export const ContainerProductLastModifiedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DateRange: optionalKey(
        optionalRestJsonMember(ContainerProductLastModifiedDateFilterDateRange),
      ),
    }).annotate({ identifier: "ContainerProductLastModifiedDateFilter" }),
  );

export type ContainerProductLastModifiedDateFilter =
  typeof ContainerProductLastModifiedDateFilter.Type;

export const ResaleAuthorizationCreatedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DateRange: optionalKey(
        optionalRestJsonMember(ResaleAuthorizationCreatedDateFilterDateRange),
      ),
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(20),
              isMaxCodePoints(20),
              schemaPattern_9,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationCreatedDateFilter" }),
  );

export type ResaleAuthorizationCreatedDateFilter =
  typeof ResaleAuthorizationCreatedDateFilter.Type;

export const ResaleAuthorizationAvailabilityEndDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DateRange: optionalKey(
        optionalRestJsonMember(
          ResaleAuthorizationAvailabilityEndDateFilterDateRange,
        ),
      ),
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(20),
              isMaxCodePoints(20),
              schemaPattern_9,
            ),
          ).check(isMinLength(1), isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "ResaleAuthorizationAvailabilityEndDateFilter" }),
  );

export type ResaleAuthorizationAvailabilityEndDateFilter =
  typeof ResaleAuthorizationAvailabilityEndDateFilter.Type;

export const ResaleAuthorizationLastModifiedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DateRange: optionalKey(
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
    Struct({
      DateRange: optionalKey(
        optionalRestJsonMember(
          MachineLearningProductLastModifiedDateFilterDateRange,
        ),
      ),
    }).annotate({ identifier: "MachineLearningProductLastModifiedDateFilter" }),
  );

export type MachineLearningProductLastModifiedDateFilter =
  typeof MachineLearningProductLastModifiedDateFilter.Type;

export const OfferSetReleaseDateFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DateRange: optionalKey(
      optionalRestJsonMember(OfferSetReleaseDateFilterDateRange),
    ),
  }).annotate({ identifier: "OfferSetReleaseDateFilter" }),
);

export type OfferSetReleaseDateFilter = typeof OfferSetReleaseDateFilter.Type;

export const OfferSetLastModifiedDateFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      DateRange: optionalKey(
        optionalRestJsonMember(OfferSetLastModifiedDateFilterDateRange),
      ),
    }).annotate({ identifier: "OfferSetLastModifiedDateFilter" }),
);

export type OfferSetLastModifiedDateFilter =
  typeof OfferSetLastModifiedDateFilter.Type;

export const SubsidiaryAuthorizationStatusFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ValueList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SubsidiaryAuthorizationStatusString).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "SubsidiaryAuthorizationStatusFilter" }),
  );

export type SubsidiaryAuthorizationStatusFilter =
  typeof SubsidiaryAuthorizationStatusFilter.Type;

export const SubsidiaryAuthorizationCreatedDateFilter =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DateRange: optionalKey(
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
    Struct({
      DateRange: optionalKey(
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

export const FeatureRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FeatureId: RecommendedFeatureId,
    Action: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    Rationale: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    Severity: RecommendationSeverity,
    Status: RecommendedFeatureStatus,
  }).annotate({ identifier: "FeatureRecommendation" }),
);

export type FeatureRecommendation = typeof FeatureRecommendation.Type;

export const ListingFinding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Action: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    Description: Schema_String.check(isMinLength(1), isMaxCodePoints(500)),
    Severity: RecommendationSeverity,
    Status: ListingFindingStatus,
  }).annotate({ identifier: "ListingFinding" }),
);

export type ListingFinding = typeof ListingFinding.Type;

export const AdditionalResourcesAlternative = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Value: Schema_Array(AdditionalResource).check(
        isMinLength(1),
        isMaxLength(8),
      ),
      Rationale: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
    }).annotate({ identifier: "AdditionalResourcesAlternative" }),
);

export type AdditionalResourcesAlternative =
  typeof AdditionalResourcesAlternative.Type;

export const UseCasesAlternative = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: Schema_Array(ListingUseCase).check(isMinLength(1), isMaxLength(5)),
    Rationale: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
  }).annotate({ identifier: "UseCasesAlternative" }),
);

export type UseCasesAlternative = typeof UseCasesAlternative.Type;

export const CaseStudiesAlternative = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Value: Schema_Array(ListingCaseStudy).check(
      isMinLength(1),
      isMaxLength(20),
    ),
    Rationale: Schema_String.check(isMinLength(1), isMaxCodePoints(1000)),
  }).annotate({ identifier: "CaseStudiesAlternative" }),
);

export type CaseStudiesAlternative = typeof CaseStudiesAlternative.Type;

export const ListChangeSetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ChangeSetSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(ChangeSetSummaryListItem)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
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
    Struct({
      EntityDetails: optionalKey(optionalRestJsonMember(EntityDetails)),
      Errors: optionalKey(optionalRestJsonMember(Errors)),
    }),
  );

export type BatchDescribeEntitiesResponseContent =
  typeof BatchDescribeEntitiesResponseContent.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    ValidationExceptionFieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const StartChangeSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    ChangeSet: Schema_Array(Change).check(isMinLength(1), isMaxLength(20)),
    ChangeSetName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(100),
          schemaPattern_10,
        ),
      ),
    ),
    ClientRequestToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_15,
        ),
      ),
    ),
    ChangeSetTags: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(isMinLength(1), isMaxLength(200)),
      ),
    ),
    Intent: optionalKey(optionalRestJsonMember(Intent)),
  }),
);

export type StartChangeSetRequest = typeof StartChangeSetRequest.Type;

export const DescribeChangeSetResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ChangeSetId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      ChangeSetArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      ChangeSetName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_10,
          ),
        ),
      ),
      Intent: optionalKey(optionalRestJsonMember(Intent)),
      StartTime: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      EndTime: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      Status: optionalKey(optionalRestJsonMember(ChangeStatus)),
      FailureCode: optionalKey(optionalRestJsonMember(FailureCode)),
      FailureDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
      ChangeSet: optionalKey(
        optionalRestJsonMember(Schema_Array(ChangeSummary)),
      ),
    }),
  );

export type DescribeChangeSetResponseContent =
  typeof DescribeChangeSetResponseContent.Type;

export const ListAssessmentsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    FrameworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_12,
        ),
      ),
    ),
    AssessmentTargetFilter: optionalKey(
      optionalRestJsonMember(AssessmentTargetFilter),
    ),
    FrameworkFilters: optionalKey(optionalRestJsonMember(FrameworkFilters)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type ListAssessmentsRequest = typeof ListAssessmentsRequest.Type;

export const ListChangeSetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    FilterList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Filter).check(isMinLength(1), isMaxLength(8)),
      ),
    ),
    Sort: optionalKey(optionalRestJsonMember(Sort)),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type ListChangeSetsRequest = typeof ListChangeSetsRequest.Type;

export const FrameworkSummary = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        AMISecuritySummary: AMISecuritySummary,
      }).annotate({ title: "AMISecuritySummary" }),
      Struct({
        ContainerSecuritySummary: ContainerSecuritySummary,
      }).annotate({ title: "ContainerSecuritySummary" }),
      Struct({
        ListingQualitySummary: ListingQualitySummary,
      }).annotate({ title: "ListingQualitySummary" }),
      Struct({
        ListingRecommendationsSummary: ListingRecommendationsSummary,
      }).annotate({ title: "ListingRecommendationsSummary" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FrameworkSummary" }),
);

export type FrameworkSummary = typeof FrameworkSummary.Type;

export const EntityTypeSort = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        DataProductSort: DataProductSort,
      }).annotate({ title: "DataProductSort" }),
      Struct({
        SaaSProductSort: SaaSProductSort,
      }).annotate({ title: "SaaSProductSort" }),
      Struct({
        AmiProductSort: AmiProductSort,
      }).annotate({ title: "AmiProductSort" }),
      Struct({
        OfferSort: OfferSort,
      }).annotate({ title: "OfferSort" }),
      Struct({
        PrincipalOfferSort: PrincipalOfferSort,
      }).annotate({ title: "PrincipalOfferSort" }),
      Struct({
        ContainerProductSort: ContainerProductSort,
      }).annotate({ title: "ContainerProductSort" }),
      Struct({
        ResaleAuthorizationSort: ResaleAuthorizationSort,
      }).annotate({ title: "ResaleAuthorizationSort" }),
      Struct({
        MachineLearningProductSort: MachineLearningProductSort,
      }).annotate({ title: "MachineLearningProductSort" }),
      Struct({
        OfferSetSort: OfferSetSort,
      }).annotate({ title: "OfferSetSort" }),
      Struct({
        ExpressPrivateOfferConfigurationSort:
          ExpressPrivateOfferConfigurationSort,
      }).annotate({ title: "ExpressPrivateOfferConfigurationSort" }),
      Struct({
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
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_21,
        ),
      ),
    ),
    EntityType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_11,
        ),
      ),
    ),
    EntityId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    EntityArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    LastModifiedDate: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    Visibility: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_11,
        ),
      ),
    ),
    AmiProductSummary: optionalKey(optionalRestJsonMember(AmiProductSummary)),
    ContainerProductSummary: optionalKey(
      optionalRestJsonMember(ContainerProductSummary),
    ),
    DataProductSummary: optionalKey(optionalRestJsonMember(DataProductSummary)),
    SaaSProductSummary: optionalKey(optionalRestJsonMember(SaaSProductSummary)),
    OfferSummary: optionalKey(optionalRestJsonMember(OfferSummary)),
    PrincipalOfferSummary: optionalKey(
      optionalRestJsonMember(PrincipalOfferSummary),
    ),
    ResaleAuthorizationSummary: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationSummary),
    ),
    MachineLearningProductSummary: optionalKey(
      optionalRestJsonMember(MachineLearningProductSummary),
    ),
    OfferSetSummary: optionalKey(optionalRestJsonMember(OfferSetSummary)),
    ExpressPrivateOfferConfigurationSummary: optionalKey(
      optionalRestJsonMember(ExpressPrivateOfferConfigurationSummary),
    ),
    SubsidiaryAuthorizationSummary: optionalKey(
      optionalRestJsonMember(SubsidiaryAuthorizationSummary),
    ),
  }).annotate({ identifier: "EntitySummary" }),
);

export type EntitySummary = typeof EntitySummary.Type;

export const ExpressPrivateOfferConfigurationFilters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EntityId: optionalKey(
        optionalRestJsonMember(ExpressPrivateOfferConfigurationEntityIdFilter),
      ),
      ProductId: optionalKey(
        optionalRestJsonMember(ExpressPrivateOfferConfigurationProductIdFilter),
      ),
      State: optionalKey(
        optionalRestJsonMember(ExpressPrivateOfferConfigurationStateFilter),
      ),
    }).annotate({ identifier: "ExpressPrivateOfferConfigurationFilters" }),
  );

export type ExpressPrivateOfferConfigurationFilters =
  typeof ExpressPrivateOfferConfigurationFilters.Type;

export const DataProductFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EntityId: optionalKey(optionalRestJsonMember(DataProductEntityIdFilter)),
    ProductTitle: optionalKey(optionalRestJsonMember(DataProductTitleFilter)),
    Visibility: optionalKey(
      optionalRestJsonMember(DataProductVisibilityFilter),
    ),
    LastModifiedDate: optionalKey(
      optionalRestJsonMember(DataProductLastModifiedDateFilter),
    ),
  }).annotate({ identifier: "DataProductFilters" }),
);

export type DataProductFilters = typeof DataProductFilters.Type;

export const SaaSProductFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EntityId: optionalKey(optionalRestJsonMember(SaaSProductEntityIdFilter)),
    ProductTitle: optionalKey(optionalRestJsonMember(SaaSProductTitleFilter)),
    Visibility: optionalKey(
      optionalRestJsonMember(SaaSProductVisibilityFilter),
    ),
    LastModifiedDate: optionalKey(
      optionalRestJsonMember(SaaSProductLastModifiedDateFilter),
    ),
  }).annotate({ identifier: "SaaSProductFilters" }),
);

export type SaaSProductFilters = typeof SaaSProductFilters.Type;

export const AmiProductFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EntityId: optionalKey(optionalRestJsonMember(AmiProductEntityIdFilter)),
    LastModifiedDate: optionalKey(
      optionalRestJsonMember(AmiProductLastModifiedDateFilter),
    ),
    ProductTitle: optionalKey(optionalRestJsonMember(AmiProductTitleFilter)),
    Visibility: optionalKey(optionalRestJsonMember(AmiProductVisibilityFilter)),
  }).annotate({ identifier: "AmiProductFilters" }),
);

export type AmiProductFilters = typeof AmiProductFilters.Type;

export const OfferFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EntityId: optionalKey(optionalRestJsonMember(OfferEntityIdFilter)),
    Name: optionalKey(optionalRestJsonMember(OfferNameFilter)),
    ProductId: optionalKey(optionalRestJsonMember(OfferProductIdFilter)),
    ResaleAuthorizationId: optionalKey(
      optionalRestJsonMember(OfferResaleAuthorizationIdFilter),
    ),
    SubsidiaryAuthorizationId: optionalKey(
      optionalRestJsonMember(OfferSubsidiaryAuthorizationIdFilter),
    ),
    ReleaseDate: optionalKey(optionalRestJsonMember(OfferReleaseDateFilter)),
    AvailabilityEndDate: optionalKey(
      optionalRestJsonMember(OfferAvailabilityEndDateFilter),
    ),
    BuyerAccounts: optionalKey(
      optionalRestJsonMember(OfferBuyerAccountsFilter),
    ),
    State: optionalKey(optionalRestJsonMember(OfferStateFilter)),
    Targeting: optionalKey(optionalRestJsonMember(OfferTargetingFilter)),
    LastModifiedDate: optionalKey(
      optionalRestJsonMember(OfferLastModifiedDateFilter),
    ),
    OfferSetId: optionalKey(optionalRestJsonMember(OfferSetIdFilter)),
    TargetAgreementId: optionalKey(
      optionalRestJsonMember(OfferTargetAgreementIdFilter),
    ),
    TargetAgreementIntent: optionalKey(
      optionalRestJsonMember(OfferTargetAgreementIntentFilter),
    ),
    CreatedBySource: optionalKey(
      optionalRestJsonMember(OfferCreatedBySourceFilter),
    ),
  }).annotate({ identifier: "OfferFilters" }),
);

export type OfferFilters = typeof OfferFilters.Type;

export const PrincipalOfferFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EntityId: optionalKey(optionalRestJsonMember(PrincipalOfferEntityIdFilter)),
    Name: optionalKey(optionalRestJsonMember(PrincipalOfferNameFilter)),
    ReleaseDate: optionalKey(
      optionalRestJsonMember(PrincipalOfferReleaseDateFilter),
    ),
    AvailabilityEndDate: optionalKey(
      optionalRestJsonMember(PrincipalOfferAvailabilityEndDateFilter),
    ),
    BuyerAccounts: optionalKey(
      optionalRestJsonMember(PrincipalOfferBuyerAccountsFilter),
    ),
    State: optionalKey(optionalRestJsonMember(PrincipalOfferStateFilter)),
    LastModifiedDate: optionalKey(
      optionalRestJsonMember(PrincipalOfferLastModifiedDateFilter),
    ),
    TargetAgreementId: optionalKey(
      optionalRestJsonMember(PrincipalOfferTargetAgreementIdFilter),
    ),
    TargetAgreementIntent: optionalKey(
      optionalRestJsonMember(PrincipalOfferTargetAgreementIntentFilter),
    ),
    AcceptanceStrategy: optionalKey(
      optionalRestJsonMember(PrincipalOfferAcceptanceStrategyFilter),
    ),
  }).annotate({ identifier: "PrincipalOfferFilters" }),
);

export type PrincipalOfferFilters = typeof PrincipalOfferFilters.Type;

export const ContainerProductFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EntityId: optionalKey(
      optionalRestJsonMember(ContainerProductEntityIdFilter),
    ),
    LastModifiedDate: optionalKey(
      optionalRestJsonMember(ContainerProductLastModifiedDateFilter),
    ),
    ProductTitle: optionalKey(
      optionalRestJsonMember(ContainerProductTitleFilter),
    ),
    Visibility: optionalKey(
      optionalRestJsonMember(ContainerProductVisibilityFilter),
    ),
  }).annotate({ identifier: "ContainerProductFilters" }),
);

export type ContainerProductFilters = typeof ContainerProductFilters.Type;

export const ResaleAuthorizationFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EntityId: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationEntityIdFilter),
    ),
    Name: optionalKey(optionalRestJsonMember(ResaleAuthorizationNameFilter)),
    ProductId: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationProductIdFilter),
    ),
    CreatedDate: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationCreatedDateFilter),
    ),
    AvailabilityEndDate: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationAvailabilityEndDateFilter),
    ),
    ManufacturerAccountId: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationManufacturerAccountIdFilter),
    ),
    ProductName: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationProductNameFilter),
    ),
    ManufacturerLegalName: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationManufacturerLegalNameFilter),
    ),
    ResellerAccountID: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationResellerAccountIDFilter),
    ),
    ResellerLegalName: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationResellerLegalNameFilter),
    ),
    Status: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationStatusFilter),
    ),
    OfferExtendedStatus: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationOfferExtendedStatusFilter),
    ),
    LastModifiedDate: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationLastModifiedDateFilter),
    ),
    ResellerRole: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationResellerRoleFilter),
    ),
    SourceAuthorization: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationSourceAuthorizationFilter),
    ),
    IssuerAccountId: optionalKey(
      optionalRestJsonMember(ResaleAuthorizationIssuerAccountIdFilter),
    ),
  }).annotate({ identifier: "ResaleAuthorizationFilters" }),
);

export type ResaleAuthorizationFilters = typeof ResaleAuthorizationFilters.Type;

export const MachineLearningProductFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EntityId: optionalKey(
        optionalRestJsonMember(MachineLearningProductEntityIdFilter),
      ),
      LastModifiedDate: optionalKey(
        optionalRestJsonMember(MachineLearningProductLastModifiedDateFilter),
      ),
      ProductTitle: optionalKey(
        optionalRestJsonMember(MachineLearningProductTitleFilter),
      ),
      Visibility: optionalKey(
        optionalRestJsonMember(MachineLearningProductVisibilityFilter),
      ),
    }).annotate({ identifier: "MachineLearningProductFilters" }),
);

export type MachineLearningProductFilters =
  typeof MachineLearningProductFilters.Type;

export const OfferSetFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EntityId: optionalKey(optionalRestJsonMember(OfferSetEntityIdFilter)),
    Name: optionalKey(optionalRestJsonMember(OfferSetNameFilter)),
    State: optionalKey(optionalRestJsonMember(OfferSetStateFilter)),
    ReleaseDate: optionalKey(optionalRestJsonMember(OfferSetReleaseDateFilter)),
    AssociatedOfferIds: optionalKey(
      optionalRestJsonMember(OfferSetAssociatedOfferIdsFilter),
    ),
    SolutionId: optionalKey(optionalRestJsonMember(OfferSetSolutionIdFilter)),
    LastModifiedDate: optionalKey(
      optionalRestJsonMember(OfferSetLastModifiedDateFilter),
    ),
  }).annotate({ identifier: "OfferSetFilters" }),
);

export type OfferSetFilters = typeof OfferSetFilters.Type;

export const SubsidiaryAuthorizationFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EntityId: optionalKey(
        optionalRestJsonMember(SubsidiaryAuthorizationEntityIdFilter),
      ),
      Status: optionalKey(
        optionalRestJsonMember(SubsidiaryAuthorizationStatusFilter),
      ),
      ResourceId: optionalKey(
        optionalRestJsonMember(SubsidiaryAuthorizationResourceIdFilter),
      ),
      ResourceName: optionalKey(
        optionalRestJsonMember(SubsidiaryAuthorizationResourceNameFilter),
      ),
      Name: optionalKey(
        optionalRestJsonMember(SubsidiaryAuthorizationNameFilter),
      ),
      SubsidiaryAccountId: optionalKey(
        optionalRestJsonMember(
          SubsidiaryAuthorizationSubsidiaryAccountIdFilter,
        ),
      ),
      CreatedDate: optionalKey(
        optionalRestJsonMember(SubsidiaryAuthorizationCreatedDateFilter),
      ),
      LastModifiedDate: optionalKey(
        optionalRestJsonMember(SubsidiaryAuthorizationLastModifiedDateFilter),
      ),
    }).annotate({ identifier: "SubsidiaryAuthorizationFilters" }),
);

export type SubsidiaryAuthorizationFilters =
  typeof SubsidiaryAuthorizationFilters.Type;

export const FeatureRecommendations = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Recommendations: Schema_Array(FeatureRecommendation).check(
      isMinLength(0),
      isMaxLength(5),
    ),
  }).annotate({ identifier: "FeatureRecommendations" }),
);

export type FeatureRecommendations = typeof FeatureRecommendations.Type;

export const ContentAlternatives = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        Text: Schema_Array(TextAlternative).check(
          isMinLength(0),
          isMaxLength(3),
        ),
      }).annotate({ title: "Text" }),
      Struct({
        TextList: Schema_Array(TextListAlternative).check(
          isMinLength(0),
          isMaxLength(3),
        ),
      }).annotate({ title: "TextList" }),
      Struct({
        AdditionalResources: Schema_Array(AdditionalResourcesAlternative).check(
          isMinLength(0),
          isMaxLength(3),
        ),
      }).annotate({ title: "AdditionalResources" }),
      Struct({
        UseCases: Schema_Array(UseCasesAlternative).check(
          isMinLength(0),
          isMaxLength(3),
        ),
      }).annotate({ title: "UseCases" }),
      Struct({
        CaseStudies: Schema_Array(CaseStudiesAlternative).check(
          isMinLength(0),
          isMaxLength(3),
        ),
      }).annotate({ title: "CaseStudies" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ContentAlternatives" }),
);

export type ContentAlternatives = typeof ContentAlternatives.Type;

export const AssessmentSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AssessmentArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    AssessmentId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    FrameworkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_8,
        ),
      ),
    ),
    AssessmentTargetSummary: optionalKey(
      optionalRestJsonMember(AssessmentTargetSummary),
    ),
    FrameworkSummary: optionalKey(optionalRestJsonMember(FrameworkSummary)),
    AssessmentResult: optionalKey(optionalRestJsonMember(AssessmentResult)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
    ExpiresAt: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern_9,
        ),
      ),
    ),
  }).annotate({ identifier: "AssessmentSummary" }),
);

export type AssessmentSummary = typeof AssessmentSummary.Type;

export const ListEntitiesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EntitySummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(EntitySummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListEntitiesResponseContent =
  typeof ListEntitiesResponseContent.Type;

export const EntityTypeFilters = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        DataProductFilters: DataProductFilters,
      }).annotate({ title: "DataProductFilters" }),
      Struct({
        SaaSProductFilters: SaaSProductFilters,
      }).annotate({ title: "SaaSProductFilters" }),
      Struct({
        AmiProductFilters: AmiProductFilters,
      }).annotate({ title: "AmiProductFilters" }),
      Struct({
        OfferFilters: OfferFilters,
      }).annotate({ title: "OfferFilters" }),
      Struct({
        PrincipalOfferFilters: PrincipalOfferFilters,
      }).annotate({ title: "PrincipalOfferFilters" }),
      Struct({
        ContainerProductFilters: ContainerProductFilters,
      }).annotate({ title: "ContainerProductFilters" }),
      Struct({
        ResaleAuthorizationFilters: ResaleAuthorizationFilters,
      }).annotate({ title: "ResaleAuthorizationFilters" }),
      Struct({
        MachineLearningProductFilters: MachineLearningProductFilters,
      }).annotate({ title: "MachineLearningProductFilters" }),
      Struct({
        OfferSetFilters: OfferSetFilters,
      }).annotate({ title: "OfferSetFilters" }),
      Struct({
        ExpressPrivateOfferConfigurationFilters:
          ExpressPrivateOfferConfigurationFilters,
      }).annotate({ title: "ExpressPrivateOfferConfigurationFilters" }),
      Struct({
        SubsidiaryAuthorizationFilters: SubsidiaryAuthorizationFilters,
      }).annotate({ title: "SubsidiaryAuthorizationFilters" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EntityTypeFilters" }),
);

export type EntityTypeFilters = typeof EntityTypeFilters.Type;

export const ContentRecommendation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: ContentRecommendationStatus,
    Alternatives: ContentAlternatives,
    FollowUpQuestions: Schema_Array(FollowUpQuestion).check(
      isMinLength(0),
      isMaxLength(25),
    ),
    Findings: Schema_Array(ListingFinding).check(
      isMinLength(0),
      isMaxLength(30),
    ),
  }).annotate({ identifier: "ContentRecommendation" }),
);

export type ContentRecommendation = typeof ContentRecommendation.Type;

export const ListAssessmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AssessmentSummaryList: optionalKey(
        optionalRestJsonMember(Schema_Array(AssessmentSummary)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type ListAssessmentsResponseContent =
  typeof ListAssessmentsResponseContent.Type;

export const ListEntitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    EntityType: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_11,
    ),
    FilterList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Filter).check(isMinLength(1), isMaxLength(8)),
      ),
    ),
    Sort: optionalKey(optionalRestJsonMember(Sort)),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_7,
        ),
      ),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(50).annotate({
            expected: "a value less than or equal to 50",
          }),
        ),
      ),
    ),
    OwnershipType: optionalKey(optionalRestJsonMember(OwnershipType)),
    EntityTypeFilters: optionalKey(optionalRestJsonMember(EntityTypeFilters)),
    EntityTypeSort: optionalKey(optionalRestJsonMember(EntityTypeSort)),
  }),
);

export type ListEntitiesRequest = typeof ListEntitiesRequest.Type;

export const ProductContentRecommendations = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ProductTitle: optionalKey(optionalRestJsonMember(ContentRecommendation)),
      ShortDescription: optionalKey(
        optionalRestJsonMember(ContentRecommendation),
      ),
      LongDescription: optionalKey(
        optionalRestJsonMember(ContentRecommendation),
      ),
      SupportDescription: optionalKey(
        optionalRestJsonMember(ContentRecommendation),
      ),
      Highlights: optionalKey(optionalRestJsonMember(ContentRecommendation)),
      SearchKeywords: optionalKey(
        optionalRestJsonMember(ContentRecommendation),
      ),
      Categories: optionalKey(optionalRestJsonMember(ContentRecommendation)),
      AdditionalResources: optionalKey(
        optionalRestJsonMember(ContentRecommendation),
      ),
      Citations: Schema_Array(RecommendationCitation).check(
        isMinLength(0),
        isMaxLength(5),
      ),
    }).annotate({ identifier: "ProductContentRecommendations" }),
);

export type ProductContentRecommendations =
  typeof ProductContentRecommendations.Type;

export const SolutionContentRecommendations = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Title: optionalKey(optionalRestJsonMember(ContentRecommendation)),
      ShortDescription: optionalKey(
        optionalRestJsonMember(ContentRecommendation),
      ),
      LongDescription: optionalKey(
        optionalRestJsonMember(ContentRecommendation),
      ),
      IntegrationDetails: optionalKey(
        optionalRestJsonMember(ContentRecommendation),
      ),
      AdditionalResources: optionalKey(
        optionalRestJsonMember(ContentRecommendation),
      ),
      UseCases: optionalKey(optionalRestJsonMember(ContentRecommendation)),
      CaseStudies: optionalKey(optionalRestJsonMember(ContentRecommendation)),
      Citations: Schema_Array(RecommendationCitation).check(
        isMinLength(0),
        isMaxLength(5),
      ),
    }).annotate({ identifier: "SolutionContentRecommendations" }),
);

export type SolutionContentRecommendations =
  typeof SolutionContentRecommendations.Type;

export const ListingRecommendations = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        ProductContentRecommendations: ProductContentRecommendations,
      }).annotate({ title: "ProductContentRecommendations" }),
      Struct({
        SolutionContentRecommendations: SolutionContentRecommendations,
      }).annotate({ title: "SolutionContentRecommendations" }),
      Struct({
        FeatureRecommendations: FeatureRecommendations,
      }).annotate({ title: "FeatureRecommendations" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ListingRecommendations" }),
);

export type ListingRecommendations = typeof ListingRecommendations.Type;

export const ControlSummary = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        ListingRecommendations: ListingRecommendations,
      }).annotate({ title: "ListingRecommendations" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ControlSummary" }),
);

export type ControlSummary = typeof ControlSummary.Type;

export const ControlAssessment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ControlId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_3,
        ),
      ),
    ),
    ControlAssessmentResult: optionalKey(
      optionalRestJsonMember(ControlAssessmentResult),
    ),
    VerificationSource: optionalKey(optionalRestJsonMember(VerificationSource)),
    Errors: optionalKey(optionalRestJsonMember(Schema_Array(ControlError))),
    ControlSummary: optionalKey(optionalRestJsonMember(ControlSummary)),
  }).annotate({ identifier: "ControlAssessment" }),
);

export type ControlAssessment = typeof ControlAssessment.Type;

export const DescribeAssessmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AssessmentArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(2048),
            schemaPattern_4,
          ),
        ),
      ),
      AssessmentId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      FrameworkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_8,
          ),
        ),
      ),
      AssessmentTargetSummary: optionalKey(
        optionalRestJsonMember(AssessmentTargetSummary),
      ),
      FrameworkSummary: optionalKey(optionalRestJsonMember(FrameworkSummary)),
      AssessmentResult: optionalKey(optionalRestJsonMember(AssessmentResult)),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      ExpiresAt: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_9,
          ),
        ),
      ),
      ControlAssessments: optionalKey(
        optionalRestJsonMember(Schema_Array(ControlAssessment)),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(4096),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type DescribeAssessmentResponseContent =
  typeof DescribeAssessmentResponseContent.Type;
