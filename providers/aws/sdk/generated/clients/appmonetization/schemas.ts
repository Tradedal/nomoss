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
  isMinProperties,
  isPattern,
  isPropertyNames,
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
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9_.~-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[^\\p{C}<>]([^\\p{C}<>]*[^\\p{C}<>])?$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^([^\\p{C}<>]([^\\p{C}<>]*[^\\p{C}<>])?)?$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^@]+@[^@]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\s*\\S[\\s\\S]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9_.]{0,63}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9_]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:(aws|aws-cn|aws-us-gov):.+:.+:.+:.+$", "u"),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-z]{1,64}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^-?[0-9]+(\\.[0-9]+)?$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{4}-[0-9]{2}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(0|[1-9][0-9]{0,14})(\\.[0-9]{1,6})?$", "u"),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z-]*:appmonetization:[a-z0-9-]+:[0-9]{12}:apps\\/[A-Za-z0-9_-]{1,64}(\\/plans\\/[a-z0-9-]{1,64}|\\/metrics\\/[A-Za-z0-9_-]{1,64}|\\/one-time-price\\/[A-Za-z0-9_-]{1,64})?$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+( [a-zA-Z0-9-]+)*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9-]*$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{4}-(0[1-9]|1[0-2])$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{1,64}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws[a-z0-9-]*:iam::[0-9]{12}:role\\/.+$", "u"),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z0-9]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^taas_[0-9]{8}$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z][a-z0-9_.]*$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Z]{3}$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(0|[1-9][0-9]*)(\\.[0-9]+)?$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9._:-]+$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^'\\\\]*$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https?:\\/\\/[^\\s<>]+$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^-?(0|[1-9][0-9]*)(\\.[0-9]+)?$", "u")),
);

export const ArchiveMetricRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    metricId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type ArchiveMetricRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly metricId: typeof Schema_String.Type;
};

export const ArchiveMetricResponseContent = ArchiveMetricRequest;

export type ArchiveMetricResponseContent = {
  readonly appId: typeof Schema_String.Type;
  readonly metricId: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const InvalidConfigurationException = AccessDeniedException;

export type InvalidConfigurationException = {
  readonly message: typeof Schema_String.Type;
};

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
};

export const RevisionConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    currentRevision: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }),
);

export type RevisionConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly currentRevision: typeof Schema_Number.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: optionalKey(optionalRestJsonMember(Schema_String)),
      quotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType?: typeof Schema_String.Type;
  readonly serviceCode?: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    serviceCode: optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = {
  readonly message: typeof Schema_String.Type;
  readonly serviceCode?: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const ArchivePlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    planId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type ArchivePlanRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly planId: typeof Schema_String.Type;
};

export const ArchivePlanResponseContent = ArchivePlanRequest;

export type ArchivePlanResponseContent = {
  readonly appId: typeof Schema_String.Type;
  readonly planId: typeof Schema_String.Type;
};

export const IdempotencyConflictException = AccessDeniedException;

export type IdempotencyConflictException = {
  readonly message: typeof Schema_String.Type;
};

export const CreateAppPaymentRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      registrationUrl: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
      ),
      expiresAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type CreateAppPaymentRegistrationResponseContent = {
  readonly registrationUrl: typeof Schema_String.Type;
  readonly expiresAt: typeof Schema_Number.Type;
};

export const CreateBillingPortalSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      billingPortalUrl: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(8192),
      ),
      sessionToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
      expiresAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      manageToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(4096),
          ),
        ),
      ),
    }),
  );

export type CreateBillingPortalSessionResponseContent = {
  readonly billingPortalUrl: typeof Schema_String.Type;
  readonly sessionToken?: typeof Schema_String.Type;
  readonly expiresAt: typeof Schema_Number.Type;
  readonly manageToken?: typeof Schema_String.Type;
};

export const CreateOneTimeCheckoutSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      checkoutUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      expiresAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      checkoutSessionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_11,
      ),
    }),
  );

export type CreateOneTimeCheckoutSessionResponseContent = {
  readonly checkoutUrl: typeof Schema_String.Type;
  readonly expiresAt: typeof Schema_Number.Type;
  readonly checkoutSessionId: typeof Schema_String.Type;
};

export const ServiceUnavailableException = InternalServerException;

export type ServiceUnavailableException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const DeleteOneTimePriceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    oneTimePriceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type DeleteOneTimePriceRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly oneTimePriceId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const DeleteThirdPartyCostRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      costId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_13,
      ),
    }),
);

export type DeleteThirdPartyCostRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly costId: typeof Schema_String.Type;
};

export const GetThirdPartyCostRequest = DeleteThirdPartyCostRequest;

export type GetThirdPartyCostRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly costId: typeof Schema_String.Type;
};

export const ListAppsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAppsRequest = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_17,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const ListThirdPartyCostsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListThirdPartyCostsRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const PublishDraftRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type PublishDraftRequest = {
  readonly appId: typeof Schema_String.Type;
};

export const PutCustomChargesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      billingPeriodStartAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      billingPeriodEndAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type PutCustomChargesResponseContent = {
  readonly billingPeriodStartAt: typeof Schema_Number.Type;
  readonly billingPeriodEndAt: typeof Schema_Number.Type;
};

export const PutEventResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: Schema_String,
    status: Schema_String,
  }),
);

export type PutEventResponseContent = {
  readonly eventId: typeof Schema_String.Type;
  readonly status: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_17,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_22,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof Schema_String.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const RequestScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RequestScope" }),
);

export type RequestScope = typeof Schema_String.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_22,
    ),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_22,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const CostTrackingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    roleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_24,
    ),
  }).annotate({ identifier: "CostTrackingConfiguration" }),
);

export type CostTrackingConfiguration = {
  readonly roleArn: typeof Schema_String.Type;
};

export const DeveloperAddress = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    street1: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(255),
    ),
    street2: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    city: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(100),
    ),
    state: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(64),
    ),
    postalCode: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(16),
    ),
    country: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2),
      schemaPattern_25,
    ),
  }).annotate({ identifier: "DeveloperAddress" }),
);

export type DeveloperAddress = {
  readonly street1: typeof Schema_String.Type;
  readonly street2?: typeof Schema_String.Type;
  readonly city: typeof Schema_String.Type;
  readonly state: typeof Schema_String.Type;
  readonly postalCode: typeof Schema_String.Type;
  readonly country: typeof Schema_String.Type;
};

export const BusinessType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BusinessType" }),
);

export type BusinessType = typeof Schema_String.Type;

export const CheckoutItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    oneTimePriceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    quantity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 1 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(40).annotate({
            expected: "a value less than or equal to 40",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "CheckoutItem" }),
);

export type CheckoutItem = {
  readonly oneTimePriceId: typeof Schema_String.Type;
  readonly quantity?: typeof Schema_Number.Type;
};

export const AppStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AppStatus" }),
);

export type AppStatus = typeof Schema_String.Type;

export const CostType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CostType" }),
);

export type CostType = typeof Schema_String.Type;

export const InfraCostSummaryDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InfraCostSummaryDimension" }),
);

export type InfraCostSummaryDimension = typeof Schema_String.Type;

export const InfraCostSummaryFilterBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).check(isMaxLength(100)),
  ).check(
    isMaxProperties(8).annotate({ expected: "a value with at most 8 entries" }),
    isPropertyNames(Schema_String).annotate({
      identifier: "InfraCostSummaryFilterBy",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type InfraCostSummaryFilterBy = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const Currency = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Currency" }),
);

export type Currency = typeof Schema_String.Type;

export const CostGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    cost: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(32),
      schemaPattern_14,
    ),
  }).annotate({ identifier: "CostGroup" }),
);

export type CostGroup = {
  readonly key: typeof Schema_String.Type;
  readonly cost: typeof Schema_String.Type;
};

export const RevenueSummaryDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RevenueSummaryDimension" }),
);

export type RevenueSummaryDimension = typeof Schema_String.Type;

export const RevenueSummaryFilterBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).check(isMaxLength(100)),
  ).check(
    isMaxProperties(8).annotate({ expected: "a value with at most 8 entries" }),
    isPropertyNames(Schema_String).annotate({
      identifier: "RevenueSummaryFilterBy",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type RevenueSummaryFilterBy = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const RevenueGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    users: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    subscriptionRevenue: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(32),
      schemaPattern_14,
    ),
    usageRevenue: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(32),
      schemaPattern_14,
    ),
    totalRevenue: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(32),
      schemaPattern_14,
    ),
  }).annotate({ identifier: "RevenueGroup" }),
);

export type RevenueGroup = {
  readonly key: typeof Schema_String.Type;
  readonly users?: typeof Schema_Number.Type;
  readonly subscriptionRevenue: typeof Schema_String.Type;
  readonly usageRevenue: typeof Schema_String.Type;
  readonly totalRevenue: typeof Schema_String.Type;
};

export const SubscriptionSummaryDimension = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SubscriptionSummaryDimension" }),
);

export type SubscriptionSummaryDimension = typeof Schema_String.Type;

export const SubscriptionSummaryFilterBy = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ).check(isMaxLength(100)),
    ).check(
      isMaxProperties(8).annotate({
        expected: "a value with at most 8 entries",
      }),
      isPropertyNames(Schema_String).annotate({
        identifier: "SubscriptionSummaryFilterBy",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type SubscriptionSummaryFilterBy = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const SubscriptionGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    count: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "SubscriptionGroup" }),
);

export type SubscriptionGroup = {
  readonly key: typeof Schema_String.Type;
  readonly count: typeof Schema_Number.Type;
};

export const UsageSummaryDimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UsageSummaryDimension" }),
);

export type UsageSummaryDimension = typeof Schema_String.Type;

