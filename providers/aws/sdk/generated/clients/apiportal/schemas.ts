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
  Json,
  Never,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:apiportal:[a-z0-9\\-]+:[0-9]{12}:products\\/[a-z0-9]{10,30}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(s3:\\/\\/[a-z0-9.\\-]+\\/[^/].*)?$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:apiportal:[a-z0-9\\-]+:[0-9]{12}:products\\/[a-z0-9]{10,30}\\/apipages\\/[a-z0-9]{10,30}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:apiportal:[a-z0-9\\-]+:[0-9]{12}:products\\/[a-z0-9]{10,30}\\/productpages\\/[a-z0-9]{10,30}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9.<>*-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:[a-z0-9\\-]+:[a-z0-9\\-]*:([0-9]{12})?:.+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(([a-z0-9-]+\\.)+[a-z0-9-]+)$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:acm:[a-z0-9\\-]+:[0-9]{12}:certificate\\/[a-zA-Z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:apiportal:[a-z0-9\\-]*:[0-9]{12}:discoveryconfiguration$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:apiportal:[a-z0-9\\-]*:[0-9]{12}:orgdiscoveryconfiguration$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9\\-]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^ou-[a-z0-9]{4,32}-[a-z0-9]{8,32}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^\\u0000-\\u001F\\u007F]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^https?:\\/\\/[A-Za-z0-9.-]+(:[0-9]{1,5})?(\\/[^\\s<>\"'`]*)?$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:wafv2:[a-z0-9\\-]*:[0-9]{12}:(regional|global)\\/webacl\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-z\\-]*:cognito-idp:[a-z0-9\\-]+:[0-9]{12}:userpool\\/[\\w-]+_[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w+]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(([a-zA-Z0-9-]+\\.)+[a-zA-Z0-9-]+)$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\w-]+:[0-9a-f-]+$", "u")),
);

export const AssociateManagedApisRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      productId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      managedApiIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(30),
          schemaPattern,
        ),
      ).check(isMinLength(1), isMaxLength(25)),
    }),
);

export type AssociateManagedApisRequest =
  typeof AssociateManagedApisRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const BadRequestException = AccessDeniedException;

export type BadRequestException = typeof BadRequestException.Type;

export const LimitExceededException = AccessDeniedException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const CreatePortalPreviewRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    portalId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
  }),
);

export type CreatePortalPreviewRequest = typeof CreatePortalPreviewRequest.Type;

export const DeleteDiscoveryConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() => Schema_Record(Schema_String, Never));

export type DeleteDiscoveryConfigurationRequest =
  typeof DeleteDiscoveryConfigurationRequest.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const DeleteManagedApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    managedApiId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
  }),
);

export type DeleteManagedApiRequest = typeof DeleteManagedApiRequest.Type;

export const DeleteOrganizationDiscoveryConfigurationRequest =
  DeleteDiscoveryConfigurationRequest;

export type DeleteOrganizationDiscoveryConfigurationRequest =
  typeof DeleteOrganizationDiscoveryConfigurationRequest.Type;

export const DeletePortalRequest = CreatePortalPreviewRequest;

export type DeletePortalRequest = typeof DeletePortalRequest.Type;

export const DeleteProductRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    productId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
  }),
);

export type DeleteProductRequest = typeof DeleteProductRequest.Type;

export const DeleteProductApiPageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      productId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      productApiPageId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
    }),
);

export type DeleteProductApiPageRequest =
  typeof DeleteProductApiPageRequest.Type;

export const DeleteProductPageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    productId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    productPageId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
  }),
);

export type DeleteProductPageRequest = typeof DeleteProductPageRequest.Type;

export const DeleteProductSharingPolicyRequest = DeleteProductRequest;

export type DeleteProductSharingPolicyRequest =
  typeof DeleteProductSharingPolicyRequest.Type;

export const DisassociateManagedApisRequest = AssociateManagedApisRequest;

export type DisassociateManagedApisRequest =
  typeof DisassociateManagedApisRequest.Type;

export const GetDiscoveryConfigurationRequest =
  DeleteDiscoveryConfigurationRequest;

export type GetDiscoveryConfigurationRequest =
  typeof GetDiscoveryConfigurationRequest.Type;

export const GetManagedApiRequest = DeleteManagedApiRequest;

export type GetManagedApiRequest = typeof GetManagedApiRequest.Type;

export const GetOrganizationDiscoveryConfigurationRequest =
  DeleteDiscoveryConfigurationRequest;

export type GetOrganizationDiscoveryConfigurationRequest =
  typeof GetOrganizationDiscoveryConfigurationRequest.Type;

export const GetPortalRequest = CreatePortalPreviewRequest;

export type GetPortalRequest = typeof GetPortalRequest.Type;

export const GetProductRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    productId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    resourceOwnerAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
  }),
);

export type GetProductRequest = typeof GetProductRequest.Type;

export const GetProductApiPageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    productId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    productApiPageId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    resourceOwnerAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    includeRawDisplayContent: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type GetProductApiPageRequest = typeof GetProductApiPageRequest.Type;

