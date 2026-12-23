// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  type Codec,
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  isUnique,
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  suspend,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^;,]+(\\s*,\\s*[^;,]+){0,1}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*\\S.*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https?:\\/\\/.*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_/-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/=]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("[^\\n]*", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w\\-\\.]+$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9+=;,.@\\-_]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(.)+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9\\-]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = {
  readonly message?: typeof Schema_String.Type;
};

export const InternalServerException = AccessDeniedException;

export type InternalServerException = {
  readonly message?: typeof Schema_String.Type;
};

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = {
  readonly message?: typeof Schema_String.Type;
};

export const GetListingInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    listingId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
  }),
);

export type GetListingInput = {
  readonly locale?: typeof Schema_String.Type;
  readonly listingId: typeof Schema_String.Type;
};

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = {
  readonly message?: typeof Schema_String.Type;
};

export const GetOfferInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    offerId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
  }),
);

export type GetOfferInput = {
  readonly locale?: typeof Schema_String.Type;
  readonly offerId: typeof Schema_String.Type;
};

export const GetOfferSetInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    offerSetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
  }),
);

export type GetOfferSetInput = {
  readonly locale?: typeof Schema_String.Type;
  readonly offerSetId: typeof Schema_String.Type;
};

export const GetOfferTermsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    offerId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 10 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(8192),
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

export const GetPrincipalOfferInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    principalOfferId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
  }),
);

export type GetPrincipalOfferInput = {
  readonly locale?: typeof Schema_String.Type;
  readonly principalOfferId: typeof Schema_String.Type;
};

export const GetPrincipalOfferTermsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      locale: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      principalOfferId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_2,
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 10 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(25).annotate({
              expected: "a value less than or equal to 25",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(8192),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type GetPrincipalOfferTermsInput = {
  readonly locale?: typeof Schema_String.Type;
  readonly principalOfferId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetProductInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    productId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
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
    Struct({
      locale: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      productId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_2,
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 25 }).check(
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(8192),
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

export const BatchGetOfferRequestEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    offerId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "BatchGetOfferRequestEntry" }),
);

export type BatchGetOfferRequestEntry = {
  readonly locale?: typeof Schema_String.Type;
  readonly offerId: typeof Schema_String.Type;
};

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof Schema_String.Type;

export const BatchGetProductRequestEntry = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      locale: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      productId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "BatchGetProductRequestEntry" }),
);

export type BatchGetProductRequestEntry = {
  readonly locale?: typeof Schema_String.Type;
  readonly productId: typeof Schema_String.Type;
};

export const Category = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    categoryId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "Category" }),
);

export type Category = {
  readonly categoryId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
};

export const SellerInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sellerProfileId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "SellerInformation" }),
);

export type SellerInformation = {
  readonly sellerProfileId: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
};

export const DeployedOnAwsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeployedOnAwsStatus" }),
);

export type DeployedOnAwsStatus = typeof Schema_String.Type;

export const ListingAttributeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListingAttributeType" }),
);

export type ListingAttributeType = typeof Schema_String.Type;

export const SearchFacetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SearchFacetType" }),
);

export type SearchFacetType = typeof Schema_String.Type;

export const SearchListingsSortBy: Codec<SearchListingsSortBy> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SearchListingsSortBy" }),
  );

export type SearchListingsSortBy = typeof Schema_String.Type;

export const SearchListingsSortOrder: Codec<SearchListingsSortOrder> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "SearchListingsSortOrder" }),
  );

export type SearchListingsSortOrder = typeof Schema_String.Type;

export const BatchGetErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchGetErrorCode" }),
);

export type BatchGetErrorCode = typeof Schema_String.Type;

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
  Struct({
    title: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    url: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
  }).annotate({ identifier: "PromotionalEmbeddedImage" }),
);

export type PromotionalEmbeddedImage = {
  readonly title: typeof Schema_String.Type;
  readonly url: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
};

export const PromotionalEmbeddedVideo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    url: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    preview: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    thumbnail: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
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
  Struct({
    description: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "UseCase" }),
);

export type UseCase = {
  readonly description: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const PurchaseIndicatorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PurchaseIndicatorType" }),
);

export type PurchaseIndicatorType = typeof Schema_String.Type;

export const PurchaseOptionBadgeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PurchaseOptionBadgeType" }),
);

export type PurchaseOptionBadgeType = typeof Schema_String.Type;

export const TrustCenterCertificationAttribute =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      certificationType: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_3,
      ),
      displayName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_3,
      ),
      logoUrl: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "TrustCenterCertificationAttribute" }),
  );

export type TrustCenterCertificationAttribute = {
  readonly certificationType: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly logoUrl: typeof Schema_String.Type;
};

export const TrustCenterFaqAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    question: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    answer: Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    subjectArea: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "TrustCenterFaqAttribute" }),
);

export type TrustCenterFaqAttribute = {
  readonly question: typeof Schema_String.Type;
  readonly answer: typeof Schema_String.Type;
  readonly subjectArea?: typeof Schema_String.Type;
};

export const TrustCenterUpdateAttribute = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    description: Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    publishedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "TrustCenterUpdateAttribute" }),
);

export type TrustCenterUpdateAttribute = {
  readonly title: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly publishedTime: typeof Schema_Number.Type;
};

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
  Struct({
    value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    parent: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
    count: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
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

export const CaseStudiesSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseStudyCount: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "CaseStudiesSummary" }),
);

export type CaseStudiesSummary = {
  readonly caseStudyCount: typeof Schema_Number.Type;
};

export const ReviewSourceId = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ReviewSourceId" }),
);

export type ReviewSourceId = typeof Schema_String.Type;

export const SellerComplianceDocumentType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SellerComplianceDocumentType" }),
);

export type SellerComplianceDocumentType = typeof Schema_String.Type;

export const TermType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TermType" }),
);

export type TermType = typeof Schema_String.Type;

export const ScheduleItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    chargeDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    chargeAmount: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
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

export const VariablePaymentRequestApprovalStrategy =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "VariablePaymentRequestApprovalStrategy",
    }),
  );

export type VariablePaymentRequestApprovalStrategy = typeof Schema_String.Type;

export const AmazonMachineImageOperatingSystem =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      operatingSystemFamilyName: Schema_String,
      operatingSystemName: Schema_String,
      operatingSystemVersion: optionalKey(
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
    Struct({
      volumeTypes: Schema_Array(
        Schema_String.check(isMaxCodePoints(256)),
      ).check(isMaxLength(20)),
      iops: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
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
  Struct({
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

export const ApiType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiType" }),
);

export type ApiType = typeof Schema_String.Type;

export const ApiQuickLaunchStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiQuickLaunchStatus" }),
);

export type ApiQuickLaunchStatus = typeof Schema_String.Type;

export const ContainerOperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    operatingSystemFamilyName: Schema_String,
    operatingSystemName: Schema_String,
  }).annotate({ identifier: "ContainerOperatingSystem" }),
);

export type ContainerOperatingSystem = {
  readonly operatingSystemFamilyName: typeof Schema_String.Type;
  readonly operatingSystemName: typeof Schema_String.Type;
};

export const HelmOperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    operatingSystemFamilyName: Schema_String,
    operatingSystemName: Schema_String,
  }).annotate({ identifier: "HelmOperatingSystem" }),
);

export type HelmOperatingSystem = {
  readonly operatingSystemFamilyName: typeof Schema_String.Type;
  readonly operatingSystemName: typeof Schema_String.Type;
};

export const EksAddOnOperatingSystem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    operatingSystemFamilyName: Schema_String,
    operatingSystemName: Schema_String,
  }).annotate({ identifier: "EksAddOnOperatingSystem" }),
);

export type EksAddOnOperatingSystem = {
  readonly operatingSystemFamilyName: typeof Schema_String.Type;
  readonly operatingSystemName: typeof Schema_String.Type;
};

export const DataArtifact = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    description: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceArn: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      recommendedBatchTransformInstanceType: Schema_String,
      recommendedRealtimeInferenceInstanceType: optionalKey(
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
    Struct({
      recommendedBatchTransformInstanceType: Schema_String,
      recommendedRealtimeInferenceInstanceType: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
    }).annotate({ identifier: "SageMakerModelRecommendation" }),
);

export type SageMakerModelRecommendation = {
  readonly recommendedBatchTransformInstanceType: typeof Schema_String.Type;
  readonly recommendedRealtimeInferenceInstanceType?: typeof Schema_String.Type;
};

export const EngagementDates = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    startDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    completionDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "EngagementDates" }),
);

export type EngagementDates = {
  readonly startDate: typeof Schema_Number.Type;
  readonly completionDate?: typeof Schema_Number.Type;
};

