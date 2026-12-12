// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  type Codec as Schema_Codec,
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
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[^;,]+(\\s*,\\s*[^;,]+){0,1}$", "u"),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*\\S.*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https?:\\/\\/.*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9_/-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/=]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[^\\n]*", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\-\\.]+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9+=;,.@\\-_]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(.)+$", "u")),
);

export const GetListingInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    locale: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    listingId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
  }),
);

export type GetListingInput = {
  readonly locale?: typeof Schema_String.Type;
  readonly listingId: typeof Schema_String.Type;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const AccessDeniedException = ResourceNotFoundException;

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const InternalServerException = ResourceNotFoundException;

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ThrottlingException = ResourceNotFoundException;

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const GetOfferInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    locale: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    offerId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
  }),
);

export type GetOfferInput = {
  readonly locale?: typeof Schema_String.Type;
  readonly offerId: typeof Schema_String.Type;
};

export const GetOfferSetInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    locale: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    offerSetId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
  }),
);

export type GetOfferSetInput = {
  readonly locale?: typeof Schema_String.Type;
  readonly offerSetId: typeof Schema_String.Type;
};

export const GetOfferTermsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    locale: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    offerId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 10 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(8192),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type GetOfferTermsInput = {
  readonly locale?: typeof Schema_String.Type;
  readonly offerId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetProductInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    locale: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    productId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
  }),
);

export type GetProductInput = {
  readonly locale?: typeof Schema_String.Type;
  readonly productId: typeof Schema_String.Type;
};

export const ListFulfillmentOptionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      locale: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      productId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_2,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 25 }).check(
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(8192),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type ListFulfillmentOptionsInput = {
  readonly locale?: typeof Schema_String.Type;
  readonly productId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const Category = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    categoryId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "Category" }),
);

export type Category = {
  readonly categoryId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
};

export const SellerInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sellerProfileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "SellerInformation" }),
);

export type SellerInformation = {
  readonly sellerProfileId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
};

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof Schema_String.Type;

export const DeployedOnAwsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeployedOnAwsStatus" }),
);

export type DeployedOnAwsStatus = typeof Schema_String.Type;

export const SearchFacetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchFacetType" }),
);

export type SearchFacetType = typeof Schema_String.Type;

export const SearchListingsSortBy: Schema_Codec<SearchListingsSortBy> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SearchListingsSortBy" }),
  );

export type SearchListingsSortBy = typeof Schema_String.Type;

export const SearchListingsSortOrder: Schema_Codec<SearchListingsSortOrder> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SearchListingsSortOrder" }),
  );

export type SearchListingsSortOrder = typeof Schema_String.Type;

export const ListingBadgeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListingBadgeType" }),
);

export type ListingBadgeType = typeof Schema_String.Type;

export const FulfillmentOptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FulfillmentOptionType" }),
);

export type FulfillmentOptionType = typeof Schema_String.Type;

export const PricingModelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PricingModelType" }),
);

export type PricingModelType = typeof Schema_String.Type;

export const PricingUnitType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PricingUnitType" }),
);

export type PricingUnitType = typeof Schema_String.Type;

export const PromotionalEmbeddedImage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    url: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(255))),
    ),
  }).annotate({ identifier: "PromotionalEmbeddedImage" }),
);

export type PromotionalEmbeddedImage = {
  readonly title: typeof Schema_String.Type;
  readonly url: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const PromotionalEmbeddedVideo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    title: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    url: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    preview: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    thumbnail: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(255))),
    ),
  }).annotate({ identifier: "PromotionalEmbeddedVideo" }),
);

export type PromotionalEmbeddedVideo = {
  readonly title: typeof Schema_String.Type;
  readonly url: typeof Schema_String.Type;
  readonly preview: typeof Schema_String.Type;
  readonly thumbnail: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const ResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceType" }),
);

export type ResourceType = typeof Schema_String.Type;

export const ResourceContentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceContentType" }),
);

export type ResourceContentType = typeof Schema_String.Type;

export const SellerEngagementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SellerEngagementType" }),
);

export type SellerEngagementType = typeof Schema_String.Type;

export const SellerEngagementContentType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SellerEngagementContentType" }),
);

export type SellerEngagementContentType = typeof Schema_String.Type;

export const UseCase = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "UseCase" }),
);

export type UseCase = {
  readonly description: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const PurchaseOptionBadgeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PurchaseOptionBadgeType" }),
);

export type PurchaseOptionBadgeType = typeof Schema_String.Type;

export const PurchaseOptionFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PurchaseOptionFilterType" }),
);

export type PurchaseOptionFilterType = typeof Schema_String.Type;

export const PurchaseOptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PurchaseOptionType" }),
);

export type PurchaseOptionType = typeof Schema_String.Type;

export const SearchFilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchFilterType" }),
);

export type SearchFilterType = typeof Schema_String.Type;

export const ListingFacet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    parent: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(255))),
    ),
    count: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "ListingFacet" }),
);

export type ListingFacet = {
  readonly value: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly parent?: typeof Schema_String.Type;
  readonly count: typeof Schema_Number.Type;
};

export const ReviewSourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReviewSourceId" }),
);

export type ReviewSourceId = typeof Schema_String.Type;

export const TermType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TermType" }),
);

export type TermType = typeof Schema_String.Type;

export const ScheduleItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    chargeDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    chargeAmount: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "ScheduleItem" }),
);

export type ScheduleItem = {
  readonly chargeDate: typeof Schema_Number.Type;
  readonly chargeAmount: typeof Schema_String.Type;
};

export const BillingPeriodType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BillingPeriodType" }),
);

export type BillingPeriodType = typeof Schema_String.Type;

export const AmazonMachineImageOperatingSystem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      operatingSystemFamilyName: Schema_String,
      operatingSystemName: Schema_String,
      operatingSystemVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "AmazonMachineImageOperatingSystem" }),
  );

export type AmazonMachineImageOperatingSystem = {
  readonly operatingSystemFamilyName: typeof Schema_String.Type;
  readonly operatingSystemName: typeof Schema_String.Type;
  readonly operatingSystemVersion?: typeof Schema_String.Type;
};

export const AmazonMachineImageEbsVolume = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      volumeTypes: Schema_Array(
        Schema_String.check(Schema_isMaxCodePoints(256)),
      ).check(Schema_isMaxLength(20)),
      iops: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "AmazonMachineImageEbsVolume" }),
);

export type AmazonMachineImageEbsVolume = {
  readonly volumeTypes: ReadonlyArray<typeof Schema_String.Type>;
  readonly iops?: typeof Schema_Number.Type;
};

export const AwsSupportedService = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    supportedServiceType: Schema_String,
    displayName: Schema_String,
    description: Schema_String,
  }).annotate({ identifier: "AwsSupportedService" }),
);

export type AwsSupportedService = {
  readonly supportedServiceType: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
};

export const ContainerOperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    operatingSystemFamilyName: Schema_String,
    operatingSystemName: Schema_String,
  }).annotate({ identifier: "ContainerOperatingSystem" }),
);

export type ContainerOperatingSystem = {
  readonly operatingSystemFamilyName: typeof Schema_String.Type;
  readonly operatingSystemName: typeof Schema_String.Type;
};

