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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:feature-group\\/)?([a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63})$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9]([-_]*[a-zA-Z0-9]){0,63}$", "u"),
  ),
);

export const AccessForbidden = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type AccessForbidden = typeof AccessForbidden.Type;

export const InternalFailure = AccessForbidden;

export type InternalFailure = typeof InternalFailure.Type;

export const ServiceUnavailable = AccessForbidden;

export type ServiceUnavailable = typeof ServiceUnavailable.Type;

export const ValidationError = AccessForbidden;

export type ValidationError = typeof ValidationError.Type;

export const ResourceNotFound = AccessForbidden;

export type ResourceNotFound = typeof ResourceNotFound.Type;

export const ListRecordsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeatureGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
      schemaPattern,
    ),
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    ),
    IncludeSoftDeletedRecords: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type ListRecordsRequest = typeof ListRecordsRequest.Type;

export const ListRecordsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RecordIdentifiers: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(358400),
        schemaPattern_2,
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(8192),
        ),
      ),
    ),
  }),
);

export type ListRecordsResponseContent = typeof ListRecordsResponseContent.Type;

export const ConflictException = AccessForbidden;

export type ConflictException = typeof ConflictException.Type;

export const BatchGetRecordIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeatureGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
      schemaPattern,
    ),
    RecordIdentifiersValueAsString: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(358400),
        schemaPattern_2,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    FeatureNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ).check(Schema_isMinLength(1)),
      ),
    ),
  }).annotate({ identifier: "BatchGetRecordIdentifier" }),
);

export type BatchGetRecordIdentifier = typeof BatchGetRecordIdentifier.Type;

export const ExpirationTimeResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExpirationTimeResponse" }),
);

export type ExpirationTimeResponse = typeof ExpirationTimeResponse.Type;

export const BatchGetRecordError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeatureGroupName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(358400),
      schemaPattern_2,
    ),
    RecordIdentifierValueAsString: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(358400),
      schemaPattern_2,
    ),
    ErrorCode: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(358400),
      schemaPattern_2,
    ),
    ErrorMessage: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "BatchGetRecordError" }),
);

export type BatchGetRecordError = typeof BatchGetRecordError.Type;

export const TargetStore = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetStore" }),
);

export type TargetStore = typeof TargetStore.Type;

export const DeletionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeletionMode" }),
);

export type DeletionMode = typeof DeletionMode.Type;

export const FeatureValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeatureName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    ValueAsString: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(358400),
          schemaPattern_2,
        ),
      ),
    ),
    ValueAsStringList: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(358400),
            schemaPattern_2,
          ),
        ).check(Schema_isMinLength(0), Schema_isMaxLength(358400)),
      ),
    ),
  }).annotate({ identifier: "FeatureValue" }),
);

export type FeatureValue = typeof FeatureValue.Type;

export const TtlDurationUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TtlDurationUnit" }),
);

export type TtlDurationUnit = typeof TtlDurationUnit.Type;

export const BatchGetRecordRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifiers: Schema_Array(BatchGetRecordIdentifier).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
    ExpirationTimeResponse: Schema_optionalKey(
      optionalRestJsonMember(ExpirationTimeResponse),
    ),
  }),
);

export type BatchGetRecordRequest = typeof BatchGetRecordRequest.Type;

export const GetRecordRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeatureGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
      schemaPattern,
    ),
    RecordIdentifierValueAsString: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(358400),
      schemaPattern_2,
    ),
    FeatureNames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ).check(Schema_isMinLength(1)),
      ),
    ),
    ExpirationTimeResponse: Schema_optionalKey(
      optionalRestJsonMember(ExpirationTimeResponse),
    ),
  }),
);

export type GetRecordRequest = typeof GetRecordRequest.Type;