export const SpecializationCategory = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    specializationCategoryId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_13,
    ),
    specializationCategoryName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    parentSpecializationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_13,
    ),
  }).annotate({ identifier: "SpecializationCategory" }),
);

export type SpecializationCategory = {
  readonly specializationCategoryId: typeof Schema_String.Type;
  readonly specializationCategoryName: typeof Schema_String.Type;
  readonly parentSpecializationId: typeof Schema_String.Type;
};

export const TrustCenterProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrustCenterProvider" }),
);

export type TrustCenterProvider = typeof Schema_String.Type;

export const TrustCenterDocumentAccessType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "TrustCenterDocumentAccessType" }),
);

export type TrustCenterDocumentAccessType = typeof Schema_String.Type;

export const TrustCenterControlDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TrustCenterControlDomain" }),
);

export type TrustCenterControlDomain = typeof Schema_String.Type;

export const TrustCenterCertificationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      certificationType: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_3,
      ),
      displayName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_3,
      ),
      logoUrl: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "TrustCenterCertificationSummary" }),
);

export type TrustCenterCertificationSummary = {
  readonly certificationType: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly logoUrl: typeof Schema_String.Type;
};

export const PaymentProtocolType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaymentProtocolType" }),
);

export type PaymentProtocolType = typeof Schema_String.Type;

export const LegalDocumentType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LegalDocumentType" }),
);

export type LegalDocumentType = typeof Schema_String.Type;

export const FixedPercentage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    percentageValue: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
  }).annotate({ identifier: "FixedPercentage" }),
);

export type FixedPercentage = {
  readonly percentageValue: typeof Schema_String.Type;
};

export const PercentageRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    minimumValue: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
    maximumValue: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
    defaultValue: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
  }).annotate({ identifier: "PercentageRange" }),
);

export type PercentageRange = {
  readonly minimumValue: typeof Schema_String.Type;
  readonly maximumValue: typeof Schema_String.Type;
  readonly defaultValue: typeof Schema_String.Type;
};

export const DimensionDiscount = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dimensionKey: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    discountPercentage: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
  }).annotate({ identifier: "DimensionDiscount" }),
);

export type DimensionDiscount = {
  readonly dimensionKey: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly discountPercentage: typeof Schema_String.Type;
};

export const PriceProtection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PriceProtection" }),
);

export type PriceProtection = typeof Schema_String.Type;

export const AmazonMachineImageSecurityGroup = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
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

export const ApiEndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiEndpointType" }),
);

export type ApiEndpointType = typeof Schema_String.Type;

export const ApiAuthorizationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiAuthorizationType" }),
);

export type ApiAuthorizationType = typeof Schema_String.Type;

export const ApiEndpointUrlParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMaxCodePoints(4096)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(4096), schemaPattern_3),
      ),
    ),
    defaultValue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(1024), schemaPattern_3),
      ),
    ),
  }).annotate({ identifier: "ApiEndpointUrlParameter" }),
);

export type ApiEndpointUrlParameter = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly defaultValue?: typeof Schema_String.Type;
};

export const ApiRegistrationWithSellerConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      fulfillmentUrl: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_4,
      ),
    }).annotate({ identifier: "ApiRegistrationWithSellerConfiguration" }),
  );

export type ApiRegistrationWithSellerConfiguration = {
  readonly fulfillmentUrl: typeof Schema_String.Type;
};

export const SaasCloudFormationDeploymentTemplate =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      templateName: Schema_String,
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(8192))),
      ),
      defaultStackName: Schema_String,
      templateUrl: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_4,
      ),
      iamPolicy: Schema_String.check(isMaxCodePoints(8192)),
    }).annotate({ identifier: "SaasCloudFormationDeploymentTemplate" }),
  );

export type SaasCloudFormationDeploymentTemplate = {
  readonly templateName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly defaultStackName: typeof Schema_String.Type;
  readonly templateUrl: typeof Schema_String.Type;
  readonly iamPolicy: typeof Schema_String.Type;
};

export const CaseStudyResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CaseStudyResourceType" }),
);

export type CaseStudyResourceType = typeof Schema_String.Type;

export const UseCaseInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "UseCaseInformation" }),
);

export type UseCaseInformation = {
  readonly displayName: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const SelectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SelectorType" }),
);

export type SelectorType = typeof Schema_String.Type;

export const RateCardConstraintType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RateCardConstraintType" }),
);

export type RateCardConstraintType = typeof Schema_String.Type;

export const RegionalPrice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    region: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_14,
    ),
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
    price: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
  }).annotate({ identifier: "RegionalPrice" }),
);

export type RegionalPrice = {
  readonly region: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly price: typeof Schema_String.Type;
};

export const DimensionLabelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DimensionLabelType" }),
);

export type DimensionLabelType = typeof Schema_String.Type;

export const PaymentScheduleEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    chargeDateOffset: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
    chargePercentage: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
    dayOfMonth: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(31).annotate({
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

export const DiscountProduct = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    productName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "DiscountProduct" }),
);

export type DiscountProduct = {
  readonly id: typeof Schema_String.Type;
  readonly productName: typeof Schema_String.Type;
};

export const ApiIntegrationProtocolType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiIntegrationProtocolType" }),
);

export type ApiIntegrationProtocolType = typeof Schema_String.Type;

export const ApiEndpointSchemaType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiEndpointSchemaType" }),
);

export type ApiEndpointSchemaType = typeof Schema_String.Type;

export const ApiPaymentProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiPaymentProtocol" }),
);

export type ApiPaymentProtocol = typeof Schema_String.Type;

export const SpecializationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SpecializationType" }),
);

export type SpecializationType = typeof Schema_String.Type;

export const ApiJwksKeySource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    jwksUri: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "ApiJwksKeySource" }),
);

export type ApiJwksKeySource = {
  readonly jwksUri: typeof Schema_String.Type;
};

export const ApiKmsKeySource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    aliasArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_12,
    ),
    roleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_12,
    ),
  }).annotate({ identifier: "ApiKmsKeySource" }),
);

export type ApiKmsKeySource = {
  readonly aliasArn: typeof Schema_String.Type;
  readonly roleArn: typeof Schema_String.Type;
};

export const BatchGetOfferInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    requests: Schema_Array(BatchGetOfferRequestEntry).check(
      isMinLength(1),
      isMaxLength(25),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }),
);

export type BatchGetOfferInput = {
  readonly requests: ReadonlyArray<BatchGetOfferRequestEntry>;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    reason: optionalKey(optionalRestJsonMember(ValidationExceptionReason)),
  }),
);

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
  readonly reason?: ValidationExceptionReason;
};

export const BatchGetProductInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    requests: Schema_Array(BatchGetProductRequestEntry).check(
      isMinLength(1),
      isMaxLength(25),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }),
);

export type BatchGetProductInput = {
  readonly requests: ReadonlyArray<BatchGetProductRequestEntry>;
};

export const ProductInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    productId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    productName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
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
  Struct({
    offerId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    offerName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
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
  Struct({
    offerSetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    sellerOfRecord: SellerInformation,
  }).annotate({ identifier: "OfferSetInformation" }),
);

export type OfferSetInformation = {
  readonly offerSetId: typeof Schema_String.Type;
  readonly sellerOfRecord: SellerInformation;
};

export const ListListingAttributesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    listingId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    attributeTypes: Schema_Array(ListingAttributeType).check(
      isMinLength(1),
      isMaxLength(10),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 25 }).check(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(8192),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type ListListingAttributesInput = {
  readonly locale?: typeof Schema_String.Type;
  readonly listingId: typeof Schema_String.Type;
  readonly attributeTypes: ReadonlyArray<ListingAttributeType>;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const BatchGetError = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String,
    code: BatchGetErrorCode,
    message: Schema_String,
  }).annotate({ identifier: "BatchGetError" }),
);

export type BatchGetError = {
  readonly identifier: typeof Schema_String.Type;
  readonly code: BatchGetErrorCode;
  readonly message: typeof Schema_String.Type;
};

export const ListingBadge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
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
  Struct({
    fulfillmentOptionType: FulfillmentOptionType,
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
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
    Struct({
      fulfillmentOptionId: Schema_String,
      fulfillmentOptionName: Schema_String,
      fulfillmentOptionType: FulfillmentOptionType,
      fulfillmentOptionDisplayName: Schema_String,
      fulfillmentOptionVersion: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      releaseNotes: optionalKey(optionalRestJsonMember(Schema_String)),
      usageInstructions: optionalKey(optionalRestJsonMember(Schema_String)),
      availableFromTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      architectureDiagramUrl: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      deploymentTemplateUrl: optionalKey(optionalRestJsonMember(Schema_String)),
      shortDescription: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(4096))),
      ),
      longDescription: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(8192))),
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
  readonly architectureDiagramUrl?: typeof Schema_String.Type;
  readonly deploymentTemplateUrl?: typeof Schema_String.Type;
  readonly shortDescription?: typeof Schema_String.Type;
  readonly longDescription?: typeof Schema_String.Type;
};