export const HelmOperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    operatingSystemFamilyName: Schema_String,
    operatingSystemName: Schema_String,
  }).annotate({ identifier: "HelmOperatingSystem" }),
);

export type HelmOperatingSystem = {
  readonly operatingSystemFamilyName: typeof Schema_String.Type;
  readonly operatingSystemName: typeof Schema_String.Type;
};

export const EksAddOnOperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    operatingSystemFamilyName: Schema_String,
    operatingSystemName: Schema_String,
  }).annotate({ identifier: "EksAddOnOperatingSystem" }),
);

export type EksAddOnOperatingSystem = {
  readonly operatingSystemFamilyName: typeof Schema_String.Type;
  readonly operatingSystemName: typeof Schema_String.Type;
};

export const DataArtifact = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_String,
    dataClassification: Schema_String,
  }).annotate({ identifier: "DataArtifact" }),
);

export type DataArtifact = {
  readonly description?: typeof Schema_String.Type;
  readonly resourceArn?: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
  readonly dataClassification: typeof Schema_String.Type;
};

export const SaasQuickLaunchStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SaasQuickLaunchStatus" }),
);

export type SaasQuickLaunchStatus = typeof Schema_String.Type;

export const SageMakerAlgorithmRecommendation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      recommendedBatchTransformInstanceType: Schema_String,
      recommendedRealtimeInferenceInstanceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      recommendedTrainingInstanceType: Schema_String,
    }).annotate({ identifier: "SageMakerAlgorithmRecommendation" }),
  );

export type SageMakerAlgorithmRecommendation = {
  readonly recommendedBatchTransformInstanceType: typeof Schema_String.Type;
  readonly recommendedRealtimeInferenceInstanceType?: typeof Schema_String.Type;
  readonly recommendedTrainingInstanceType: typeof Schema_String.Type;
};

export const SageMakerModelRecommendation = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      recommendedBatchTransformInstanceType: Schema_String,
      recommendedRealtimeInferenceInstanceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "SageMakerModelRecommendation" }),
);

export type SageMakerModelRecommendation = {
  readonly recommendedBatchTransformInstanceType: typeof Schema_String.Type;
  readonly recommendedRealtimeInferenceInstanceType?: typeof Schema_String.Type;
};

export const LegalDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LegalDocumentType" }),
);

export type LegalDocumentType = typeof Schema_String.Type;

export const FixedPercentage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    percentageValue: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "FixedPercentage" }),
);

export type FixedPercentage = {
  readonly percentageValue: typeof Schema_String.Type;
};

export const PercentageRange = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    minimumValue: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
    maximumValue: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
    defaultValue: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "PercentageRange" }),
);

export type PercentageRange = {
  readonly minimumValue: typeof Schema_String.Type;
  readonly maximumValue: typeof Schema_String.Type;
  readonly defaultValue: typeof Schema_String.Type;
};

export const AmazonMachineImageSecurityGroup = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      protocol: Schema_String,
      fromPort: Schema_Number.check(Schema_isFinite()),
      toPort: Schema_Number.check(Schema_isFinite()),
      cidrIpAddresses: Schema_Array(Schema_String),
    }).annotate({ identifier: "AmazonMachineImageSecurityGroup" }),
);

export type AmazonMachineImageSecurityGroup = {
  readonly protocol: typeof Schema_String.Type;
  readonly fromPort: typeof Schema_Number.Type;
  readonly toPort: typeof Schema_Number.Type;
  readonly cidrIpAddresses: ReadonlyArray<typeof Schema_String.Type>;
};

export const SelectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SelectorType" }),
);

export type SelectorType = typeof Schema_String.Type;

export const RateCardConstraintType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RateCardConstraintType" }),
);

export type RateCardConstraintType = typeof Schema_String.Type;

export const DimensionLabelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DimensionLabelType" }),
);

export type DimensionLabelType = typeof Schema_String.Type;

export const PaymentScheduleEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    chargeDateOffset: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
    chargePercentage: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
    dayOfMonth: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(31).annotate({
            expected: "a value less than or equal to 31",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "PaymentScheduleEntry" }),
);

export type PaymentScheduleEntry = {
  readonly chargeDateOffset: typeof Schema_String.Type;
  readonly chargePercentage: typeof Schema_String.Type;
  readonly dayOfMonth?: typeof Schema_Number.Type;
};

export const ProductInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    productId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    productName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    manufacturer: SellerInformation,
  }).annotate({ identifier: "ProductInformation" }),
);

export type ProductInformation = {
  readonly productId: typeof Schema_String.Type;
  readonly productName: typeof Schema_String.Type;
  readonly manufacturer: SellerInformation;
};

export const OfferInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    offerId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    offerName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(255))),
    ),
    sellerOfRecord: SellerInformation,
  }).annotate({ identifier: "OfferInformation" }),
);

export type OfferInformation = {
  readonly offerId: typeof Schema_String.Type;
  readonly offerName?: typeof Schema_String.Type;
  readonly sellerOfRecord: SellerInformation;
};

export const OfferSetInformation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    offerSetId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    sellerOfRecord: SellerInformation,
  }).annotate({ identifier: "OfferSetInformation" }),
);

export type OfferSetInformation = {
  readonly offerSetId: typeof Schema_String.Type;
  readonly sellerOfRecord: SellerInformation;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
  }),
);

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
  readonly reason?: ValidationExceptionReason;
};

export const ListingBadge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    badgeType: ListingBadgeType,
  }).annotate({ identifier: "ListingBadge" }),
);

export type ListingBadge = {
  readonly displayName: typeof Schema_String.Type;
  readonly badgeType: ListingBadgeType;
};

export const FulfillmentOptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fulfillmentOptionType: FulfillmentOptionType,
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "FulfillmentOptionSummary" }),
);

export type FulfillmentOptionSummary = {
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly displayName: typeof Schema_String.Type;
};

export const CloudFormationFulfillmentOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      fulfillmentOptionId: Schema_String,
      fulfillmentOptionName: Schema_String,
      fulfillmentOptionType: FulfillmentOptionType,
      fulfillmentOptionDisplayName: Schema_String,
      fulfillmentOptionVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      releaseNotes: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      usageInstructions: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      availableFromTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      shortDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
      longDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(8192)),
        ),
      ),
    }).annotate({ identifier: "CloudFormationFulfillmentOption" }),
);

export type CloudFormationFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionName: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
  readonly fulfillmentOptionVersion?: typeof Schema_String.Type;
  readonly releaseNotes?: typeof Schema_String.Type;
  readonly usageInstructions?: typeof Schema_String.Type;
  readonly availableFromTime?: typeof Schema_Number.Type;
  readonly shortDescription?: typeof Schema_String.Type;
  readonly longDescription?: typeof Schema_String.Type;
};

export const ProfessionalServicesFulfillmentOption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      fulfillmentOptionId: Schema_String,
      fulfillmentOptionType: FulfillmentOptionType,
      fulfillmentOptionDisplayName: Schema_String,
    }).annotate({ identifier: "ProfessionalServicesFulfillmentOption" }),
  );

export type ProfessionalServicesFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
};

export const PricingModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pricingModelType: PricingModelType,
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "PricingModel" }),
);