export const UsageSummaryFilterBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    ).check(isMaxLength(100)),
  ).check(
    isMaxProperties(8).annotate({ expected: "a value with at most 8 entries" }),
    isPropertyNames(Schema_String).annotate({
      identifier: "UsageSummaryFilterBy",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type UsageSummaryFilterBy = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const UsageGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    metricName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    usage: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "UsageGroup" }),
);

export type UsageGroup = {
  readonly key: typeof Schema_String.Type;
  readonly metricName?: typeof Schema_String.Type;
  readonly usage: typeof Schema_Number.Type;
};

export const EventProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_28,
      ),
    ).annotate({
      identifier: "EventProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EventProperties = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const EntitlementDecision = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EntitlementDecision" }),
);

export type EntitlementDecision = typeof Schema_String.Type;

export const EntitlementMetricStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metricId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    usedQuantity: Schema_Number.check(Schema_isFinite()),
    includedQuantity: Schema_Number.check(Schema_isFinite()),
    remainingQuantity: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "EntitlementMetricStatus" }),
);

export type EntitlementMetricStatus = {
  readonly metricId: typeof Schema_String.Type;
  readonly usedQuantity: typeof Schema_Number.Type;
  readonly includedQuantity: typeof Schema_Number.Type;
  readonly remainingQuantity: typeof Schema_Number.Type;
};

export const PlanStage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PlanStage" }),
);

export type PlanStage = typeof Schema_String.Type;

export const MetricUsage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metricId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    quantity: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(22),
      schemaPattern_16,
    ),
  }).annotate({ identifier: "MetricUsage" }),
);

export type MetricUsage = {
  readonly metricId: typeof Schema_String.Type;
  readonly quantity: typeof Schema_String.Type;
};

export const CustomerSegment = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomerSegment" }),
);

export type CustomerSegment = typeof Schema_String.Type;

export const PlanRecommendationAppType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PlanRecommendationAppType" }),
);

export type PlanRecommendationAppType = typeof Schema_String.Type;

export const ValueKind = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValueKind" }),
);

export type ValueKind = typeof Schema_String.Type;

export const BillableAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    unit: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    unitCost: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000000).annotate({
            expected: "a value less than or equal to 1000000",
          }),
        ),
      ),
    ),
    typicalMonthlyUsage: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0.0001).annotate({
        expected: "a value greater than or equal to 0.0001",
      }),
      isLessThanOrEqualTo(1000000000).annotate({
        expected: "a value less than or equal to 1000000000",
      }),
    ),
    minutesSaved: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000000000).annotate({
            expected: "a value less than or equal to 1000000000",
          }),
        ),
      ),
    ),
    moneySaved: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000000).annotate({
            expected: "a value less than or equal to 1000000",
          }),
        ),
      ),
    ),
    valuePerUse: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000000).annotate({
            expected: "a value less than or equal to 1000000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BillableAction", format: "password" }),
);

export type BillableAction = {
  readonly name?: typeof Schema_String.Type;
  readonly unit?: typeof Schema_String.Type;
  readonly unitCost?: typeof Schema_Number.Type;
  readonly typicalMonthlyUsage: typeof Schema_Number.Type;
  readonly minutesSaved?: typeof Schema_Number.Type;
  readonly moneySaved?: typeof Schema_Number.Type;
  readonly valuePerUse?: typeof Schema_Number.Type;
};

export const PricingModel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PricingModel" }),
);

export type PricingModel = typeof Schema_String.Type;

export const Price = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    currencyCode: Schema_String.check(schemaPattern_29),
    amount: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(20),
      schemaPattern_30,
    ),
  }).annotate({ identifier: "Price" }),
);

export type Price = {
  readonly currencyCode: typeof Schema_String.Type;
  readonly amount: typeof Schema_String.Type;
};

export const RecommendationVerdict = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationVerdict" }),
);

export type RecommendationVerdict = typeof Schema_String.Type;

export const RecommendationConfidence = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecommendationConfidence" }),
);

export type RecommendationConfidence = typeof Schema_String.Type;

export const PendingChange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    planId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    planName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    effectiveAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "PendingChange" }),
);

export type PendingChange = {
  readonly planId?: typeof Schema_String.Type;
  readonly planName?: typeof Schema_String.Type;
  readonly effectiveAt: typeof Schema_Number.Type;
};

export const ServiceEventStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceEventStatus" }),
);

export type ServiceEventStatus = typeof Schema_String.Type;

export const CustomCharge = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    chargeId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_31,
    ),
    description: Schema_String.check(isMinLength(1), isMaxCodePoints(512)),
    amount: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(20),
      schemaPattern_30,
    ),
    currency: Schema_String.check(schemaPattern_29),
    metricId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    taxCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(13),
          isMaxCodePoints(13),
          schemaPattern_27,
        ),
      ),
    ),
  }).annotate({ identifier: "CustomCharge" }),
);

export type CustomCharge = {
  readonly chargeId: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly amount: typeof Schema_String.Type;
  readonly currency: typeof Schema_String.Type;
  readonly metricId?: typeof Schema_String.Type;
  readonly taxCode?: typeof Schema_String.Type;
};

export const ThirdPartyCostFrequency: Codec<ThirdPartyCostFrequency> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ThirdPartyCostFrequency" }),
  );

export type ThirdPartyCostFrequency = typeof Schema_String.Type;

export const BillingCycle = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BillingCycle" }),
);

export type BillingCycle = typeof Schema_String.Type;

export const TaxRegistrationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaxRegistrationType" }),
);

export type TaxRegistrationType = typeof Schema_String.Type;

export const AggregationFunction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AggregationFunction" }),
);

export type AggregationFunction = typeof Schema_String.Type;

export const PeriodType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PeriodType" }),
);

export type PeriodType = typeof Schema_String.Type;

export const PaymentFailurePolicy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    retryAttempts: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    retryWindowDays: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    downgradeToPlanId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "PaymentFailurePolicy" }),
);

export type PaymentFailurePolicy = {
  readonly retryAttempts?: typeof Schema_Number.Type;
  readonly retryWindowDays?: typeof Schema_Number.Type;
  readonly downgradeToPlanId?: typeof Schema_String.Type;
};

export const CheckoutRedirect = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    checkoutUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    expiresAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "CheckoutRedirect" }),
);

export type CheckoutRedirect = {
  readonly checkoutUrl: typeof Schema_String.Type;
  readonly expiresAt: typeof Schema_Number.Type;
};

export const SubscriptionChange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    effectiveAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "SubscriptionChange" }),
);

export type SubscriptionChange = {
  readonly effectiveAt: typeof Schema_Number.Type;
};

export const PlanSelectionRedirect = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pricingUrl: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(8192),
    ),
    sessionToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(4096),
        ),
      ),
    ),
    expiresAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PlanSelectionRedirect" }),
);

export type PlanSelectionRedirect = {
  readonly pricingUrl: typeof Schema_String.Type;
  readonly sessionToken?: typeof Schema_String.Type;
  readonly expiresAt?: typeof Schema_Number.Type;
};

export const AppPaymentRegistrationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "AppPaymentRegistrationStatus" }),
);

export type AppPaymentRegistrationStatus = typeof Schema_String.Type;

export const PaymentRegistrationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PaymentRegistrationStatus" }),
);

export type PaymentRegistrationStatus = typeof Schema_String.Type;

export const AdditionalAppEligibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AdditionalAppEligibility" }),
);

export type AdditionalAppEligibility = typeof Schema_String.Type;

export const EntitlementReasonCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EntitlementReasonCategory" }),
);

export type EntitlementReasonCategory = typeof Schema_String.Type;

export const EntitlementReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EntitlementReasonCode" }),
);

export type EntitlementReasonCode = typeof Schema_String.Type;

export const FeatureScoreMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(6).annotate({ expected: "a value with at most 6 entries" }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_4),
    ).annotate({
      identifier: "FeatureScoreMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FeatureScoreMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const FeatureWeightMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(6).annotate({ expected: "a value with at most 6 entries" }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_4),
    ).annotate({
      identifier: "FeatureWeightMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FeatureWeightMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Number.Type>
>;

export const CostSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CostSource" }),
);

export type CostSource = typeof Schema_String.Type;

export const ComparablesOptIn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComparablesOptIn" }),
);

export type ComparablesOptIn = typeof Schema_String.Type;

export const MeasuredConversion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    payingUsers: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(10000000000).annotate({
        expected: "a value less than or equal to 10000000000",
      }),
    ),
    users: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(10000000000).annotate({
        expected: "a value less than or equal to 10000000000",
      }),
    ),
  }).annotate({ identifier: "MeasuredConversion", format: "password" }),
);

export type MeasuredConversion = {
  readonly payingUsers: typeof Schema_Number.Type;
  readonly users: typeof Schema_Number.Type;
};

export const CheckoutDropOff = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    freePlan: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    flat: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    perUse: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    tiered: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "CheckoutDropOff", format: "password" }),
);

export type CheckoutDropOff = {
  readonly freePlan?: typeof Schema_Number.Type;
  readonly flat?: typeof Schema_Number.Type;
  readonly perUse?: typeof Schema_Number.Type;
  readonly tiered?: typeof Schema_Number.Type;
};

export const PlanInclusion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PlanInclusion" }),
);

export type PlanInclusion = typeof Schema_String.Type;

export const PublishedPrice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    currencyCode: Schema_String.check(schemaPattern_29),
    amount: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(20),
      schemaPattern_30,
    ),
  }).annotate({ identifier: "PublishedPrice", format: "password" }),
);

export type PublishedPrice = {
  readonly currencyCode: typeof Schema_String.Type;
  readonly amount: typeof Schema_String.Type;
};

export const CustomerTypeDescriptionMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_4,
    ),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(3).annotate({ expected: "a value with at most 3 entries" }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern_4),
    ).annotate({
      identifier: "CustomerTypeDescriptionMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CustomerTypeDescriptionMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const PlanRecommendationCostStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PlanRecommendationCostStatus" }),
);

