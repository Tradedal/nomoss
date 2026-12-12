// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Uint8Array as Schema_Uint8Array,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S{1,8192}$", "u")),
);

export const GetLatestConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationToken: Schema_String.check(schemaPattern),
    }),
);

export type GetLatestConfigurationRequest =
  typeof GetLatestConfigurationRequest.Type;

export const GetLatestConfigurationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextPollConfigurationToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
      NextPollIntervalInSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
        ),
      ),
      ContentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Configuration: Schema_optionalKey(
        Schema_Uint8Array.annotate({ expected: "Uint8Array" }),
      ),
      VersionLabel: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetLatestConfigurationResponse =
  typeof GetLatestConfigurationResponse.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = InternalServerException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const StartConfigurationSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ApplicationIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      EnvironmentIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      ConfigurationProfileIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      RequiredMinimumPollIntervalInSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(15).annotate({
              expected: "a value greater than or equal to 15",
            }),
            Schema_isLessThanOrEqualTo(86400).annotate({
              expected: "a value less than or equal to 86400",
            }),
          ),
        ),
      ),
    }),
  );

export type StartConfigurationSessionRequest =
  typeof StartConfigurationSessionRequest.Type;

export const StartConfigurationSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InitialConfigurationToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern)),
      ),
    }),
  );

export type StartConfigurationSessionResponseContent =
  typeof StartConfigurationSessionResponseContent.Type;

export const BadRequestReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BadRequestReason" }),
);

export type BadRequestReason = typeof BadRequestReason.Type;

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

export const InvalidParameterProblem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InvalidParameterProblem" }),
);

export type InvalidParameterProblem = typeof InvalidParameterProblem.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(ResourceType)),
    ReferencedBy: Schema_optionalKey(optionalRestJsonMember(StringMap)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const InvalidParameterDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Problem: Schema_optionalKey(
      optionalRestJsonMember(InvalidParameterProblem),
    ),
  }).annotate({ identifier: "InvalidParameterDetail" }),
);

export type InvalidParameterDetail = typeof InvalidParameterDetail.Type;

export const InvalidParameterMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, InvalidParameterDetail).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "InvalidParameterMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type InvalidParameterMap = typeof InvalidParameterMap.Type;

export const BadRequestDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        InvalidParameters: InvalidParameterMap,
      }).annotate({ title: "InvalidParameters" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "BadRequestDetails" }),
);

export type BadRequestDetails = typeof BadRequestDetails.Type;

export const BadRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Reason: Schema_optionalKey(optionalRestJsonMember(BadRequestReason)),
    Details: Schema_optionalKey(optionalRestJsonMember(BadRequestDetails)),
  }),
);

export type BadRequestException = typeof BadRequestException.Type;
