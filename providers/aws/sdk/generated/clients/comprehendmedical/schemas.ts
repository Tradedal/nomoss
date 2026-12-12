// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isInt as Schema_isInt,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Literal as Schema_Literal,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-%@]*)$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-[^:]+)?:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-z\\.\\-_]*(?!\\.)$", "u")),
);

export const JobId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(32),
    schemaPattern.annotate({ identifier: "JobId" }),
  ),
);

export type JobId = typeof JobId.Type;

export const String1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(Schema_isMinLength(1).annotate({ identifier: "String" })),
);

export type String1 = typeof String1.Type;

export const BoundedLengthString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(20000).annotate({
      identifier: "BoundedLengthString",
    }),
  ),
);

export type BoundedLengthString = typeof BoundedLengthString.Type;

export const OntologyLinkingBoundedLengthString =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10000).annotate({
        identifier: "OntologyLinkingBoundedLengthString",
      }),
    ),
  );

export type OntologyLinkingBoundedLengthString =
  typeof OntologyLinkingBoundedLengthString.Type;

export const Characters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OriginalTextCharacters: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
  }).annotate({ identifier: "Characters" }),
);

export type Characters = typeof Characters.Type;

export const IamRoleArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern_2.annotate({ identifier: "IamRoleArn" }),
  ),
);

export type IamRoleArn = typeof IamRoleArn.Type;

export const JobName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(256),
    schemaPattern.annotate({ identifier: "JobName" }),
  ),
);

export type JobName = typeof JobName.Type;

export const ClientRequestTokenString = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64),
    schemaPattern_3.annotate({ identifier: "ClientRequestTokenString" }),
  ),
);

export type ClientRequestTokenString = typeof ClientRequestTokenString.Type;

export const KMSKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(2048),
    schemaPattern_4.annotate({ identifier: "KMSKey" }),
  ),
);

export type KMSKey = typeof KMSKey.Type;

export const LanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("en").annotate({ identifier: "LanguageCode" }),
);

export type LanguageCode = typeof LanguageCode.Type;

export const JobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SUBMITTED"),
    Schema_Literal("IN_PROGRESS"),
    Schema_Literal("COMPLETED"),
    Schema_Literal("PARTIAL_SUCCESS"),
    Schema_Literal("FAILED"),
    Schema_Literal("STOP_REQUESTED"),
    Schema_Literal("STOPPED"),
  ]).annotate({ identifier: "JobStatus" }),
);

export type JobStatus = typeof JobStatus.Type;

export const ManifestFilePath = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(4096).annotate({ identifier: "ManifestFilePath" }),
  ),
);

export type ManifestFilePath = typeof ManifestFilePath.Type;

export const EntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MEDICATION"),
    Schema_Literal("MEDICAL_CONDITION"),
    Schema_Literal("PROTECTED_HEALTH_INFORMATION"),
    Schema_Literal("TEST_TREATMENT_PROCEDURE"),
    Schema_Literal("ANATOMY"),
    Schema_Literal("TIME_EXPRESSION"),
    Schema_Literal("BEHAVIORAL_ENVIRONMENTAL_SOCIAL"),
  ]).annotate({ identifier: "EntityType" }),
);

export type EntityType = typeof EntityType.Type;