export const ProfessionalServicesFulfillmentOption =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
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

export const RtbModuleFulfillmentOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fulfillmentOptionId: Schema_String,
    fulfillmentOptionType: FulfillmentOptionType,
    fulfillmentOptionDisplayName: Schema_String,
    usageInstructions: optionalKey(optionalRestJsonMember(Schema_String)),
    fulfillmentUrl: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RtbModuleFulfillmentOption" }),
);

export type RtbModuleFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
  readonly usageInstructions?: typeof Schema_String.Type;
  readonly fulfillmentUrl?: typeof Schema_String.Type;
};

export const EcrPublicFulfillmentOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fulfillmentOptionId: Schema_String,
    fulfillmentOptionType: FulfillmentOptionType,
    fulfillmentOptionDisplayName: Schema_String,
    usageInstructions: optionalKey(optionalRestJsonMember(Schema_String)),
    fulfillmentUrl: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EcrPublicFulfillmentOption" }),
);

export type EcrPublicFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
  readonly usageInstructions?: typeof Schema_String.Type;
  readonly fulfillmentUrl?: typeof Schema_String.Type;
};

export const DataAsAServiceFulfillmentOption = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      fulfillmentOptionId: Schema_String,
      fulfillmentOptionType: FulfillmentOptionType,
      fulfillmentOptionDisplayName: Schema_String,
      usageInstructions: optionalKey(optionalRestJsonMember(Schema_String)),
      fulfillmentUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "DataAsAServiceFulfillmentOption" }),
);

export type DataAsAServiceFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
  readonly usageInstructions?: typeof Schema_String.Type;
  readonly fulfillmentUrl?: typeof Schema_String.Type;
};

export const AwsVpcSseConnectFulfillmentOption =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      fulfillmentOptionId: Schema_String,
      fulfillmentOptionType: FulfillmentOptionType,
      fulfillmentOptionDisplayName: Schema_String,
      usageInstructions: optionalKey(optionalRestJsonMember(Schema_String)),
      fulfillmentUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "AwsVpcSseConnectFulfillmentOption" }),
  );

export type AwsVpcSseConnectFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
  readonly usageInstructions?: typeof Schema_String.Type;
  readonly fulfillmentUrl?: typeof Schema_String.Type;
};

export const PricingModel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pricingModelType: PricingModelType,
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "PricingModel" }),
);

export type PricingModel = {
  readonly pricingModelType: PricingModelType;
  readonly displayName: typeof Schema_String.Type;
};

export const PricingUnit = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pricingUnitType: PricingUnitType,
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "PricingUnit" }),
);

export type PricingUnit = {
  readonly pricingUnitType: PricingUnitType;
  readonly displayName: typeof Schema_String.Type;
};

export const PromotionalMedia = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        embeddedImage: PromotionalEmbeddedImage,
      }).annotate({ title: "embeddedImage" }),
      Struct({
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
  Struct({
    resourceType: ResourceType,
    contentType: ResourceContentType,
    value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    displayName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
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
  Struct({
    engagementType: SellerEngagementType,
    contentType: SellerEngagementContentType,
    value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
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
  Struct({
    useCase: UseCase,
  }).annotate({ identifier: "UseCaseEntry" }),
);

export type UseCaseEntry = {
  readonly useCase: UseCase;
};

export const PurchaseIndicator = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    indicatorType: PurchaseIndicatorType,
  }).annotate({ identifier: "PurchaseIndicator" }),
);

export type PurchaseIndicator = {
  readonly indicatorType: PurchaseIndicatorType;
};

export const PurchaseOptionBadge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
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
  Struct({
    filterType: PurchaseOptionFilterType,
    filterValues: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_2,
      ),
    ).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "PurchaseOptionFilter" }),
);

export type PurchaseOptionFilter = {
  readonly filterType: PurchaseOptionFilterType;
  readonly filterValues: ReadonlyArray<typeof Schema_String.Type>;
};

export const SearchFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filterType: SearchFilterType,
    filterValues: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_9,
      ),
    ).check(isMinLength(1), isMaxLength(30)),
  }).annotate({ identifier: "SearchFilter" }),
);

export type SearchFilter = {
  readonly filterType: SearchFilterType;
  readonly filterValues: ReadonlyArray<typeof Schema_String.Type>;
};

export const TypeToFacetMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(ListingFacet).check(isMaxLength(100)),
  ).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "TypeToFacetMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TypeToFacetMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<ListingFacet>>
>;

export const ReviewSourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    sourceId: ReviewSourceId,
    sourceUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    averageRating: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    totalReviews: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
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

export const SellerComplianceDocument = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contentType: ResourceContentType,
    value: Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    displayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    documentType: SellerComplianceDocumentType,
  }).annotate({ identifier: "SellerComplianceDocument" }),
);

export type SellerComplianceDocument = {
  readonly contentType: ResourceContentType;
  readonly value: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly documentType: SellerComplianceDocumentType;
};

export const ByolPricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_10,
    ),
    type: TermType,
  }).annotate({ identifier: "ByolPricingTerm" }),
);

export type ByolPricingTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
};

export const SupportTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_10,
    ),
    type: TermType,
    refundPolicy: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
  }).annotate({ identifier: "SupportTerm" }),
);

export type SupportTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly refundPolicy: typeof Schema_String.Type;
};

export const ValidityTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_10,
    ),
    type: TermType,
    agreementDuration: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_12,
        ),
      ),
    ),
    agreementEndDate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    agreementStartDate: optionalKey(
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

export const NetPaymentTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_10,
    ),
    type: TermType,
    paymentDuePeriod: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
  }).annotate({ identifier: "NetPaymentTerm" }),
);

export type NetPaymentTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly paymentDuePeriod: typeof Schema_String.Type;
};

export const CommitmentTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_10,
    ),
    type: TermType,
    currencyCode: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(3),
      schemaPattern_11,
    ),
    totalAmount: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
  }).annotate({ identifier: "CommitmentTerm" }),
);

export type CommitmentTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly currencyCode: typeof Schema_String.Type;
  readonly totalAmount: typeof Schema_String.Type;
};

export const PaymentScheduleTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_10,
    ),
    type: TermType,
    currencyCode: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(3),
      schemaPattern_11,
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
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_10,
    ),
    type: TermType,
    currencyCode: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(3),
      schemaPattern_11,
    ),
    billingPeriod: BillingPeriodType,
    price: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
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

export const VariablePaymentTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_10,
    ),
    type: TermType,
    currencyCode: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(3),
      schemaPattern_11,
    ),
    maxTotalChargeAmount: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
    paymentRequestApprovalStrategies: Schema_Array(
      VariablePaymentRequestApprovalStrategy,
    )
      .annotate({ default: [] })
      .check(isMaxLength(3)),
  }).annotate({ identifier: "VariablePaymentTerm" }),
);

export type VariablePaymentTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly currencyCode: typeof Schema_String.Type;
  readonly maxTotalChargeAmount: typeof Schema_String.Type;
  readonly paymentRequestApprovalStrategies: ReadonlyArray<VariablePaymentRequestApprovalStrategy>;
};