export type PricingModel = {
  readonly pricingModelType: PricingModelType;
  readonly displayName: typeof Schema_String.Type;
};

export const PricingUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    pricingUnitType: PricingUnitType,
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "PricingUnit" }),
);

export type PricingUnit = {
  readonly pricingUnitType: PricingUnitType;
  readonly displayName: typeof Schema_String.Type;
};

export const PromotionalMedia = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        embeddedImage: PromotionalEmbeddedImage,
      }).annotate({ title: "embeddedImage" }),
      Schema_Struct({
        embeddedVideo: PromotionalEmbeddedVideo,
      }).annotate({ title: "embeddedVideo" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PromotionalMedia" }),
);

export type PromotionalMedia =
  | {
      readonly embeddedImage: PromotionalEmbeddedImage;
    }
  | {
      readonly embeddedVideo: PromotionalEmbeddedVideo;
    };

export const Resource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceType: ResourceType,
    contentType: ResourceContentType,
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(255))),
    ),
  }).annotate({ identifier: "Resource" }),
);

export type Resource = {
  readonly resourceType: ResourceType;
  readonly contentType: ResourceContentType;
  readonly value: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
};

export const SellerEngagement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    engagementType: SellerEngagementType,
    contentType: SellerEngagementContentType,
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "SellerEngagement" }),
);

export type SellerEngagement = {
  readonly engagementType: SellerEngagementType;
  readonly contentType: SellerEngagementContentType;
  readonly value: typeof Schema_String.Type;
};

export const UseCaseEntry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    useCase: UseCase,
  }).annotate({ identifier: "UseCaseEntry" }),
);

export type UseCaseEntry = {
  readonly useCase: UseCase;
};

export const PurchaseOptionBadge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    badgeType: PurchaseOptionBadgeType,
  }).annotate({ identifier: "PurchaseOptionBadge" }),
);

export type PurchaseOptionBadge = {
  readonly displayName: typeof Schema_String.Type;
  readonly badgeType: PurchaseOptionBadgeType;
};

export const PurchaseOptionFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filterType: PurchaseOptionFilterType,
    filterValues: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_2,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
  }).annotate({ identifier: "PurchaseOptionFilter" }),
);

export type PurchaseOptionFilter = {
  readonly filterType: PurchaseOptionFilterType;
  readonly filterValues: ReadonlyArray<typeof Schema_String.Type>;
};

export const SearchFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    filterType: SearchFilterType,
    filterValues: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(30)),
  }).annotate({ identifier: "SearchFilter" }),
);

export type SearchFilter = {
  readonly filterType: SearchFilterType;
  readonly filterValues: ReadonlyArray<typeof Schema_String.Type>;
};

export const TypeToFacetMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(ListingFacet).check(Schema_isMaxLength(100)),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TypeToFacetMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TypeToFacetMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<ListingFacet>>
>;

export const ReviewSourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    sourceId: ReviewSourceId,
    sourceUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    averageRating: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    totalReviews: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "ReviewSourceSummary" }),
);

export type ReviewSourceSummary = {
  readonly sourceName: typeof Schema_String.Type;
  readonly sourceId: ReviewSourceId;
  readonly sourceUrl?: typeof Schema_String.Type;
  readonly averageRating: typeof Schema_String.Type;
  readonly totalReviews: typeof Schema_Number.Type;
};

export const ByolPricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
    type: TermType,
  }).annotate({ identifier: "ByolPricingTerm" }),
);

export type ByolPricingTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
};

export const SupportTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
    type: TermType,
    refundPolicy: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "SupportTerm" }),
);

export type SupportTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly refundPolicy: typeof Schema_String.Type;
};

export const ValidityTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
    type: TermType,
    agreementDuration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_11,
        ),
      ),
    ),
    agreementEndDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    agreementStartDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ValidityTerm" }),
);

export type ValidityTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly agreementDuration?: typeof Schema_String.Type;
  readonly agreementEndDate?: typeof Schema_Number.Type;
  readonly agreementStartDate?: typeof Schema_Number.Type;
};

export const VariablePaymentTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
    type: TermType,
    currencyCode: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(3),
      schemaPattern_10,
    ),
    maxTotalChargeAmount: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "VariablePaymentTerm" }),
);

export type VariablePaymentTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly currencyCode: typeof Schema_String.Type;
  readonly maxTotalChargeAmount: typeof Schema_String.Type;
};

export const NetPaymentTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
    type: TermType,
    paymentDuePeriod: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "NetPaymentTerm" }),
);

export type NetPaymentTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly paymentDuePeriod: typeof Schema_String.Type;
};

export const PaymentScheduleTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
    type: TermType,
    currencyCode: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(3),
      schemaPattern_10,
    ),
    schedule: Schema_Array(ScheduleItem),
  }).annotate({ identifier: "PaymentScheduleTerm" }),
);

export type PaymentScheduleTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly currencyCode: typeof Schema_String.Type;
  readonly schedule: ReadonlyArray<ScheduleItem>;
};

export const RecurringPaymentTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
    type: TermType,
    currencyCode: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(3),
      schemaPattern_10,
    ),
    billingPeriod: BillingPeriodType,
    price: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "RecurringPaymentTerm" }),
);

export type RecurringPaymentTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly currencyCode: typeof Schema_String.Type;
  readonly billingPeriod: BillingPeriodType;
  readonly price: typeof Schema_String.Type;
};

export const ApiFulfillmentOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fulfillmentOptionId: Schema_String,
    fulfillmentOptionType: FulfillmentOptionType,
    fulfillmentOptionDisplayName: Schema_String,
    usageInstructions: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    awsSupportedServices: Schema_Array(AwsSupportedService),
  }).annotate({ identifier: "ApiFulfillmentOption" }),
);

export type ApiFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
  readonly usageInstructions?: typeof Schema_String.Type;
  readonly awsSupportedServices: ReadonlyArray<AwsSupportedService>;
};

export const ContainerFulfillmentOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fulfillmentOptionId: Schema_String,
    fulfillmentOptionName: Schema_String,
    fulfillmentOptionType: FulfillmentOptionType,
    fulfillmentOptionDisplayName: Schema_String,
    fulfillmentOptionVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    operatingSystems: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ContainerOperatingSystem)),
    ),
    awsSupportedServices: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AwsSupportedService)),
    ),
    releaseNotes: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    usageInstructions: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "ContainerFulfillmentOption" }),
);

export type ContainerFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionName: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
  readonly fulfillmentOptionVersion?: typeof Schema_String.Type;
  readonly operatingSystems?: ReadonlyArray<ContainerOperatingSystem>;
  readonly awsSupportedServices?: ReadonlyArray<AwsSupportedService>;
  readonly releaseNotes?: typeof Schema_String.Type;
  readonly usageInstructions?: typeof Schema_String.Type;
};

export const Ec2ImageBuilderComponentFulfillmentOption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      fulfillmentOptionId: Schema_String,
      fulfillmentOptionName: Schema_String,
      fulfillmentOptionType: FulfillmentOptionType,
      fulfillmentOptionDisplayName: Schema_String,
      fulfillmentOptionVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      operatingSystems: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ContainerOperatingSystem)),
      ),
      awsSupportedServices: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AwsSupportedService)),
      ),
      releaseNotes: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      usageInstructions: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "Ec2ImageBuilderComponentFulfillmentOption" }),
  );

