// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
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
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^rtb-gw-[a-z0-9-]{1,25}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^link-[a-z0-9-]{1,25}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):acm:[a-z0-9-]+:[0-9]{12}:certificate\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)(?:\\.(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?))+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{5,50}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^rule-[a-z0-9-]{1,25}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(https|http):\\/\\/.+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpc-[a-f0-9]{8,17}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-\\w{8,17}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-[0-9a-f]{8,40}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9 ]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:rtbfabric:[a-zA-Z0-9_-]+:[0-9]{12}:gateway\\/[a-zA-Z0-9-]+(\\/link\\/[a-zA-Z0-9-]+(\\/routing-rule\\/[a-zA-Z0-9-]+)?)?$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(resourceArn|internalId|[a-zA-Z0-9+\\-=._:/@]+)$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9-]{1,25}$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9 -]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9._~-]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9._~*-]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\/[A-Za-z0-9._~/-]*$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^DEFAULT|4XX|5XX|\\d{3}$", "u")),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws:iam::[0-9]{12}:role\\/.{1,2048}$", "u"),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9-]{0,61}[A-Za-z0-9]$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(https|http):\\/\\/(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)(?:\\.(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?))+$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\/.*$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const AssociateCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      acmCertificateArn: Schema_String.check(
        Schema_isMinCodePoints(75),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      clientToken: Schema_String,
    }),
);

export type AssociateCertificateRequest =
  typeof AssociateCertificateRequest.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DeleteInboundExternalLinkRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_2,
      ),
    }),
  );

export type DeleteInboundExternalLinkRequest =
  typeof DeleteInboundExternalLinkRequest.Type;

export const DeleteLinkRequest = DeleteInboundExternalLinkRequest;

export type DeleteLinkRequest = typeof DeleteLinkRequest.Type;

export const DeleteLinkRoutingRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_2,
      ),
      ruleId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_6,
      ),
    }),
);

export type DeleteLinkRoutingRuleRequest =
  typeof DeleteLinkRoutingRuleRequest.Type;

export const DeleteOutboundExternalLinkRequest =
  DeleteInboundExternalLinkRequest;

export type DeleteOutboundExternalLinkRequest =
  typeof DeleteOutboundExternalLinkRequest.Type;

export const DeleteRequesterGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
    }),
);

export type DeleteRequesterGatewayRequest =
  typeof DeleteRequesterGatewayRequest.Type;

export const DeleteResponderGatewayRequest = DeleteRequesterGatewayRequest;

export type DeleteResponderGatewayRequest =
  typeof DeleteResponderGatewayRequest.Type;

export const DisassociateCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      acmCertificateArn: Schema_String.check(
        Schema_isMinCodePoints(75),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
    }),
);

export type DisassociateCertificateRequest =
  typeof DisassociateCertificateRequest.Type;

export const GetCertificateAssociationRequest = DisassociateCertificateRequest;

export type GetCertificateAssociationRequest =
  typeof GetCertificateAssociationRequest.Type;

export const GetInboundExternalLinkRequest = DeleteInboundExternalLinkRequest;

export type GetInboundExternalLinkRequest =
  typeof GetInboundExternalLinkRequest.Type;

export const GetLinkRequest = DeleteInboundExternalLinkRequest;

export type GetLinkRequest = typeof GetLinkRequest.Type;

export const GetLinkRoutingRuleRequest = DeleteLinkRoutingRuleRequest;

export type GetLinkRoutingRuleRequest = typeof GetLinkRoutingRuleRequest.Type;

export const GetOutboundExternalLinkRequest = DeleteInboundExternalLinkRequest;

export type GetOutboundExternalLinkRequest =
  typeof GetOutboundExternalLinkRequest.Type;

export const GetRequesterGatewayRequest = DeleteRequesterGatewayRequest;

export type GetRequesterGatewayRequest = typeof GetRequesterGatewayRequest.Type;

export const GetResponderGatewayRequest = DeleteRequesterGatewayRequest;

export type GetResponderGatewayRequest = typeof GetResponderGatewayRequest.Type;