export const GetProductPageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    productId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    productPageId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    resourceOwnerAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
  }),
);

export type GetProductPageRequest = typeof GetProductPageRequest.Type;

export const GetProductSharingPolicyRequest = DeleteProductRequest;

export type GetProductSharingPolicyRequest =
  typeof GetProductSharingPolicyRequest.Type;

export const ListManagedApiEventsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      managedApiId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      startedAfter: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      startedBefore: optionalKey(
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
            isLessThanOrEqualTo(20).annotate({
              expected: "a value less than or equal to 20",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListManagedApiEventsRequest =
  typeof ListManagedApiEventsRequest.Type;

export const ListManagedApisRequest = /* @__PURE__ */ initializeSchema(() =>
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
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    productId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(30),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListManagedApisRequest = typeof ListManagedApisRequest.Type;

export const ListPortalsRequest = /* @__PURE__ */ initializeSchema(() =>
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
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListPortalsRequest = typeof ListPortalsRequest.Type;

export const ListProductApiPagesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    productId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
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
    resourceOwnerAccountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
  }),
);

export type ListProductApiPagesRequest = typeof ListProductApiPagesRequest.Type;

export const ListProductPagesRequest = ListProductApiPagesRequest;

export type ListProductPagesRequest = typeof ListProductPagesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_7,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StartDiscoveryRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(1600)),
  }),
);

export type StartDiscoveryRequest = typeof StartDiscoveryRequest.Type;

export const StopDiscoveryRequest = StartDiscoveryRequest;

export type StopDiscoveryRequest = typeof StopDiscoveryRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_7,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const EndpointConfigurationResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(256),
            schemaPattern_9,
          ),
        ),
      ),
      certificateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(10),
            isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
      portalDomainHostedZoneId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
      portalDefaultDomainName: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(256),
        schemaPattern_9,
      ),
    }).annotate({ identifier: "EndpointConfigurationResponse" }),
);

export type EndpointConfigurationResponse =
  typeof EndpointConfigurationResponse.Type;

export const PublishStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PublishStatus" }),
);

export type PublishStatus = typeof PublishStatus.Type;

export const ProductStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProductStatus" }),
);

export type ProductStatus = typeof ProductStatus.Type;

export const ProductFailureReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProductFailureReason" }),
);

export type ProductFailureReason = typeof ProductFailureReason.Type;

export const TryItState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TryItState" }),
);

export type TryItState = typeof TryItState.Type;

export const ApiPageDisplayContentResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      operationName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      apiUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      body: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
        ),
      ),
    }).annotate({ identifier: "ApiPageDisplayContentResponse" }),
);

export type ApiPageDisplayContentResponse =
  typeof ApiPageDisplayContentResponse.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const DisplayContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    title: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    body: Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
  }).annotate({ identifier: "DisplayContent" }),
);

export type DisplayContent = typeof DisplayContent.Type;

export const HttpMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HttpMethod" }),
);

export type HttpMethod = typeof HttpMethod.Type;

export const DiscoverySource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DiscoverySource" }),
);

export type DiscoverySource = typeof DiscoverySource.Type;

export const ProductPageSummaryNoBody = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    productPageId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    productPageArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_5,
    ),
    pageTitle: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ProductPageSummaryNoBody" }),
);

export type ProductPageSummaryNoBody = typeof ProductPageSummaryNoBody.Type;

export const ResourceOwner = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceOwner" }),
);

export type ResourceOwner = typeof ResourceOwner.Type;

export const DiscoveryFeature = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DiscoveryFeature" }),
);

export type DiscoveryFeature = typeof DiscoveryFeature.Type;

export const DiscoveryExclusionFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    organizationalUnitIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(68),
            schemaPattern_14,
          ),
        ).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    accountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_8)).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    ),
    resourceArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
  }).annotate({ identifier: "DiscoveryExclusionFilters" }),
);

export type DiscoveryExclusionFilters = typeof DiscoveryExclusionFilters.Type;

export const DesiredPublishStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DesiredPublishStatus" }),
);

export type DesiredPublishStatus = typeof DesiredPublishStatus.Type;

export const FailedItemErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FailedItemErrorCode" }),
);

export type FailedItemErrorCode = typeof FailedItemErrorCode.Type;

export const None = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "None" }),
);

export type None = typeof None.Type;

export const ACMManaged = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(256),
      schemaPattern_9,
    ),
    certificateArn: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(2048),
      schemaPattern_10,
    ),
  }).annotate({ identifier: "ACMManaged" }),
);

export type ACMManaged = typeof ACMManaged.Type;

export const FineGrainedAccessControl = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FineGrainedAccessControl" }),
);

export type FineGrainedAccessControl = typeof FineGrainedAccessControl.Type;

export const PortalStatusExceptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PortalStatusExceptionType" }),
);

export type PortalStatusExceptionType = typeof PortalStatusExceptionType.Type;

export const ApiSelectionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ApiSelectionMode" }),
);

export type ApiSelectionMode = typeof ApiSelectionMode.Type;