export type Ec2ImageBuilderComponentFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionName: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
  readonly fulfillmentOptionVersion?: typeof Schema_String.Type;
  readonly operatingSystems?: ReadonlyArray<ContainerOperatingSystem>;
  readonly awsSupportedServices?: ReadonlyArray<AwsSupportedService>;
  readonly releaseNotes?: typeof Schema_String.Type;
  readonly usageInstructions?: typeof Schema_String.Type;
};

export const HelmFulfillmentOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fulfillmentOptionId: Schema_String,
    fulfillmentOptionName: Schema_String,
    fulfillmentOptionType: FulfillmentOptionType,
    fulfillmentOptionDisplayName: Schema_String,
    fulfillmentOptionVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    operatingSystems: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(HelmOperatingSystem)),
    ),
    releaseNotes: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    awsSupportedServices: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AwsSupportedService)),
    ),
    usageInstructions: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "HelmFulfillmentOption" }),
);

export type HelmFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionName: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
  readonly fulfillmentOptionVersion?: typeof Schema_String.Type;
  readonly operatingSystems?: ReadonlyArray<HelmOperatingSystem>;
  readonly releaseNotes?: typeof Schema_String.Type;
  readonly awsSupportedServices?: ReadonlyArray<AwsSupportedService>;
  readonly usageInstructions?: typeof Schema_String.Type;
};

export const EksAddOnFulfillmentOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fulfillmentOptionId: Schema_String,
    fulfillmentOptionName: Schema_String,
    fulfillmentOptionType: FulfillmentOptionType,
    fulfillmentOptionDisplayName: Schema_String,
    fulfillmentOptionVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    operatingSystems: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EksAddOnOperatingSystem)),
    ),
    releaseNotes: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    usageInstructions: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    awsSupportedServices: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AwsSupportedService)),
    ),
  }).annotate({ identifier: "EksAddOnFulfillmentOption" }),
);

export type EksAddOnFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionName: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
  readonly fulfillmentOptionVersion?: typeof Schema_String.Type;
  readonly operatingSystems?: ReadonlyArray<EksAddOnOperatingSystem>;
  readonly releaseNotes?: typeof Schema_String.Type;
  readonly usageInstructions?: typeof Schema_String.Type;
  readonly awsSupportedServices?: ReadonlyArray<AwsSupportedService>;
};

export const DataExchangeFulfillmentOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      fulfillmentOptionId: Schema_String,
      fulfillmentOptionType: FulfillmentOptionType,
      fulfillmentOptionDisplayName: Schema_String,
      dataArtifacts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataArtifact)),
      ),
    }).annotate({ identifier: "DataExchangeFulfillmentOption" }),
);

export type DataExchangeFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
  readonly dataArtifacts?: ReadonlyArray<DataArtifact>;
};

export const SaasFulfillmentOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fulfillmentOptionId: Schema_String,
    fulfillmentOptionType: FulfillmentOptionType,
    fulfillmentOptionDisplayName: Schema_String,
    fulfillmentUrl: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    usageInstructions: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    availableFromTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    launchUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    quickLaunch: SaasQuickLaunchStatus,
  }).annotate({ identifier: "SaasFulfillmentOption" }),
);

export type SaasFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
  readonly fulfillmentUrl?: typeof Schema_String.Type;
  readonly usageInstructions?: typeof Schema_String.Type;
  readonly availableFromTime?: typeof Schema_Number.Type;
  readonly launchUrl?: typeof Schema_String.Type;
  readonly quickLaunch: SaasQuickLaunchStatus;
};

export const SageMakerAlgorithmFulfillmentOption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      fulfillmentOptionId: Schema_String,
      fulfillmentOptionType: FulfillmentOptionType,
      fulfillmentOptionDisplayName: Schema_String,
      fulfillmentOptionVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      releaseNotes: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      usageInstructions: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      recommendation: Schema_optionalKey(
        optionalRestJsonMember(SageMakerAlgorithmRecommendation),
      ),
    }).annotate({ identifier: "SageMakerAlgorithmFulfillmentOption" }),
  );

export type SageMakerAlgorithmFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
  readonly fulfillmentOptionVersion?: typeof Schema_String.Type;
  readonly releaseNotes?: typeof Schema_String.Type;
  readonly usageInstructions?: typeof Schema_String.Type;
  readonly recommendation?: SageMakerAlgorithmRecommendation;
};

export const SageMakerModelFulfillmentOption = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      fulfillmentOptionId: Schema_String,
      fulfillmentOptionType: FulfillmentOptionType,
      fulfillmentOptionDisplayName: Schema_String,
      fulfillmentOptionVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      releaseNotes: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      usageInstructions: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      recommendation: Schema_optionalKey(
        optionalRestJsonMember(SageMakerModelRecommendation),
      ),
      supportedContentTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(Schema_isMaxCodePoints(256))).check(
            Schema_isMaxLength(50),
          ),
        ),
      ),
      supportedResponseMimeTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(Schema_isMaxCodePoints(256))).check(
            Schema_isMaxLength(50),
          ),
        ),
      ),
    }).annotate({ identifier: "SageMakerModelFulfillmentOption" }),
);

export type SageMakerModelFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
  readonly fulfillmentOptionVersion?: typeof Schema_String.Type;
  readonly releaseNotes?: typeof Schema_String.Type;
  readonly usageInstructions?: typeof Schema_String.Type;
  readonly recommendation?: SageMakerModelRecommendation;
  readonly supportedContentTypes?: ReadonlyArray<typeof Schema_String.Type>;
  readonly supportedResponseMimeTypes?: ReadonlyArray<
    typeof Schema_String.Type
  >;
};

export const DocumentItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: LegalDocumentType,
    url: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    version: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DocumentItem" }),
);

export type DocumentItem = {
  readonly type: LegalDocumentType;
  readonly url: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
};

export const PriceIncrease = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        fixedPercentage: FixedPercentage,
      }).annotate({ title: "fixedPercentage" }),
      Schema_Struct({
        percentageRange: PercentageRange,
      }).annotate({ title: "percentageRange" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PriceIncrease" }),
);

export type PriceIncrease =
  | {
      readonly fixedPercentage: FixedPercentage;
    }
  | {
      readonly percentageRange: PercentageRange;
    };

export const AmazonMachineImageRecommendation =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceType: Schema_String,
      securityGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AmazonMachineImageSecurityGroup)),
      ),
    }).annotate({ identifier: "AmazonMachineImageRecommendation" }),
  );

export type AmazonMachineImageRecommendation = {
  readonly instanceType: typeof Schema_String.Type;
  readonly securityGroups?: ReadonlyArray<AmazonMachineImageSecurityGroup>;
};

export const Selector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: SelectorType,
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "Selector" }),
);

export type Selector = {
  readonly type: SelectorType;
  readonly value: typeof Schema_String.Type;
};

export const Constraints = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    multipleDimensionSelection: RateCardConstraintType,
    quantityConfiguration: RateCardConstraintType,
  }).annotate({ identifier: "Constraints" }),
);

