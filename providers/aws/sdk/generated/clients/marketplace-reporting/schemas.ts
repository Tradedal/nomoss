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
  optionalKey,
  Array as Schema_Array,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:aws-marketplace::[0-9]{12}:AWSMarketplace\\/ReportingData\\/(BillingEvent_V1\\/Dataset\\/(BilledRevenue_V1|CollectionsAndDisbursements_V1)|Agreement_V1\\/Dataset\\/AgreementsAndRenewals_V1|TaxItem_V1\\/Dataset\\/Tax_V1|Usage_V1\\/Dataset\\/Usage_V1|Marketing_V1\\/Dataset\\/(CustomerAgreements_V1|ListingPerformance_V1|SearchPerformance_V1|BuyWithAws_V1))$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:s3:::[a-z0-9][a-z0-9.\\-]{1,61}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:kms:[a-z0-9-]+:[0-9]{12}:key\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\x21-\\x7E]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:aws-marketplace::[0-9]{12}:AWSMarketplace\\/ReportingData\\/(BillingEvent_V1|Agreement_V1|TaxItem_V1|Usage_V1|Marketing_V1)\\/DataSubscription\\/ds-[0-9a-z]{15}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:aws-marketplace::[0-9]{12}:AWSMarketplace\\/ReportingData\\/(Agreement_V1\\/Dashboard\\/AgreementSummary_V1|BillingEvent_V1\\/Dashboard\\/CostAnalysis_V1)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(https:\\/\\/[a-zA-Z\\.\\*0-9\\-_]+[\\.]{1}[a-zA-Z]{1,}[a-zA-Z0-9&?/-_=]*[a-zA-Z\\*0-9/]+|http[s]*:\\/\\/localhost(:[0-9]{1,5})?)$",
      "u",
    ),
  ),
);

export const CreateDataSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      dataSubscriptionIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1023),
        schemaPattern_5,
      ),
    }),
  );

export type CreateDataSubscriptionResponseContent =
  typeof CreateDataSubscriptionResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const BadRequestException = AccessDeniedException;

export type BadRequestException = typeof BadRequestException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const IdempotentParameterMismatchException = AccessDeniedException;

export type IdempotentParameterMismatchException =
  typeof IdempotentParameterMismatchException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const KmsKeyAccessException = AccessDeniedException;

export type KmsKeyAccessException = typeof KmsKeyAccessException.Type;

export const S3AccessException = AccessDeniedException;

export type S3AccessException = typeof S3AccessException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const UnauthorizedException = AccessDeniedException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const DeleteDataSubscriptionInput =
  CreateDataSubscriptionResponseContent;

export type DeleteDataSubscriptionInput =
  typeof DeleteDataSubscriptionInput.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const GetBuyerDashboardInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dashboardIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1023),
      schemaPattern_6,
    ),
    embeddingDomains: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2000),
        schemaPattern_7,
      ),
    ).check(isMinLength(1), isMaxLength(2)),
  }),
);

export type GetBuyerDashboardInput = typeof GetBuyerDashboardInput.Type;

export const GetBuyerDashboardResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      embedUrl: Schema_String,
      dashboardIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1023),
        schemaPattern_6,
      ),
      embeddingDomains: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2000),
          schemaPattern_7,
        ),
      ).check(isMinLength(1), isMaxLength(2)),
    }),
  );

export type GetBuyerDashboardResponseContent =
  typeof GetBuyerDashboardResponseContent.Type;

export const GetDataSubscriptionInput = CreateDataSubscriptionResponseContent;

export type GetDataSubscriptionInput = typeof GetDataSubscriptionInput.Type;

export const ListDataSubscriptionsInput = /* @__PURE__ */ initializeSchema(() =>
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
      ),
    ),
  }),
);

export type ListDataSubscriptionsInput = typeof ListDataSubscriptionsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1023),
      schemaPattern_5,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1023),
      schemaPattern_5,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const DeliveryMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliveryMethod" }),
);

export type DeliveryMethod = typeof DeliveryMethod.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const DeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliveryStatus" }),
);

export type DeliveryStatus = typeof DeliveryStatus.Type;

export const DataSubscriptionSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    dataSubscriptionIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1023),
      schemaPattern_5,
    ),
    datasetIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1023),
      schemaPattern,
    ),
  }).annotate({ identifier: "DataSubscriptionSummary" }),
);

export type DataSubscriptionSummary = typeof DataSubscriptionSummary.Type;

export const CreateDataSubscriptionInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      datasetIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1023),
        schemaPattern,
      ),
      deliveryMethod: DeliveryMethod,
      s3Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      kmsKeyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_4,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateDataSubscriptionInput =
  typeof CreateDataSubscriptionInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1023),
      schemaPattern_5,
    ),
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const GetDataSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      dataSubscriptionIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1023),
        schemaPattern_5,
      ),
      datasetIdentifier: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1023),
        schemaPattern,
      ),
      deliveryMethod: DeliveryMethod,
      s3Arn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      kmsKeyArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(2048),
        schemaPattern_3,
      ),
      createTimestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      deliveryCompleteness: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      deliveryStatus: DeliveryStatus,
      deliveryStatusMessage: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
      deleteTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetDataSubscriptionResponseContent =
  typeof GetDataSubscriptionResponseContent.Type;

export const ListDataSubscriptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      dataSubscriptions: Schema_Array(DataSubscriptionSummary).check(
        isMaxLength(100),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
        ),
      ),
    }),
  );

export type ListDataSubscriptionsResponseContent =
  typeof ListDataSubscriptionsResponseContent.Type;