export const Section = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sectionName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_16,
        ),
      ),
    ),
    productApiPageArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(1011),
            schemaPattern_4,
          ),
        ).check(isMinLength(0), isMaxLength(1000)),
      ),
    ),
  }).annotate({ identifier: "Section" }),
);

export type Section = typeof Section.Type;

export const DisplayContentOverrides = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    operationName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    apiUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_17,
        ),
      ),
    ),
    body: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(32768)),
      ),
    ),
  }).annotate({ identifier: "DisplayContentOverrides" }),
);

export type DisplayContentOverrides = typeof DisplayContentOverrides.Type;

export const IdentifierParts = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    method: Schema_String.check(isMinLength(1), isMaxCodePoints(20)),
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_7,
    ),
  }).annotate({ identifier: "IdentifierParts" }),
);

export type IdentifierParts = typeof IdentifierParts.Type;

export const ProductApiPageStatusExceptionType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ProductApiPageStatusExceptionType" }),
  );

export type ProductApiPageStatusExceptionType =
  typeof ProductApiPageStatusExceptionType.Type;

export const Visibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Visibility" }),
);

export type Visibility = typeof Visibility.Type;

export const WafStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WafStatus" }),
);

export type WafStatus = typeof WafStatus.Type;

export const Classification = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Classification" }),
);

export type Classification = typeof Classification.Type;

export const ManagedBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ManagedBy" }),
);

export type ManagedBy = typeof ManagedBy.Type;

export const Workload = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Workload" }),
);

export type Workload = typeof Workload.Type;

export const DiscoveryConfigurationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DiscoveryConfigurationStatus" }),
);

export type DiscoveryConfigurationStatus =
  typeof DiscoveryConfigurationStatus.Type;

export const PostureStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PostureStatus" }),
);

export type PostureStatus = typeof PostureStatus.Type;

export const FindingReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FindingReason" }),
);

export type FindingReason = typeof FindingReason.Type;

export const PreviewStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PreviewStatus" }),
);

export type PreviewStatus = typeof PreviewStatus.Type;

export const DiscoveryStatusValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DiscoveryStatusValue" }),
);

export type DiscoveryStatusValue = typeof DiscoveryStatusValue.Type;

export const DiscoveryFailureReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DiscoveryFailureReason" }),
);

export type DiscoveryFailureReason = typeof DiscoveryFailureReason.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const EventStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventStatus" }),
);

export type EventStatus = typeof EventStatus.Type;

export const DiscoveryInclusionFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    organizationalUnitIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(68),
            schemaPattern_14,
          ),
        ).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    accountIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_8)).check(
          isMinLength(0),
          isMaxLength(50),
        ),
      ),
    ),
  }).annotate({ identifier: "DiscoveryInclusionFilters" }),
);

export type DiscoveryInclusionFilters = typeof DiscoveryInclusionFilters.Type;

export const CustomColors = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    backgroundColor: Schema_String.check(isMinLength(1), isMaxCodePoints(16)),
    navigationColor: Schema_String.check(isMinLength(1), isMaxCodePoints(16)),
    headerColor: Schema_String.check(isMinLength(1), isMaxCodePoints(16)),
    textColor: Schema_String.check(isMinLength(1), isMaxCodePoints(16)),
    accentColor: Schema_String.check(isMinLength(1), isMaxCodePoints(16)),
    errorValidationColor: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(16),
    ),
  }).annotate({ identifier: "CustomColors" }),
);

export type CustomColors = typeof CustomColors.Type;

export const CognitoConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userPoolArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_19,
    ),
    appClientId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_20,
    ),
    userPoolDomain: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_21,
    ),
    identityPoolId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_22,
        ),
      ),
    ),
  }).annotate({ identifier: "CognitoConfig" }),
);

export type CognitoConfig = typeof CognitoConfig.Type;

export const RuleFilterKey = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleFilterKey" }),
);

export type RuleFilterKey = typeof RuleFilterKey.Type;

export const Confidence = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Confidence" }),
);

export type Confidence = typeof Confidence.Type;

export const GetProductSharingPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      productId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      policyDocument: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(307200),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type GetProductSharingPolicyResponseContent =
  typeof GetProductSharingPolicyResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const PutProductSharingPolicyRequest =
  GetProductSharingPolicyResponseContent;

export type PutProductSharingPolicyRequest =
  typeof PutProductSharingPolicyRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_7,
    ),
    tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateProductPageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    productId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    displayContent: DisplayContent,
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateProductPageRequest = typeof CreateProductPageRequest.Type;

export const CreateProductPageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      productPageId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      productPageArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      displayContent: optionalKey(optionalRestJsonMember(DisplayContent)),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateProductPageResponseContent =
  typeof CreateProductPageResponseContent.Type;

export const GetProductPageResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      productPageId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      productPageArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      displayContent: DisplayContent,
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type GetProductPageResponseContent =
  typeof GetProductPageResponseContent.Type;

export const UpdateProductPageRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    productId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    productPageId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    displayContent: optionalKey(optionalRestJsonMember(DisplayContent)),
  }),
);

export type UpdateProductPageRequest = typeof UpdateProductPageRequest.Type;