export const DeleteRecordRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeatureGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
      schemaPattern,
    ),
    RecordIdentifierValueAsString: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(358400),
      schemaPattern_2,
    ),
    EventTime: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(358400),
      schemaPattern_2,
    ),
    TargetStores: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TargetStore).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    DeletionMode: Schema_optionalKey(optionalRestJsonMember(DeletionMode)),
  }),
);

export type DeleteRecordRequest = typeof DeleteRecordRequest.Type;

export const GetRecordResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Record: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(FeatureValue).check(Schema_isMinLength(1)),
      ),
    ),
    ExpiresAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetRecordResponseContent = typeof GetRecordResponseContent.Type;

export const BatchGetRecordResultDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeatureGroupName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(358400),
      schemaPattern_2,
    ),
    RecordIdentifierValueAsString: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(358400),
      schemaPattern_2,
    ),
    Record: Schema_Array(FeatureValue).check(Schema_isMinLength(1)),
    ExpiresAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BatchGetRecordResultDetail" }),
);

export type BatchGetRecordResultDetail = typeof BatchGetRecordResultDetail.Type;

export const TtlDuration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Unit: TtlDurationUnit,
    Value: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "TtlDuration" }),
);

export type TtlDuration = typeof TtlDuration.Type;

export const BatchGetRecordResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Records: Schema_Array(BatchGetRecordResultDetail).check(
        Schema_isMinLength(0),
      ),
      Errors: Schema_Array(BatchGetRecordError).check(Schema_isMinLength(0)),
      UnprocessedIdentifiers: Schema_Array(BatchGetRecordIdentifier).check(
        Schema_isMinLength(0),
      ),
    }),
);

export type BatchGetRecordResponseContent =
  typeof BatchGetRecordResponseContent.Type;

export const PutRecordRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeatureGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
      schemaPattern,
    ),
    Record: Schema_Array(FeatureValue).check(Schema_isMinLength(1)),
    TargetStores: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TargetStore).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    TtlDuration: Schema_optionalKey(optionalRestJsonMember(TtlDuration)),
  }),
);

export type PutRecordRequest = typeof PutRecordRequest.Type;

export const UpdateRecordRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeatureGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
      schemaPattern,
    ),
    RecordIdentifierValueAsString: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(358400),
      schemaPattern_2,
    ),
    Features: Schema_Array(FeatureValue).check(Schema_isMinLength(1)),
    TargetStores: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TargetStore).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    TtlDuration: Schema_optionalKey(optionalRestJsonMember(TtlDuration)),
  }),
);

export type UpdateRecordRequest = typeof UpdateRecordRequest.Type;

export const BatchWriteRecordEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FeatureGroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(150),
      schemaPattern,
    ),
    Record: Schema_Array(FeatureValue).check(Schema_isMinLength(1)),
    TargetStores: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TargetStore).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(2),
        ),
      ),
    ),
    TtlDuration: Schema_optionalKey(optionalRestJsonMember(TtlDuration)),
  }).annotate({ identifier: "BatchWriteRecordEntry" }),
);

export type BatchWriteRecordEntry = typeof BatchWriteRecordEntry.Type;

export const BatchWriteRecordRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entries: Schema_Array(BatchWriteRecordEntry).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
    TtlDuration: Schema_optionalKey(optionalRestJsonMember(TtlDuration)),
  }),
);

export type BatchWriteRecordRequest = typeof BatchWriteRecordRequest.Type;

export const BatchWriteRecordError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entry: BatchWriteRecordEntry,
    ErrorCode: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(358400),
      schemaPattern_2,
    ),
    ErrorMessage: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "BatchWriteRecordError" }),
);

export type BatchWriteRecordError = typeof BatchWriteRecordError.Type;

export const BatchWriteRecordResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Errors: Schema_Array(BatchWriteRecordError).check(Schema_isMinLength(0)),
      UnprocessedEntries: Schema_Array(BatchWriteRecordEntry).check(
        Schema_isMinLength(0),
      ),
    }),
);

export type BatchWriteRecordResponseContent =
  typeof BatchWriteRecordResponseContent.Type;
