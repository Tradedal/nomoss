// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  optionalKey as Schema_optionalKey,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:aws-marketplace::[0-9]{12}:AWSMarketplace\\/ReportingData\\/(Agreement_V1\\/Dashboard\\/AgreementSummary_V1|BillingEvent_V1\\/Dashboard\\/CostAnalysis_V1)$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(https:\\/\\/[a-zA-Z\\.\\*0-9\\-_]+[\\.]{1}[a-zA-Z]{1,}[a-zA-Z0-9&?/-_=]*[a-zA-Z\\*0-9/]+|http[s]*:\\/\\/localhost(:[0-9]{1,5})?)$",
      "u",
    ),
  ),
);

export const GetBuyerDashboardInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dashboardIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1023),
      schemaPattern,
    ),
    embeddingDomains: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2000),
        schemaPattern_2,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(2)),
  }),
);

export type GetBuyerDashboardInput = typeof GetBuyerDashboardInput.Type;

export const GetBuyerDashboardResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      embedUrl: Schema_String,
      dashboardIdentifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1023),
        schemaPattern,
      ),
      embeddingDomains: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2000),
          schemaPattern_2,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(2)),
    }),
  );

export type GetBuyerDashboardResponseContent =
  typeof GetBuyerDashboardResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const BadRequestException = AccessDeniedException;

export type BadRequestException = typeof BadRequestException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const UnauthorizedException = AccessDeniedException;

export type UnauthorizedException = typeof UnauthorizedException.Type;