export const UpdateProductPageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      productPageId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      productPageArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_5,
      ),
      displayContent: optionalKey(optionalRestJsonMember(DisplayContent)),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type UpdateProductPageResponseContent =
  typeof UpdateProductPageResponseContent.Type;

export const GetApiInventoryItemRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    method: HttpMethod,
    host: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(253),
      schemaPattern_6,
    ),
    port: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    path: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_7,
    ),
  }),
);

export type GetApiInventoryItemRequest = typeof GetApiInventoryItemRequest.Type;

export const ApiSignature = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_7,
    ),
    method: HttpMethod,
    hostname: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    port: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    path: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
  }).annotate({ identifier: "ApiSignature" }),
);

export type ApiSignature = typeof ApiSignature.Type;

export const ListDiscoveryStatusesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      discoverySource: optionalKey(optionalRestJsonMember(DiscoverySource)),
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
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListDiscoveryStatusesRequest =
  typeof ListDiscoveryStatusesRequest.Type;

export const ApiInventoryFilters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    discoverySource: optionalKey(optionalRestJsonMember(DiscoverySource)),
    resourceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "ApiInventoryFilters" }),
);

export type ApiInventoryFilters = typeof ApiInventoryFilters.Type;

export const ListProductPagesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      items: Schema_Array(ProductPageSummaryNoBody),
    }),
);

export type ListProductPagesResponseContent =
  typeof ListProductPagesResponseContent.Type;

export const ListProductsRequest = /* @__PURE__ */ initializeSchema(() =>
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
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    resourceOwner: optionalKey(optionalRestJsonMember(ResourceOwner)),
    managedApiId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(30),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListProductsRequest = typeof ListProductsRequest.Type;

export const PutDiscoveryConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      discoverySources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DiscoverySource).check(isMinLength(1)),
        ),
      ),
      excludedResources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(20),
              isMaxCodePoints(2048),
              schemaPattern_7,
            ),
          ).check(isMinLength(0), isMaxLength(50)),
        ),
      ),
      features: optionalKey(
        optionalRestJsonMember(Schema_Array(DiscoveryFeature)),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type PutDiscoveryConfigurationRequest =
  typeof PutDiscoveryConfigurationRequest.Type;

export const UpdatePortalPublishStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      portalId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      status: DesiredPublishStatus,
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
    }),
  );

export type UpdatePortalPublishStatusRequest =
  typeof UpdatePortalPublishStatusRequest.Type;

export const FailedManagedApiItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    managedApiId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    errorCode: FailedItemErrorCode,
    errorMessage: Schema_String.check(isMaxCodePoints(1024)),
  }).annotate({ identifier: "FailedManagedApiItem" }),
);

export type FailedManagedApiItem = typeof FailedManagedApiItem.Type;

export const EndpointConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          none: None,
        }).annotate({ title: "none" }),
        Struct({
          acmManaged: ACMManaged,
        }).annotate({ title: "acmManaged" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "EndpointConfigurationRequest" }),
);

export type EndpointConfigurationRequest =
  typeof EndpointConfigurationRequest.Type;

export const PortalStatusException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    exception: optionalKey(optionalRestJsonMember(PortalStatusExceptionType)),
    message: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }).annotate({ identifier: "PortalStatusException" }),
);

export type PortalStatusException = typeof PortalStatusException.Type;

export const DisplayOrder = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    overviewPageArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(1011),
          schemaPattern_5,
        ),
      ),
    ),
    productPageArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(1011),
            schemaPattern_5,
          ),
        ).check(isMinLength(0), isMaxLength(40)),
      ),
    ),
    contents: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Section).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
  }).annotate({ identifier: "DisplayOrder" }),
);

export type DisplayOrder = typeof DisplayOrder.Type;

export const ApiPageDisplayContent = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        none: None,
      }).annotate({ title: "none" }),
      Struct({
        overrides: DisplayContentOverrides,
      }).annotate({ title: "overrides" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ApiPageDisplayContent" }),
);

export type ApiPageDisplayContent = typeof ApiPageDisplayContent.Type;

export const ApiId = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifierParts: optionalKey(optionalRestJsonMember(IdentifierParts)),
  }).annotate({ identifier: "ApiId" }),
);

export type ApiId = typeof ApiId.Type;

export const ProductApiPageStatusException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      exception: optionalKey(
        optionalRestJsonMember(ProductApiPageStatusExceptionType),
      ),
      message: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }).annotate({ identifier: "ProductApiPageStatusException" }),
);

export type ProductApiPageStatusException =
  typeof ProductApiPageStatusException.Type;

export const ApiInventoryItemDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    method: HttpMethod,
    host: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(253),
      schemaPattern_6,
    ),
    port: Schema_Number.check(Schema_isFinite()),
    path: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    accountId: Schema_String.check(schemaPattern_8),
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_7,
    ),
    region: Schema_String,
    discoverySource: DiscoverySource,
    visibility: optionalKey(optionalRestJsonMember(Visibility)),
    wafStatus: optionalKey(optionalRestJsonMember(WafStatus)),
    classification: optionalKey(optionalRestJsonMember(Classification)),
    managedBy: optionalKey(optionalRestJsonMember(ManagedBy)),
    workloads: optionalKey(optionalRestJsonMember(Schema_Array(Workload))),
    managedApiId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(10),
          isMaxCodePoints(30),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ApiInventoryItemDetail" }),
);