export const ContainerFulfillmentOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fulfillmentOptionId: Schema_String,
    fulfillmentOptionName: Schema_String,
    fulfillmentOptionType: FulfillmentOptionType,
    fulfillmentOptionDisplayName: Schema_String,
    fulfillmentOptionVersion: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    operatingSystems: optionalKey(
      optionalRestJsonMember(Schema_Array(ContainerOperatingSystem)),
    ),
    awsSupportedServices: optionalKey(
      optionalRestJsonMember(Schema_Array(AwsSupportedService)),
    ),
    releaseNotes: optionalKey(optionalRestJsonMember(Schema_String)),
    usageInstructions: optionalKey(optionalRestJsonMember(Schema_String)),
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
    Struct({
      fulfillmentOptionId: Schema_String,
      fulfillmentOptionName: Schema_String,
      fulfillmentOptionType: FulfillmentOptionType,
      fulfillmentOptionDisplayName: Schema_String,
      fulfillmentOptionVersion: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      operatingSystems: optionalKey(
        optionalRestJsonMember(Schema_Array(ContainerOperatingSystem)),
      ),
      awsSupportedServices: optionalKey(
        optionalRestJsonMember(Schema_Array(AwsSupportedService)),
      ),
      releaseNotes: optionalKey(optionalRestJsonMember(Schema_String)),
      usageInstructions: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    fulfillmentOptionId: Schema_String,
    fulfillmentOptionName: Schema_String,
    fulfillmentOptionType: FulfillmentOptionType,
    fulfillmentOptionDisplayName: Schema_String,
    fulfillmentOptionVersion: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    operatingSystems: optionalKey(
      optionalRestJsonMember(Schema_Array(HelmOperatingSystem)),
    ),
    releaseNotes: optionalKey(optionalRestJsonMember(Schema_String)),
    awsSupportedServices: optionalKey(
      optionalRestJsonMember(Schema_Array(AwsSupportedService)),
    ),
    usageInstructions: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    fulfillmentOptionId: Schema_String,
    fulfillmentOptionName: Schema_String,
    fulfillmentOptionType: FulfillmentOptionType,
    fulfillmentOptionDisplayName: Schema_String,
    fulfillmentOptionVersion: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    operatingSystems: optionalKey(
      optionalRestJsonMember(Schema_Array(EksAddOnOperatingSystem)),
    ),
    releaseNotes: optionalKey(optionalRestJsonMember(Schema_String)),
    usageInstructions: optionalKey(optionalRestJsonMember(Schema_String)),
    awsSupportedServices: optionalKey(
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
    Struct({
      fulfillmentOptionId: Schema_String,
      fulfillmentOptionType: FulfillmentOptionType,
      fulfillmentOptionDisplayName: Schema_String,
      dataArtifacts: optionalKey(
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

export const SageMakerAlgorithmFulfillmentOption =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      fulfillmentOptionId: Schema_String,
      fulfillmentOptionType: FulfillmentOptionType,
      fulfillmentOptionDisplayName: Schema_String,
      fulfillmentOptionVersion: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      releaseNotes: optionalKey(optionalRestJsonMember(Schema_String)),
      usageInstructions: optionalKey(optionalRestJsonMember(Schema_String)),
      recommendation: optionalKey(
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
    Struct({
      fulfillmentOptionId: Schema_String,
      fulfillmentOptionType: FulfillmentOptionType,
      fulfillmentOptionDisplayName: Schema_String,
      fulfillmentOptionVersion: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      releaseNotes: optionalKey(optionalRestJsonMember(Schema_String)),
      usageInstructions: optionalKey(optionalRestJsonMember(Schema_String)),
      recommendation: optionalKey(
        optionalRestJsonMember(SageMakerModelRecommendation),
      ),
      supportedContentTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMaxCodePoints(256))).check(
            isMaxLength(50),
          ),
        ),
      ),
      supportedResponseMimeTypes: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(isMaxCodePoints(256))).check(
            isMaxLength(50),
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

export const TrustCenterSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contentType: ResourceContentType,
    value: Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    displayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    provider: TrustCenterProvider,
  }).annotate({ identifier: "TrustCenterSource" }),
);

export type TrustCenterSource = {
  readonly contentType: ResourceContentType;
  readonly value: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly provider: TrustCenterProvider;
};

export const TrustCenterSourceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contentType: ResourceContentType,
    value: Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    displayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    provider: TrustCenterProvider,
  }).annotate({ identifier: "TrustCenterSourceSummary" }),
);

export type TrustCenterSourceSummary = {
  readonly contentType: ResourceContentType;
  readonly value: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly provider: TrustCenterProvider;
};

export const TrustCenterDocumentAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      contentType: ResourceContentType,
      value: Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
      displayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
        ),
      ),
      subjectArea: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_3,
          ),
        ),
      ),
      accessType: TrustCenterDocumentAccessType,
    }).annotate({ identifier: "TrustCenterDocumentAttribute" }),
);

export type TrustCenterDocumentAttribute = {
  readonly contentType: ResourceContentType;
  readonly value: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly subjectArea?: typeof Schema_String.Type;
  readonly accessType: TrustCenterDocumentAccessType;
};

export const TrustCenterControl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
    domains: Schema_Array(TrustCenterControlDomain).check(
      isMinLength(1),
      isMaxLength(3),
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }).annotate({ identifier: "TrustCenterControl" }),
);

export type TrustCenterControl = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly domains: ReadonlyArray<TrustCenterControlDomain>;
};

export const PaymentProtocol = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    paymentProtocolType: PaymentProtocolType,
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "PaymentProtocol" }),
);

export type PaymentProtocol = {
  readonly paymentProtocolType: PaymentProtocolType;
  readonly displayName: typeof Schema_String.Type;
};

export const DocumentItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: LegalDocumentType,
    url: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    version: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DocumentItem" }),
);

export type DocumentItem = {
  readonly type: LegalDocumentType;
  readonly url: typeof Schema_String.Type;
  readonly version?: typeof Schema_String.Type;
};

export const PriceIncrease = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        fixedPercentage: FixedPercentage,
      }).annotate({ title: "fixedPercentage" }),
      Struct({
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
    Struct({
      instanceType: Schema_String,
      securityGroups: optionalKey(
        optionalRestJsonMember(Schema_Array(AmazonMachineImageSecurityGroup)),
      ),
    }).annotate({ identifier: "AmazonMachineImageRecommendation" }),
  );

export type AmazonMachineImageRecommendation = {
  readonly instanceType: typeof Schema_String.Type;
  readonly securityGroups?: ReadonlyArray<AmazonMachineImageSecurityGroup>;
};

export const SaasDeploymentTemplate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        cloudFormationDeploymentTemplate: SaasCloudFormationDeploymentTemplate,
      }).annotate({ title: "cloudFormationDeploymentTemplate" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SaasDeploymentTemplate" }),
);

export type SaasDeploymentTemplate = {
  readonly cloudFormationDeploymentTemplate: SaasCloudFormationDeploymentTemplate;
};

export const CaseStudyResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    contentType: ResourceContentType,
    value: Schema_String.check(isMinLength(1), isMaxCodePoints(8192)),
    displayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    resourceType: CaseStudyResourceType,
  }).annotate({ identifier: "CaseStudyResource" }),
);

export type CaseStudyResource = {
  readonly contentType: ResourceContentType;
  readonly value: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly resourceType: CaseStudyResourceType;
};

export const UseCaseSummaryEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    useCase: UseCaseInformation,
  }).annotate({ identifier: "UseCaseSummaryEntry" }),
);

export type UseCaseSummaryEntry = {
  readonly useCase: UseCaseInformation;
};

export const Selector = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: SelectorType,
    value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
  }).annotate({ identifier: "Selector" }),
);

export type Selector = {
  readonly type: SelectorType;
  readonly value: typeof Schema_String.Type;
};

export const Constraints = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    multipleDimensionSelection: RateCardConstraintType,
    quantityConfiguration: RateCardConstraintType,
  }).annotate({ identifier: "Constraints" }),
);

export type Constraints = {
  readonly multipleDimensionSelection: RateCardConstraintType;
  readonly quantityConfiguration: RateCardConstraintType;
};

export const DimensionLabel = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    labelType: DimensionLabelType,
    labelValue: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
    displayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_12,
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
    Struct({
      schedule: Schema_Array(PaymentScheduleEntry).check(
        isMinLength(1),
        isMaxLength(200),
      ),
    }).annotate({ identifier: "PaymentScheduleTermTemplate" }),
);

export type PaymentScheduleTermTemplate = {
  readonly schedule: ReadonlyArray<PaymentScheduleEntry>;
};

export const DiscountAppliesTo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    products: Schema_Array(DiscountProduct),
  }).annotate({ identifier: "DiscountAppliesTo" }),
);

export type DiscountAppliesTo = {
  readonly products: ReadonlyArray<DiscountProduct>;
};

export const ApiIntegrationProtocol = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    integrationProtocolType: ApiIntegrationProtocolType,
    usageInstructions: Schema_String.check(
      isMaxCodePoints(10000),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "ApiIntegrationProtocol" }),
);

export type ApiIntegrationProtocol = {
  readonly integrationProtocolType: ApiIntegrationProtocolType;
  readonly usageInstructions: typeof Schema_String.Type;
};

export const ApiEndpointSchema = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    endpointSchemaType: ApiEndpointSchemaType,
    schemaUrl: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "ApiEndpointSchema" }),
);

export type ApiEndpointSchema = {
  readonly endpointSchemaType: ApiEndpointSchemaType;
  readonly schemaUrl: typeof Schema_String.Type;
};

export const SpecializationTypeDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    specializationType: SpecializationType,
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
  }).annotate({ identifier: "SpecializationTypeDetail" }),
);