export const EntitySubType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NAME"),
    Schema_Literal("DX_NAME"),
    Schema_Literal("DOSAGE"),
    Schema_Literal("ROUTE_OR_MODE"),
    Schema_Literal("FORM"),
    Schema_Literal("FREQUENCY"),
    Schema_Literal("DURATION"),
    Schema_Literal("GENERIC_NAME"),
    Schema_Literal("BRAND_NAME"),
    Schema_Literal("STRENGTH"),
    Schema_Literal("RATE"),
    Schema_Literal("ACUITY"),
    Schema_Literal("TEST_NAME"),
    Schema_Literal("TEST_VALUE"),
    Schema_Literal("TEST_UNITS"),
    Schema_Literal("TEST_UNIT"),
    Schema_Literal("PROCEDURE_NAME"),
    Schema_Literal("TREATMENT_NAME"),
    Schema_Literal("DATE"),
    Schema_Literal("AGE"),
    Schema_Literal("CONTACT_POINT"),
    Schema_Literal("PHONE_OR_FAX"),
    Schema_Literal("EMAIL"),
    Schema_Literal("IDENTIFIER"),
    Schema_Literal("ID"),
    Schema_Literal("URL"),
    Schema_Literal("ADDRESS"),
    Schema_Literal("PROFESSION"),
    Schema_Literal("SYSTEM_ORGAN_SITE"),
    Schema_Literal("DIRECTION"),
    Schema_Literal("QUALITY"),
    Schema_Literal("QUANTITY"),
    Schema_Literal("TIME_EXPRESSION"),
    Schema_Literal("TIME_TO_MEDICATION_NAME"),
    Schema_Literal("TIME_TO_DX_NAME"),
    Schema_Literal("TIME_TO_TEST_NAME"),
    Schema_Literal("TIME_TO_PROCEDURE_NAME"),
    Schema_Literal("TIME_TO_TREATMENT_NAME"),
    Schema_Literal("AMOUNT"),
    Schema_Literal("GENDER"),
    Schema_Literal("RACE_ETHNICITY"),
    Schema_Literal("ALLERGIES"),
    Schema_Literal("TOBACCO_USE"),
    Schema_Literal("ALCOHOL_CONSUMPTION"),
    Schema_Literal("REC_DRUG_USE"),
  ]).annotate({ identifier: "EntitySubType" }),
);

export type EntitySubType = typeof EntitySubType.Type;

export const ICD10CMEntityCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("MEDICAL_CONDITION").annotate({
    identifier: "ICD10CMEntityCategory",
  }),
);

export type ICD10CMEntityCategory = typeof ICD10CMEntityCategory.Type;

export const ICD10CMEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DX_NAME"),
    Schema_Literal("TIME_EXPRESSION"),
  ]).annotate({ identifier: "ICD10CMEntityType" }),
);

export type ICD10CMEntityType = typeof ICD10CMEntityType.Type;

export const RxNormEntityCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("MEDICATION").annotate({ identifier: "RxNormEntityCategory" }),
);

export type RxNormEntityCategory = typeof RxNormEntityCategory.Type;

export const RxNormEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("BRAND_NAME"),
    Schema_Literal("GENERIC_NAME"),
  ]).annotate({ identifier: "RxNormEntityType" }),
);

export type RxNormEntityType = typeof RxNormEntityType.Type;

export const SNOMEDCTEntityCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("MEDICAL_CONDITION"),
    Schema_Literal("ANATOMY"),
    Schema_Literal("TEST_TREATMENT_PROCEDURE"),
  ]).annotate({ identifier: "SNOMEDCTEntityCategory" }),
);

export type SNOMEDCTEntityCategory = typeof SNOMEDCTEntityCategory.Type;

export const SNOMEDCTEntityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DX_NAME"),
    Schema_Literal("TEST_NAME"),
    Schema_Literal("PROCEDURE_NAME"),
    Schema_Literal("TREATMENT_NAME"),
  ]).annotate({ identifier: "SNOMEDCTEntityType" }),
);

export type SNOMEDCTEntityType = typeof SNOMEDCTEntityType.Type;

export const S3Bucket = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(3),
    Schema_isMaxCodePoints(63),
    schemaPattern_5.annotate({ identifier: "S3Bucket" }),
  ),
);

export type S3Bucket = typeof S3Bucket.Type;

export const S3Key = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(1024),
    schemaPattern_4.annotate({ identifier: "S3Key" }),
  ),
);

export type S3Key = typeof S3Key.Type;

export const AttributeName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("SIGN"),
    Schema_Literal("SYMPTOM"),
    Schema_Literal("DIAGNOSIS"),
    Schema_Literal("NEGATION"),
    Schema_Literal("PERTAINS_TO_FAMILY"),
    Schema_Literal("HYPOTHETICAL"),
    Schema_Literal("LOW_CONFIDENCE"),
    Schema_Literal("PAST_HISTORY"),
    Schema_Literal("FUTURE"),
  ]).annotate({ identifier: "AttributeName" }),
);

export type AttributeName = typeof AttributeName.Type;

