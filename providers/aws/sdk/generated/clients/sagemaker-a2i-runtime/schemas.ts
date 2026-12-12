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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9](-*[a-z0-9])*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:human-loop\\/",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:sagemaker:[a-z0-9\\-]*:[0-9]{12}:flow-definition\\/",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

export const DeleteHumanLoopRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HumanLoopName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
  }),
);

export type DeleteHumanLoopRequest = typeof DeleteHumanLoopRequest.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = InternalServerException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = InternalServerException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = InternalServerException;

export type ValidationException = typeof ValidationException.Type;

export const DescribeHumanLoopRequest = DeleteHumanLoopRequest;

export type DescribeHumanLoopRequest = typeof DescribeHumanLoopRequest.Type;

export const StartHumanLoopResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HumanLoopArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type StartHumanLoopResponseContent =
  typeof StartHumanLoopResponseContent.Type;

export const ConflictException = InternalServerException;

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = InternalServerException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const StopHumanLoopRequest = DeleteHumanLoopRequest;

export type StopHumanLoopRequest = typeof StopHumanLoopRequest.Type;

export const HumanLoopStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HumanLoopStatus" }),
);

export type HumanLoopStatus = typeof HumanLoopStatus.Type;

export const HumanLoopOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OutputS3Uri: Schema_String,
  }).annotate({ identifier: "HumanLoopOutput" }),
);

export type HumanLoopOutput = typeof HumanLoopOutput.Type;

export const SortOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SortOrder" }),
);

export type SortOrder = typeof SortOrder.Type;

export const HumanLoopInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InputContent: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(3145728),
    ),
  }).annotate({ identifier: "HumanLoopInput" }),
);

export type HumanLoopInput = typeof HumanLoopInput.Type;

export const ContentClassifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentClassifier" }),
);

export type ContentClassifier = typeof ContentClassifier.Type;

export const HumanLoopSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HumanLoopName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(63),
          schemaPattern,
        ),
      ),
    ),
    HumanLoopStatus: Schema_optionalKey(
      optionalRestJsonMember(HumanLoopStatus),
    ),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    FailureReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    FlowDefinitionArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "HumanLoopSummary" }),
);

export type HumanLoopSummary = typeof HumanLoopSummary.Type;

export const DescribeHumanLoopResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CreationTime: Schema_String.annotate({ format: "date-time" }),
      FailureReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      FailureCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      HumanLoopStatus: HumanLoopStatus,
      HumanLoopName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(63),
        schemaPattern,
      ),
      HumanLoopArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
      FlowDefinitionArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_3,
      ),
      HumanLoopOutput: Schema_optionalKey(
        optionalRestJsonMember(HumanLoopOutput),
      ),
    }),
  );

export type DescribeHumanLoopResponseContent =
  typeof DescribeHumanLoopResponseContent.Type;

export const ListHumanLoopsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CreationTimeAfter: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    CreationTimeBefore: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    FlowDefinitionArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    SortOrder: Schema_optionalKey(optionalRestJsonMember(SortOrder)),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(8192),
          schemaPattern_4,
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
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListHumanLoopsRequest = typeof ListHumanLoopsRequest.Type;

export const HumanLoopDataAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ContentClassifiers: Schema_Array(ContentClassifier).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(256),
    ),
  }).annotate({ identifier: "HumanLoopDataAttributes" }),
);

export type HumanLoopDataAttributes = typeof HumanLoopDataAttributes.Type;

export const ListHumanLoopsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HumanLoopSummaries: Schema_Array(HumanLoopSummary),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(8192),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type ListHumanLoopsResponseContent =
  typeof ListHumanLoopsResponseContent.Type;

export const StartHumanLoopRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HumanLoopName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
      schemaPattern,
    ),
    FlowDefinitionArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    HumanLoopInput: HumanLoopInput,
    DataAttributes: Schema_optionalKey(
      optionalRestJsonMember(HumanLoopDataAttributes),
    ),
  }),
);

export type StartHumanLoopRequest = typeof StartHumanLoopRequest.Type;