export const ListCertificateAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 5 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
    }),
  );

export type ListCertificateAssociationsRequest =
  typeof ListCertificateAssociationsRequest.Type;

export const ListLinkRoutingRulesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_2,
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 10 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
    }),
);

export type ListLinkRoutingRulesRequest =
  typeof ListLinkRoutingRulesRequest.Type;

export const ListLinksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListLinksRequest = typeof ListLinksRequest.Type;

export const ListRequesterGatewaysRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 10 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListRequesterGatewaysRequest =
  typeof ListRequesterGatewaysRequest.Type;

export const ListRequesterGatewaysResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(8),
              Schema_isMaxCodePoints(32),
              schemaPattern,
            ),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRequesterGatewaysResponseContent =
  typeof ListRequesterGatewaysResponseContent.Type;

export const ListResponderGatewaysRequest = ListRequesterGatewaysRequest;

export type ListResponderGatewaysRequest =
  typeof ListResponderGatewaysRequest.Type;

export const ListResponderGatewaysResponseContent =
  ListRequesterGatewaysResponseContent;

export type ListResponderGatewaysResponseContent =
  typeof ListResponderGatewaysResponseContent.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_13,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RejectLinkRequest = DeleteInboundExternalLinkRequest;

export type RejectLinkRequest = typeof RejectLinkRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_13,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateRequesterGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientToken: Schema_String,
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
    }),
);

export type UpdateRequesterGatewayRequest =
  typeof UpdateRequesterGatewayRequest.Type;

export const LinkStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LinkStatus" }),
);

export type LinkStatus = typeof LinkStatus.Type;

export const LinkDirection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LinkDirection" }),
);

export type LinkDirection = typeof LinkDirection.Type;

export const ConnectivityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectivityType" }),
);

export type ConnectivityType = typeof ConnectivityType.Type;

export const CertificateAssociationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "CertificateAssociationStatus" }),
);

export type CertificateAssociationStatus =
  typeof CertificateAssociationStatus.Type;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1600),
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_14,
      ),
    ).annotate({
      identifier: "TagsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagsMap = typeof TagsMap.Type;

export const RuleStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RuleStatus" }),
);

export type RuleStatus = typeof RuleStatus.Type;

export const RequesterGatewayStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RequesterGatewayStatus" }),
);

export type RequesterGatewayStatus = typeof RequesterGatewayStatus.Type;

export const Protocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Protocol" }),
);

export type Protocol = typeof Protocol.Type;

export const TrustStoreConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateAuthorityCertificates: Schema_Array(
      Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2097152),
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(2)),
  }).annotate({ identifier: "TrustStoreConfiguration" }),
);

export type TrustStoreConfiguration = typeof TrustStoreConfiguration.Type;

export const GatewayType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GatewayType" }),
);

export type GatewayType = typeof GatewayType.Type;

export const ClientRoutingPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClientRoutingPolicy" }),
);

export type ClientRoutingPolicy = typeof ClientRoutingPolicy.Type;

export const ResponderGatewayStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResponderGatewayStatus" }),
);

export type ResponderGatewayStatus = typeof ResponderGatewayStatus.Type;

export const QueryStringKeyValuePair = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_18,
    ),
    value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_18,
    ),
  }).annotate({ identifier: "QueryStringKeyValuePair" }),
);

export type QueryStringKeyValuePair = typeof QueryStringKeyValuePair.Type;

export const EksEndpointsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    endpointsResourceName: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(63),
      schemaPattern_23,
    ),
    endpointsResourceNamespace: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(63),
      schemaPattern_23,
    ),
    clusterApiServerEndpointUri: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_24,
    ),
    clusterApiServerCaCertificateChain: Schema_String.annotate({
      format: "password",
    }).check(Schema_isMinLength(1), Schema_isMaxCodePoints(2097152)),
    clusterName: Schema_String.check(
      Schema_isMinCodePoints(2),
      Schema_isMaxCodePoints(63),
      schemaPattern_23,
    ),
    roleArn: Schema_String.check(schemaPattern_22),
  }).annotate({ identifier: "EksEndpointsConfiguration" }),
);