export const RelationshipType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EVERY"),
    Schema_Literal("WITH_DOSAGE"),
    Schema_Literal("ADMINISTERED_VIA"),
    Schema_Literal("FOR"),
    Schema_Literal("NEGATIVE"),
    Schema_Literal("OVERLAP"),
    Schema_Literal("DOSAGE"),
    Schema_Literal("ROUTE_OR_MODE"),
    Schema_Literal("FORM"),
    Schema_Literal("FREQUENCY"),
    Schema_Literal("DURATION"),
    Schema_Literal("STRENGTH"),
    Schema_Literal("RATE"),
    Schema_Literal("ACUITY"),
    Schema_Literal("TEST_VALUE"),
    Schema_Literal("TEST_UNITS"),
    Schema_Literal("TEST_UNIT"),
    Schema_Literal("DIRECTION"),
    Schema_Literal("SYSTEM_ORGAN_SITE"),
    Schema_Literal("AMOUNT"),
    Schema_Literal("USAGE"),
    Schema_Literal("QUALITY"),
  ]).annotate({ identifier: "RelationshipType" }),
);

export type RelationshipType = typeof RelationshipType.Type;

export const ICD10CMAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACUITY"),
    Schema_Literal("DIRECTION"),
    Schema_Literal("SYSTEM_ORGAN_SITE"),
    Schema_Literal("QUALITY"),
    Schema_Literal("QUANTITY"),
    Schema_Literal("TIME_TO_DX_NAME"),
    Schema_Literal("TIME_EXPRESSION"),
  ]).annotate({ identifier: "ICD10CMAttributeType" }),
);

export type ICD10CMAttributeType = typeof ICD10CMAttributeType.Type;

export const ICD10CMRelationshipType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("OVERLAP"),
    Schema_Literal("SYSTEM_ORGAN_SITE"),
    Schema_Literal("QUALITY"),
  ]).annotate({ identifier: "ICD10CMRelationshipType" }),
);

export type ICD10CMRelationshipType = typeof ICD10CMRelationshipType.Type;

export const ICD10CMTraitName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NEGATION"),
    Schema_Literal("DIAGNOSIS"),
    Schema_Literal("SIGN"),
    Schema_Literal("SYMPTOM"),
    Schema_Literal("PERTAINS_TO_FAMILY"),
    Schema_Literal("HYPOTHETICAL"),
    Schema_Literal("LOW_CONFIDENCE"),
  ]).annotate({ identifier: "ICD10CMTraitName" }),
);

export type ICD10CMTraitName = typeof ICD10CMTraitName.Type;

export const RxNormAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DOSAGE"),
    Schema_Literal("DURATION"),
    Schema_Literal("FORM"),
    Schema_Literal("FREQUENCY"),
    Schema_Literal("RATE"),
    Schema_Literal("ROUTE_OR_MODE"),
    Schema_Literal("STRENGTH"),
  ]).annotate({ identifier: "RxNormAttributeType" }),
);

export type RxNormAttributeType = typeof RxNormAttributeType.Type;

export const RxNormTraitName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NEGATION"),
    Schema_Literal("PAST_HISTORY"),
  ]).annotate({ identifier: "RxNormTraitName" }),
);

export type RxNormTraitName = typeof RxNormTraitName.Type;

export const SNOMEDCTAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACUITY"),
    Schema_Literal("QUALITY"),
    Schema_Literal("DIRECTION"),
    Schema_Literal("SYSTEM_ORGAN_SITE"),
    Schema_Literal("TEST_VALUE"),
    Schema_Literal("TEST_UNIT"),
  ]).annotate({ identifier: "SNOMEDCTAttributeType" }),
);

export type SNOMEDCTAttributeType = typeof SNOMEDCTAttributeType.Type;

export const SNOMEDCTRelationshipType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("ACUITY"),
    Schema_Literal("QUALITY"),
    Schema_Literal("TEST_VALUE"),
    Schema_Literal("TEST_UNITS"),
    Schema_Literal("DIRECTION"),
    Schema_Literal("SYSTEM_ORGAN_SITE"),
    Schema_Literal("TEST_UNIT"),
  ]).annotate({ identifier: "SNOMEDCTRelationshipType" }),
);

export type SNOMEDCTRelationshipType = typeof SNOMEDCTRelationshipType.Type;

export const SNOMEDCTTraitName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("NEGATION"),
    Schema_Literal("DIAGNOSIS"),
    Schema_Literal("SIGN"),
    Schema_Literal("SYMPTOM"),
    Schema_Literal("PERTAINS_TO_FAMILY"),
    Schema_Literal("HYPOTHETICAL"),
    Schema_Literal("LOW_CONFIDENCE"),
    Schema_Literal("PAST_HISTORY"),
    Schema_Literal("FUTURE"),
  ]).annotate({ identifier: "SNOMEDCTTraitName" }),
);