export type SpecializationTypeDetail = {
  readonly specializationType: SpecializationType;
  readonly displayName: typeof Schema_String.Type;
};

export const ApiPublicKeySource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        jwksKeySource: ApiJwksKeySource,
      }).annotate({ title: "jwksKeySource" }),
      Struct({
        kmsKeySource: ApiKmsKeySource,
      }).annotate({ title: "kmsKeySource" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ApiPublicKeySource" }),
);

export type ApiPublicKeySource =
  | {
      readonly jwksKeySource: ApiJwksKeySource;
    }
  | {
      readonly kmsKeySource: ApiKmsKeySource;
    };

export const ListingSummaryAssociatedEntity = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      product: optionalKey(optionalRestJsonMember(ProductInformation)),
    }).annotate({ identifier: "ListingSummaryAssociatedEntity" }),
);

export type ListingSummaryAssociatedEntity = {
  readonly product?: ProductInformation;
};

export const ListingAssociatedEntity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    product: optionalKey(optionalRestJsonMember(ProductInformation)),
    offer: optionalKey(optionalRestJsonMember(OfferInformation)),
  }).annotate({ identifier: "ListingAssociatedEntity" }),
);

export type ListingAssociatedEntity = {
  readonly product?: ProductInformation;
  readonly offer?: OfferInformation;
};

export const OfferSetAssociatedEntity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    product: ProductInformation,
    offer: OfferInformation,
  }).annotate({ identifier: "OfferSetAssociatedEntity" }),
);

export type OfferSetAssociatedEntity = {
  readonly product: ProductInformation;
  readonly offer: OfferInformation;
};

export const OfferAssociatedEntity = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    product: ProductInformation,
    offerSet: optionalKey(optionalRestJsonMember(OfferSetInformation)),
  }).annotate({ identifier: "OfferAssociatedEntity" }),
);

export type OfferAssociatedEntity = {
  readonly product: ProductInformation;
  readonly offerSet?: OfferSetInformation;
};

export const PurchaseOptionAssociatedEntity = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      product: ProductInformation,
      offer: OfferInformation,
      offerSet: optionalKey(optionalRestJsonMember(OfferSetInformation)),
    }).annotate({ identifier: "PurchaseOptionAssociatedEntity" }),
);

export type PurchaseOptionAssociatedEntity = {
  readonly product: ProductInformation;
  readonly offer: OfferInformation;
  readonly offerSet?: OfferSetInformation;
};

export const GetProductResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    productId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    productName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    manufacturer: SellerInformation,
    deployedOnAws: DeployedOnAwsStatus,
    shortDescription: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    longDescription: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(32768),
      schemaPattern_3,
    ),
    logoThumbnailUrl: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    fulfillmentOptionSummaries: Schema_Array(FulfillmentOptionSummary).check(
      isMaxLength(20),
    ),
    categories: Schema_Array(Category).check(isMaxLength(30)),
    highlights: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_3,
      ),
    ).check(isMaxLength(10)),
    promotionalMedia: Schema_Array(PromotionalMedia).check(isMaxLength(100)),
    resources: Schema_Array(Resource).check(isMaxLength(100)),
    sellerEngagements: Schema_Array(SellerEngagement).check(isMaxLength(100)),
    listingId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    purchaseIndicators: Schema_Array(PurchaseIndicator)
      .annotate({ default: [] })
      .check(isMaxLength(20)),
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
  readonly purchaseIndicators: ReadonlyArray<PurchaseIndicator>;
};

export const GetProductResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    productId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    productName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    manufacturer: SellerInformation,
    deployedOnAws: DeployedOnAwsStatus,
    shortDescription: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    longDescription: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(32768),
      schemaPattern_3,
    ),
    logoThumbnailUrl: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    fulfillmentOptionSummaries: Schema_Array(FulfillmentOptionSummary).check(
      isMaxLength(20),
    ),
    categories: Schema_Array(Category).check(isMaxLength(30)),
    highlights: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_3,
      ),
    ).check(isMaxLength(10)),
    promotionalMedia: Schema_Array(PromotionalMedia).check(isMaxLength(100)),
    resources: Schema_Array(Resource).check(isMaxLength(100)),
    sellerEngagements: Schema_Array(SellerEngagement).check(isMaxLength(100)),
    listingId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    purchaseIndicators: Schema_Array(PurchaseIndicator)
      .annotate({ default: [] })
      .check(isMaxLength(20)),
  }).annotate({ identifier: "GetProductResult" }),
);

export type GetProductResult = {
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
  readonly purchaseIndicators: ReadonlyArray<PurchaseIndicator>;
};

export const GetPrincipalOfferResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      locale: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      principalOfferId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_2,
      ),
      catalog: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_2,
      ),
      principalOfferName: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
      ),
      availableFromTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      expirationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      sellerOfRecord: SellerInformation,
      agreementProposalId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_5,
      ),
      badges: Schema_Array(PurchaseOptionBadge).check(isMaxLength(20)),
    }),
  );

export type GetPrincipalOfferResponseContent = {
  readonly locale?: typeof Schema_String.Type;
  readonly principalOfferId: typeof Schema_String.Type;
  readonly catalog: typeof Schema_String.Type;
  readonly principalOfferName?: typeof Schema_String.Type;
  readonly availableFromTime?: typeof Schema_Number.Type;
  readonly expirationTime?: typeof Schema_Number.Type;
  readonly sellerOfRecord: SellerInformation;
  readonly agreementProposalId: typeof Schema_String.Type;
  readonly badges: ReadonlyArray<PurchaseOptionBadge>;
};

export const ListPurchaseOptionsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    filters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PurchaseOptionFilter).check(
          isMinLength(1),
          isMaxLength(10),
        ),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 25 }).check(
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(8192),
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
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    searchText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    filters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchFilter).check(isMinLength(1), isMaxLength(30)),
      ),
    ),
    facetTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchFacetType).check(isMaxLength(30)),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(8192),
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
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    searchText: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    filters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SearchFilter).check(isMinLength(1), isMaxLength(30)),
      ),
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 25 }).check(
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
    sortBy: optionalKey(
      optionalRestJsonMember(
        suspend(
          (): Codec<SearchListingsSortBy> => SearchListingsSortBy,
        ).annotate({ default: "RELEVANCE" }),
      ),
    ),
    sortOrder: optionalKey(
      optionalRestJsonMember(
        suspend(
          (): Codec<SearchListingsSortOrder> => SearchListingsSortOrder,
        ).annotate({ default: "DESCENDING" }),
      ),
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(8192),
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
    Struct({
      totalResults: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      listingFacets: TypeToFacetMap,
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(8192),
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
  Struct({
    reviewSourceSummaries: Schema_Array(ReviewSourceSummary).check(
      isMaxLength(10),
    ),
  }).annotate({ identifier: "ReviewSummary" }),
);

export type ReviewSummary = {
  readonly reviewSourceSummaries: ReadonlyArray<ReviewSourceSummary>;
};

export const SellerComplianceDocumentMap = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Array(SellerComplianceDocument).check(
        isMinLength(1),
        isMaxLength(10),
      ),
    ).check(
      isMaxProperties(10).annotate({
        expected: "a value with at most 10 entries",
      }),
      isPropertyNames(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(2),
          schemaPattern_8,
        ),
      ).annotate({
        identifier: "SellerComplianceDocumentMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type SellerComplianceDocumentMap = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<SellerComplianceDocument>>
>;

export const TrustCenterSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceSummaries: Schema_Array(TrustCenterSourceSummary).check(
      isMinLength(1),
      isMaxLength(10),
    ),
    certificationSummaries: Schema_Array(TrustCenterCertificationSummary).check(
      isMaxLength(10),
    ),
    totalCertificationCount: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "TrustCenterSummary" }),
);

export type TrustCenterSummary = {
  readonly sourceSummaries: ReadonlyArray<TrustCenterSourceSummary>;
  readonly certificationSummaries: ReadonlyArray<TrustCenterCertificationSummary>;
  readonly totalCertificationCount: typeof Schema_Number.Type;
};

export const LegalTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_10,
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
    Struct({
      fulfillmentOptionId: Schema_String,
      fulfillmentOptionName: Schema_String,
      fulfillmentOptionVersion: optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      fulfillmentOptionType: FulfillmentOptionType,
      fulfillmentOptionDisplayName: Schema_String,
      operatingSystems: Schema_Array(AmazonMachineImageOperatingSystem),
      recommendation: optionalKey(
        optionalRestJsonMember(AmazonMachineImageRecommendation),
      ),
      releaseNotes: optionalKey(optionalRestJsonMember(Schema_String)),
      usageInstructions: optionalKey(optionalRestJsonMember(Schema_String)),
      availableFromTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      accessUrlTemplate: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1024))),
      ),
      architecture: Schema_String.check(isMaxCodePoints(256)),
      amiAlias: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1024))),
      ),
      ebsVolume: optionalKey(
        optionalRestJsonMember(AmazonMachineImageEbsVolume),
      ),
      shortDescription: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(4096))),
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