export type Constraints = {
  readonly multipleDimensionSelection: RateCardConstraintType;
  readonly quantityConfiguration: RateCardConstraintType;
};

export const DimensionLabel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    labelType: DimensionLabelType,
    labelValue: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "DimensionLabel" }),
);

export type DimensionLabel = {
  readonly labelType: DimensionLabelType;
  readonly labelValue: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
};

export const PaymentScheduleTermTemplate = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      schedule: Schema_Array(PaymentScheduleEntry).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(200),
      ),
    }).annotate({ identifier: "PaymentScheduleTermTemplate" }),
);

export type PaymentScheduleTermTemplate = {
  readonly schedule: ReadonlyArray<PaymentScheduleEntry>;
};

export const ListingSummaryAssociatedEntity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      product: Schema_optionalKey(optionalRestJsonMember(ProductInformation)),
    }).annotate({ identifier: "ListingSummaryAssociatedEntity" }),
);

export type ListingSummaryAssociatedEntity = {
  readonly product?: ProductInformation;
};

export const ListingAssociatedEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    product: Schema_optionalKey(optionalRestJsonMember(ProductInformation)),
    offer: Schema_optionalKey(optionalRestJsonMember(OfferInformation)),
  }).annotate({ identifier: "ListingAssociatedEntity" }),
);

export type ListingAssociatedEntity = {
  readonly product?: ProductInformation;
  readonly offer?: OfferInformation;
};

export const OfferSetAssociatedEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    product: ProductInformation,
    offer: OfferInformation,
  }).annotate({ identifier: "OfferSetAssociatedEntity" }),
);

export type OfferSetAssociatedEntity = {
  readonly product: ProductInformation;
  readonly offer: OfferInformation;
};

export const OfferAssociatedEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    product: ProductInformation,
    offerSet: Schema_optionalKey(optionalRestJsonMember(OfferSetInformation)),
  }).annotate({ identifier: "OfferAssociatedEntity" }),
);

export type OfferAssociatedEntity = {
  readonly product: ProductInformation;
  readonly offerSet?: OfferSetInformation;
};

export const PurchaseOptionAssociatedEntity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      product: ProductInformation,
      offer: OfferInformation,
      offerSet: Schema_optionalKey(optionalRestJsonMember(OfferSetInformation)),
    }).annotate({ identifier: "PurchaseOptionAssociatedEntity" }),
);

export type PurchaseOptionAssociatedEntity = {
  readonly product: ProductInformation;
  readonly offer: OfferInformation;
  readonly offerSet?: OfferSetInformation;
};

export const GetProductResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    locale: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    productId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    catalog: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    productName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    manufacturer: SellerInformation,
    deployedOnAws: DeployedOnAwsStatus,
    shortDescription: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    longDescription: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32768),
      schemaPattern_3,
    ),
    logoThumbnailUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    fulfillmentOptionSummaries: Schema_Array(FulfillmentOptionSummary).check(
      Schema_isMaxLength(20),
    ),
    categories: Schema_Array(Category).check(Schema_isMaxLength(30)),
    highlights: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_3,
      ),
    ).check(Schema_isMaxLength(10)),
    promotionalMedia: Schema_Array(PromotionalMedia).check(
      Schema_isMaxLength(100),
    ),
    resources: Schema_Array(Resource).check(Schema_isMaxLength(100)),
    sellerEngagements: Schema_Array(SellerEngagement).check(
      Schema_isMaxLength(100),
    ),
    listingId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
  }),
);

export type GetProductResponseContent = {
  readonly locale?: typeof Schema_String.Type;
  readonly productId: typeof Schema_String.Type;
  readonly catalog: typeof Schema_String.Type;
  readonly productName: typeof Schema_String.Type;
  readonly manufacturer: SellerInformation;
  readonly deployedOnAws: DeployedOnAwsStatus;
  readonly shortDescription: typeof Schema_String.Type;
  readonly longDescription: typeof Schema_String.Type;
  readonly logoThumbnailUrl: typeof Schema_String.Type;
  readonly fulfillmentOptionSummaries: ReadonlyArray<FulfillmentOptionSummary>;
  readonly categories: ReadonlyArray<Category>;
  readonly highlights: ReadonlyArray<typeof Schema_String.Type>;
  readonly promotionalMedia: ReadonlyArray<PromotionalMedia>;
  readonly resources: ReadonlyArray<Resource>;
  readonly sellerEngagements: ReadonlyArray<SellerEngagement>;
  readonly listingId: typeof Schema_String.Type;
};

export const ListPurchaseOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    locale: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PurchaseOptionFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(10),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 25 }).check(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(8192),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type ListPurchaseOptionsInput = {
  readonly locale?: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<PurchaseOptionFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SearchFacetsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    locale: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    searchText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(30),
        ),
      ),
    ),
    facetTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchFacetType).check(Schema_isMaxLength(30)),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(8192),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type SearchFacetsInput = {
  readonly locale?: typeof Schema_String.Type;
  readonly searchText?: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<SearchFilter>;
  readonly facetTypes?: ReadonlyArray<SearchFacetType>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SearchListingsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    locale: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    searchText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    filters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchFilter).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(30),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 25 }).check(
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
    sortBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<SearchListingsSortBy> => SearchListingsSortBy,
        ).annotate({ default: "RELEVANCE" }),
      ),
    ),
    sortOrder: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<SearchListingsSortOrder> => SearchListingsSortOrder,
        ).annotate({ default: "DESCENDING" }),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(8192),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type SearchListingsInput = {
  readonly locale?: typeof Schema_String.Type;
  readonly searchText?: typeof Schema_String.Type;
  readonly filters?: ReadonlyArray<SearchFilter>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly sortBy?: SearchListingsSortBy;
  readonly sortOrder?: SearchListingsSortOrder;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SearchFacetsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      totalResults: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      listingFacets: TypeToFacetMap,
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(8192),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type SearchFacetsResponseContent = {
  readonly totalResults: typeof Schema_Number.Type;
  readonly listingFacets: TypeToFacetMap;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ReviewSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reviewSourceSummaries: Schema_Array(ReviewSourceSummary).check(
      Schema_isMaxLength(10),
    ),
  }).annotate({ identifier: "ReviewSummary" }),
);

export type ReviewSummary = {
  readonly reviewSourceSummaries: ReadonlyArray<ReviewSourceSummary>;
};

export const LegalTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
    type: TermType,
    documents: Schema_Array(DocumentItem),
  }).annotate({ identifier: "LegalTerm" }),
);

export type LegalTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly documents: ReadonlyArray<DocumentItem>;
};

export const AmazonMachineImageFulfillmentOption =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      fulfillmentOptionId: Schema_String,
      fulfillmentOptionName: Schema_String,
      fulfillmentOptionVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      fulfillmentOptionType: FulfillmentOptionType,
      fulfillmentOptionDisplayName: Schema_String,
      operatingSystems: Schema_Array(AmazonMachineImageOperatingSystem),
      recommendation: Schema_optionalKey(
        optionalRestJsonMember(AmazonMachineImageRecommendation),
      ),
      releaseNotes: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      usageInstructions: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      availableFromTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      accessUrlTemplate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1024)),
        ),
      ),
      architecture: Schema_String.check(Schema_isMaxCodePoints(256)),
      amiAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(1024)),
        ),
      ),
      ebsVolume: Schema_optionalKey(
        optionalRestJsonMember(AmazonMachineImageEbsVolume),
      ),
      shortDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(4096)),
        ),
      ),
    }).annotate({ identifier: "AmazonMachineImageFulfillmentOption" }),
  );

