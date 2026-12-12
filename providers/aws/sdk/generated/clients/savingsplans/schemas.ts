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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9/=\\+]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:[a-z]+:([a-z]{2}-[a-z]+-\\d{1}|):(\\d{12}):savingsplan\\/([0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-f0-9]+(-[a-f0-9]+)*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_ \\/.:-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_ \\/.:-]*$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\- ]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_ /.\\-:()]+$", "u")),
);

export const CreateSavingsPlanResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      savingsPlanId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type CreateSavingsPlanResponseContent =
  typeof CreateSavingsPlanResponseContent.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = InternalServerException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = InternalServerException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = InternalServerException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteQueuedSavingsPlanRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      savingsPlanId: Schema_String,
    }),
);

export type DeleteQueuedSavingsPlanRequest =
  typeof DeleteQueuedSavingsPlanRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_2),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ReturnSavingsPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    savingsPlanId: Schema_String,
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ReturnSavingsPlanRequest = typeof ReturnSavingsPlanRequest.Type;

export const ReturnSavingsPlanResponseContent =
  CreateSavingsPlanResponseContent;

export type ReturnSavingsPlanResponseContent =
  typeof ReturnSavingsPlanResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_2),
    tagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const SavingsPlanState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SavingsPlanState" }),
);

export type SavingsPlanState = typeof SavingsPlanState.Type;

export const SavingsPlanPaymentOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SavingsPlanPaymentOption" }),
);

export type SavingsPlanPaymentOption = typeof SavingsPlanPaymentOption.Type;

export const SavingsPlanType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SavingsPlanType" }),
);

export type SavingsPlanType = typeof SavingsPlanType.Type;

export const SavingsPlanProductType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SavingsPlanProductType" }),
);

export type SavingsPlanProductType = typeof SavingsPlanProductType.Type;

export const SavingsPlanRateServiceCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SavingsPlanRateServiceCode" }),
);

export type SavingsPlanRateServiceCode = typeof SavingsPlanRateServiceCode.Type;

export const CurrencyCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CurrencyCode" }),
);

export type CurrencyCode = typeof CurrencyCode.Type;

export const SavingsPlanRateFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SavingsPlanRateFilterName" }),
);

export type SavingsPlanRateFilterName = typeof SavingsPlanRateFilterName.Type;

export const SavingsPlanRateUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SavingsPlanRateUnit" }),
);

export type SavingsPlanRateUnit = typeof SavingsPlanRateUnit.Type;

export const SavingsPlansFilterName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SavingsPlansFilterName" }),
);

export type SavingsPlansFilterName = typeof SavingsPlansFilterName.Type;

export const SavingsPlanRateFilterAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "SavingsPlanRateFilterAttribute" }),
);

export type SavingsPlanRateFilterAttribute =
  typeof SavingsPlanRateFilterAttribute.Type;

export const SavingsPlanOfferingRateProperty = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
      value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
    }).annotate({ identifier: "SavingsPlanOfferingRateProperty" }),
);

export type SavingsPlanOfferingRateProperty =
  typeof SavingsPlanOfferingRateProperty.Type;

export const SavingsPlanOfferingFilterAttribute =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "SavingsPlanOfferingFilterAttribute",
    }),
  );

export type SavingsPlanOfferingFilterAttribute =
  typeof SavingsPlanOfferingFilterAttribute.Type;

export const SavingsPlanRatePropertyKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SavingsPlanRatePropertyKey" }),
);

export type SavingsPlanRatePropertyKey = typeof SavingsPlanRatePropertyKey.Type;

export const SavingsPlanOfferingPropertyKey = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "SavingsPlanOfferingPropertyKey" }),
);

export type SavingsPlanOfferingPropertyKey =
  typeof SavingsPlanOfferingPropertyKey.Type;

export const CreateSavingsPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    savingsPlanOfferingId: Schema_String,
    commitment: Schema_String,
    upfrontPaymentAmount: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    purchaseTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    clientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateSavingsPlanRequest = typeof CreateSavingsPlanRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(schemaPattern_2),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const SavingsPlan = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    offeringId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    savingsPlanId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    savingsPlanArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    start: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    end: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    state: Schema_optionalKey(optionalRestJsonMember(SavingsPlanState)),
    region: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ec2InstanceFamily: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    savingsPlanType: Schema_optionalKey(
      optionalRestJsonMember(SavingsPlanType),
    ),
    paymentOption: Schema_optionalKey(
      optionalRestJsonMember(SavingsPlanPaymentOption),
    ),
    productTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SavingsPlanProductType)),
    ),
    currency: Schema_optionalKey(optionalRestJsonMember(CurrencyCode)),
    commitment: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    upfrontPaymentAmount: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    recurringPaymentAmount: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    termDurationInSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    returnableUntil: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SavingsPlan" }),
);