export type EksEndpointsConfiguration = typeof EksEndpointsConfiguration.Type;

export const ResponderErrorMaskingAction = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ResponderErrorMaskingAction" }),
);

export type ResponderErrorMaskingAction =
  typeof ResponderErrorMaskingAction.Type;

export const ResponderErrorMaskingLoggingType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ResponderErrorMaskingLoggingType" }),
  );

export type ResponderErrorMaskingLoggingType =
  typeof ResponderErrorMaskingLoggingType.Type;

export const LinkApplicationLogSampling = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorLog: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    filterLog: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      Schema_isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "LinkApplicationLogSampling" }),
);

export type LinkApplicationLogSampling = typeof LinkApplicationLogSampling.Type;

export const NoBidModuleParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_25,
        ),
      ),
    ),
    reasonCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    passThroughPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "NoBidModuleParameters" }),
);

export type NoBidModuleParameters = typeof NoBidModuleParameters.Type;

export const RateLimiterModuleParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tps: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "RateLimiterModuleParameters" }),
);

export type RateLimiterModuleParameters =
  typeof RateLimiterModuleParameters.Type;

export const FilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterType" }),
);

export type FilterType = typeof FilterType.Type;

export const FilterCriterion = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    path: Schema_String,
    values: Schema_Array(Schema_String).check(Schema_isMinLength(1)),
  }).annotate({ identifier: "FilterCriterion" }),
);

export type FilterCriterion = typeof FilterCriterion.Type;

export const NoBidAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    noBidReasonCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "NoBidAction" }),
);

export type NoBidAction = typeof NoBidAction.Type;

export const HeaderTagAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    value: Schema_String,
  }).annotate({ identifier: "HeaderTagAction" }),
);

export type HeaderTagAction = typeof HeaderTagAction.Type;

export const CreateInboundExternalLinkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_2,
      ),
      status: LinkStatus,
      domainName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_4,
      ),
    }),
  );

export type CreateInboundExternalLinkResponseContent =
  typeof CreateInboundExternalLinkResponseContent.Type;

export const CreateOutboundExternalLinkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_2,
      ),
      status: LinkStatus,
    }),
  );

export type CreateOutboundExternalLinkResponseContent =
  typeof CreateOutboundExternalLinkResponseContent.Type;

export const DeleteInboundExternalLinkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      linkId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_2,
      ),
      status: LinkStatus,
    }),
  );

export type DeleteInboundExternalLinkResponseContent =
  typeof DeleteInboundExternalLinkResponseContent.Type;

export const DeleteLinkResponseContent =
  DeleteInboundExternalLinkResponseContent;

export type DeleteLinkResponseContent = typeof DeleteLinkResponseContent.Type;

export const DeleteOutboundExternalLinkResponseContent =
  DeleteInboundExternalLinkResponseContent;

export type DeleteOutboundExternalLinkResponseContent =
  typeof DeleteOutboundExternalLinkResponseContent.Type;

export const UpdateLinkResponseContent =
  DeleteInboundExternalLinkResponseContent;

export type UpdateLinkResponseContent = typeof UpdateLinkResponseContent.Type;

export const UpdateLinkModuleFlowResponseContent =
  CreateOutboundExternalLinkResponseContent;

export type UpdateLinkModuleFlowResponseContent =
  typeof UpdateLinkModuleFlowResponseContent.Type;

export const AssociateCertificateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      acmCertificateArn: Schema_String.check(
        Schema_isMinCodePoints(75),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      status: CertificateAssociationStatus,
    }),
  );

export type AssociateCertificateResponseContent =
  typeof AssociateCertificateResponseContent.Type;

export const DisassociateCertificateResponseContent =
  AssociateCertificateResponseContent;

export type DisassociateCertificateResponseContent =
  typeof DisassociateCertificateResponseContent.Type;