export type AmazonMachineImageFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionName: typeof Schema_String.Type;
  readonly fulfillmentOptionVersion?: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
  readonly operatingSystems: ReadonlyArray<AmazonMachineImageOperatingSystem>;
  readonly recommendation?: AmazonMachineImageRecommendation;
  readonly releaseNotes?: typeof Schema_String.Type;
  readonly usageInstructions?: typeof Schema_String.Type;
  readonly availableFromTime?: typeof Schema_Number.Type;
  readonly accessUrlTemplate?: typeof Schema_String.Type;
  readonly architecture: typeof Schema_String.Type;
  readonly amiAlias?: typeof Schema_String.Type;
  readonly ebsVolume?: AmazonMachineImageEbsVolume;
  readonly shortDescription?: typeof Schema_String.Type;
};

export const GrantItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dimensionKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_11,
        ),
      ),
    ),
    dimensionLabels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DimensionLabel)),
    ),
    unit: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
    maxQuantity: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "GrantItem" }),
);

export type GrantItem = {
  readonly dimensionKey: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dimensionLabels?: ReadonlyArray<DimensionLabel>;
  readonly unit: typeof Schema_String.Type;
  readonly maxQuantity?: typeof Schema_Number.Type;
};

export const RateCardItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dimensionKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
    displayName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_11,
        ),
      ),
    ),
    dimensionLabels: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DimensionLabel)),
    ),
    unit: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
    price: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "RateCardItem" }),
);

export type RateCardItem = {
  readonly dimensionKey: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dimensionLabels?: ReadonlyArray<DimensionLabel>;
  readonly unit: typeof Schema_String.Type;
  readonly price: typeof Schema_String.Type;
};

export const TermTemplate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        paymentScheduleTermTemplate: PaymentScheduleTermTemplate,
      }).annotate({ title: "paymentScheduleTermTemplate" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TermTemplate" }),
);

export type TermTemplate = {
  readonly paymentScheduleTermTemplate: PaymentScheduleTermTemplate;
};

export const GetOfferSetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    locale: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    offerSetId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    catalog: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    offerSetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    availableFromTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    expirationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    buyerNotes: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(255))),
    ),
    sellerOfRecord: SellerInformation,
    badges: Schema_Array(PurchaseOptionBadge).check(Schema_isMaxLength(20)),
    associatedEntities: Schema_Array(OfferSetAssociatedEntity).check(
      Schema_isMaxLength(100),
    ),
  }),
);

export type GetOfferSetResponseContent = {
  readonly locale?: typeof Schema_String.Type;
  readonly offerSetId: typeof Schema_String.Type;
  readonly catalog: typeof Schema_String.Type;
  readonly offerSetName?: typeof Schema_String.Type;
  readonly availableFromTime?: typeof Schema_Number.Type;
  readonly expirationTime?: typeof Schema_Number.Type;
  readonly buyerNotes?: typeof Schema_String.Type;
  readonly sellerOfRecord: SellerInformation;
  readonly badges: ReadonlyArray<PurchaseOptionBadge>;
  readonly associatedEntities: ReadonlyArray<OfferSetAssociatedEntity>;
};

export const GetOfferResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    locale: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    offerId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    catalog: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    offerName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(255))),
    ),
    expirationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    availableFromTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    sellerOfRecord: SellerInformation,
    associatedEntities: Schema_Array(OfferAssociatedEntity).check(
      Schema_isMaxLength(100),
    ),
    agreementProposalId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    replacementAgreementId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    pricingModel: PricingModel,
    badges: Schema_Array(PurchaseOptionBadge).check(Schema_isMaxLength(20)),
  }),
);

export type GetOfferResponseContent = {
  readonly locale?: typeof Schema_String.Type;
  readonly offerId: typeof Schema_String.Type;
  readonly catalog: typeof Schema_String.Type;
  readonly offerName?: typeof Schema_String.Type;
  readonly expirationTime?: typeof Schema_Number.Type;
  readonly availableFromTime?: typeof Schema_Number.Type;
  readonly sellerOfRecord: SellerInformation;
  readonly associatedEntities: ReadonlyArray<OfferAssociatedEntity>;
  readonly agreementProposalId: typeof Schema_String.Type;
  readonly replacementAgreementId?: typeof Schema_String.Type;
  readonly pricingModel: PricingModel;
  readonly badges: ReadonlyArray<PurchaseOptionBadge>;
};

export const PurchaseOptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    purchaseOptionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    catalog: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    purchaseOptionType: PurchaseOptionType,
    purchaseOptionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    availableFromTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    expirationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    sellerOfRecord: SellerInformation,
    badges: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(PurchaseOptionBadge).check(Schema_isMaxLength(20)),
      ),
    ),
    associatedEntities: Schema_Array(PurchaseOptionAssociatedEntity).check(
      Schema_isMaxLength(100),
    ),
  }).annotate({ identifier: "PurchaseOptionSummary" }),
);

export type PurchaseOptionSummary = {
  readonly purchaseOptionId: typeof Schema_String.Type;
  readonly catalog: typeof Schema_String.Type;
  readonly purchaseOptionType: PurchaseOptionType;
  readonly purchaseOptionName?: typeof Schema_String.Type;
  readonly availableFromTime?: typeof Schema_Number.Type;
  readonly expirationTime?: typeof Schema_Number.Type;
  readonly sellerOfRecord: SellerInformation;
  readonly badges?: ReadonlyArray<PurchaseOptionBadge>;
  readonly associatedEntities: ReadonlyArray<PurchaseOptionAssociatedEntity>;
};

export const GetListingResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    locale: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    associatedEntities: Schema_Array(ListingAssociatedEntity).check(
      Schema_isMaxLength(100),
    ),
    badges: Schema_Array(ListingBadge).check(Schema_isMaxLength(20)),
    catalog: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    categories: Schema_Array(Category).check(Schema_isMaxLength(30)),
    fulfillmentOptionSummaries: Schema_Array(FulfillmentOptionSummary).check(
      Schema_isMaxLength(20),
    ),
    highlights: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_3,
      ),
    ).check(Schema_isMaxLength(10)),
    integrationGuide: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(255))),
    ),
    listingId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    listingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    logoThumbnailUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    longDescription: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32768),
      schemaPattern_3,
    ),
    pricingModels: Schema_Array(PricingModel).check(Schema_isMaxLength(20)),
    pricingUnits: Schema_Array(PricingUnit).check(Schema_isMaxLength(20)),
    promotionalMedia: Schema_Array(PromotionalMedia).check(
      Schema_isMaxLength(100),
    ),
    publisher: SellerInformation,
    resources: Schema_Array(Resource).check(Schema_isMaxLength(100)),
    reviewSummary: Schema_optionalKey(optionalRestJsonMember(ReviewSummary)),
    sellerEngagements: Schema_Array(SellerEngagement).check(
      Schema_isMaxLength(100),
    ),
    shortDescription: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    useCases: Schema_Array(UseCaseEntry).check(Schema_isMaxLength(100)),
  }),
);