export type ApiInventoryItemDetail = typeof ApiInventoryItemDetail.Type;

export const ApiInventoryItem = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    method: HttpMethod,
    host: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(253),
      schemaPattern_6,
    ),
    port: Schema_Number.check(Schema_isFinite()),
    path: Schema_String.check(isMinLength(1), isMaxCodePoints(4096)),
    accountId: Schema_String.check(schemaPattern_8),
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_7,
    ),
    region: Schema_String,
    discoverySource: DiscoverySource,
    firstSeen: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastSeen: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    visibility: optionalKey(optionalRestJsonMember(Visibility)),
    wafStatus: optionalKey(optionalRestJsonMember(WafStatus)),
    classification: optionalKey(optionalRestJsonMember(Classification)),
    managedBy: optionalKey(optionalRestJsonMember(ManagedBy)),
    workloads: optionalKey(optionalRestJsonMember(Schema_Array(Workload))),
  }).annotate({ identifier: "ApiInventoryItem" }),
);

export type ApiInventoryItem = typeof ApiInventoryItem.Type;

export const DiscoveryConfigurationData = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_11,
    ),
    status: optionalKey(optionalRestJsonMember(DiscoveryConfigurationStatus)),
    discoverySources: optionalKey(
      optionalRestJsonMember(Schema_Array(DiscoverySource)),
    ),
    excludedResources: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    features: optionalKey(
      optionalRestJsonMember(Schema_Array(DiscoveryFeature)),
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
  }).annotate({ identifier: "DiscoveryConfigurationData" }),
);

export type DiscoveryConfigurationData = typeof DiscoveryConfigurationData.Type;

export const ManagedApiFinding = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    postureId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
      ),
    ),
    postureStatus: optionalKey(optionalRestJsonMember(PostureStatus)),
    reason: optionalKey(optionalRestJsonMember(FindingReason)),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ManagedApiFinding" }),
);

export type ManagedApiFinding = typeof ManagedApiFinding.Type;

export const DiscoveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    discoverySource: DiscoverySource,
    status: DiscoveryStatusValue,
    failureReason: optionalKey(optionalRestJsonMember(DiscoveryFailureReason)),
  }).annotate({ identifier: "DiscoveryStatus" }),
);

export type DiscoveryStatus = typeof DiscoveryStatus.Type;

export const OrganizationDiscoveryFilters = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          exclusionFilters: DiscoveryExclusionFilters,
        }).annotate({ title: "exclusionFilters" }),
        Struct({
          inclusionFilters: DiscoveryInclusionFilters,
        }).annotate({ title: "inclusionFilters" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "OrganizationDiscoveryFilters" }),
);

export type OrganizationDiscoveryFilters =
  typeof OrganizationDiscoveryFilters.Type;

export const PortalTheme = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    customColors: CustomColors,
    logoUploadedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "PortalTheme" }),
);

export type PortalTheme = typeof PortalTheme.Type;

export const AuthorizationConfig = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        none: None,
      }).annotate({ title: "none" }),
      Struct({
        cognitoConfig: CognitoConfig,
      }).annotate({ title: "cognitoConfig" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AuthorizationConfig" }),
);

export type AuthorizationConfig = typeof AuthorizationConfig.Type;

export const RuleFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: RuleFilterKey,
    values: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(4096),
        schemaPattern_15,
      ),
    ).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "RuleFilter" }),
);

export type RuleFilter = typeof RuleFilter.Type;

export const WafApiSecurityEventDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    label: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    category: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    confidence: optionalKey(optionalRestJsonMember(Confidence)),
    webAclArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_18,
        ),
      ),
    ),
  }).annotate({ identifier: "WafApiSecurityEventDetail" }),
);

export type WafApiSecurityEventDetail = typeof WafApiSecurityEventDetail.Type;

export const CreateManagedApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiSignature: ApiSignature,
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateManagedApiRequest = typeof CreateManagedApiRequest.Type;

export const CreateManagedApiResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      managedApiId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      managedApiArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
      ),
      apiSignature: ApiSignature,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateManagedApiResponseContent =
  typeof CreateManagedApiResponseContent.Type;

export const ManagedApiSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    managedApiId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    managedApiArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
    ),
    apiSignature: ApiSignature,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ManagedApiSummary" }),
);

export type ManagedApiSummary = typeof ManagedApiSummary.Type;

export const ListApiInventoryItemsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      filters: optionalKey(optionalRestJsonMember(ApiInventoryFilters)),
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
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListApiInventoryItemsRequest =
  typeof ListApiInventoryItemsRequest.Type;

export const AssociateManagedApisResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      failedItems: Schema_Array(FailedManagedApiItem),
    }),
  );

export type AssociateManagedApisResponseContent =
  typeof AssociateManagedApisResponseContent.Type;