export type SNOMEDCTTraitName = typeof SNOMEDCTTraitName.Type;

export const DescribeEntitiesDetectionV2JobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: JobId,
    }),
  );

export type DescribeEntitiesDetectionV2JobRequest =
  typeof DescribeEntitiesDetectionV2JobRequest.Type;

export const DescribeICD10CMInferenceJobRequest =
  DescribeEntitiesDetectionV2JobRequest;

export type DescribeICD10CMInferenceJobRequest =
  typeof DescribeICD10CMInferenceJobRequest.Type;

export const DescribePHIDetectionJobRequest =
  DescribeEntitiesDetectionV2JobRequest;

export type DescribePHIDetectionJobRequest =
  typeof DescribePHIDetectionJobRequest.Type;

export const DescribeRxNormInferenceJobRequest =
  DescribeEntitiesDetectionV2JobRequest;

export type DescribeRxNormInferenceJobRequest =
  typeof DescribeRxNormInferenceJobRequest.Type;

export const DescribeSNOMEDCTInferenceJobRequest =
  DescribeEntitiesDetectionV2JobRequest;

export type DescribeSNOMEDCTInferenceJobRequest =
  typeof DescribeSNOMEDCTInferenceJobRequest.Type;

export const StartEntitiesDetectionV2JobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
    }),
  );

export type StartEntitiesDetectionV2JobResponse =
  typeof StartEntitiesDetectionV2JobResponse.Type;

export const StartICD10CMInferenceJobResponse =
  StartEntitiesDetectionV2JobResponse;

export type StartICD10CMInferenceJobResponse =
  typeof StartICD10CMInferenceJobResponse.Type;

export const StartPHIDetectionJobResponse = StartEntitiesDetectionV2JobResponse;

export type StartPHIDetectionJobResponse =
  typeof StartPHIDetectionJobResponse.Type;

export const StartRxNormInferenceJobResponse =
  StartEntitiesDetectionV2JobResponse;

export type StartRxNormInferenceJobResponse =
  typeof StartRxNormInferenceJobResponse.Type;

export const StartSNOMEDCTInferenceJobResponse =
  StartEntitiesDetectionV2JobResponse;

export type StartSNOMEDCTInferenceJobResponse =
  typeof StartSNOMEDCTInferenceJobResponse.Type;

export const StopEntitiesDetectionV2JobRequest =
  DescribeEntitiesDetectionV2JobRequest;

export type StopEntitiesDetectionV2JobRequest =
  typeof StopEntitiesDetectionV2JobRequest.Type;

export const StopEntitiesDetectionV2JobResponse =
  StartEntitiesDetectionV2JobResponse;

export type StopEntitiesDetectionV2JobResponse =
  typeof StopEntitiesDetectionV2JobResponse.Type;

export const StopICD10CMInferenceJobRequest =
  DescribeEntitiesDetectionV2JobRequest;

export type StopICD10CMInferenceJobRequest =
  typeof StopICD10CMInferenceJobRequest.Type;

export const StopICD10CMInferenceJobResponse =
  StartEntitiesDetectionV2JobResponse;

export type StopICD10CMInferenceJobResponse =
  typeof StopICD10CMInferenceJobResponse.Type;

export const StopPHIDetectionJobRequest = DescribeEntitiesDetectionV2JobRequest;

export type StopPHIDetectionJobRequest = typeof StopPHIDetectionJobRequest.Type;

export const StopPHIDetectionJobResponse = StartEntitiesDetectionV2JobResponse;

export type StopPHIDetectionJobResponse =
  typeof StopPHIDetectionJobResponse.Type;

export const StopRxNormInferenceJobRequest =
  DescribeEntitiesDetectionV2JobRequest;

export type StopRxNormInferenceJobRequest =
  typeof StopRxNormInferenceJobRequest.Type;

export const StopRxNormInferenceJobResponse =
  StartEntitiesDetectionV2JobResponse;

export type StopRxNormInferenceJobResponse =
  typeof StopRxNormInferenceJobResponse.Type;

export const StopSNOMEDCTInferenceJobRequest =
  DescribeEntitiesDetectionV2JobRequest;