export const GetCertificateAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      acmCertificateArn: Schema_String.check(
        Schema_isMinCodePoints(75),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      status: CertificateAssociationStatus,
      associatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetCertificateAssociationResponseContent =
  typeof GetCertificateAssociationResponseContent.Type;

export const CertificateAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      acmCertificateArn: Schema_String.check(
        Schema_isMinCodePoints(75),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      status: CertificateAssociationStatus,
      associatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "CertificateAssociationSummary" }),
);

export type CertificateAssociationSummary =
  typeof CertificateAssociationSummary.Type;

export const CreateRequesterGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      vpcId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(21),
        schemaPattern_8,
      ),
      subnetIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(15),
          Schema_isMaxCodePoints(24),
          schemaPattern_9,
        ),
      ).check(Schema_isMinLength(1)),
      securityGroupIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(11),
          Schema_isMaxCodePoints(43),
          schemaPattern_10,
        ),
      ).check(Schema_isMinLength(1)),
      clientToken: Schema_String,
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_11,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
);

export type CreateRequesterGatewayRequest =
  typeof CreateRequesterGatewayRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1600),
      schemaPattern_13,
    ),
    tags: TagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateLinkRoutingRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ruleId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_6,
      ),
      status: RuleStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type CreateLinkRoutingRuleResponseContent =
  typeof CreateLinkRoutingRuleResponseContent.Type;

export const DeleteLinkRoutingRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ruleId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_6,
      ),
      status: RuleStatus,
    }),
  );

export type DeleteLinkRoutingRuleResponseContent =
  typeof DeleteLinkRoutingRuleResponseContent.Type;

export const UpdateLinkRoutingRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ruleId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_6,
      ),
      status: RuleStatus,
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type UpdateLinkRoutingRuleResponseContent =
  typeof UpdateLinkRoutingRuleResponseContent.Type;

export const CreateRequesterGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      domainName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_4,
      ),
      status: RequesterGatewayStatus,
    }),
  );

export type CreateRequesterGatewayResponseContent =
  typeof CreateRequesterGatewayResponseContent.Type;

export const DeleteRequesterGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      status: RequesterGatewayStatus,
    }),
  );

export type DeleteRequesterGatewayResponseContent =
  typeof DeleteRequesterGatewayResponseContent.Type;

export const GetRequesterGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: RequesterGatewayStatus,
      domainName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_4,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      vpcId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(21),
        schemaPattern_8,
      ),
      subnetIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(15),
          Schema_isMaxCodePoints(24),
          schemaPattern_9,
        ),
      ).check(Schema_isMinLength(1)),
      securityGroupIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(11),
          Schema_isMaxCodePoints(43),
          schemaPattern_10,
        ),
      ).check(Schema_isMinLength(1)),
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      activeLinksCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalLinksCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetRequesterGatewayResponseContent =
  typeof GetRequesterGatewayResponseContent.Type;

export const UpdateRequesterGatewayResponseContent =
  DeleteRequesterGatewayResponseContent;

export type UpdateRequesterGatewayResponseContent =
  typeof UpdateRequesterGatewayResponseContent.Type;

export const ListenerConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    protocols: Schema_Array(Protocol).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(2),
    ),
  }).annotate({ identifier: "ListenerConfig" }),
);

export type ListenerConfig = typeof ListenerConfig.Type;

export const HealthCheckConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    port: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(80).annotate({
        expected: "a value greater than or equal to 80",
      }),
      Schema_isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    path: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_26,
    ),
    protocol: Schema_optionalKey(optionalRestJsonMember(Protocol)),
    timeoutMs: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
    intervalSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
    statusCodeMatcher: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
      ),
    ),
    healthyThresholdCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    unhealthyThresholdCount: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "HealthCheckConfig" }),
);

export type HealthCheckConfig = typeof HealthCheckConfig.Type;

export const DeleteResponderGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      status: ResponderGatewayStatus,
    }),
  );

export type DeleteResponderGatewayResponseContent =
  typeof DeleteResponderGatewayResponseContent.Type;

export const UpdateResponderGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      status: ResponderGatewayStatus,
      clientRoutingPolicy: Schema_optionalKey(
        optionalRestJsonMember(ClientRoutingPolicy),
      ),
    }),
  );