export const DisassociateManagedApisResponseContent =
  AssociateManagedApisResponseContent;

export type DisassociateManagedApisResponseContent =
  typeof DisassociateManagedApisResponseContent.Type;

export const Preview = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    previewStatus: PreviewStatus,
    statusException: optionalKey(optionalRestJsonMember(PortalStatusException)),
    previewUrl: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Preview" }),
);

export type Preview = typeof Preview.Type;

export const CreateProductApiPageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      productId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      managedApiId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      displayContent: optionalKey(
        optionalRestJsonMember(ApiPageDisplayContent),
      ),
      tryItState: optionalKey(optionalRestJsonMember(TryItState)),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateProductApiPageRequest =
  typeof CreateProductApiPageRequest.Type;

export const UpdateProductApiPageRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      productId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      productApiPageId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      displayContent: optionalKey(
        optionalRestJsonMember(ApiPageDisplayContent),
      ),
      tryItState: optionalKey(optionalRestJsonMember(TryItState)),
    }),
);

export type UpdateProductApiPageRequest =
  typeof UpdateProductApiPageRequest.Type;

export const CreateProductApiPageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      productApiPageId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      productApiPageArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
      apiId: ApiId,
      displayContent: ApiPageDisplayContentResponse,
      tryItState: TryItState,
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: Status,
      statusException: optionalKey(
        optionalRestJsonMember(ProductApiPageStatusException),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreateProductApiPageResponseContent =
  typeof CreateProductApiPageResponseContent.Type;

export const GetProductApiPageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      productApiPageId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      productApiPageArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
      apiId: ApiId,
      displayContent: ApiPageDisplayContentResponse,
      tryItState: TryItState,
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: Status,
      rawDisplayContent: optionalKey(optionalRestJsonMember(Schema_String)),
      statusException: optionalKey(
        optionalRestJsonMember(ProductApiPageStatusException),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type GetProductApiPageResponseContent =
  typeof GetProductApiPageResponseContent.Type;

export const UpdateProductApiPageResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      productApiPageId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      productApiPageArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
      apiId: ApiId,
      displayContent: ApiPageDisplayContentResponse,
      tryItState: TryItState,
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: Status,
      statusException: optionalKey(
        optionalRestJsonMember(ProductApiPageStatusException),
      ),
    }),
  );

export type UpdateProductApiPageResponseContent =
  typeof UpdateProductApiPageResponseContent.Type;

export const ProductApiPageSummaryNoBody = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      productApiPageId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      productApiPageArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_4,
      ),
      apiId: ApiId,
      operationName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
      apiUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      tryItState: TryItState,
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      status: Status,
      statusException: optionalKey(
        optionalRestJsonMember(ProductApiPageStatusException),
      ),
    }).annotate({ identifier: "ProductApiPageSummaryNoBody" }),
);

export type ProductApiPageSummaryNoBody =
  typeof ProductApiPageSummaryNoBody.Type;

export const GetApiInventoryItemResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      item: ApiInventoryItemDetail,
    }),
  );

export type GetApiInventoryItemResponseContent =
  typeof GetApiInventoryItemResponseContent.Type;

export const ListApiInventoryItemsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(ApiInventoryItem),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListApiInventoryItemsResponseContent =
  typeof ListApiInventoryItemsResponseContent.Type;

export const GetDiscoveryConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      discoveryConfiguration: DiscoveryConfigurationData,
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type GetDiscoveryConfigurationResponseContent =
  typeof GetDiscoveryConfigurationResponseContent.Type;

export const PutDiscoveryConfigurationResponseContent =
  GetDiscoveryConfigurationResponseContent;

export type PutDiscoveryConfigurationResponseContent =
  typeof PutDiscoveryConfigurationResponseContent.Type;

export const GetManagedApiResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      managedApiId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      managedApiArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
      ),
      apiSignature: ApiSignature,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      findings: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ManagedApiFinding).check(isMaxLength(100)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type GetManagedApiResponseContent =
  typeof GetManagedApiResponseContent.Type;

export const ListDiscoveryStatusesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(DiscoveryStatus),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListDiscoveryStatusesResponseContent =
  typeof ListDiscoveryStatusesResponseContent.Type;

export const PutOrganizationDiscoveryConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      discoverySources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DiscoverySource).check(isMinLength(1)),
        ),
      ),
      exclusionFilters: optionalKey(
        optionalRestJsonMember(DiscoveryExclusionFilters),
      ),
      discoveryFilters: optionalKey(
        optionalRestJsonMember(OrganizationDiscoveryFilters),
      ),
      features: optionalKey(
        optionalRestJsonMember(Schema_Array(DiscoveryFeature)),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type PutOrganizationDiscoveryConfigurationRequest =
  typeof PutOrganizationDiscoveryConfigurationRequest.Type;

export const OrganizationDiscoveryConfigurationData =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      arn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_12,
      ),
      status: optionalKey(optionalRestJsonMember(DiscoveryConfigurationStatus)),
      discoverySources: optionalKey(
        optionalRestJsonMember(Schema_Array(DiscoverySource)),
      ),
      exclusionFilters: optionalKey(
        optionalRestJsonMember(DiscoveryExclusionFilters),
      ),
      discoveryFilters: optionalKey(
        optionalRestJsonMember(OrganizationDiscoveryFilters),
      ),
      features: optionalKey(
        optionalRestJsonMember(Schema_Array(DiscoveryFeature)),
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
    }).annotate({ identifier: "OrganizationDiscoveryConfigurationData" }),
  );