export type PlanRecommendationCostStatus = typeof Schema_String.Type;

export const CostCoverStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CostCoverStatus" }),
);

export type CostCoverStatus = typeof Schema_String.Type;

export const PricingPreferenceOutcome = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PricingPreferenceOutcome" }),
);

export type PricingPreferenceOutcome = typeof Schema_String.Type;

export const PricingModelCaveat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PricingModelCaveat" }),
);

export type PricingModelCaveat = typeof Schema_String.Type;

export const FilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterOperator" }),
);

export type FilterOperator = typeof Schema_String.Type;

export const ComparableMechanism = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComparableMechanism" }),
);

export type ComparableMechanism = typeof Schema_String.Type;

export const UsageSpread = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UsageSpread" }),
);

export type UsageSpread = typeof Schema_String.Type;

export const UsageSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UsageSource" }),
);

export type UsageSource = typeof Schema_String.Type;

export const OveragePolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OveragePolicy" }),
);

export type OveragePolicy = typeof Schema_String.Type;

export const FreeTierStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FreeTierStatus" }),
);

export type FreeTierStatus = typeof Schema_String.Type;

export const FreeTierStatusSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FreeTierStatusSource" }),
);

export type FreeTierStatusSource = typeof Schema_String.Type;

export const MaxTierStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MaxTierStatus" }),
);

export type MaxTierStatus = typeof Schema_String.Type;

export const TierSemantics = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TierSemantics" }),
);

export type TierSemantics = typeof Schema_String.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: optionalKey(optionalRestJsonMember(ValidationExceptionReason)),
    fieldList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ValidationExceptionField).check(isMaxLength(100)),
      ),
    ),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason?: ValidationExceptionReason;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const CancelSubscriptionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    userId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_3,
    ),
    effectiveAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    scope: RequestScope,
  }),
);

export type CancelSubscriptionRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly effectiveAt: typeof Schema_Number.Type;
  readonly scope: RequestScope;
};

export const CreateBillingPortalSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      userId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
      returnUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      refreshUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      sessionDurationSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(86400).annotate({
              expected: "a value less than or equal to 86400",
            }),
          ),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
      scope: RequestScope,
    }),
  );

export type CreateBillingPortalSessionRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly returnUrl: typeof Schema_String.Type;
  readonly refreshUrl: typeof Schema_String.Type;
  readonly sessionDurationSeconds?: typeof Schema_Number.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly scope: RequestScope;
};

export const CreateSubscriptionCheckoutSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      userId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
      planId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      returnUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      refreshUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      sessionDurationSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(86400).annotate({
              expected: "a value less than or equal to 86400",
            }),
          ),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
      scope: RequestScope,
    }),
  );

export type CreateSubscriptionCheckoutSessionRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly planId?: typeof Schema_String.Type;
  readonly returnUrl: typeof Schema_String.Type;
  readonly refreshUrl: typeof Schema_String.Type;
  readonly sessionDurationSeconds?: typeof Schema_Number.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly scope: RequestScope;
};

export const DeleteAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    identifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    scope: optionalKey(optionalRestJsonMember(RequestScope)),
  }),
);

export type DeleteAppRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly identifier?: typeof Schema_String.Type;
  readonly scope?: RequestScope;
};

export const GetAppRequest = DeleteAppRequest;

export type GetAppRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly identifier?: typeof Schema_String.Type;
  readonly scope?: RequestScope;
};

export const GetAppPaymentRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      scope: RequestScope,
    }),
  );

export type GetAppPaymentRegistrationRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly scope: RequestScope;
};

export const GetMetricUsageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    userId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_3,
    ),
    startedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    scope: RequestScope,
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetMetricUsageRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly startedAt: typeof Schema_Number.Type;
  readonly endedAt: typeof Schema_Number.Type;
  readonly scope: RequestScope;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const GetOneTimePriceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    oneTimePriceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    scope: RequestScope,
  }),
);

export type GetOneTimePriceRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly oneTimePriceId: typeof Schema_String.Type;
  readonly scope: RequestScope;
};

export const GetSubscriptionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    userId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_3,
    ),
    scope: RequestScope,
  }),
);

export type GetSubscriptionRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly scope: RequestScope;
};

export const GetSubscriptionHistoryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      userId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
      effectiveAfter: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      effectiveBefore: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      scope: RequestScope,
    }),
);

export type GetSubscriptionHistoryRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly effectiveAfter?: typeof Schema_Number.Type;
  readonly effectiveBefore?: typeof Schema_Number.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly scope: RequestScope;
};

export const ListSubscriptionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    scope: RequestScope,
  }),
);

export type ListSubscriptionsRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly scope: RequestScope;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags: TagMap;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_17,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: TagMap;
};

export const CreateAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    costTracking: optionalKey(
      optionalRestJsonMember(CostTrackingConfiguration),
    ),
  }),
);

export type CreateAppRequest = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
  readonly costTracking?: CostTrackingConfiguration;
};

export const UpdateAppRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    identifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    scope: optionalKey(optionalRestJsonMember(RequestScope)),
    costTracking: optionalKey(
      optionalRestJsonMember(CostTrackingConfiguration),
    ),
  }),
);

export type UpdateAppRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly identifier?: typeof Schema_String.Type;
  readonly scope?: RequestScope;
  readonly costTracking?: CostTrackingConfiguration;
};

export const CreateOneTimeCheckoutSessionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      userId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
      items: Schema_Array(CheckoutItem).check(isMinLength(1), isMaxLength(10)),
      returnUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
      scope: RequestScope,
    }),
  );

export type CreateOneTimeCheckoutSessionRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly items: ReadonlyArray<CheckoutItem>;
  readonly returnUrl: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly scope: RequestScope;
};

export const DeleteAppResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    status: AppStatus,
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
  }),
);

export type DeleteAppResponseContent = {
  readonly appId: typeof Schema_String.Type;
  readonly status: AppStatus;
  readonly arn?: typeof Schema_String.Type;
};

export const App = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    status: AppStatus,
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
  }).annotate({ identifier: "App" }),
);

export type App = {
  readonly appId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly status: AppStatus;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly arn?: typeof Schema_String.Type;
};

export const GetAppInfraCostSummaryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      startedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      costType: CostType,
      groupBy: optionalKey(optionalRestJsonMember(InfraCostSummaryDimension)),
      filterBy: optionalKey(optionalRestJsonMember(InfraCostSummaryFilterBy)),
      scope: RequestScope,
    }),
);

export type GetAppInfraCostSummaryRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly startedAt: typeof Schema_Number.Type;
  readonly endedAt: typeof Schema_Number.Type;
  readonly costType: CostType;
  readonly groupBy?: InfraCostSummaryDimension;
  readonly filterBy?: InfraCostSummaryFilterBy;
  readonly scope: RequestScope;
};

export const PutThirdPartyCostRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    costId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_13,
        ),
      ),
    ),
    label: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    amount: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(32),
      schemaPattern_14,
    ),
    frequency: optionalKey(
      optionalRestJsonMember(
        suspend(
          (): Codec<ThirdPartyCostFrequency> => ThirdPartyCostFrequency,
        ).annotate({ default: "MONTHLY" }),
      ),
    ),
    currency: optionalKey(optionalRestJsonMember(Currency)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
    effectiveFrom: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(7),
          isMaxCodePoints(7),
          schemaPattern_21,
        ),
      ),
    ),
    effectiveTo: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(7),
          isMaxCodePoints(7),
          schemaPattern_21,
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type PutThirdPartyCostRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly costId?: typeof Schema_String.Type;
  readonly label: typeof Schema_String.Type;
  readonly amount: typeof Schema_String.Type;
  readonly frequency?: ThirdPartyCostFrequency;
  readonly currency?: Currency;
  readonly description?: typeof Schema_String.Type;
  readonly effectiveFrom?: typeof Schema_String.Type;
  readonly effectiveTo?: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
};

export const GetAppInfraCostSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      costType: CostType,
      currency: Currency,
      groupBy: InfraCostSummaryDimension,
      total: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(32),
        schemaPattern_14,
      ),
      groups: Schema_Array(CostGroup).check(isMaxLength(1000)),
      startedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetAppInfraCostSummaryResponseContent = {
  readonly appId: typeof Schema_String.Type;
  readonly costType: CostType;
  readonly currency: Currency;
  readonly groupBy: InfraCostSummaryDimension;
  readonly total: typeof Schema_String.Type;
  readonly groups: ReadonlyArray<CostGroup>;
  readonly startedAt: typeof Schema_Number.Type;
  readonly endedAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const GetAppRevenueSummaryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      period: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(7),
            isMaxCodePoints(7),
            schemaPattern_15,
          ),
        ),
      ),
      groupBy: optionalKey(optionalRestJsonMember(RevenueSummaryDimension)),
      filterBy: optionalKey(optionalRestJsonMember(RevenueSummaryFilterBy)),
      scope: RequestScope,
    }),
);

export type GetAppRevenueSummaryRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly period?: typeof Schema_String.Type;
  readonly groupBy?: RevenueSummaryDimension;
  readonly filterBy?: RevenueSummaryFilterBy;
  readonly scope: RequestScope;
};