export type UpdateResponderGatewayResponseContent =
  typeof UpdateResponderGatewayResponseContent.Type;

export const RuleCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hostHeader: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_18,
        ),
      ),
    ),
    hostHeaderWildcard: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(255),
          schemaPattern_19,
        ),
      ),
    ),
    pathPrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_20,
        ),
      ),
    ),
    pathExact: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_20,
        ),
      ),
    ),
    queryStringEquals: Schema_optionalKey(
      optionalRestJsonMember(QueryStringKeyValuePair),
    ),
    queryStringExists: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_18,
        ),
      ),
    ),
  }).annotate({ identifier: "RuleCondition" }),
);

export type RuleCondition = typeof RuleCondition.Type;

export const ResponderErrorMaskingForHttpCode =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      httpCode: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(7),
        schemaPattern_21,
      ),
      action: ResponderErrorMaskingAction,
      loggingTypes: Schema_Array(ResponderErrorMaskingLoggingType).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(2),
      ),
      responseLoggingPercentage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ResponderErrorMaskingForHttpCode" }),
  );

export type ResponderErrorMaskingForHttpCode =
  typeof ResponderErrorMaskingForHttpCode.Type;

export const LinkApplicationLogConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sampling: LinkApplicationLogSampling,
    }).annotate({ identifier: "LinkApplicationLogConfiguration" }),
);

export type LinkApplicationLogConfiguration =
  typeof LinkApplicationLogConfiguration.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    criteria: Schema_Array(FilterCriterion),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        noBid: NoBidAction,
      }).annotate({ title: "noBid" }),
      Schema_Struct({
        headerTag: HeaderTagAction,
      }).annotate({ title: "headerTag" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const ListCertificateAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateAssociations: Schema_Array(CertificateAssociationSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCertificateAssociationsResponseContent =
  typeof ListCertificateAssociationsResponseContent.Type;

export const CreateResponderGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      status: ResponderGatewayStatus,
      listenerConfig: Schema_optionalKey(
        optionalRestJsonMember(ListenerConfig),
      ),
      externalInboundEndpoint: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      clientRoutingPolicy: Schema_optionalKey(
        optionalRestJsonMember(ClientRoutingPolicy),
      ),
    }),
  );

export type CreateResponderGatewayResponseContent =
  typeof CreateResponderGatewayResponseContent.Type;

export const AutoScalingGroupsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      autoScalingGroupNames: Schema_Array(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
      roleArn: Schema_String.check(schemaPattern_22),
      healthCheckConfig: Schema_optionalKey(
        optionalRestJsonMember(HealthCheckConfig),
      ),
    }).annotate({ identifier: "AutoScalingGroupsConfiguration" }),
);

export type AutoScalingGroupsConfiguration =
  typeof AutoScalingGroupsConfiguration.Type;

export const CreateLinkRoutingRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientToken: Schema_String,
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_2,
      ),
      priority: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      conditions: RuleCondition,
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
);

export type CreateLinkRoutingRuleRequest =
  typeof CreateLinkRoutingRuleRequest.Type;

export const GetLinkRoutingRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_2,
      ),
      ruleId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_6,
      ),
      priority: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      conditions: RuleCondition,
      status: RuleStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type GetLinkRoutingRuleResponseContent =
  typeof GetLinkRoutingRuleResponseContent.Type;

export const UpdateLinkRoutingRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_2,
      ),
      ruleId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_6,
      ),
      priority: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      conditions: RuleCondition,
    }),
);

export type UpdateLinkRoutingRuleRequest =
  typeof UpdateLinkRoutingRuleRequest.Type;

export const LinkRoutingRuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ruleId: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(30),
      schemaPattern_6,
    ),
    priority: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
    conditions: RuleCondition,
    status: RuleStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "LinkRoutingRuleSummary" }),
);

export type LinkRoutingRuleSummary = typeof LinkRoutingRuleSummary.Type;

export const LinkAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    responderErrorMasking: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResponderErrorMaskingForHttpCode).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(200),
        ),
      ),
    ),
    customerProvidedId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_15,
        ),
      ),
    ),
  }).annotate({ identifier: "LinkAttributes" }),
);