export type GetListingResponseContent = {
  readonly locale?: typeof Schema_String.Type;
  readonly associatedEntities: ReadonlyArray<ListingAssociatedEntity>;
  readonly badges: ReadonlyArray<ListingBadge>;
  readonly catalog: typeof Schema_String.Type;
  readonly categories: ReadonlyArray<Category>;
  readonly fulfillmentOptionSummaries: ReadonlyArray<FulfillmentOptionSummary>;
  readonly highlights: ReadonlyArray<typeof Schema_String.Type>;
  readonly integrationGuide?: typeof Schema_String.Type;
  readonly listingId: typeof Schema_String.Type;
  readonly listingName: typeof Schema_String.Type;
  readonly logoThumbnailUrl: typeof Schema_String.Type;
  readonly longDescription: typeof Schema_String.Type;
  readonly pricingModels: ReadonlyArray<PricingModel>;
  readonly pricingUnits: ReadonlyArray<PricingUnit>;
  readonly promotionalMedia: ReadonlyArray<PromotionalMedia>;
  readonly publisher: SellerInformation;
  readonly resources: ReadonlyArray<Resource>;
  readonly reviewSummary?: ReviewSummary;
  readonly sellerEngagements: ReadonlyArray<SellerEngagement>;
  readonly shortDescription: typeof Schema_String.Type;
  readonly useCases: ReadonlyArray<UseCaseEntry>;
};

export const ListingSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    listingId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    listingName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    publisher: SellerInformation,
    fulfillmentOptionSummaries: Schema_Array(FulfillmentOptionSummary).check(
      Schema_isMaxLength(20),
    ),
    catalog: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_2,
    ),
    shortDescription: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    logoThumbnailUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    categories: Schema_Array(Category).check(Schema_isMaxLength(30)),
    badges: Schema_Array(ListingBadge).check(Schema_isMaxLength(20)),
    reviewSummary: ReviewSummary,
    pricingModels: Schema_Array(PricingModel).check(Schema_isMaxLength(20)),
    pricingUnits: Schema_Array(PricingUnit).check(Schema_isMaxLength(20)),
    associatedEntities: Schema_Array(ListingSummaryAssociatedEntity).check(
      Schema_isMaxLength(50),
    ),
  }).annotate({ identifier: "ListingSummary" }),
);

export type ListingSummary = {
  readonly listingId: typeof Schema_String.Type;
  readonly listingName: typeof Schema_String.Type;
  readonly publisher: SellerInformation;
  readonly fulfillmentOptionSummaries: ReadonlyArray<FulfillmentOptionSummary>;
  readonly catalog: typeof Schema_String.Type;
  readonly shortDescription: typeof Schema_String.Type;
  readonly logoThumbnailUrl: typeof Schema_String.Type;
  readonly categories: ReadonlyArray<Category>;
  readonly badges: ReadonlyArray<ListingBadge>;
  readonly reviewSummary: ReviewSummary;
  readonly pricingModels: ReadonlyArray<PricingModel>;
  readonly pricingUnits: ReadonlyArray<PricingUnit>;
  readonly associatedEntities: ReadonlyArray<ListingSummaryAssociatedEntity>;
};

export const FulfillmentOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        amazonMachineImageFulfillmentOption:
          AmazonMachineImageFulfillmentOption,
      }).annotate({ title: "amazonMachineImageFulfillmentOption" }),
      Schema_Struct({
        apiFulfillmentOption: ApiFulfillmentOption,
      }).annotate({ title: "apiFulfillmentOption" }),
      Schema_Struct({
        cloudFormationFulfillmentOption: CloudFormationFulfillmentOption,
      }).annotate({ title: "cloudFormationFulfillmentOption" }),
      Schema_Struct({
        containerFulfillmentOption: ContainerFulfillmentOption,
      }).annotate({ title: "containerFulfillmentOption" }),
      Schema_Struct({
        helmFulfillmentOption: HelmFulfillmentOption,
      }).annotate({ title: "helmFulfillmentOption" }),
      Schema_Struct({
        eksAddOnFulfillmentOption: EksAddOnFulfillmentOption,
      }).annotate({ title: "eksAddOnFulfillmentOption" }),
      Schema_Struct({
        ec2ImageBuilderComponentFulfillmentOption:
          Ec2ImageBuilderComponentFulfillmentOption,
      }).annotate({ title: "ec2ImageBuilderComponentFulfillmentOption" }),
      Schema_Struct({
        dataExchangeFulfillmentOption: DataExchangeFulfillmentOption,
      }).annotate({ title: "dataExchangeFulfillmentOption" }),
      Schema_Struct({
        professionalServicesFulfillmentOption:
          ProfessionalServicesFulfillmentOption,
      }).annotate({ title: "professionalServicesFulfillmentOption" }),
      Schema_Struct({
        saasFulfillmentOption: SaasFulfillmentOption,
      }).annotate({ title: "saasFulfillmentOption" }),
      Schema_Struct({
        sageMakerAlgorithmFulfillmentOption:
          SageMakerAlgorithmFulfillmentOption,
      }).annotate({ title: "sageMakerAlgorithmFulfillmentOption" }),
      Schema_Struct({
        sageMakerModelFulfillmentOption: SageMakerModelFulfillmentOption,
      }).annotate({ title: "sageMakerModelFulfillmentOption" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FulfillmentOption" }),
);

export type FulfillmentOption =
  | {
      readonly amazonMachineImageFulfillmentOption: AmazonMachineImageFulfillmentOption;
    }
  | {
      readonly apiFulfillmentOption: ApiFulfillmentOption;
    }
  | {
      readonly cloudFormationFulfillmentOption: CloudFormationFulfillmentOption;
    }
  | {
      readonly containerFulfillmentOption: ContainerFulfillmentOption;
    }
  | {
      readonly helmFulfillmentOption: HelmFulfillmentOption;
    }
  | {
      readonly eksAddOnFulfillmentOption: EksAddOnFulfillmentOption;
    }
  | {
      readonly ec2ImageBuilderComponentFulfillmentOption: Ec2ImageBuilderComponentFulfillmentOption;
    }
  | {
      readonly dataExchangeFulfillmentOption: DataExchangeFulfillmentOption;
    }
  | {
      readonly professionalServicesFulfillmentOption: ProfessionalServicesFulfillmentOption;
    }
  | {
      readonly saasFulfillmentOption: SaasFulfillmentOption;
    }
  | {
      readonly sageMakerAlgorithmFulfillmentOption: SageMakerAlgorithmFulfillmentOption;
    }
  | {
      readonly sageMakerModelFulfillmentOption: SageMakerModelFulfillmentOption;
    };

export const FixedUpfrontPricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
    type: TermType,
    currencyCode: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(3),
      schemaPattern_10,
    ),
    duration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_11,
        ),
      ),
    ),
    price: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(4096),
      schemaPattern_11,
    ),
    grants: Schema_Array(GrantItem),
  }).annotate({ identifier: "FixedUpfrontPricingTerm" }),
);