export const GetAppRevenueSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      period: Schema_String.check(
        isMinCodePoints(7),
        isMaxCodePoints(7),
        schemaPattern_15,
      ),
      currency: Currency,
      groupBy: RevenueSummaryDimension,
      totalRevenue: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(32),
        schemaPattern_14,
      ),
      subscriptionRevenue: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(32),
        schemaPattern_14,
      ),
      usageRevenue: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(32),
        schemaPattern_14,
      ),
      groups: Schema_Array(RevenueGroup).check(isMaxLength(1000)),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetAppRevenueSummaryResponseContent = {
  readonly appId: typeof Schema_String.Type;
  readonly period: typeof Schema_String.Type;
  readonly currency: Currency;
  readonly groupBy: RevenueSummaryDimension;
  readonly totalRevenue: typeof Schema_String.Type;
  readonly subscriptionRevenue: typeof Schema_String.Type;
  readonly usageRevenue: typeof Schema_String.Type;
  readonly groups: ReadonlyArray<RevenueGroup>;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const GetAppSubscriptionSummaryRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      groupBy: optionalKey(
        optionalRestJsonMember(SubscriptionSummaryDimension),
      ),
      filterBy: optionalKey(
        optionalRestJsonMember(SubscriptionSummaryFilterBy),
      ),
      scope: RequestScope,
    }),
  );

export type GetAppSubscriptionSummaryRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly groupBy?: SubscriptionSummaryDimension;
  readonly filterBy?: SubscriptionSummaryFilterBy;
  readonly scope: RequestScope;
};

export const GetAppSubscriptionSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      groupBy: SubscriptionSummaryDimension,
      totalSubscribers: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
      groups: Schema_Array(SubscriptionGroup).check(isMaxLength(1000)),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetAppSubscriptionSummaryResponseContent = {
  readonly appId: typeof Schema_String.Type;
  readonly groupBy: SubscriptionSummaryDimension;
  readonly totalSubscribers: typeof Schema_Number.Type;
  readonly groups: ReadonlyArray<SubscriptionGroup>;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const GetAppUsageSummaryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    startedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    endedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    groupBy: optionalKey(optionalRestJsonMember(UsageSummaryDimension)),
    filterBy: optionalKey(optionalRestJsonMember(UsageSummaryFilterBy)),
    scope: RequestScope,
  }),
);

export type GetAppUsageSummaryRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly startedAt: typeof Schema_Number.Type;
  readonly endedAt: typeof Schema_Number.Type;
  readonly groupBy?: UsageSummaryDimension;
  readonly filterBy?: UsageSummaryFilterBy;
  readonly scope: RequestScope;
};

export const GetAppUsageSummaryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      groupBy: UsageSummaryDimension,
      totalEvents: Schema_Number.check(Schema_isFinite()),
      groups: Schema_Array(UsageGroup).check(isMaxLength(1000)),
      startedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      endedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetAppUsageSummaryResponseContent = {
  readonly appId: typeof Schema_String.Type;
  readonly groupBy: UsageSummaryDimension;
  readonly totalEvents: typeof Schema_Number.Type;
  readonly groups: ReadonlyArray<UsageGroup>;
  readonly startedAt: typeof Schema_Number.Type;
  readonly endedAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const GetEntitlementDecisionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      userId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_3,
      ),
      eventType: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_9,
      ),
      scope: RequestScope,
      quantity: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(22),
        schemaPattern_16,
      ),
      properties: optionalKey(optionalRestJsonMember(EventProperties)),
    }),
);

export type GetEntitlementDecisionRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly eventType: typeof Schema_String.Type;
  readonly scope: RequestScope;
  readonly quantity: typeof Schema_String.Type;
  readonly properties?: EventProperties;
};

export const PutAwsServiceEventRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    userId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_3,
    ),
    service: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_18,
    ),
    operation: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_19,
    ),
    quantity: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(22),
          schemaPattern_16,
        ),
      ),
    ),
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    awsRegion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_20,
        ),
      ),
    ),
    properties: optionalKey(optionalRestJsonMember(EventProperties)),
    scope: RequestScope,
  }),
);

export type PutAwsServiceEventRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly service: typeof Schema_String.Type;
  readonly operation: typeof Schema_String.Type;
  readonly quantity?: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_Number.Type;
  readonly awsRegion?: typeof Schema_String.Type;
  readonly properties?: EventProperties;
  readonly scope: RequestScope;
};

export const PutEventRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    userId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_3,
    ),
    eventType: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_9,
    ),
    quantity: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(22),
      schemaPattern_16,
    ),
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    properties: optionalKey(optionalRestJsonMember(EventProperties)),
    scope: RequestScope,
  }),
);

export type PutEventRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly eventType: typeof Schema_String.Type;
  readonly quantity: typeof Schema_String.Type;
  readonly timestamp: typeof Schema_Number.Type;
  readonly properties?: EventProperties;
  readonly scope: RequestScope;
};

export const GetMetricRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    metricId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    stage: optionalKey(optionalRestJsonMember(PlanStage)),
    scope: RequestScope,
  }),
);

export type GetMetricRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly metricId: typeof Schema_String.Type;
  readonly stage?: PlanStage;
  readonly scope: RequestScope;
};

export const GetPlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    planId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    stage: optionalKey(optionalRestJsonMember(PlanStage)),
    scope: RequestScope,
  }),
);

export type GetPlanRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly planId: typeof Schema_String.Type;
  readonly stage?: PlanStage;
  readonly scope: RequestScope;
};

export const ListMetricsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    stage: optionalKey(optionalRestJsonMember(PlanStage)),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    scope: RequestScope,
  }),
);

export type ListMetricsRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly stage?: PlanStage;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly scope: RequestScope;
};

export const ListOneTimePricesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    stage: optionalKey(optionalRestJsonMember(PlanStage)),
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    scope: RequestScope,
  }),
);

export type ListOneTimePricesRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly stage?: PlanStage;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly scope: RequestScope;
};

export const ListPlansRequest = ListMetricsRequest;

export type ListPlansRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly stage?: PlanStage;
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly scope: RequestScope;
};

export const GetMetricUsageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      usage: Schema_Array(MetricUsage).check(isMinLength(0), isMaxLength(25)),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetMetricUsageResponseContent = {
  readonly usage: ReadonlyArray<MetricUsage>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const OneTimePriceDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    price: Price,
    metricId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    capacity: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "OneTimePriceDefinition" }),
);

export type OneTimePriceDefinition = {
  readonly name: typeof Schema_String.Type;
  readonly price: Price;
  readonly metricId: typeof Schema_String.Type;
  readonly capacity: typeof Schema_Number.Type;
};

export const PriceRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    low: Price,
    high: Price,
  }).annotate({ identifier: "PriceRange" }),
);

export type PriceRange = {
  readonly low: Price;
  readonly high: Price;
};

export const UnitPrice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    price: Price,
  }).annotate({ identifier: "UnitPrice" }),
);

export type UnitPrice = {
  readonly actionName: typeof Schema_String.Type;
  readonly price: Price;
};

export const RecommendedCreditPack = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
    actionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    quantity: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    price: Price,
  }).annotate({ identifier: "RecommendedCreditPack" }),
);

export type RecommendedCreditPack = {
  readonly name: typeof Schema_String.Type;
  readonly actionName: typeof Schema_String.Type;
  readonly quantity: typeof Schema_Number.Type;
  readonly price: Price;
};

export const PlanPrice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    planCode: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    actionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    price: Price,
  }).annotate({ identifier: "PlanPrice", format: "password" }),
);

export type PlanPrice = {
  readonly planCode: typeof Schema_String.Type;
  readonly actionName?: typeof Schema_String.Type;
  readonly price: Price;
};

export const CostCover = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    margin: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(0.9999).annotate({
        expected: "a value less than or equal to 0.9999",
      }),
    ),
    price: Price,
  }).annotate({ identifier: "CostCover" }),
);

export type CostCover = {
  readonly margin: typeof Schema_Number.Type;
  readonly price: Price;
};

export const DroppedComparable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
    price: Price,
    reason: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "DroppedComparable" }),
);

export type DroppedComparable = {
  readonly name: typeof Schema_String.Type;
  readonly price: Price;
  readonly reason: typeof Schema_String.Type;
};

export const ModelComparison = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pricingModel: PricingModel,
    monthlyProfit: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(24),
      schemaPattern_34,
    ),
    monthlyRevenue: Price,
    margin: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    paidShare: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "ModelComparison" }),
);

export type ModelComparison = {
  readonly pricingModel: PricingModel;
  readonly monthlyProfit: typeof Schema_String.Type;
  readonly monthlyRevenue: Price;
  readonly margin?: typeof Schema_Number.Type;
  readonly paidShare: typeof Schema_Number.Type;
};

export const BreakEvenPoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    costPerPayer: Price,
    payers: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  }).annotate({ identifier: "BreakEvenPoint" }),
);

export type BreakEvenPoint = {
  readonly costPerPayer: Price;
  readonly payers: typeof Schema_Number.Type;
};

export const TierBand = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    firstUnit: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    lastUnit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    unitPrice: Price,
  }).annotate({ identifier: "TierBand" }),
);

export type TierBand = {
  readonly firstUnit: typeof Schema_Number.Type;
  readonly lastUnit?: typeof Schema_Number.Type;
  readonly unitPrice: Price;
};

export const PutAwsServiceEventResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      eventId: Schema_String,
      status: ServiceEventStatus,
    }),
  );

export type PutAwsServiceEventResponseContent = {
  readonly eventId: typeof Schema_String.Type;
  readonly status: ServiceEventStatus;
};

export const PutCustomChargesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    userId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_3,
    ),
    charges: Schema_Array(CustomCharge).check(isMinLength(1), isMaxLength(49)),
    scope: RequestScope,
  }),
);

export type PutCustomChargesRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly charges: ReadonlyArray<CustomCharge>;
  readonly scope: RequestScope;
};

export const ThirdPartyCostItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    costId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_13,
    ),
    label: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    amount: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(32),
      schemaPattern_14,
    ),
    frequency: ThirdPartyCostFrequency,
    currency: Currency,
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
    effectiveFrom: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(7),
          isMaxCodePoints(7),
          schemaPattern_21,
        ),
      ),
    ),
    effectiveTo: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(7),
          isMaxCodePoints(7),
          schemaPattern_21,
        ),
      ),
    ),
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ThirdPartyCostItem" }),
);