export type StopSNOMEDCTInferenceJobRequest =
  typeof StopSNOMEDCTInferenceJobRequest.Type;

export const StopSNOMEDCTInferenceJobResponse =
  StartEntitiesDetectionV2JobResponse;

export type StopSNOMEDCTInferenceJobResponse =
  typeof StopSNOMEDCTInferenceJobResponse.Type;

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(String1),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const ResourceNotFoundException = InvalidRequestException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const TooManyRequestsException = InvalidRequestException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const InternalServerException = InvalidRequestException;

export type InternalServerException = typeof InternalServerException.Type;

export const InvalidEncodingException = InvalidRequestException;

export type InvalidEncodingException = typeof InvalidEncodingException.Type;

export const TextSizeLimitExceededException = InvalidRequestException;

export type TextSizeLimitExceededException =
  typeof TextSizeLimitExceededException.Type;

export const ServiceUnavailableException = InvalidRequestException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ValidationException = InvalidRequestException;

export type ValidationException = typeof ValidationException.Type;

export const SNOMEDCTDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Edition: Schema_optionalKey(String1),
    Language: Schema_optionalKey(String1),
    VersionDate: Schema_optionalKey(String1),
  }).annotate({ identifier: "SNOMEDCTDetails" }),
);

export type SNOMEDCTDetails = typeof SNOMEDCTDetails.Type;

export const ICD10CMConcept = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(String1),
    Code: Schema_optionalKey(String1),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ICD10CMConcept" }),
);

export type ICD10CMConcept = typeof ICD10CMConcept.Type;

export const RxNormConcept = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(String1),
    Code: Schema_optionalKey(String1),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RxNormConcept" }),
);

export type RxNormConcept = typeof RxNormConcept.Type;

export const SNOMEDCTConcept = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(String1),
    Code: Schema_optionalKey(String1),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SNOMEDCTConcept" }),
);

export type SNOMEDCTConcept = typeof SNOMEDCTConcept.Type;

export const DetectEntitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: BoundedLengthString,
  }),
);

export type DetectEntitiesRequest = typeof DetectEntitiesRequest.Type;

export const DetectEntitiesV2Request = DetectEntitiesRequest;

export type DetectEntitiesV2Request = typeof DetectEntitiesV2Request.Type;

export const DetectPHIRequest = DetectEntitiesRequest;

export type DetectPHIRequest = typeof DetectPHIRequest.Type;

export const InferICD10CMRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Text: OntologyLinkingBoundedLengthString,
  }),
);

export type InferICD10CMRequest = typeof InferICD10CMRequest.Type;

export const InferRxNormRequest = InferICD10CMRequest;

export type InferRxNormRequest = typeof InferRxNormRequest.Type;

export const InferSNOMEDCTRequest = InferICD10CMRequest;

export type InferSNOMEDCTRequest = typeof InferSNOMEDCTRequest.Type;

export const ComprehendMedicalAsyncJobFilter = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      SubmitTimeBefore: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      SubmitTimeAfter: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "ComprehendMedicalAsyncJobFilter" }),
);

export type ComprehendMedicalAsyncJobFilter =
  typeof ComprehendMedicalAsyncJobFilter.Type;

export const InputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Bucket: S3Bucket,
    S3Key: Schema_optionalKey(S3Key),
  }).annotate({ identifier: "InputDataConfig" }),
);

export type InputDataConfig = typeof InputDataConfig.Type;

export const OutputDataConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    S3Bucket: S3Bucket,
    S3Key: Schema_optionalKey(S3Key),
  }).annotate({ identifier: "OutputDataConfig" }),
);

export type OutputDataConfig = typeof OutputDataConfig.Type;

export const Trait = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(AttributeName),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "Trait" }),
);

export type Trait = typeof Trait.Type;

export const ICD10CMTrait = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(ICD10CMTraitName),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "ICD10CMTrait" }),
);

export type ICD10CMTrait = typeof ICD10CMTrait.Type;

export const RxNormTrait = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(RxNormTraitName),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "RxNormTrait" }),
);

export type RxNormTrait = typeof RxNormTrait.Type;

export const SNOMEDCTTrait = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(SNOMEDCTTraitName),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
  }).annotate({ identifier: "SNOMEDCTTrait" }),
);

export type SNOMEDCTTrait = typeof SNOMEDCTTrait.Type;