export type SavingsPlan = typeof SavingsPlan.Type;

export const ParentSavingsPlanOffering = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    offeringId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    paymentOption: Schema_optionalKey(
      optionalRestJsonMember(SavingsPlanPaymentOption),
    ),
    planType: Schema_optionalKey(optionalRestJsonMember(SavingsPlanType)),
    durationSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    currency: Schema_optionalKey(optionalRestJsonMember(CurrencyCode)),
    planDescription: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
  }).annotate({ identifier: "ParentSavingsPlanOffering" }),
);

export type ParentSavingsPlanOffering = typeof ParentSavingsPlanOffering.Type;

export const SavingsPlanRateFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(SavingsPlanRateFilterName)),
    values: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "SavingsPlanRateFilter" }),
);

export type SavingsPlanRateFilter = typeof SavingsPlanRateFilter.Type;

export const SavingsPlanFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(optionalRestJsonMember(SavingsPlansFilterName)),
    values: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "SavingsPlanFilter" }),
);

export type SavingsPlanFilter = typeof SavingsPlanFilter.Type;

export const SavingsPlanOfferingRateFilterElement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(SavingsPlanRateFilterAttribute),
      ),
      values: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_8)),
        ),
      ),
    }).annotate({ identifier: "SavingsPlanOfferingRateFilterElement" }),
  );

export type SavingsPlanOfferingRateFilterElement =
  typeof SavingsPlanOfferingRateFilterElement.Type;

export const SavingsPlanOfferingFilterElement =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(SavingsPlanOfferingFilterAttribute),
      ),
      values: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_8)),
        ),
      ),
    }).annotate({ identifier: "SavingsPlanOfferingFilterElement" }),
  );

export type SavingsPlanOfferingFilterElement =
  typeof SavingsPlanOfferingFilterElement.Type;

export const SavingsPlanRateProperty = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_optionalKey(
      optionalRestJsonMember(SavingsPlanRatePropertyKey),
    ),
    value: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
  }).annotate({ identifier: "SavingsPlanRateProperty" }),
);

export type SavingsPlanRateProperty = typeof SavingsPlanRateProperty.Type;

export const SavingsPlanOfferingProperty = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      name: Schema_optionalKey(
        optionalRestJsonMember(SavingsPlanOfferingPropertyKey),
      ),
      value: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
      ),
    }).annotate({ identifier: "SavingsPlanOfferingProperty" }),
);

export type SavingsPlanOfferingProperty =
  typeof SavingsPlanOfferingProperty.Type;

export const DescribeSavingsPlansResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      savingsPlans: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SavingsPlan)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type DescribeSavingsPlansResponseContent =
  typeof DescribeSavingsPlansResponseContent.Type;

export const SavingsPlanOfferingRate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    savingsPlanOffering: Schema_optionalKey(
      optionalRestJsonMember(ParentSavingsPlanOffering),
    ),
    rate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    unit: Schema_optionalKey(optionalRestJsonMember(SavingsPlanRateUnit)),
    productType: Schema_optionalKey(
      optionalRestJsonMember(SavingsPlanProductType),
    ),
    serviceCode: Schema_optionalKey(
      optionalRestJsonMember(SavingsPlanRateServiceCode),
    ),
    usageType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    operation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    properties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SavingsPlanOfferingRateProperty)),
    ),
  }).annotate({ identifier: "SavingsPlanOfferingRate" }),
);

export type SavingsPlanOfferingRate = typeof SavingsPlanOfferingRate.Type;

export const DescribeSavingsPlanRatesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      savingsPlanId: Schema_String,
      filters: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SavingsPlanRateFilter)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type DescribeSavingsPlanRatesRequest =
  typeof DescribeSavingsPlanRatesRequest.Type;