export type ThirdPartyCostItem = {
  readonly appId: typeof Schema_String.Type;
  readonly costId: typeof Schema_String.Type;
  readonly label: typeof Schema_String.Type;
  readonly amount: typeof Schema_String.Type;
  readonly frequency: ThirdPartyCostFrequency;
  readonly currency: Currency;
  readonly description?: typeof Schema_String.Type;
  readonly effectiveFrom?: typeof Schema_String.Type;
  readonly effectiveTo?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_Number.Type;
  readonly updatedAt: typeof Schema_Number.Type;
};

export const Subscription = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    userId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_3,
    ),
    planId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    effectiveAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    billingAnchorDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    billingCycle: optionalKey(optionalRestJsonMember(BillingCycle)),
  }).annotate({ identifier: "Subscription" }),
);

export type Subscription = {
  readonly appId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly planId?: typeof Schema_String.Type;
  readonly effectiveAt: typeof Schema_Number.Type;
  readonly billingAnchorDate: typeof Schema_Number.Type;
  readonly billingCycle?: BillingCycle;
};

export const SubscriptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    userId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_3,
    ),
    planId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    effectiveAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    billingAnchorDate: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    billingCycle: optionalKey(optionalRestJsonMember(BillingCycle)),
  }).annotate({ identifier: "SubscriptionSummary" }),
);

export type SubscriptionSummary = {
  readonly appId: typeof Schema_String.Type;
  readonly userId: typeof Schema_String.Type;
  readonly planId?: typeof Schema_String.Type;
  readonly effectiveAt: typeof Schema_Number.Type;
  readonly billingAnchorDate: typeof Schema_Number.Type;
  readonly billingCycle?: BillingCycle;
};

export const TaxRegistration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    countryCode: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(2),
      schemaPattern_25,
    ),
    state: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
        ),
      ),
    ),
    collectionType: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    registrationType: optionalKey(optionalRestJsonMember(TaxRegistrationType)),
    registrationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
        ),
      ),
    ),
    locality: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(16),
          schemaPattern_26,
        ),
      ),
    ),
  }).annotate({ identifier: "TaxRegistration" }),
);

export type TaxRegistration = {
  readonly countryCode: typeof Schema_String.Type;
  readonly state?: typeof Schema_String.Type;
  readonly collectionType: typeof Schema_String.Type;
  readonly registrationType?: TaxRegistrationType;
  readonly registrationId?: typeof Schema_String.Type;
  readonly locality?: typeof Schema_String.Type;
};

export const CheckoutOutcome = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        paymentRequired: CheckoutRedirect,
      }).annotate({ title: "paymentRequired" }),
      Struct({
        paymentNotRequired: SubscriptionChange,
      }).annotate({ title: "paymentNotRequired" }),
      Struct({
        planSelectionRequired: PlanSelectionRedirect,
      }).annotate({ title: "planSelectionRequired" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CheckoutOutcome" }),
);

export type CheckoutOutcome =
  | {
      readonly paymentRequired: CheckoutRedirect;
    }
  | {
      readonly paymentNotRequired: SubscriptionChange;
    }
  | {
      readonly planSelectionRequired: PlanSelectionRedirect;
    };

export const EntitlementReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    category: EntitlementReasonCategory,
    code: EntitlementReasonCode,
  }).annotate({ identifier: "EntitlementReason" }),
);

export type EntitlementReason = {
  readonly category: EntitlementReasonCategory;
  readonly code: EntitlementReasonCode;
};

export const OutsideOption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
    monthlyCost: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(1000000).annotate({
        expected: "a value less than or equal to 1000000",
      }),
    ),
    quality: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    features: optionalKey(optionalRestJsonMember(FeatureScoreMap)),
  }).annotate({ identifier: "OutsideOption", format: "password" }),
);

export type OutsideOption = {
  readonly name: typeof Schema_String.Type;
  readonly monthlyCost: typeof Schema_Number.Type;
  readonly quality?: typeof Schema_Number.Type;
  readonly features?: FeatureScoreMap;
};

export const FeatureScores = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appScores: FeatureScoreMap,
    weights: optionalKey(optionalRestJsonMember(FeatureWeightMap)),
  }).annotate({ identifier: "FeatureScores", format: "password" }),
);

export type FeatureScores = {
  readonly appScores: FeatureScoreMap;
  readonly weights?: FeatureWeightMap;
};

export const CostInputs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    source: optionalKey(optionalRestJsonMember(CostSource)),
    unknown: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(100),
            schemaPattern_4,
          ),
        ).check(isMaxLength(10)),
      ),
    ),
    fixedMonthlyCost: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000000).annotate({
            expected: "a value less than or equal to 1000000",
          }),
        ),
      ),
    ),
    margins: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(0.9999).annotate({
              expected: "a value less than or equal to 0.9999",
            }),
          ),
        )
          .annotate({ format: "password" })
          .check(isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "CostInputs" }),
);

export type CostInputs = {
  readonly source?: CostSource;
  readonly unknown?: ReadonlyArray<typeof Schema_String.Type>;
  readonly fixedMonthlyCost?: typeof Schema_Number.Type;
  readonly margins?: ReadonlyArray<typeof Schema_Number.Type>;
};

export const MetricFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    field: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
    operator: FilterOperator,
    values: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_32,
      ),
    ).check(isMinLength(1), isMaxLength(20)),
  }).annotate({ identifier: "MetricFilter" }),
);

export type MetricFilter = {
  readonly field: typeof Schema_String.Type;
  readonly operator: FilterOperator;
  readonly values: ReadonlyArray<typeof Schema_String.Type>;
};

export const Comparable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_4,
        ),
      ),
    ),
    url: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_33,
    ),
    mechanism: ComparableMechanism,
    price: Price,
    cap: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000000000).annotate({
            expected: "a value less than or equal to 1000000000",
          }),
        ),
      ),
    ),
    includedUnits: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000000000).annotate({
            expected: "a value less than or equal to 1000000000",
          }),
        ),
      ),
    ),
    overageRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1000000).annotate({
            expected: "a value less than or equal to 1000000",
          }),
        ),
      ),
    ),
    quality: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    features: optionalKey(optionalRestJsonMember(FeatureScoreMap)),
  }).annotate({ identifier: "Comparable", format: "password" }),
);

export type Comparable = {
  readonly name?: typeof Schema_String.Type;
  readonly url: typeof Schema_String.Type;
  readonly mechanism: ComparableMechanism;
  readonly price: Price;
  readonly cap?: typeof Schema_Number.Type;
  readonly includedUnits?: typeof Schema_Number.Type;
  readonly overageRate?: typeof Schema_Number.Type;
  readonly quality?: typeof Schema_Number.Type;
  readonly features?: FeatureScoreMap;
};

export const CustomerType = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_4,
    ),
    share: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0.0001).annotate({
        expected: "a value greater than or equal to 0.0001",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    usageMultiplier: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0.0001).annotate({
        expected: "a value greater than or equal to 0.0001",
      }),
      isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
    valuePerUseMultiplier: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0.0001).annotate({
        expected: "a value greater than or equal to 0.0001",
      }),
      isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
    usageSpread: optionalKey(optionalRestJsonMember(UsageSpread)),
    featureWeights: optionalKey(optionalRestJsonMember(FeatureWeightMap)),
  }).annotate({ identifier: "CustomerType", format: "password" }),
);

export type CustomerType = {
  readonly name: typeof Schema_String.Type;
  readonly share: typeof Schema_Number.Type;
  readonly usageMultiplier: typeof Schema_Number.Type;
  readonly valuePerUseMultiplier: typeof Schema_Number.Type;
  readonly usageSpread?: UsageSpread;
  readonly featureWeights?: FeatureWeightMap;
};

export const UsageSourceMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, UsageSource).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
    ).annotate({
      identifier: "UsageSourceMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type UsageSourceMap = Readonly<
  Record<typeof Schema_String.Type, UsageSource>
>;

export const RecommendedQuota = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    actionName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    includedQuantity: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    overagePolicy: OveragePolicy,
    overagePrice: optionalKey(optionalRestJsonMember(Price)),
  }).annotate({ identifier: "RecommendedQuota" }),
);

export type RecommendedQuota = {
  readonly actionName: typeof Schema_String.Type;
  readonly includedQuantity: typeof Schema_Number.Type;
  readonly overagePolicy: OveragePolicy;
  readonly overagePrice?: Price;
};

export const FreeTierOutcome = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: FreeTierStatus,
    statusSource: optionalKey(optionalRestJsonMember(FreeTierStatusSource)),
    trialDays: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(365).annotate({
            expected: "a value less than or equal to 365",
          }),
        ),
      ),
    ),
    freeUsers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    conversion: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    monthlyCost: optionalKey(optionalRestJsonMember(Price)),
  }).annotate({ identifier: "FreeTierOutcome" }),
);

export type FreeTierOutcome = {
  readonly status: FreeTierStatus;
  readonly statusSource?: FreeTierStatusSource;
  readonly trialDays?: typeof Schema_Number.Type;
  readonly freeUsers?: typeof Schema_Number.Type;
  readonly conversion?: typeof Schema_Number.Type;
  readonly monthlyCost?: Price;
};

export const MaxTierOutcome = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: MaxTierStatus,
    price: optionalKey(optionalRestJsonMember(Price)),
  }).annotate({ identifier: "MaxTierOutcome" }),
);

export type MaxTierOutcome = {
  readonly status: MaxTierStatus;
  readonly price?: Price;
};

export const CreateAppResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    app: App,
  }),
);

export type CreateAppResponseContent = {
  readonly app: App;
};

export const GetAppResponseContent = CreateAppResponseContent;