export const ListEntitiesDetectionV2JobsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Filter: Schema_optionalKey(ComprehendMedicalAsyncJobFilter),
      NextToken: Schema_optionalKey(String1),
      MaxResults: Schema_optionalKey(
        Schema_Number.annotate({ format: "int32" }).check(
          Schema_isInt(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500).annotate({
            expected: "a value less than or equal to 500",
          }),
        ),
      ),
    }),
  );

export type ListEntitiesDetectionV2JobsRequest =
  typeof ListEntitiesDetectionV2JobsRequest.Type;

export const ListICD10CMInferenceJobsRequest =
  ListEntitiesDetectionV2JobsRequest;

export type ListICD10CMInferenceJobsRequest =
  typeof ListICD10CMInferenceJobsRequest.Type;

export const ListPHIDetectionJobsRequest = ListEntitiesDetectionV2JobsRequest;

export type ListPHIDetectionJobsRequest =
  typeof ListPHIDetectionJobsRequest.Type;

export const ListRxNormInferenceJobsRequest =
  ListEntitiesDetectionV2JobsRequest;

export type ListRxNormInferenceJobsRequest =
  typeof ListRxNormInferenceJobsRequest.Type;

export const ListSNOMEDCTInferenceJobsRequest =
  ListEntitiesDetectionV2JobsRequest;

export type ListSNOMEDCTInferenceJobsRequest =
  typeof ListSNOMEDCTInferenceJobsRequest.Type;

export const StartEntitiesDetectionV2JobRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InputDataConfig: InputDataConfig,
      OutputDataConfig: OutputDataConfig,
      DataAccessRoleArn: IamRoleArn,
      JobName: Schema_optionalKey(JobName),
      ClientRequestToken: Schema_optionalKey(ClientRequestTokenString),
      KMSKey: Schema_optionalKey(KMSKey),
      LanguageCode: LanguageCode,
    }),
  );

export type StartEntitiesDetectionV2JobRequest =
  typeof StartEntitiesDetectionV2JobRequest.Type;

export const StartICD10CMInferenceJobRequest =
  StartEntitiesDetectionV2JobRequest;

export type StartICD10CMInferenceJobRequest =
  typeof StartICD10CMInferenceJobRequest.Type;

export const StartPHIDetectionJobRequest = StartEntitiesDetectionV2JobRequest;

export type StartPHIDetectionJobRequest =
  typeof StartPHIDetectionJobRequest.Type;

export const StartRxNormInferenceJobRequest =
  StartEntitiesDetectionV2JobRequest;

export type StartRxNormInferenceJobRequest =
  typeof StartRxNormInferenceJobRequest.Type;

export const StartSNOMEDCTInferenceJobRequest =
  StartEntitiesDetectionV2JobRequest;

export type StartSNOMEDCTInferenceJobRequest =
  typeof StartSNOMEDCTInferenceJobRequest.Type;

export const ComprehendMedicalAsyncJobProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      JobId: Schema_optionalKey(JobId),
      JobName: Schema_optionalKey(JobName),
      JobStatus: Schema_optionalKey(JobStatus),
      Message: Schema_optionalKey(Schema_String),
      SubmitTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      EndTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      ExpirationTime: Schema_optionalKey(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      InputDataConfig: Schema_optionalKey(InputDataConfig),
      OutputDataConfig: Schema_optionalKey(OutputDataConfig),
      LanguageCode: Schema_optionalKey(LanguageCode),
      DataAccessRoleArn: Schema_optionalKey(IamRoleArn),
      ManifestFilePath: Schema_optionalKey(ManifestFilePath),
      KMSKey: Schema_optionalKey(KMSKey),
      ModelVersion: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "ComprehendMedicalAsyncJobProperties" }),
  );

export type ComprehendMedicalAsyncJobProperties =
  typeof ComprehendMedicalAsyncJobProperties.Type;

export const Attribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(EntitySubType),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    RelationshipScore: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    RelationshipType: Schema_optionalKey(RelationshipType),
    Id: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Text: Schema_optionalKey(String1),
    Category: Schema_optionalKey(EntityType),
    Traits: Schema_optionalKey(Schema_Array(Trait)),
  }).annotate({ identifier: "Attribute" }),
);

export type Attribute = typeof Attribute.Type;