export type OrganizationDiscoveryConfigurationData =
  typeof OrganizationDiscoveryConfigurationData.Type;

export const PortalContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    displayName: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    theme: PortalTheme,
  }).annotate({ identifier: "PortalContent" }),
);

export type PortalContent = typeof PortalContent.Type;

export const Authorization = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    authorizationConfig: AuthorizationConfig,
    fineGrainedAccessControl: FineGrainedAccessControl,
  }).annotate({ identifier: "Authorization" }),
);

export type Authorization = typeof Authorization.Type;

export const ApiSelectionConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    apiSelectionMode: ApiSelectionMode,
    ruleFilters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(RuleFilter).check(isMinLength(1), isMaxLength(6)),
      ),
    ),
  }).annotate({ identifier: "ApiSelectionConfiguration" }),
);

export type ApiSelectionConfiguration = typeof ApiSelectionConfiguration.Type;

export const ManagedApiEventSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    eventId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_13,
    ),
    eventType: optionalKey(optionalRestJsonMember(EventType)),
    status: optionalKey(optionalRestJsonMember(EventStatus)),
    wafApiSecurityEventDetail: optionalKey(
      optionalRestJsonMember(WafApiSecurityEventDetail),
    ),
    startedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    updatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ManagedApiEventSummary" }),
);

export type ManagedApiEventSummary = typeof ManagedApiEventSummary.Type;

export const ListManagedApisResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      items: Schema_Array(ManagedApiSummary),
    }),
);

export type ListManagedApisResponseContent =
  typeof ListManagedApisResponseContent.Type;

export const ListProductApiPagesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      items: Schema_Array(ProductApiPageSummaryNoBody),
    }),
  );

export type ListProductApiPagesResponseContent =
  typeof ListProductApiPagesResponseContent.Type;

export const GetOrganizationDiscoveryConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      discoveryConfiguration: OrganizationDiscoveryConfigurationData,
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type GetOrganizationDiscoveryConfigurationResponseContent =
  typeof GetOrganizationDiscoveryConfigurationResponseContent.Type;

export const PutOrganizationDiscoveryConfigurationResponseContent =
  GetOrganizationDiscoveryConfigurationResponseContent;

export type PutOrganizationDiscoveryConfigurationResponseContent =
  typeof PutOrganizationDiscoveryConfigurationResponseContent.Type;

export const CreatePortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    portalContent: PortalContent,
    endpointConfiguration: EndpointConfigurationRequest,
    authorization: Authorization,
    includedProductArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    logoUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1092),
          schemaPattern_3,
        ),
      ),
    ),
    rumAppMonitorName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreatePortalRequest = typeof CreatePortalRequest.Type;

export const CreatePortalResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      portalId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      portalArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
      ),
      endpointConfiguration: EndpointConfigurationResponse,
      authorization: Authorization,
      portalContent: PortalContent,
      includedProductArns: Schema_Array(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ).check(isMinLength(0), isMaxLength(200)),
      publishStatus: optionalKey(optionalRestJsonMember(PublishStatus)),
      statusException: optionalKey(
        optionalRestJsonMember(PortalStatusException),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      publishedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      publishDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      rumAppMonitorName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreatePortalResponseContent =
  typeof CreatePortalResponseContent.Type;

export const GetPortalResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    portalId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    portalArn: Schema_String.check(isMinCodePoints(20), isMaxCodePoints(1011)),
    endpointConfiguration: EndpointConfigurationResponse,
    authorization: Authorization,
    portalContent: PortalContent,
    includedProductArns: Schema_Array(
      Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_2,
      ),
    ).check(isMinLength(0), isMaxLength(200)),
    publishStatus: optionalKey(optionalRestJsonMember(PublishStatus)),
    statusException: optionalKey(optionalRestJsonMember(PortalStatusException)),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    publishedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    publishDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    rumAppMonitorName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    preview: optionalKey(optionalRestJsonMember(Preview)),
    tags: optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type GetPortalResponseContent = typeof GetPortalResponseContent.Type;

export const UpdatePortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    portalId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    portalContent: optionalKey(optionalRestJsonMember(PortalContent)),
    endpointConfiguration: optionalKey(
      optionalRestJsonMember(EndpointConfigurationRequest),
    ),
    authorization: optionalKey(optionalRestJsonMember(Authorization)),
    rumAppMonitorName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    includedProductArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(1011),
            schemaPattern_2,
          ),
        ).check(isMinLength(0), isMaxLength(200)),
      ),
    ),
    logoUri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1092),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type UpdatePortalRequest = typeof UpdatePortalRequest.Type;