export type GetAppResponseContent = {
  readonly app: App;
};

export const ListAppsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apps: Schema_Array(App),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAppsResponseContent = {
  readonly apps: ReadonlyArray<App>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const PublishDraftResponseContent = CreateAppResponseContent;

export type PublishDraftResponseContent = {
  readonly app: App;
};

export const UpdateAppResponseContent = CreateAppResponseContent;

export type UpdateAppResponseContent = {
  readonly app: App;
};

export const CreateOneTimePriceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    definition: OneTimePriceDefinition,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateOneTimePriceRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly definition: OneTimePriceDefinition;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const UpdateOneTimePriceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    oneTimePriceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    definition: OneTimePriceDefinition,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type UpdateOneTimePriceRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly oneTimePriceId: typeof Schema_String.Type;
  readonly definition: OneTimePriceDefinition;
  readonly clientToken?: typeof Schema_String.Type;
};

export const OneTimePrice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    oneTimePriceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    definition: OneTimePriceDefinition,
    stage: optionalKey(optionalRestJsonMember(PlanStage)),
  }).annotate({ identifier: "OneTimePrice" }),
);

export type OneTimePrice = {
  readonly arn?: typeof Schema_String.Type;
  readonly appId: typeof Schema_String.Type;
  readonly oneTimePriceId: typeof Schema_String.Type;
  readonly definition: OneTimePriceDefinition;
  readonly stage?: PlanStage;
};

export const PlanOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    pricingModelPreference: optionalKey(optionalRestJsonMember(PricingModel)),
    freeTierInclusion: optionalKey(optionalRestJsonMember(PlanInclusion)),
    maxTierInclusion: optionalKey(optionalRestJsonMember(PlanInclusion)),
    annualPlanInclusion: optionalKey(optionalRestJsonMember(PlanInclusion)),
    creditPackInclusion: optionalKey(optionalRestJsonMember(PlanInclusion)),
    planPrices: optionalKey(
      optionalRestJsonMember(Schema_Array(PlanPrice).check(isMaxLength(5))),
    ),
    publishedPrice: optionalKey(optionalRestJsonMember(PublishedPrice)),
  }).annotate({ identifier: "PlanOptions" }),
);

export type PlanOptions = {
  readonly pricingModelPreference?: PricingModel;
  readonly freeTierInclusion?: PlanInclusion;
  readonly maxTierInclusion?: PlanInclusion;
  readonly annualPlanInclusion?: PlanInclusion;
  readonly creditPackInclusion?: PlanInclusion;
  readonly planPrices?: ReadonlyArray<PlanPrice>;
  readonly publishedPrice?: PublishedPrice;
};

export const AlternativesOutcome = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparablesUsed: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_4,
      ),
    ).check(isMaxLength(5)),
    comparablesDropped: Schema_Array(DroppedComparable).check(isMaxLength(10)),
  }).annotate({ identifier: "AlternativesOutcome", format: "password" }),
);

export type AlternativesOutcome = {
  readonly comparablesUsed: ReadonlyArray<typeof Schema_String.Type>;
  readonly comparablesDropped: ReadonlyArray<DroppedComparable>;
};

export const PricingAnalysis = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modelComparison: Schema_Array(ModelComparison).check(isMaxLength(4)),
    pricingModelCaveats: Schema_Array(PricingModelCaveat).check(
      isMaxLength(10),
    ),
    frictionAlternative: optionalKey(optionalRestJsonMember(PricingModel)),
  }).annotate({ identifier: "PricingAnalysis", format: "password" }),
);

export type PricingAnalysis = {
  readonly modelComparison: ReadonlyArray<ModelComparison>;
  readonly pricingModelCaveats: ReadonlyArray<PricingModelCaveat>;
  readonly frictionAlternative?: PricingModel;
};

export const BreakEvenRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    expected: BreakEvenPoint,
    low: BreakEvenPoint,
    high: BreakEvenPoint,
  }).annotate({ identifier: "BreakEvenRange", format: "password" }),
);

export type BreakEvenRange = {
  readonly expected: BreakEvenPoint;
  readonly low: BreakEvenPoint;
  readonly high: BreakEvenPoint;
};

export const TieredOverage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    semantics: TierSemantics,
    tiers: Schema_Array(TierBand).check(isMinLength(1), isMaxLength(50)),
  }).annotate({ identifier: "TieredOverage" }),
);

export type TieredOverage = {
  readonly semantics: TierSemantics;
  readonly tiers: ReadonlyArray<TierBand>;
};

export const TieredPrice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    semantics: TierSemantics,
    tiers: Schema_Array(TierBand).check(isMinLength(1), isMaxLength(50)),
  }).annotate({ identifier: "TieredPrice" }),
);

export type TieredPrice = {
  readonly semantics: TierSemantics;
  readonly tiers: ReadonlyArray<TierBand>;
};

export const GetThirdPartyCostResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      item: ThirdPartyCostItem,
    }),
  );

export type GetThirdPartyCostResponseContent = {
  readonly item: ThirdPartyCostItem;
};

export const ListThirdPartyCostsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(ThirdPartyCostItem).check(isMaxLength(100)),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListThirdPartyCostsResponseContent = {
  readonly items: ReadonlyArray<ThirdPartyCostItem>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const PutThirdPartyCostResponseContent =
  GetThirdPartyCostResponseContent;

export type PutThirdPartyCostResponseContent = {
  readonly item: ThirdPartyCostItem;
};

export const CancelSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      subscription: Subscription,
      cancellationEffectiveAt: Schema_Number.annotate({
        format: "double",
      }).check(Schema_isFinite()),
    }),
  );

export type CancelSubscriptionResponseContent = {
  readonly subscription: Subscription;
  readonly cancellationEffectiveAt: typeof Schema_Number.Type;
};

export const GetSubscriptionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      subscription: Subscription,
      pendingChange: optionalKey(optionalRestJsonMember(PendingChange)),
      currentPeriodEndsAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
);

export type GetSubscriptionResponseContent = {
  readonly subscription: Subscription;
  readonly pendingChange?: PendingChange;
  readonly currentPeriodEndsAt?: typeof Schema_Number.Type;
};

export const GetSubscriptionHistoryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(Subscription).check(isMaxLength(100)),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetSubscriptionHistoryResponseContent = {
  readonly items: ReadonlyArray<Subscription>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListSubscriptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(SubscriptionSummary).check(isMaxLength(100)),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListSubscriptionsResponseContent = {
  readonly items: ReadonlyArray<SubscriptionSummary>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const CreateAppPaymentRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      legalName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(255),
          ),
        ),
      ),
      developerAddress: optionalKey(optionalRestJsonMember(DeveloperAddress)),
      taxRegistrationNumber: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(64),
          ),
        ),
      ),
      businessType: optionalKey(optionalRestJsonMember(BusinessType)),
      email: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(254),
            schemaPattern_7,
          ),
        ),
      ),
      supportEmail: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(254),
            schemaPattern_7,
          ),
        ),
      ),
      displayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(255),
          ),
        ),
      ),
      supportPhone: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(32),
          ),
        ),
      ),
      invoiceLogo: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(102400)),
        ),
      ),
      taxRegistrations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TaxRegistration).check(isMaxLength(100)),
        ),
      ),
      returnUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      refreshUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_6,
          ),
        ),
      ),
      scope: RequestScope,
    }),
  );

export type CreateAppPaymentRegistrationRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly legalName?: typeof Schema_String.Type;
  readonly developerAddress?: DeveloperAddress;
  readonly taxRegistrationNumber?: typeof Schema_String.Type;
  readonly businessType?: BusinessType;
  readonly email?: typeof Schema_String.Type;
  readonly supportEmail?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly supportPhone?: typeof Schema_String.Type;
  readonly invoiceLogo?: typeof Schema_String.Type;
  readonly taxRegistrations?: ReadonlyArray<TaxRegistration>;
  readonly returnUrl: typeof Schema_String.Type;
  readonly refreshUrl: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly scope: RequestScope;
};

export const UpdateAppPaymentRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      appId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern,
      ),
      paymentRegistrationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_23,
          ),
        ),
      ),
      legalName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(255),
          ),
        ),
      ),
      developerAddress: optionalKey(optionalRestJsonMember(DeveloperAddress)),
      taxRegistrationNumber: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(64),
          ),
        ),
      ),
      email: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(254),
            schemaPattern_7,
          ),
        ),
      ),
      supportEmail: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(254),
            schemaPattern_7,
          ),
        ),
      ),
      displayName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(255),
          ),
        ),
      ),
      supportPhone: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(32),
          ),
        ),
      ),
      invoiceLogo: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(102400)),
        ),
      ),
      taxRegistrations: optionalKey(
        optionalRestJsonMember(
          Schema_Array(TaxRegistration).check(isMaxLength(100)),
        ),
      ),
      scope: RequestScope,
    }),
  );

export type UpdateAppPaymentRegistrationRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly paymentRegistrationId?: typeof Schema_String.Type;
  readonly legalName?: typeof Schema_String.Type;
  readonly developerAddress?: DeveloperAddress;
  readonly taxRegistrationNumber?: typeof Schema_String.Type;
  readonly email?: typeof Schema_String.Type;
  readonly supportEmail?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly supportPhone?: typeof Schema_String.Type;
  readonly invoiceLogo?: typeof Schema_String.Type;
  readonly taxRegistrations?: ReadonlyArray<TaxRegistration>;
  readonly scope: RequestScope;
};