export const DescribeSavingsPlansRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      savingsPlanArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_2)).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      savingsPlanIds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      states: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SavingsPlanState)),
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SavingsPlanFilter)),
      ),
    }),
);

export type DescribeSavingsPlansRequest =
  typeof DescribeSavingsPlansRequest.Type;

export const DescribeSavingsPlansOfferingRatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      savingsPlanOfferingIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_3)),
        ),
      ),
      savingsPlanPaymentOptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SavingsPlanPaymentOption)),
      ),
      savingsPlanTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SavingsPlanType)),
      ),
      products: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SavingsPlanProductType)),
      ),
      serviceCodes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SavingsPlanRateServiceCode)),
      ),
      usageTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(255),
              schemaPattern_4,
            ),
          ),
        ),
      ),
      operations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(255),
              schemaPattern_5,
            ),
          ),
        ),
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SavingsPlanOfferingRateFilterElement),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type DescribeSavingsPlansOfferingRatesRequest =
  typeof DescribeSavingsPlansOfferingRatesRequest.Type;

export const DescribeSavingsPlansOfferingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      offeringIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_3)),
        ),
      ),
      paymentOptions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SavingsPlanPaymentOption)),
      ),
      productType: Schema_optionalKey(
        optionalRestJsonMember(SavingsPlanProductType),
      ),
      planTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SavingsPlanType)),
      ),
      durations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_Number.annotate({ default: 0 }).check(
              Schema_isFinite(),
              Schema_isGreaterThanOrEqualTo(0).annotate({
                expected: "a value greater than or equal to 0",
              }),
            ),
          ),
        ),
      ),
      currencies: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CurrencyCode)),
      ),
      descriptions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_6)),
        ),
      ),
      serviceCodes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(255),
              schemaPattern_7,
            ),
          ),
        ),
      ),
      usageTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(255),
              schemaPattern_4,
            ),
          ),
        ),
      ),
      operations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(255),
              schemaPattern_5,
            ),
          ),
        ),
      ),
      filters: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SavingsPlanOfferingFilterElement)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type DescribeSavingsPlansOfferingsRequest =
  typeof DescribeSavingsPlansOfferingsRequest.Type;

export const SavingsPlanRate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    currency: Schema_optionalKey(optionalRestJsonMember(CurrencyCode)),
    unit: Schema_optionalKey(optionalRestJsonMember(SavingsPlanRateUnit)),
    productType: Schema_optionalKey(
      optionalRestJsonMember(SavingsPlanProductType),
    ),
    serviceCode: Schema_optionalKey(
      optionalRestJsonMember(SavingsPlanRateServiceCode),
    ),
    usageType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    operation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    properties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SavingsPlanRateProperty)),
    ),
  }).annotate({ identifier: "SavingsPlanRate" }),
);

export type SavingsPlanRate = typeof SavingsPlanRate.Type;

export const SavingsPlanOffering = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    offeringId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    productTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SavingsPlanProductType)),
    ),
    planType: Schema_optionalKey(optionalRestJsonMember(SavingsPlanType)),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    paymentOption: Schema_optionalKey(
      optionalRestJsonMember(SavingsPlanPaymentOption),
    ),
    durationSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    currency: Schema_optionalKey(optionalRestJsonMember(CurrencyCode)),
    serviceCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_7,
        ),
      ),
    ),
    usageType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_4,
        ),
      ),
    ),
    operation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_5,
        ),
      ),
    ),
    properties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SavingsPlanOfferingProperty)),
    ),
  }).annotate({ identifier: "SavingsPlanOffering" }),
);

export type SavingsPlanOffering = typeof SavingsPlanOffering.Type;

export const DescribeSavingsPlansOfferingRatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      searchResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SavingsPlanOfferingRate)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type DescribeSavingsPlansOfferingRatesResponseContent =
  typeof DescribeSavingsPlansOfferingRatesResponseContent.Type;

export const DescribeSavingsPlanRatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      savingsPlanId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      searchResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SavingsPlanRate)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type DescribeSavingsPlanRatesResponseContent =
  typeof DescribeSavingsPlanRatesResponseContent.Type;

export const DescribeSavingsPlansOfferingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      searchResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SavingsPlanOffering)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type DescribeSavingsPlansOfferingsResponseContent =
  typeof DescribeSavingsPlansOfferingsResponseContent.Type;