export type LinkAttributes = typeof LinkAttributes.Type;

export const LinkLogSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    applicationLogs: LinkApplicationLogConfiguration,
  }).annotate({ identifier: "LinkLogSettings" }),
);

export type LinkLogSettings = typeof LinkLogSettings.Type;

export const OpenRtbAttributeModuleParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      filterType: FilterType,
      filterConfiguration: Schema_Array(Filter),
      action: Action,
      holdbackPercentage: Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        Schema_isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }).annotate({ identifier: "OpenRtbAttributeModuleParameters" }),
  );

export type OpenRtbAttributeModuleParameters =
  typeof OpenRtbAttributeModuleParameters.Type;

export const ManagedEndpointConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Union(
      [
        Schema_Struct({
          autoScalingGroups: AutoScalingGroupsConfiguration,
        }).annotate({ title: "autoScalingGroups" }),
        Schema_Struct({
          eksEndpoints: EksEndpointsConfiguration,
        }).annotate({ title: "eksEndpoints" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ManagedEndpointConfiguration" }),
);

export type ManagedEndpointConfiguration =
  typeof ManagedEndpointConfiguration.Type;

export const ListLinkRoutingRulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      rules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(LinkRoutingRuleSummary)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListLinkRoutingRulesResponseContent =
  typeof ListLinkRoutingRulesResponseContent.Type;

export const AcceptLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    linkId: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(30),
      schemaPattern_2,
    ),
    attributes: Schema_optionalKey(optionalRestJsonMember(LinkAttributes)),
    logSettings: LinkLogSettings,
    timeoutInMillis: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
  }),
);

export type AcceptLinkRequest = typeof AcceptLinkRequest.Type;

export const CreateInboundExternalLinkRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_String,
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      attributes: Schema_optionalKey(optionalRestJsonMember(LinkAttributes)),
      logSettings: LinkLogSettings,
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateInboundExternalLinkRequest =
  typeof CreateInboundExternalLinkRequest.Type;

export const CreateLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    peerGatewayId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    attributes: Schema_optionalKey(optionalRestJsonMember(LinkAttributes)),
    httpResponderAllowed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    logSettings: LinkLogSettings,
    timeoutInMillis: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
  }),
);

export type CreateLinkRequest = typeof CreateLinkRequest.Type;

export const CreateOutboundExternalLinkRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientToken: Schema_String,
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      attributes: Schema_optionalKey(optionalRestJsonMember(LinkAttributes)),
      publicEndpoint: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
        schemaPattern_7,
      ),
      logSettings: LinkLogSettings,
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateOutboundExternalLinkRequest =
  typeof CreateOutboundExternalLinkRequest.Type;

export const UpdateLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    linkId: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(30),
      schemaPattern_2,
    ),
    logSettings: Schema_optionalKey(optionalRestJsonMember(LinkLogSettings)),
    timeoutInMillis: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
  }),
);

export type UpdateLinkRequest = typeof UpdateLinkRequest.Type;

export const ModuleParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        noBid: NoBidModuleParameters,
      }).annotate({ title: "noBid" }),
      Schema_Struct({
        openRtbAttribute: OpenRtbAttributeModuleParameters,
      }).annotate({ title: "openRtbAttribute" }),
      Schema_Struct({
        rateLimiter: RateLimiterModuleParameters,
      }).annotate({ title: "rateLimiter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ModuleParameters" }),
);

export type ModuleParameters = typeof ModuleParameters.Type;