export const AppPaymentRegistration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    status: AppPaymentRegistrationStatus,
    paymentRegistrationId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_23,
        ),
      ),
    ),
    paymentRegistrationStatus: optionalKey(
      optionalRestJsonMember(PaymentRegistrationStatus),
    ),
    additionalAppEligibility: optionalKey(
      optionalRestJsonMember(AdditionalAppEligibility),
    ),
    legalName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    developerAddress: optionalKey(optionalRestJsonMember(DeveloperAddress)),
    taxRegistrationNumber: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(64),
        ),
      ),
    ),
    businessType: optionalKey(optionalRestJsonMember(BusinessType)),
    email: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(254),
          schemaPattern_7,
        ),
      ),
    ),
    supportEmail: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(254),
          schemaPattern_7,
        ),
      ),
    ),
    displayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(255),
        ),
      ),
    ),
    supportPhone: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(32),
        ),
      ),
    ),
    taxRegistrations: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TaxRegistration).check(isMaxLength(100)),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AppPaymentRegistration" }),
);

export type AppPaymentRegistration = {
  readonly appId: typeof Schema_String.Type;
  readonly status: AppPaymentRegistrationStatus;
  readonly paymentRegistrationId?: typeof Schema_String.Type;
  readonly paymentRegistrationStatus?: PaymentRegistrationStatus;
  readonly additionalAppEligibility?: AdditionalAppEligibility;
  readonly legalName?: typeof Schema_String.Type;
  readonly developerAddress?: DeveloperAddress;
  readonly taxRegistrationNumber?: typeof Schema_String.Type;
  readonly businessType?: BusinessType;
  readonly email?: typeof Schema_String.Type;
  readonly supportEmail?: typeof Schema_String.Type;
  readonly displayName?: typeof Schema_String.Type;
  readonly supportPhone?: typeof Schema_String.Type;
  readonly taxRegistrations?: ReadonlyArray<TaxRegistration>;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
};

export const CreateSubscriptionCheckoutSessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      outcome: CheckoutOutcome,
    }),
  );

export type CreateSubscriptionCheckoutSessionResponseContent = {
  readonly outcome: CheckoutOutcome;
};

export const GetEntitlementDecisionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      decision: EntitlementDecision,
      reason: EntitlementReason,
      planId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      metrics: optionalKey(
        optionalRestJsonMember(
          Schema_Array(EntitlementMetricStatus).check(isMaxLength(50)),
        ),
      ),
    }),
  );

export type GetEntitlementDecisionResponseContent = {
  readonly decision: EntitlementDecision;
  readonly reason: EntitlementReason;
  readonly planId?: typeof Schema_String.Type;
  readonly metrics?: ReadonlyArray<EntitlementMetricStatus>;
};

export const MetricDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    filters: Schema_Array(MetricFilter).check(isMaxLength(10)),
    function: AggregationFunction,
    functionField: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_10,
        ),
      ),
    ),
    groupBy: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_10,
      ),
    ).check(isMaxLength(5)),
    period: PeriodType,
  }).annotate({ identifier: "MetricDefinition" }),
);

export type MetricDefinition = {
  readonly filters: ReadonlyArray<MetricFilter>;
  readonly function: AggregationFunction;
  readonly functionField?: typeof Schema_String.Type;
  readonly groupBy: ReadonlyArray<typeof Schema_String.Type>;
  readonly period: PeriodType;
};

export const AlternativeInputs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    comparablesOptIn: optionalKey(optionalRestJsonMember(ComparablesOptIn)),
    comparables: optionalKey(
      optionalRestJsonMember(Schema_Array(Comparable).check(isMaxLength(10))),
    ),
    outsideOptions: optionalKey(
      optionalRestJsonMember(Schema_Array(OutsideOption).check(isMaxLength(5))),
    ),
  }).annotate({ identifier: "AlternativeInputs" }),
);

export type AlternativeInputs = {
  readonly comparablesOptIn?: ComparablesOptIn;
  readonly comparables?: ReadonlyArray<Comparable>;
  readonly outsideOptions?: ReadonlyArray<OutsideOption>;
};

export const MarketInputs = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    expectedUsers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "password" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10000000000).annotate({
            expected: "a value less than or equal to 10000000000",
          }),
        ),
      ),
    ),
    measuredConversion: optionalKey(optionalRestJsonMember(MeasuredConversion)),
    customerTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CustomerType).check(isMinLength(1), isMaxLength(3)),
      ),
    ),
    checkoutDropOff: optionalKey(optionalRestJsonMember(CheckoutDropOff)),
  }).annotate({ identifier: "MarketInputs" }),
);

export type MarketInputs = {
  readonly expectedUsers?: typeof Schema_Number.Type;
  readonly measuredConversion?: MeasuredConversion;
  readonly customerTypes?: ReadonlyArray<CustomerType>;
  readonly checkoutDropOff?: CheckoutDropOff;
};

export const RequestContext = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nonAwsCostsNote: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    valueBasis: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    expectedUsersBasis: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    usageSources: optionalKey(optionalRestJsonMember(UsageSourceMap)),
    customerTypeDescriptions: optionalKey(
      optionalRestJsonMember(CustomerTypeDescriptionMap),
    ),
  }).annotate({ identifier: "RequestContext", format: "password" }),
);

export type RequestContext = {
  readonly nonAwsCostsNote?: typeof Schema_String.Type;
  readonly valueBasis?: typeof Schema_String.Type;
  readonly expectedUsersBasis?: typeof Schema_String.Type;
  readonly usageSources?: UsageSourceMap;
  readonly customerTypeDescriptions?: CustomerTypeDescriptionMap;
};

export const RecommendedPlan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    planCode: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_4,
    ),
    billingCycle: BillingCycle,
    price: Price,
    includedQuotas: Schema_Array(RecommendedQuota).check(isMaxLength(10)),
    upgradePlanCodes: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
    ).check(isMaxLength(10)),
    downgradePlanCodes: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
    ).check(isMaxLength(10)),
  }).annotate({ identifier: "RecommendedPlan" }),
);

export type RecommendedPlan = {
  readonly planCode: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly billingCycle: BillingCycle;
  readonly price: Price;
  readonly includedQuotas: ReadonlyArray<RecommendedQuota>;
  readonly upgradePlanCodes: ReadonlyArray<typeof Schema_String.Type>;
  readonly downgradePlanCodes: ReadonlyArray<typeof Schema_String.Type>;
};

export const CreateOneTimePriceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      oneTimePrice: OneTimePrice,
    }),
  );

export type CreateOneTimePriceResponseContent = {
  readonly oneTimePrice: OneTimePrice;
};

export const GetOneTimePriceResponseContent = CreateOneTimePriceResponseContent;

export type GetOneTimePriceResponseContent = {
  readonly oneTimePrice: OneTimePrice;
};

export const ListOneTimePricesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      oneTimePrices: Schema_Array(OneTimePrice).check(isMaxLength(100)),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListOneTimePricesResponseContent = {
  readonly oneTimePrices: ReadonlyArray<OneTimePrice>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateOneTimePriceResponseContent =
  CreateOneTimePriceResponseContent;

export type UpdateOneTimePriceResponseContent = {
  readonly oneTimePrice: OneTimePrice;
};

export const CostOutcome = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    status: PlanRecommendationCostStatus,
    coverStatus: CostCoverStatus,
    coverPrices: Schema_Array(CostCover)
      .annotate({ format: "password" })
      .check(isMaxLength(5)),
    breakEven: optionalKey(optionalRestJsonMember(BreakEvenRange)),
    impliedMargin: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CostOutcome", format: "password" }),
);

export type CostOutcome = {
  readonly status: PlanRecommendationCostStatus;
  readonly coverStatus: CostCoverStatus;
  readonly coverPrices: ReadonlyArray<CostCover>;
  readonly breakEven?: BreakEvenRange;
  readonly impliedMargin?: typeof Schema_Number.Type;
};

export const AppQuota = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    includedQuantity: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    overagePolicy: optionalKey(optionalRestJsonMember(OveragePolicy)),
    overagePrice: optionalKey(optionalRestJsonMember(Price)),
    tieredOverage: optionalKey(optionalRestJsonMember(TieredOverage)),
    maxQuantity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AppQuota" }),
);

export type AppQuota = {
  readonly includedQuantity: typeof Schema_Number.Type;
  readonly overagePolicy?: OveragePolicy;
  readonly overagePrice?: Price;
  readonly tieredOverage?: TieredOverage;
  readonly maxQuantity?: typeof Schema_Number.Type;
};

export const AppTieredQuota = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    includedQuantity: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    tieredPrice: TieredPrice,
    maxQuantity: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AppTieredQuota" }),
);

export type AppTieredQuota = {
  readonly includedQuantity: typeof Schema_Number.Type;
  readonly tieredPrice: TieredPrice;
  readonly maxQuantity?: typeof Schema_Number.Type;
};

export const GetAppPaymentRegistrationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      appPaymentRegistration: AppPaymentRegistration,
    }),
  );

export type GetAppPaymentRegistrationResponseContent = {
  readonly appPaymentRegistration: AppPaymentRegistration;
};

export const UpdateAppPaymentRegistrationResponseContent =
  GetAppPaymentRegistrationResponseContent;

export type UpdateAppPaymentRegistrationResponseContent = {
  readonly appPaymentRegistration: AppPaymentRegistration;
};

export const CreateMetricRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_8,
    ),
    description: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
    eventType: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_9,
    ),
    unitName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
    definition: MetricDefinition,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateMetricRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly eventType: typeof Schema_String.Type;
  readonly unitName: typeof Schema_String.Type;
  readonly definition: MetricDefinition;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const UpdateMetricRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    metricId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_8,
        ),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
      ),
    ),
    eventType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_9,
        ),
      ),
    ),
    unitName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_10,
        ),
      ),
    ),
    definition: optionalKey(optionalRestJsonMember(MetricDefinition)),
  }),
);

export type UpdateMetricRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly metricId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly eventType?: typeof Schema_String.Type;
  readonly unitName?: typeof Schema_String.Type;
  readonly definition?: MetricDefinition;
};