export const ICD10CMAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(ICD10CMAttributeType),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    RelationshipScore: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Id: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Text: Schema_optionalKey(String1),
    Traits: Schema_optionalKey(Schema_Array(ICD10CMTrait)),
    Category: Schema_optionalKey(ICD10CMEntityType),
    RelationshipType: Schema_optionalKey(ICD10CMRelationshipType),
  }).annotate({ identifier: "ICD10CMAttribute" }),
);

export type ICD10CMAttribute = typeof ICD10CMAttribute.Type;

export const RxNormAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(RxNormAttributeType),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    RelationshipScore: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Id: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Text: Schema_optionalKey(String1),
    Traits: Schema_optionalKey(Schema_Array(RxNormTrait)),
  }).annotate({ identifier: "RxNormAttribute" }),
);

export type RxNormAttribute = typeof RxNormAttribute.Type;

export const SNOMEDCTAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Category: Schema_optionalKey(SNOMEDCTEntityCategory),
    Type: Schema_optionalKey(SNOMEDCTAttributeType),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    RelationshipScore: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    RelationshipType: Schema_optionalKey(SNOMEDCTRelationshipType),
    Id: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Text: Schema_optionalKey(String1),
    Traits: Schema_optionalKey(Schema_Array(SNOMEDCTTrait)),
    SNOMEDCTConcepts: Schema_optionalKey(Schema_Array(SNOMEDCTConcept)),
  }).annotate({ identifier: "SNOMEDCTAttribute" }),
);

export type SNOMEDCTAttribute = typeof SNOMEDCTAttribute.Type;

export const DescribeEntitiesDetectionV2JobResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ComprehendMedicalAsyncJobProperties: Schema_optionalKey(
        ComprehendMedicalAsyncJobProperties,
      ),
    }),
  );

export type DescribeEntitiesDetectionV2JobResponse =
  typeof DescribeEntitiesDetectionV2JobResponse.Type;

export const DescribeICD10CMInferenceJobResponse =
  DescribeEntitiesDetectionV2JobResponse;

export type DescribeICD10CMInferenceJobResponse =
  typeof DescribeICD10CMInferenceJobResponse.Type;

export const DescribePHIDetectionJobResponse =
  DescribeEntitiesDetectionV2JobResponse;

export type DescribePHIDetectionJobResponse =
  typeof DescribePHIDetectionJobResponse.Type;

export const DescribeRxNormInferenceJobResponse =
  DescribeEntitiesDetectionV2JobResponse;

export type DescribeRxNormInferenceJobResponse =
  typeof DescribeRxNormInferenceJobResponse.Type;

export const DescribeSNOMEDCTInferenceJobResponse =
  DescribeEntitiesDetectionV2JobResponse;

export type DescribeSNOMEDCTInferenceJobResponse =
  typeof DescribeSNOMEDCTInferenceJobResponse.Type;

export const ListEntitiesDetectionV2JobsResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ComprehendMedicalAsyncJobPropertiesList: Schema_optionalKey(
        Schema_Array(ComprehendMedicalAsyncJobProperties),
      ),
      NextToken: Schema_optionalKey(String1),
    }),
  );

export type ListEntitiesDetectionV2JobsResponse =
  typeof ListEntitiesDetectionV2JobsResponse.Type;

export const ListICD10CMInferenceJobsResponse =
  ListEntitiesDetectionV2JobsResponse;

export type ListICD10CMInferenceJobsResponse =
  typeof ListICD10CMInferenceJobsResponse.Type;

export const ListPHIDetectionJobsResponse = ListEntitiesDetectionV2JobsResponse;

export type ListPHIDetectionJobsResponse =
  typeof ListPHIDetectionJobsResponse.Type;

export const ListRxNormInferenceJobsResponse =
  ListEntitiesDetectionV2JobsResponse;

export type ListRxNormInferenceJobsResponse =
  typeof ListRxNormInferenceJobsResponse.Type;

export const ListSNOMEDCTInferenceJobsResponse =
  ListEntitiesDetectionV2JobsResponse;

export type ListSNOMEDCTInferenceJobsResponse =
  typeof ListSNOMEDCTInferenceJobsResponse.Type;

export const Entity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    Text: Schema_optionalKey(String1),
    Category: Schema_optionalKey(EntityType),
    Type: Schema_optionalKey(EntitySubType),
    Traits: Schema_optionalKey(Schema_Array(Trait)),
    Attributes: Schema_optionalKey(Schema_Array(Attribute)),
  }).annotate({ identifier: "Entity" }),
);