export const CreateResponderGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      vpcId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(21),
        schemaPattern_8,
      ),
      subnetIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(15),
          Schema_isMaxCodePoints(24),
          schemaPattern_9,
        ),
      ).check(Schema_isMinLength(1)),
      securityGroupIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(11),
          Schema_isMaxCodePoints(43),
          schemaPattern_10,
        ),
      ).check(Schema_isMinLength(1)),
      domainName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      port: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      protocol: Protocol,
      listenerConfig: Schema_optionalKey(
        optionalRestJsonMember(ListenerConfig),
      ),
      trustStoreConfiguration: Schema_optionalKey(
        optionalRestJsonMember(TrustStoreConfiguration),
      ),
      managedEndpointConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ManagedEndpointConfiguration),
      ),
      clientToken: Schema_String,
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_11,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      gatewayType: Schema_optionalKey(optionalRestJsonMember(GatewayType)),
      clientRoutingPolicy: Schema_optionalKey(
        optionalRestJsonMember(ClientRoutingPolicy),
      ),
    }),
);

export type CreateResponderGatewayRequest =
  typeof CreateResponderGatewayRequest.Type;

export const GetResponderGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      vpcId: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(21),
        schemaPattern_8,
      ),
      subnetIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(15),
          Schema_isMaxCodePoints(24),
          schemaPattern_9,
        ),
      ).check(Schema_isMinLength(1)),
      securityGroupIds: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(11),
          Schema_isMaxCodePoints(43),
          schemaPattern_10,
        ),
      ).check(Schema_isMinLength(1)),
      status: ResponderGatewayStatus,
      description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      domainName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      port: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      protocol: Protocol,
      listenerConfig: Schema_optionalKey(
        optionalRestJsonMember(ListenerConfig),
      ),
      trustStoreConfiguration: Schema_optionalKey(
        optionalRestJsonMember(TrustStoreConfiguration),
      ),
      managedEndpointConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ManagedEndpointConfiguration),
      ),
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      activeLinksCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalLinksCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      linksRequestedCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      gatewayType: Schema_optionalKey(optionalRestJsonMember(GatewayType)),
      externalInboundEndpoint: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      clientRoutingPolicy: Schema_optionalKey(
        optionalRestJsonMember(ClientRoutingPolicy),
      ),
    }),
  );

export type GetResponderGatewayResponseContent =
  typeof GetResponderGatewayResponseContent.Type;

export const UpdateResponderGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      domainName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      port: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      protocol: Protocol,
      listenerConfig: Schema_optionalKey(
        optionalRestJsonMember(ListenerConfig),
      ),
      trustStoreConfiguration: Schema_optionalKey(
        optionalRestJsonMember(TrustStoreConfiguration),
      ),
      managedEndpointConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ManagedEndpointConfiguration),
      ),
      clientToken: Schema_String,
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      clientRoutingPolicy: Schema_optionalKey(
        optionalRestJsonMember(ClientRoutingPolicy),
      ),
    }),
);

export type UpdateResponderGatewayRequest =
  typeof UpdateResponderGatewayRequest.Type;

export const ModuleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(25),
          schemaPattern_16,
        ),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_17,
    ),
    dependsOn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_17,
          ),
        ),
      ),
    ),
    moduleParameters: Schema_optionalKey(
      optionalRestJsonMember(ModuleParameters),
    ),
  }).annotate({ identifier: "ModuleConfiguration" }),
);

export type ModuleConfiguration = typeof ModuleConfiguration.Type;

export const AcceptLinkResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    peerGatewayId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    status: LinkStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    direction: Schema_optionalKey(optionalRestJsonMember(LinkDirection)),
    flowModules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
    ),
    pendingFlowModules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
    ),
    attributes: Schema_optionalKey(optionalRestJsonMember(LinkAttributes)),
    logSettings: Schema_optionalKey(optionalRestJsonMember(LinkLogSettings)),
    connectivityType: Schema_optionalKey(
      optionalRestJsonMember(ConnectivityType),
    ),
    linkId: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(30),
      schemaPattern_2,
    ),
  }),
);

export type AcceptLinkResponseContent = typeof AcceptLinkResponseContent.Type;

export const CreateLinkResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    peerGatewayId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    status: LinkStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    direction: Schema_optionalKey(optionalRestJsonMember(LinkDirection)),
    flowModules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
    ),
    pendingFlowModules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
    ),
    attributes: Schema_optionalKey(optionalRestJsonMember(LinkAttributes)),
    logSettings: Schema_optionalKey(optionalRestJsonMember(LinkLogSettings)),
    connectivityType: Schema_optionalKey(
      optionalRestJsonMember(ConnectivityType),
    ),
    linkId: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(30),
      schemaPattern_2,
    ),
    customerProvidedId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }),
);