export const Metric = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    metricId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_8,
    ),
    description: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(512)),
    eventType: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_9,
    ),
    unitName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_10,
    ),
    definition: MetricDefinition,
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    stage: optionalKey(optionalRestJsonMember(PlanStage)),
  }).annotate({ identifier: "Metric" }),
);

export type Metric = {
  readonly appId: typeof Schema_String.Type;
  readonly metricId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description: typeof Schema_String.Type;
  readonly eventType: typeof Schema_String.Type;
  readonly unitName: typeof Schema_String.Type;
  readonly definition: MetricDefinition;
  readonly arn?: typeof Schema_String.Type;
  readonly stage?: PlanStage;
};

export const GetPlanRecommendationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      appName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      segment: CustomerSegment,
      appType: PlanRecommendationAppType,
      valueKind: optionalKey(optionalRestJsonMember(ValueKind)),
      actions: Schema_Array(BillableAction).check(
        isMinLength(1),
        isMaxLength(10),
      ),
      hourlyRate: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0.01).annotate({
              expected: "a value greater than or equal to 0.01",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      valueShare: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0.0001).annotate({
              expected: "a value greater than or equal to 0.0001",
            }),
            isLessThanOrEqualTo(3).annotate({
              expected: "a value less than or equal to 3",
            }),
          ),
        ),
      ),
      features: optionalKey(optionalRestJsonMember(FeatureScores)),
      costs: optionalKey(optionalRestJsonMember(CostInputs)),
      alternatives: optionalKey(optionalRestJsonMember(AlternativeInputs)),
      market: optionalKey(optionalRestJsonMember(MarketInputs)),
      planOptions: optionalKey(optionalRestJsonMember(PlanOptions)),
      context: optionalKey(optionalRestJsonMember(RequestContext)),
    }),
);

export type GetPlanRecommendationRequest = {
  readonly appName?: typeof Schema_String.Type;
  readonly segment: CustomerSegment;
  readonly appType: PlanRecommendationAppType;
  readonly valueKind?: ValueKind;
  readonly actions: ReadonlyArray<BillableAction>;
  readonly hourlyRate?: typeof Schema_Number.Type;
  readonly valueShare?: typeof Schema_Number.Type;
  readonly features?: FeatureScores;
  readonly costs?: CostInputs;
  readonly alternatives?: AlternativeInputs;
  readonly market?: MarketInputs;
  readonly planOptions?: PlanOptions;
  readonly context?: RequestContext;
};

export const EvaluatedPlanPrice = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    planCode: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    price: Price,
    monthlyProfit: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(24),
      schemaPattern_34,
    ),
    paidShare: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(1).annotate({
        expected: "a value less than or equal to 1",
      }),
    ),
    verdict: RecommendationVerdict,
    plans: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RecommendedPlan).check(isMaxLength(10)),
      ),
    ),
    creditPacks: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RecommendedCreditPack).check(isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "EvaluatedPlanPrice" }),
);

export type EvaluatedPlanPrice = {
  readonly planCode: typeof Schema_String.Type;
  readonly price: Price;
  readonly monthlyProfit: typeof Schema_String.Type;
  readonly paidShare: typeof Schema_Number.Type;
  readonly verdict: RecommendationVerdict;
  readonly plans?: ReadonlyArray<RecommendedPlan>;
  readonly creditPacks?: ReadonlyArray<RecommendedCreditPack>;
};

export const AppQuotaConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        flat: AppQuota,
      }).annotate({ title: "flat" }),
      Struct({
        tiered: AppTieredQuota,
      }).annotate({ title: "tiered" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AppQuotaConfig" }),
);

export type AppQuotaConfig =
  | {
      readonly flat: AppQuota;
    }
  | {
      readonly tiered: AppTieredQuota;
    };

export const CreateMetricResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      metric: Metric,
    }),
);

export type CreateMetricResponseContent = {
  readonly metric: Metric;
};

export const GetMetricResponseContent = CreateMetricResponseContent;

export type GetMetricResponseContent = {
  readonly metric: Metric;
};

export const ListMetricsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metrics: Schema_Array(Metric),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListMetricsResponseContent = {
  readonly metrics: ReadonlyArray<Metric>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdateMetricResponseContent = CreateMetricResponseContent;

export type UpdateMetricResponseContent = {
  readonly metric: Metric;
};

export const PlanOptionsOutcome = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    preferenceOutcome: PricingPreferenceOutcome,
    freeTier: optionalKey(optionalRestJsonMember(FreeTierOutcome)),
    maxTier: optionalKey(optionalRestJsonMember(MaxTierOutcome)),
    evaluatedPlanPrices: Schema_Array(EvaluatedPlanPrice).check(isMaxLength(5)),
  }).annotate({ identifier: "PlanOptionsOutcome", format: "password" }),
);

export type PlanOptionsOutcome = {
  readonly preferenceOutcome: PricingPreferenceOutcome;
  readonly freeTier?: FreeTierOutcome;
  readonly maxTier?: MaxTierOutcome;
  readonly evaluatedPlanPrices: ReadonlyArray<EvaluatedPlanPrice>;
};

export const AppQuotaMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, AppQuotaConfig).check(
    isMaxProperties(100).annotate({
      expected: "a value with at most 100 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
    ).annotate({
      identifier: "AppQuotaMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AppQuotaMap = Readonly<
  Record<typeof Schema_String.Type, AppQuotaConfig>
>;

export const GetPlanRecommendationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      pricingModel: PricingModel,
      recommendedPrice: optionalKey(optionalRestJsonMember(Price)),
      recommendedPriceRange: optionalKey(optionalRestJsonMember(PriceRange)),
      unitPrices: optionalKey(
        optionalRestJsonMember(Schema_Array(UnitPrice).check(isMaxLength(10))),
      ),
      plans: Schema_Array(RecommendedPlan).check(isMaxLength(10)),
      creditPacks: Schema_Array(RecommendedCreditPack).check(isMaxLength(10)),
      verdict: RecommendationVerdict,
      confidence: RecommendationConfidence,
      confidenceReason: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1024),
      ),
      basis: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1024),
      ),
      costs: CostOutcome,
      alternatives: AlternativesOutcome,
      planOptions: PlanOptionsOutcome,
      analysis: PricingAnalysis,
      recommendationVersion: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
      summary: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(32768),
      ),
      details: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(32768),
      ),
    }),
  );

export type GetPlanRecommendationResponseContent = {
  readonly pricingModel: PricingModel;
  readonly recommendedPrice?: Price;
  readonly recommendedPriceRange?: PriceRange;
  readonly unitPrices?: ReadonlyArray<UnitPrice>;
  readonly plans: ReadonlyArray<RecommendedPlan>;
  readonly creditPacks: ReadonlyArray<RecommendedCreditPack>;
  readonly verdict: RecommendationVerdict;
  readonly confidence: RecommendationConfidence;
  readonly confidenceReason: typeof Schema_String.Type;
  readonly basis: typeof Schema_String.Type;
  readonly costs: CostOutcome;
  readonly alternatives: AlternativesOutcome;
  readonly planOptions: PlanOptionsOutcome;
  readonly analysis: PricingAnalysis;
  readonly recommendationVersion: typeof Schema_String.Type;
  readonly summary: typeof Schema_String.Type;
  readonly details: typeof Schema_String.Type;
};

export const PlanDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    description: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1024))),
    ),
    billingCycle: BillingCycle,
    subscriptionPrice: Price,
    includedQuotas: optionalKey(optionalRestJsonMember(AppQuotaMap)),
    taxCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(13),
          isMaxCodePoints(13),
          schemaPattern_27,
        ),
      ),
    ),
    paymentFailurePolicy: optionalKey(
      optionalRestJsonMember(PaymentFailurePolicy),
    ),
  }).annotate({ identifier: "PlanDefinition" }),
);

export type PlanDefinition = {
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly billingCycle: BillingCycle;
  readonly subscriptionPrice: Price;
  readonly includedQuotas?: AppQuotaMap;
  readonly taxCode?: typeof Schema_String.Type;
  readonly paymentFailurePolicy?: PaymentFailurePolicy;
};

export const CreatePlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    definition: PlanDefinition,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_6,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreatePlanRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly definition: PlanDefinition;
  readonly clientToken?: typeof Schema_String.Type;
  readonly tags?: TagMap;
};

export const UpdatePlanRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    planId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    definition: PlanDefinition,
  }),
);

export type UpdatePlanRequest = {
  readonly appId: typeof Schema_String.Type;
  readonly planId: typeof Schema_String.Type;
  readonly definition: PlanDefinition;
};

export const Plan = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    appId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    planId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_2,
    ),
    definition: PlanDefinition,
    stage: optionalKey(optionalRestJsonMember(PlanStage)),
    createdAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
  }).annotate({ identifier: "Plan" }),
);

export type Plan = {
  readonly appId: typeof Schema_String.Type;
  readonly planId: typeof Schema_String.Type;
  readonly definition: PlanDefinition;
  readonly stage?: PlanStage;
  readonly createdAt?: typeof Schema_Number.Type;
  readonly updatedAt?: typeof Schema_Number.Type;
  readonly arn?: typeof Schema_String.Type;
};

export const CreatePlanResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    plan: Plan,
  }),
);

export type CreatePlanResponseContent = {
  readonly plan: Plan;
};

export const GetPlanResponseContent = CreatePlanResponseContent;

export type GetPlanResponseContent = {
  readonly plan: Plan;
};

export const ListPlansResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    plans: Schema_Array(Plan).check(isMaxLength(100)),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListPlansResponseContent = {
  readonly plans: ReadonlyArray<Plan>;
  readonly nextToken?: typeof Schema_String.Type;
};

export const UpdatePlanResponseContent = CreatePlanResponseContent;

export type UpdatePlanResponseContent = {
  readonly plan: Plan;
};