export const SaasFulfillmentOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fulfillmentOptionId: Schema_String,
    fulfillmentOptionType: FulfillmentOptionType,
    fulfillmentOptionDisplayName: Schema_String,
    fulfillmentUrl: optionalKey(optionalRestJsonMember(Schema_String)),
    usageInstructions: optionalKey(optionalRestJsonMember(Schema_String)),
    availableFromTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    launchUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    quickLaunch: SaasQuickLaunchStatus,
    deploymentTemplates: Schema_Array(SaasDeploymentTemplate)
      .annotate({ default: [] })
      .check(isMinLength(0), isMaxLength(50)),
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
  readonly deploymentTemplates: ReadonlyArray<SaasDeploymentTemplate>;
};

export const CaseStudy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    caseStudyId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    caseStudyName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    shortDescription: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    engagementDates: optionalKey(optionalRestJsonMember(EngagementDates)),
    challenge: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(5000))),
    ),
    resolution: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(5000))),
    ),
    implementationApproach: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(5000))),
    ),
    outcome: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(3000))),
    ),
    resources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CaseStudyResource).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "CaseStudy" }),
);

export type CaseStudy = {
  readonly caseStudyId: typeof Schema_String.Type;
  readonly caseStudyName: typeof Schema_String.Type;
  readonly shortDescription: typeof Schema_String.Type;
  readonly engagementDates?: EngagementDates;
  readonly challenge?: typeof Schema_String.Type;
  readonly resolution?: typeof Schema_String.Type;
  readonly implementationApproach?: typeof Schema_String.Type;
  readonly outcome?: typeof Schema_String.Type;
  readonly resources?: ReadonlyArray<CaseStudyResource>;
};

export const UseCaseSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    useCases: Schema_Array(UseCaseSummaryEntry).check(isMaxLength(3)),
  }).annotate({ identifier: "UseCaseSummary" }),
);

export type UseCaseSummary = {
  readonly useCases: ReadonlyArray<UseCaseSummaryEntry>;
};

export const GrantItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dimensionKey: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_12,
        ),
      ),
    ),
    dimensionLabels: optionalKey(
      optionalRestJsonMember(Schema_Array(DimensionLabel)),
    ),
    unit: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
    maxQuantity: optionalKey(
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
  Struct({
    dimensionKey: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
    displayName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_12,
        ),
      ),
    ),
    dimensionLabels: optionalKey(
      optionalRestJsonMember(Schema_Array(DimensionLabel)),
    ),
    unit: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
    price: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
    ),
    regionalPrices: Schema_Array(RegionalPrice)
      .annotate({ default: [] })
      .check(isMinLength(0), isMaxLength(50)),
  }).annotate({ identifier: "RateCardItem" }),
);

export type RateCardItem = {
  readonly dimensionKey: typeof Schema_String.Type;
  readonly displayName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dimensionLabels?: ReadonlyArray<DimensionLabel>;
  readonly unit: typeof Schema_String.Type;
  readonly price: typeof Schema_String.Type;
  readonly regionalPrices: ReadonlyArray<RegionalPrice>;
};

export const TermTemplate = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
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

export const DiscountRule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appliesTo: DiscountAppliesTo,
    dimensionDiscounts: Schema_Array(DimensionDiscount),
    priceProtection: PriceProtection,
  }).annotate({ identifier: "DiscountRule" }),
);

export type DiscountRule = {
  readonly appliesTo: DiscountAppliesTo;
  readonly dimensionDiscounts: ReadonlyArray<DimensionDiscount>;
  readonly priceProtection: PriceProtection;
};

export const ApiEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(4096), schemaPattern_3),
      ),
    ),
    endpointType: optionalKey(optionalRestJsonMember(ApiEndpointType)),
    endpointUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(4096), schemaPattern_3),
      ),
    ),
    authorizationTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ApiAuthorizationType).check(isMaxLength(25)),
      ),
    ),
    integrationProtocols: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ApiIntegrationProtocol).check(isMaxLength(25)),
      ),
    ),
    schemas: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ApiEndpointSchema).check(isMaxLength(25)),
      ),
    ),
    endpointUrlParameters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ApiEndpointUrlParameter).check(
          isMinLength(1),
          isMaxLength(25),
        ),
      ),
    ),
    estimatedCostDescription: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(200))),
    ),
  }).annotate({ identifier: "ApiEndpoint" }),
);

export type ApiEndpoint = {
  readonly name?: typeof Schema_String.Type;
  readonly endpointType?: ApiEndpointType;
  readonly endpointUrl?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly authorizationTypes?: ReadonlyArray<ApiAuthorizationType>;
  readonly integrationProtocols?: ReadonlyArray<ApiIntegrationProtocol>;
  readonly schemas?: ReadonlyArray<ApiEndpointSchema>;
  readonly endpointUrlParameters?: ReadonlyArray<ApiEndpointUrlParameter>;
  readonly estimatedCostDescription?: typeof Schema_String.Type;
};

export const Specialization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    specializationId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_13,
    ),
    specializationName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    specializationTypes: Schema_Array(SpecializationTypeDetail).check(
      isMaxLength(3),
    ),
    caseStudyIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ).check(isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "Specialization" }),
);

export type Specialization = {
  readonly specializationId: typeof Schema_String.Type;
  readonly specializationName: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly specializationTypes: ReadonlyArray<SpecializationTypeDetail>;
  readonly caseStudyIds?: ReadonlyArray<typeof Schema_String.Type>;
};

export const ApiAgenticCommerceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      paymentProtocols: Schema_Array(ApiPaymentProtocol).check(
        isMaxLength(10),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      publicKeySource: ApiPublicKeySource,
    }).annotate({ identifier: "ApiAgenticCommerceConfiguration" }),
);

export type ApiAgenticCommerceConfiguration = {
  readonly paymentProtocols: ReadonlyArray<ApiPaymentProtocol>;
  readonly publicKeySource: ApiPublicKeySource;
};

export const GetOfferSetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    offerSetId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    offerSetName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    availableFromTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    expirationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    buyerNotes: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
    sellerOfRecord: SellerInformation,
    badges: Schema_Array(PurchaseOptionBadge).check(isMaxLength(20)),
    associatedEntities: Schema_Array(OfferSetAssociatedEntity).check(
      isMaxLength(100),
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

export const PurchaseOptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    purchaseOptionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    purchaseOptionType: PurchaseOptionType,
    purchaseOptionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    availableFromTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    expirationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    sellerOfRecord: SellerInformation,
    badges: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PurchaseOptionBadge).check(isMaxLength(20)),
      ),
    ),
    associatedEntities: Schema_Array(PurchaseOptionAssociatedEntity).check(
      isMaxLength(100),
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

export const BatchGetProductResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      products: Schema_Array(GetProductResult).check(isMaxLength(25)),
      errors: Schema_Array(BatchGetError).check(isMaxLength(25)),
    }),
);

export type BatchGetProductResponseContent = {
  readonly products: ReadonlyArray<GetProductResult>;
  readonly errors: ReadonlyArray<BatchGetError>;
};

export const GetListingResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    associatedEntities: Schema_Array(ListingAssociatedEntity).check(
      isMaxLength(100),
    ),
    badges: Schema_Array(ListingBadge).check(isMaxLength(20)),
    catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    categories: Schema_Array(Category).check(isMaxLength(30)),
    fulfillmentOptionSummaries: Schema_Array(FulfillmentOptionSummary).check(
      isMaxLength(20),
    ),
    highlights: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_3,
      ),
    ).check(isMaxLength(10)),
    integrationGuide: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
    listingId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    listingName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    logoThumbnailUrl: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    longDescription: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(32768),
      schemaPattern_3,
    ),
    pricingModels: Schema_Array(PricingModel).check(isMaxLength(20)),
    pricingUnits: Schema_Array(PricingUnit).check(isMaxLength(20)),
    promotionalMedia: Schema_Array(PromotionalMedia).check(isMaxLength(100)),
    publisher: SellerInformation,
    resources: Schema_Array(Resource).check(isMaxLength(100)),
    reviewSummary: optionalKey(optionalRestJsonMember(ReviewSummary)),
    sellerEngagements: Schema_Array(SellerEngagement).check(isMaxLength(100)),
    shortDescription: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    useCases: Schema_Array(UseCaseEntry).check(isMaxLength(100)),
    purchaseIndicators: Schema_Array(PurchaseIndicator)
      .annotate({ default: [] })
      .check(isMaxLength(20)),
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
  readonly purchaseIndicators: ReadonlyArray<PurchaseIndicator>;
};