export type Entity = typeof Entity.Type;

export const UnmappedAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(EntityType),
    Attribute: Schema_optionalKey(Attribute),
  }).annotate({ identifier: "UnmappedAttribute" }),
);

export type UnmappedAttribute = typeof UnmappedAttribute.Type;

export const ICD10CMEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Text: Schema_optionalKey(OntologyLinkingBoundedLengthString),
    Category: Schema_optionalKey(ICD10CMEntityCategory),
    Type: Schema_optionalKey(ICD10CMEntityType),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Attributes: Schema_optionalKey(Schema_Array(ICD10CMAttribute)),
    Traits: Schema_optionalKey(Schema_Array(ICD10CMTrait)),
    ICD10CMConcepts: Schema_optionalKey(Schema_Array(ICD10CMConcept)),
  }).annotate({ identifier: "ICD10CMEntity" }),
);

export type ICD10CMEntity = typeof ICD10CMEntity.Type;

export const RxNormEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Text: Schema_optionalKey(OntologyLinkingBoundedLengthString),
    Category: Schema_optionalKey(RxNormEntityCategory),
    Type: Schema_optionalKey(RxNormEntityType),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Attributes: Schema_optionalKey(Schema_Array(RxNormAttribute)),
    Traits: Schema_optionalKey(Schema_Array(RxNormTrait)),
    RxNormConcepts: Schema_optionalKey(Schema_Array(RxNormConcept)),
  }).annotate({ identifier: "RxNormEntity" }),
);

export type RxNormEntity = typeof RxNormEntity.Type;

export const SNOMEDCTEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Text: Schema_optionalKey(OntologyLinkingBoundedLengthString),
    Category: Schema_optionalKey(SNOMEDCTEntityCategory),
    Type: Schema_optionalKey(SNOMEDCTEntityType),
    Score: Schema_optionalKey(
      Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
    ),
    BeginOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    EndOffset: Schema_optionalKey(
      Schema_Number.annotate({ format: "int32" }).check(Schema_isInt()),
    ),
    Attributes: Schema_optionalKey(Schema_Array(SNOMEDCTAttribute)),
    Traits: Schema_optionalKey(Schema_Array(SNOMEDCTTrait)),
    SNOMEDCTConcepts: Schema_optionalKey(Schema_Array(SNOMEDCTConcept)),
  }).annotate({ identifier: "SNOMEDCTEntity" }),
);

export type SNOMEDCTEntity = typeof SNOMEDCTEntity.Type;

export const DetectPHIResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entities: Schema_Array(Entity),
    PaginationToken: Schema_optionalKey(String1),
    ModelVersion: String1,
  }),
);

export type DetectPHIResponse = typeof DetectPHIResponse.Type;

export const DetectEntitiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entities: Schema_Array(Entity),
    UnmappedAttributes: Schema_optionalKey(Schema_Array(UnmappedAttribute)),
    PaginationToken: Schema_optionalKey(String1),
    ModelVersion: String1,
  }),
);

export type DetectEntitiesResponse = typeof DetectEntitiesResponse.Type;

export const DetectEntitiesV2Response = DetectEntitiesResponse;

export type DetectEntitiesV2Response = typeof DetectEntitiesV2Response.Type;

export const InferICD10CMResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entities: Schema_Array(ICD10CMEntity),
    PaginationToken: Schema_optionalKey(String1),
    ModelVersion: Schema_optionalKey(String1),
  }),
);

export type InferICD10CMResponse = typeof InferICD10CMResponse.Type;

export const InferRxNormResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entities: Schema_Array(RxNormEntity),
    PaginationToken: Schema_optionalKey(String1),
    ModelVersion: Schema_optionalKey(String1),
  }),
);

export type InferRxNormResponse = typeof InferRxNormResponse.Type;

export const InferSNOMEDCTResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entities: Schema_Array(SNOMEDCTEntity),
    PaginationToken: Schema_optionalKey(String1),
    ModelVersion: Schema_optionalKey(String1),
    SNOMEDCTDetails: Schema_optionalKey(SNOMEDCTDetails),
    Characters: Schema_optionalKey(Characters),
  }),
);

export type InferSNOMEDCTResponse = typeof InferSNOMEDCTResponse.Type;