export type CreateLinkResponseContent = typeof CreateLinkResponseContent.Type;

export const GetInboundExternalLinkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_2,
      ),
      status: LinkStatus,
      domainName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_4,
      ),
      flowModules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
      ),
      pendingFlowModules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
      ),
      attributes: Schema_optionalKey(optionalRestJsonMember(LinkAttributes)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      logSettings: Schema_optionalKey(optionalRestJsonMember(LinkLogSettings)),
      connectivityType: Schema_optionalKey(
        optionalRestJsonMember(ConnectivityType),
      ),
    }),
  );

export type GetInboundExternalLinkResponseContent =
  typeof GetInboundExternalLinkResponseContent.Type;

export const GetLinkResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    peerGatewayId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    status: LinkStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    direction: Schema_optionalKey(optionalRestJsonMember(LinkDirection)),
    flowModules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
    ),
    pendingFlowModules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
    ),
    attributes: Schema_optionalKey(optionalRestJsonMember(LinkAttributes)),
    logSettings: Schema_optionalKey(optionalRestJsonMember(LinkLogSettings)),
    connectivityType: Schema_optionalKey(
      optionalRestJsonMember(ConnectivityType),
    ),
    linkId: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(30),
      schemaPattern_2,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    httpResponderAllowed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    timeoutInMillis: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
  }),
);

export type GetLinkResponseContent = typeof GetLinkResponseContent.Type;

export const GetOutboundExternalLinkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_2,
      ),
      status: LinkStatus,
      publicEndpoint: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(255),
        schemaPattern_7,
      ),
      flowModules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
      ),
      pendingFlowModules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
      ),
      attributes: Schema_optionalKey(optionalRestJsonMember(LinkAttributes)),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      logSettings: Schema_optionalKey(optionalRestJsonMember(LinkLogSettings)),
      connectivityType: Schema_optionalKey(
        optionalRestJsonMember(ConnectivityType),
      ),
    }),
  );

export type GetOutboundExternalLinkResponseContent =
  typeof GetOutboundExternalLinkResponseContent.Type;

export const RejectLinkResponseContent = AcceptLinkResponseContent;

export type RejectLinkResponseContent = typeof RejectLinkResponseContent.Type;

export const UpdateLinkModuleFlowRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientToken: Schema_String,
      gatewayId: Schema_String.check(
        Schema_isMinCodePoints(8),
        Schema_isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        Schema_isMinCodePoints(6),
        Schema_isMaxCodePoints(30),
        schemaPattern_2,
      ),
      modules: Schema_Array(ModuleConfiguration),
    }),
);

export type UpdateLinkModuleFlowRequest =
  typeof UpdateLinkModuleFlowRequest.Type;

export const ListLinksResponseStructure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    gatewayId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    peerGatewayId: Schema_String.check(
      Schema_isMinCodePoints(8),
      Schema_isMaxCodePoints(32),
      schemaPattern,
    ),
    status: LinkStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    direction: Schema_optionalKey(optionalRestJsonMember(LinkDirection)),
    flowModules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
    ),
    pendingFlowModules: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
    ),
    attributes: Schema_optionalKey(optionalRestJsonMember(LinkAttributes)),
    logSettings: Schema_optionalKey(optionalRestJsonMember(LinkLogSettings)),
    connectivityType: Schema_optionalKey(
      optionalRestJsonMember(ConnectivityType),
    ),
    linkId: Schema_String.check(
      Schema_isMinCodePoints(6),
      Schema_isMaxCodePoints(30),
      schemaPattern_2,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    publicEndpoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(255),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "ListLinksResponseStructure" }),
);

export type ListLinksResponseStructure = typeof ListLinksResponseStructure.Type;

export const ListLinksResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    links: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ListLinksResponseStructure)),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListLinksResponseContent = typeof ListLinksResponseContent.Type;