export const GetOfferResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    offerId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    offerName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
    expirationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    availableFromTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    sellerOfRecord: SellerInformation,
    associatedEntities: Schema_Array(OfferAssociatedEntity).check(
      isMaxLength(100),
    ),
    agreementProposalId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    replacementAgreementId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    amendmentAgreementId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    pricingModel: PricingModel,
    badges: Schema_Array(PurchaseOptionBadge).check(isMaxLength(20)),
    sellerComplianceDocuments: optionalKey(
      optionalRestJsonMember(SellerComplianceDocumentMap),
    ),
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
  readonly amendmentAgreementId?: typeof Schema_String.Type;
  readonly pricingModel: PricingModel;
  readonly badges: ReadonlyArray<PurchaseOptionBadge>;
  readonly sellerComplianceDocuments?: SellerComplianceDocumentMap;
};

export const GetOfferResult = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    locale: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    offerId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    offerName: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(255))),
    ),
    expirationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    availableFromTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    sellerOfRecord: SellerInformation,
    associatedEntities: Schema_Array(OfferAssociatedEntity).check(
      isMaxLength(100),
    ),
    agreementProposalId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_5,
    ),
    replacementAgreementId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    amendmentAgreementId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    pricingModel: PricingModel,
    badges: Schema_Array(PurchaseOptionBadge).check(isMaxLength(20)),
    sellerComplianceDocuments: optionalKey(
      optionalRestJsonMember(SellerComplianceDocumentMap),
    ),
  }).annotate({ identifier: "GetOfferResult" }),
);

export type GetOfferResult = {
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
  readonly amendmentAgreementId?: typeof Schema_String.Type;
  readonly pricingModel: PricingModel;
  readonly badges: ReadonlyArray<PurchaseOptionBadge>;
  readonly sellerComplianceDocuments?: SellerComplianceDocumentMap;
};

export const ListingSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    listingId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    listingName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    publisher: SellerInformation,
    fulfillmentOptionSummaries: Schema_Array(FulfillmentOptionSummary).check(
      isMaxLength(20),
    ),
    catalog: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern_2,
    ),
    shortDescription: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_3,
    ),
    logoThumbnailUrl: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_4,
    ),
    categories: Schema_Array(Category).check(isMaxLength(30)),
    badges: Schema_Array(ListingBadge).check(isMaxLength(20)),
    reviewSummary: ReviewSummary,
    pricingModels: Schema_Array(PricingModel).check(isMaxLength(20)),
    pricingUnits: Schema_Array(PricingUnit).check(isMaxLength(20)),
    associatedEntities: Schema_Array(ListingSummaryAssociatedEntity).check(
      isMaxLength(50),
    ),
    trustCenterSummary: optionalKey(optionalRestJsonMember(TrustCenterSummary)),
    caseStudiesSummary: optionalKey(optionalRestJsonMember(CaseStudiesSummary)),
    useCaseSummary: optionalKey(optionalRestJsonMember(UseCaseSummary)),
    sellerEngagements: optionalKey(
      optionalRestJsonMember(
        Schema_Array(SellerEngagement).check(isMaxLength(100)),
      ),
    ),
    paymentProtocols: optionalKey(
      optionalRestJsonMember(
        Schema_Array(PaymentProtocol).check(isMaxLength(10)),
      ),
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
  readonly trustCenterSummary?: TrustCenterSummary;
  readonly caseStudiesSummary?: CaseStudiesSummary;
  readonly useCaseSummary?: UseCaseSummary;
  readonly sellerEngagements?: ReadonlyArray<SellerEngagement>;
  readonly paymentProtocols?: ReadonlyArray<PaymentProtocol>;
};

export const FixedUpfrontPricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_10,
    ),
    type: TermType,
    currencyCode: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(3),
      schemaPattern_11,
    ),
    duration: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_12,
        ),
      ),
    ),
    price: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(4096),
      schemaPattern_12,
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
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_10,
    ),
    type: TermType,
    duration: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_12,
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
    Struct({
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
  Struct({
    rateCard: Schema_Array(RateCardItem),
  }).annotate({ identifier: "UsageBasedRateCardItem" }),
);

export type UsageBasedRateCardItem = {
  readonly rateCard: ReadonlyArray<RateCardItem>;
};

export const RenewalTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_10,
    ),
    type: TermType,
    maxRenewals: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    lockoutPeriod: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_12,
        ),
      ),
    ),
    adjustmentDeadline: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(4096),
          schemaPattern_12,
        ),
      ),
    ),
    priceIncrease: optionalKey(optionalRestJsonMember(PriceIncrease)),
    termTemplates: optionalKey(
      optionalRestJsonMember(Schema_Array(TermTemplate).check(isMaxLength(10))),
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

export const DiscountPricingTerm = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_10,
    ),
    type: TermType,
    discounts: Schema_Array(DiscountRule),
  }).annotate({ identifier: "DiscountPricingTerm" }),
);

export type DiscountPricingTerm = {
  readonly id: typeof Schema_String.Type;
  readonly type: TermType;
  readonly discounts: ReadonlyArray<DiscountRule>;
};

export const SpecializationDetail = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        specialization: Specialization,
      }).annotate({ title: "specialization" }),
      Struct({
        specializationCategory: SpecializationCategory,
      }).annotate({ title: "specializationCategory" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "SpecializationDetail" }),
);

export type SpecializationDetail =
  | {
      readonly specialization: Specialization;
    }
  | {
      readonly specializationCategory: SpecializationCategory;
    };

export const ApiAccessConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        registrationWithSeller: ApiRegistrationWithSellerConfiguration,
      }).annotate({ title: "registrationWithSeller" }),
      Struct({
        agenticCommerce: ApiAgenticCommerceConfiguration,
      }).annotate({ title: "agenticCommerce" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ApiAccessConfiguration" }),
);

export type ApiAccessConfiguration =
  | {
      readonly registrationWithSeller: ApiRegistrationWithSellerConfiguration;
    }
  | {
      readonly agenticCommerce: ApiAgenticCommerceConfiguration;
    };

export const ListPurchaseOptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      purchaseOptions: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PurchaseOptionSummary).check(isMaxLength(100)),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(8192),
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

export const BatchGetOfferResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      offers: Schema_Array(GetOfferResult).check(isMaxLength(25)),
      errors: Schema_Array(BatchGetError).check(isMaxLength(25)),
    }),
);

export type BatchGetOfferResponseContent = {
  readonly offers: ReadonlyArray<GetOfferResult>;
  readonly errors: ReadonlyArray<BatchGetError>;
};