export const UpdatePortalResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      portalId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      portalArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
      ),
      endpointConfiguration: EndpointConfigurationResponse,
      authorization: Authorization,
      portalContent: PortalContent,
      includedProductArns: Schema_Array(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(1011),
          schemaPattern_2,
        ),
      ).check(isMinLength(0), isMaxLength(200)),
      publishStatus: optionalKey(optionalRestJsonMember(PublishStatus)),
      statusException: optionalKey(
        optionalRestJsonMember(PortalStatusException),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      publishedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      publishDescription: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      rumAppMonitorName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
        ),
      ),
      preview: optionalKey(optionalRestJsonMember(Preview)),
    }),
);

export type UpdatePortalResponseContent =
  typeof UpdatePortalResponseContent.Type;

export const PortalSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    portalId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    portalArn: Schema_String.check(isMinCodePoints(20), isMaxCodePoints(1011)),
    endpointConfiguration: EndpointConfigurationResponse,
    authorization: Authorization,
    portalContent: PortalContent,
    includedProductArns: Schema_Array(
      Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_2,
      ),
    ).check(isMinLength(0), isMaxLength(200)),
    publishStatus: optionalKey(optionalRestJsonMember(PublishStatus)),
    statusException: optionalKey(optionalRestJsonMember(PortalStatusException)),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    publishedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    publishDescription: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    rumAppMonitorName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(255)),
      ),
    ),
    preview: optionalKey(optionalRestJsonMember(Preview)),
  }).annotate({ identifier: "PortalSummary" }),
);

export type PortalSummary = typeof PortalSummary.Type;

export const CreateProductRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    displayName: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    apiSelectionConfiguration: optionalKey(
      optionalRestJsonMember(ApiSelectionConfiguration),
    ),
  }),
);

export type CreateProductRequest = typeof CreateProductRequest.Type;

export const CreateProductResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      productId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      productArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_2,
      ),
      displayName: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      displayOrder: optionalKey(optionalRestJsonMember(DisplayOrder)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      tags: optionalKey(optionalRestJsonMember(Tags)),
      apiSelectionConfiguration: optionalKey(
        optionalRestJsonMember(ApiSelectionConfiguration),
      ),
      status: optionalKey(optionalRestJsonMember(ProductStatus)),
      failureReason: optionalKey(optionalRestJsonMember(ProductFailureReason)),
    }),
);

export type CreateProductResponseContent =
  typeof CreateProductResponseContent.Type;

export const GetProductResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    productId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    productArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_2,
    ),
    displayName: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    displayOrder: DisplayOrder,
    description: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    tags: optionalKey(optionalRestJsonMember(Tags)),
    apiSelectionConfiguration: optionalKey(
      optionalRestJsonMember(ApiSelectionConfiguration),
    ),
    status: optionalKey(optionalRestJsonMember(ProductStatus)),
    failureReason: optionalKey(optionalRestJsonMember(ProductFailureReason)),
  }),
);

export type GetProductResponseContent = typeof GetProductResponseContent.Type;

export const UpdateProductRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    productId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    displayName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    displayOrder: optionalKey(optionalRestJsonMember(DisplayOrder)),
    apiSelectionConfiguration: optionalKey(
      optionalRestJsonMember(ApiSelectionConfiguration),
    ),
  }),
);

export type UpdateProductRequest = typeof UpdateProductRequest.Type;

export const UpdateProductResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      productId: Schema_String.check(
        isMinCodePoints(10),
        isMaxCodePoints(30),
        schemaPattern,
      ),
      productArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(1011),
        schemaPattern_2,
      ),
      displayName: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      displayOrder: optionalKey(optionalRestJsonMember(DisplayOrder)),
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      apiSelectionConfiguration: optionalKey(
        optionalRestJsonMember(ApiSelectionConfiguration),
      ),
      status: optionalKey(optionalRestJsonMember(ProductStatus)),
      failureReason: optionalKey(optionalRestJsonMember(ProductFailureReason)),
    }),
);

export type UpdateProductResponseContent =
  typeof UpdateProductResponseContent.Type;

export const ProductSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    productId: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(30),
      schemaPattern,
    ),
    productArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(1011),
      schemaPattern_2,
    ),
    displayName: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    description: Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    apiSelectionConfiguration: optionalKey(
      optionalRestJsonMember(ApiSelectionConfiguration),
    ),
    status: optionalKey(optionalRestJsonMember(ProductStatus)),
    failureReason: optionalKey(optionalRestJsonMember(ProductFailureReason)),
  }).annotate({ identifier: "ProductSummary" }),
);

export type ProductSummary = typeof ProductSummary.Type;

export const ListManagedApiEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(ManagedApiEventSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListManagedApiEventsResponseContent =
  typeof ListManagedApiEventsResponseContent.Type;

export const ListPortalsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: optionalKey(optionalRestJsonMember(Schema_Array(PortalSummary))),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListPortalsResponseContent = typeof ListPortalsResponseContent.Type;

export const ListProductsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      items: optionalKey(optionalRestJsonMember(Schema_Array(ProductSummary))),
    }),
);

export type ListProductsResponseContent =
  typeof ListProductsResponseContent.Type;