export type FixedUpfrontPricingTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly currencyCode: typeof Schema_String.Type;
  readonly duration?: typeof Schema_String.Type;
  readonly price: typeof Schema_String.Type;
  readonly grants: ReadonlyArray<GrantItem>;
};

export const FreeTrialPricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
    type: TermType,
    duration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_11,
        ),
      ),
    ),
    grants: Schema_Array(GrantItem),
  }).annotate({ identifier: "FreeTrialPricingTerm" }),
);

export type FreeTrialPricingTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly duration?: typeof Schema_String.Type;
  readonly grants: ReadonlyArray<GrantItem>;
};

export const ConfigurableUpfrontRateCardItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      selector: Selector,
      constraints: Constraints,
      rateCard: Schema_Array(RateCardItem),
    }).annotate({ identifier: "ConfigurableUpfrontRateCardItem" }),
);

export type ConfigurableUpfrontRateCardItem = {
  readonly selector: Selector;
  readonly constraints: Constraints;
  readonly rateCard: ReadonlyArray<RateCardItem>;
};

export const UsageBasedRateCardItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    rateCard: Schema_Array(RateCardItem),
  }).annotate({ identifier: "UsageBasedRateCardItem" }),
);

export type UsageBasedRateCardItem = {
  readonly rateCard: ReadonlyArray<RateCardItem>;
};

export const RenewalTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
    type: TermType,
    maxRenewals: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    lockoutPeriod: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_11,
        ),
      ),
    ),
    adjustmentDeadline: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_11,
        ),
      ),
    ),
    priceIncrease: Schema_optionalKey(optionalRestJsonMember(PriceIncrease)),
    termTemplates: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TermTemplate).check(Schema_isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "RenewalTerm" }),
);

export type RenewalTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly maxRenewals?: typeof Schema_Number.Type;
  readonly lockoutPeriod?: typeof Schema_String.Type;
  readonly adjustmentDeadline?: typeof Schema_String.Type;
  readonly priceIncrease?: PriceIncrease;
  readonly termTemplates?: ReadonlyArray<TermTemplate>;
};

export const ListPurchaseOptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      purchaseOptions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(PurchaseOptionSummary).check(Schema_isMaxLength(100)),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(8192),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ListPurchaseOptionsResponseContent = {
  readonly purchaseOptions?: ReadonlyArray<PurchaseOptionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const SearchListingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      totalResults: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      listingSummaries: Schema_Array(ListingSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(8192),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type SearchListingsResponseContent = {
  readonly totalResults: typeof Schema_Number.Type;
  readonly listingSummaries: ReadonlyArray<ListingSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListFulfillmentOptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      locale: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      fulfillmentOptions: Schema_Array(FulfillmentOption),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(8192),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ListFulfillmentOptionsResponseContent = {
  readonly locale?: typeof Schema_String.Type;
  readonly fulfillmentOptions: ReadonlyArray<FulfillmentOption>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ConfigurableUpfrontPricingTerm = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_9,
      ),
      type: TermType,
      currencyCode: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(3),
        schemaPattern_10,
      ),
      rateCards: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConfigurableUpfrontRateCardItem)),
      ),
    }).annotate({ identifier: "ConfigurableUpfrontPricingTerm" }),
);

export type ConfigurableUpfrontPricingTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly currencyCode: typeof Schema_String.Type;
  readonly rateCards?: ReadonlyArray<ConfigurableUpfrontRateCardItem>;
};

export const UsageBasedPricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
    type: TermType,
    currencyCode: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(3),
      schemaPattern_10,
    ),
    rateCards: Schema_Array(UsageBasedRateCardItem),
  }).annotate({ identifier: "UsageBasedPricingTerm" }),
);

export type UsageBasedPricingTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly currencyCode: typeof Schema_String.Type;
  readonly rateCards: ReadonlyArray<UsageBasedRateCardItem>;
};

export const OfferTerm = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        byolPricingTerm: ByolPricingTerm,
      }).annotate({ title: "byolPricingTerm" }),
      Schema_Struct({
        configurableUpfrontPricingTerm: ConfigurableUpfrontPricingTerm,
      }).annotate({ title: "configurableUpfrontPricingTerm" }),
      Schema_Struct({
        fixedUpfrontPricingTerm: FixedUpfrontPricingTerm,
      }).annotate({ title: "fixedUpfrontPricingTerm" }),
      Schema_Struct({
        freeTrialPricingTerm: FreeTrialPricingTerm,
      }).annotate({ title: "freeTrialPricingTerm" }),
      Schema_Struct({
        legalTerm: LegalTerm,
      }).annotate({ title: "legalTerm" }),
      Schema_Struct({
        paymentScheduleTerm: PaymentScheduleTerm,
      }).annotate({ title: "paymentScheduleTerm" }),
      Schema_Struct({
        recurringPaymentTerm: RecurringPaymentTerm,
      }).annotate({ title: "recurringPaymentTerm" }),
      Schema_Struct({
        renewalTerm: RenewalTerm,
      }).annotate({ title: "renewalTerm" }),
      Schema_Struct({
        supportTerm: SupportTerm,
      }).annotate({ title: "supportTerm" }),
      Schema_Struct({
        usageBasedPricingTerm: UsageBasedPricingTerm,
      }).annotate({ title: "usageBasedPricingTerm" }),
      Schema_Struct({
        validityTerm: ValidityTerm,
      }).annotate({ title: "validityTerm" }),
      Schema_Struct({
        variablePaymentTerm: VariablePaymentTerm,
      }).annotate({ title: "variablePaymentTerm" }),
      Schema_Struct({
        netPaymentTerm: NetPaymentTerm,
      }).annotate({ title: "netPaymentTerm" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "OfferTerm" }),
);

export type OfferTerm =
  | {
      readonly byolPricingTerm: ByolPricingTerm;
    }
  | {
      readonly configurableUpfrontPricingTerm: ConfigurableUpfrontPricingTerm;
    }
  | {
      readonly fixedUpfrontPricingTerm: FixedUpfrontPricingTerm;
    }
  | {
      readonly freeTrialPricingTerm: FreeTrialPricingTerm;
    }
  | {
      readonly legalTerm: LegalTerm;
    }
  | {
      readonly paymentScheduleTerm: PaymentScheduleTerm;
    }
  | {
      readonly recurringPaymentTerm: RecurringPaymentTerm;
    }
  | {
      readonly renewalTerm: RenewalTerm;
    }
  | {
      readonly supportTerm: SupportTerm;
    }
  | {
      readonly usageBasedPricingTerm: UsageBasedPricingTerm;
    }
  | {
      readonly validityTerm: ValidityTerm;
    }
  | {
      readonly variablePaymentTerm: VariablePaymentTerm;
    }
  | {
      readonly netPaymentTerm: NetPaymentTerm;
    };

export const GetOfferTermsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      locale: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      offerTerms: Schema_Array(OfferTerm),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(8192),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type GetOfferTermsResponseContent = {
  readonly locale?: typeof Schema_String.Type;
  readonly offerTerms: ReadonlyArray<OfferTerm>;
  readonly nextToken?: typeof Schema_String.Type;
};