export const SearchListingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      totalResults: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      listingSummaries: Schema_Array(ListingSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(8192),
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

export const ConfigurableUpfrontPricingTerm = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_10,
      ),
      type: TermType,
      currencyCode: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(3),
        schemaPattern_11,
      ),
      rateCards: optionalKey(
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
  Struct({
    id: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_10,
    ),
    type: TermType,
    currencyCode: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(3),
      schemaPattern_11,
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

export const PrincipalOfferTerm = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        discountPricingTerm: DiscountPricingTerm,
      }).annotate({ title: "discountPricingTerm" }),
      Struct({
        validityTerm: ValidityTerm,
      }).annotate({ title: "validityTerm" }),
      Struct({
        legalTerm: LegalTerm,
      }).annotate({ title: "legalTerm" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PrincipalOfferTerm" }),
);

export type PrincipalOfferTerm =
  | {
      readonly discountPricingTerm: DiscountPricingTerm;
    }
  | {
      readonly validityTerm: ValidityTerm;
    }
  | {
      readonly legalTerm: LegalTerm;
    };

export const ListingAttributeResults = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        caseStudy: CaseStudy,
      }).annotate({ title: "caseStudy" }),
      Struct({
        specializationDetail: SpecializationDetail,
      }).annotate({ title: "specializationDetail" }),
      Struct({
        trustCenterSource: TrustCenterSource,
      }).annotate({ title: "trustCenterSource" }),
      Struct({
        trustCenterCertification: TrustCenterCertificationAttribute,
      }).annotate({ title: "trustCenterCertification" }),
      Struct({
        trustCenterDocument: TrustCenterDocumentAttribute,
      }).annotate({ title: "trustCenterDocument" }),
      Struct({
        trustCenterControl: TrustCenterControl,
      }).annotate({ title: "trustCenterControl" }),
      Struct({
        trustCenterFaq: TrustCenterFaqAttribute,
      }).annotate({ title: "trustCenterFaq" }),
      Struct({
        trustCenterUpdate: TrustCenterUpdateAttribute,
      }).annotate({ title: "trustCenterUpdate" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ListingAttributeResults" }),
);

export type ListingAttributeResults =
  | {
      readonly caseStudy: CaseStudy;
    }
  | {
      readonly specializationDetail: SpecializationDetail;
    }
  | {
      readonly trustCenterSource: TrustCenterSource;
    }
  | {
      readonly trustCenterCertification: TrustCenterCertificationAttribute;
    }
  | {
      readonly trustCenterDocument: TrustCenterDocumentAttribute;
    }
  | {
      readonly trustCenterControl: TrustCenterControl;
    }
  | {
      readonly trustCenterFaq: TrustCenterFaqAttribute;
    }
  | {
      readonly trustCenterUpdate: TrustCenterUpdateAttribute;
    };

export const ApiFulfillmentOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    fulfillmentOptionId: Schema_String,
    fulfillmentOptionType: FulfillmentOptionType,
    fulfillmentOptionDisplayName: Schema_String,
    usageInstructions: optionalKey(optionalRestJsonMember(Schema_String)),
    awsSupportedServices: Schema_Array(AwsSupportedService),
    availableFromTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    apiType: optionalKey(optionalRestJsonMember(ApiType)),
    quickLaunch: optionalKey(optionalRestJsonMember(ApiQuickLaunchStatus)),
    endpoints: Schema_Array(ApiEndpoint)
      .annotate({ default: [] })
      .check(isMaxLength(10)),
    accessModels: Schema_Array(ApiAccessConfiguration)
      .annotate({ default: [] })
      .check(
        isMaxLength(5),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
  }).annotate({ identifier: "ApiFulfillmentOption" }),
);

export type ApiFulfillmentOption = {
  readonly fulfillmentOptionId: typeof Schema_String.Type;
  readonly fulfillmentOptionType: FulfillmentOptionType;
  readonly fulfillmentOptionDisplayName: typeof Schema_String.Type;
  readonly usageInstructions?: typeof Schema_String.Type;
  readonly awsSupportedServices: ReadonlyArray<AwsSupportedService>;
  readonly availableFromTime?: typeof Schema_Number.Type;
  readonly apiType?: ApiType;
  readonly quickLaunch?: ApiQuickLaunchStatus;
  readonly endpoints: ReadonlyArray<ApiEndpoint>;
  readonly accessModels: ReadonlyArray<ApiAccessConfiguration>;
};

export const OfferTerm = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        byolPricingTerm: ByolPricingTerm,
      }).annotate({ title: "byolPricingTerm" }),
      Struct({
        configurableUpfrontPricingTerm: ConfigurableUpfrontPricingTerm,
      }).annotate({ title: "configurableUpfrontPricingTerm" }),
      Struct({
        fixedUpfrontPricingTerm: FixedUpfrontPricingTerm,
      }).annotate({ title: "fixedUpfrontPricingTerm" }),
      Struct({
        freeTrialPricingTerm: FreeTrialPricingTerm,
      }).annotate({ title: "freeTrialPricingTerm" }),
      Struct({
        legalTerm: LegalTerm,
      }).annotate({ title: "legalTerm" }),
      Struct({
        paymentScheduleTerm: PaymentScheduleTerm,
      }).annotate({ title: "paymentScheduleTerm" }),
      Struct({
        recurringPaymentTerm: RecurringPaymentTerm,
      }).annotate({ title: "recurringPaymentTerm" }),
      Struct({
        renewalTerm: RenewalTerm,
      }).annotate({ title: "renewalTerm" }),
      Struct({
        supportTerm: SupportTerm,
      }).annotate({ title: "supportTerm" }),
      Struct({
        usageBasedPricingTerm: UsageBasedPricingTerm,
      }).annotate({ title: "usageBasedPricingTerm" }),
      Struct({
        validityTerm: ValidityTerm,
      }).annotate({ title: "validityTerm" }),
      Struct({
        variablePaymentTerm: VariablePaymentTerm,
      }).annotate({ title: "variablePaymentTerm" }),
      Struct({
        netPaymentTerm: NetPaymentTerm,
      }).annotate({ title: "netPaymentTerm" }),
      Struct({
        commitmentTerm: CommitmentTerm,
      }).annotate({ title: "commitmentTerm" }),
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
    }
  | {
      readonly commitmentTerm: CommitmentTerm;
    };

export const GetPrincipalOfferTermsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      locale: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      terms: Schema_Array(PrincipalOfferTerm),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(8192),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type GetPrincipalOfferTermsResponseContent = {
  readonly locale?: typeof Schema_String.Type;
  readonly terms: ReadonlyArray<PrincipalOfferTerm>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListListingAttributesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      locale: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      listingAttributes: Schema_Array(ListingAttributeResults),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(8192),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ListListingAttributesResponseContent = {
  readonly locale?: typeof Schema_String.Type;
  readonly listingAttributes: ReadonlyArray<ListingAttributeResults>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const FulfillmentOption = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        amazonMachineImageFulfillmentOption:
          AmazonMachineImageFulfillmentOption,
      }).annotate({ title: "amazonMachineImageFulfillmentOption" }),
      Struct({
        apiFulfillmentOption: ApiFulfillmentOption,
      }).annotate({ title: "apiFulfillmentOption" }),
      Struct({
        cloudFormationFulfillmentOption: CloudFormationFulfillmentOption,
      }).annotate({ title: "cloudFormationFulfillmentOption" }),
      Struct({
        containerFulfillmentOption: ContainerFulfillmentOption,
      }).annotate({ title: "containerFulfillmentOption" }),
      Struct({
        helmFulfillmentOption: HelmFulfillmentOption,
      }).annotate({ title: "helmFulfillmentOption" }),
      Struct({
        eksAddOnFulfillmentOption: EksAddOnFulfillmentOption,
      }).annotate({ title: "eksAddOnFulfillmentOption" }),
      Struct({
        ec2ImageBuilderComponentFulfillmentOption:
          Ec2ImageBuilderComponentFulfillmentOption,
      }).annotate({ title: "ec2ImageBuilderComponentFulfillmentOption" }),
      Struct({
        dataExchangeFulfillmentOption: DataExchangeFulfillmentOption,
      }).annotate({ title: "dataExchangeFulfillmentOption" }),
      Struct({
        professionalServicesFulfillmentOption:
          ProfessionalServicesFulfillmentOption,
      }).annotate({ title: "professionalServicesFulfillmentOption" }),
      Struct({
        saasFulfillmentOption: SaasFulfillmentOption,
      }).annotate({ title: "saasFulfillmentOption" }),
      Struct({
        sageMakerAlgorithmFulfillmentOption:
          SageMakerAlgorithmFulfillmentOption,
      }).annotate({ title: "sageMakerAlgorithmFulfillmentOption" }),
      Struct({
        sageMakerModelFulfillmentOption: SageMakerModelFulfillmentOption,
      }).annotate({ title: "sageMakerModelFulfillmentOption" }),
      Struct({
        rtbModuleFulfillmentOption: RtbModuleFulfillmentOption,
      }).annotate({ title: "rtbModuleFulfillmentOption" }),
      Struct({
        ecrPublicFulfillmentOption: EcrPublicFulfillmentOption,
      }).annotate({ title: "ecrPublicFulfillmentOption" }),
      Struct({
        dataAsAServiceFulfillmentOption: DataAsAServiceFulfillmentOption,
      }).annotate({ title: "dataAsAServiceFulfillmentOption" }),
      Struct({
        awsVpcSseConnectFulfillmentOption: AwsVpcSseConnectFulfillmentOption,
      }).annotate({ title: "awsVpcSseConnectFulfillmentOption" }),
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
    }
  | {
      readonly rtbModuleFulfillmentOption: RtbModuleFulfillmentOption;
    }
  | {
      readonly ecrPublicFulfillmentOption: EcrPublicFulfillmentOption;
    }
  | {
      readonly dataAsAServiceFulfillmentOption: DataAsAServiceFulfillmentOption;
    }
  | {
      readonly awsVpcSseConnectFulfillmentOption: AwsVpcSseConnectFulfillmentOption;
    };

export const GetOfferTermsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      locale: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      offerTerms: Schema_Array(OfferTerm),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(8192),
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

export const ListFulfillmentOptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      locale: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      fulfillmentOptions: Schema_Array(FulfillmentOption),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(8192),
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
