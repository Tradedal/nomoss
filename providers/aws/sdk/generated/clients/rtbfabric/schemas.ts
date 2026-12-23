// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
  isPattern,
  isPropertyNames,
  isUnique,
  Json,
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
  isPattern(new globalThis.RegExp("^rtb-gw-[a-z0-9-]{1,25}$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^link-[a-z0-9-]{1,25}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-cn|aws-us-gov):acm:[a-z0-9-]+:[0-9]{12}:certificate\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)(?:\\.(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?))+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{5,50}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^rule-[a-z0-9-]{1,25}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(https|http):\\/\\/.+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-[a-f0-9]{8,17}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-\\w{8,17}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[0-9a-f]{8,40}$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^module-[a-zA-Z0-9]{1,25}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:rtbfabric:[a-z0-9-]+::modules\\/module-[a-zA-Z0-9]{1,25}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9-]*$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(0|[1-9]\\d{0,9})\\.(0|[1-9]\\d{0,9})\\.(0|[1-9]\\d{0,9})$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:rtbfabric:[a-z0-9-]+::modules\\/module-[a-zA-Z0-9]{1,25}\\/versions\\/(0|[1-9]\\d{0,9})\\.(0|[1-9]\\d{0,9})\\.(0|[1-9]\\d{0,9})$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9 ]+$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^update-[a-z0-9]{1,57}$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws:rtbfabric:[a-zA-Z0-9_-]+:[0-9]{12}:gateway\\/[a-zA-Z0-9-]+(\\/link\\/[a-zA-Z0-9-]+(\\/routing-rule\\/[a-zA-Z0-9-]+)?)?$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(resourceArn|internalId|[a-zA-Z0-9+\\-=._:/@]+)$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9-]{1,25}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9 -]+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9._~-]+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[A-Za-z0-9._~*-]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/[A-Za-z0-9._~/-]*$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^DEFAULT|4XX|5XX|\\d{3}$", "u")),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws:iam::[0-9]{12}:role\\/.{1,2048}$", "u"),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z0-9][A-Za-z0-9-]{0,61}[A-Za-z0-9]$", "u"),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(https|http):\\/\\/(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)(?:\\.(?:[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?))+$",
      "u",
    ),
  ),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/.*$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      acmCertificateArn: Schema_String.check(
        isMinCodePoints(75),
        isMaxCodePoints(256),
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
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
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
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
        schemaPattern_2,
      ),
      ruleId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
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
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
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
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      acmCertificateArn: Schema_String.check(
        isMinCodePoints(75),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
    }),
);

export type DisassociateCertificateRequest =
  typeof DisassociateCertificateRequest.Type;

export const GetAvailableModuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    moduleId: Schema_String.check(schemaPattern_12),
  }),
);

export type GetAvailableModuleRequest = typeof GetAvailableModuleRequest.Type;

export const GetAvailableModuleVersionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      moduleId: Schema_String.check(schemaPattern_12),
      version: Schema_String.check(isMaxCodePoints(64), schemaPattern_15),
    }),
  );

export type GetAvailableModuleVersionRequest =
  typeof GetAvailableModuleVersionRequest.Type;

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

export const GetUpdateRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    updateId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(64),
      schemaPattern_18,
    ),
  }),
);

export type GetUpdateRequest = typeof GetUpdateRequest.Type;

export const ListCertificateAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 5 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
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
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
        schemaPattern_2,
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 10 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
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
  Struct({
    gatewayId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ListLinksRequest = typeof ListLinksRequest.Type;

export const ListRequesterGatewaysRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 10 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListRequesterGatewaysRequest =
  typeof ListRequesterGatewaysRequest.Type;

export const ListRequesterGatewaysResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(8),
              isMaxCodePoints(32),
              schemaPattern,
            ),
          ),
        ),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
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
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1600),
      schemaPattern_19,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RejectLinkRequest = DeleteInboundExternalLinkRequest;

export type RejectLinkRequest = typeof RejectLinkRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1600),
      schemaPattern_19,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_21,
      ),
    ).check(isMinLength(1), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateRequesterGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: Schema_String,
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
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
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1600)),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_21,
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
  Struct({
    certificateAuthorityCertificates: Schema_Array(
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(2097152),
      ),
    ).check(isMinLength(0), isMaxLength(2)),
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

export const SubscriptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionType" }),
);

export type SubscriptionType = typeof SubscriptionType.Type;

export const SubscriptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SubscriptionStatus" }),
);

export type SubscriptionStatus = typeof SubscriptionStatus.Type;

export const ModuleVersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ModuleVersionStatus" }),
);

export type ModuleVersionStatus = typeof ModuleVersionStatus.Type;

export const ModulePermission = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ModulePermission" }),
);

export type ModulePermission = typeof ModulePermission.Type;

export const ConfigurableAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigurableAction" }),
);

export type ConfigurableAction = typeof ConfigurableAction.Type;

export const UpdateType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateType" }),
);

export type UpdateType = typeof UpdateType.Type;

export const UpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateStatus" }),
);

export type UpdateStatus = typeof UpdateStatus.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const QueryStringKeyValuePair = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    key: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_25,
    ),
    value: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_25,
    ),
  }).annotate({ identifier: "QueryStringKeyValuePair" }),
);

export type QueryStringKeyValuePair = typeof QueryStringKeyValuePair.Type;

export const EksEndpointsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    endpointsResourceName: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(63),
      schemaPattern_30,
    ),
    endpointsResourceNamespace: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(63),
      schemaPattern_30,
    ),
    clusterApiServerEndpointUri: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(255),
      schemaPattern_31,
    ),
    clusterApiServerCaCertificateChain: Schema_String.annotate({
      format: "password",
    }).check(isMinLength(1), isMaxCodePoints(2097152)),
    clusterName: Schema_String.check(
      isMinCodePoints(2),
      isMaxCodePoints(63),
      schemaPattern_30,
    ),
    roleArn: Schema_String.check(schemaPattern_29),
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
  Struct({
    errorLog: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
    filterLog: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  }).annotate({ identifier: "LinkApplicationLogSampling" }),
);

export type LinkApplicationLogSampling = typeof LinkApplicationLogSampling.Type;

export const NoBidModuleParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    reason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(50),
          schemaPattern_32,
        ),
      ),
    ),
    reasonCode: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    passThroughPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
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
    Struct({
      tps: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "RateLimiterModuleParameters" }),
);

export type RateLimiterModuleParameters =
  typeof RateLimiterModuleParameters.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Unit" }),
);

export type Unit = typeof Unit.Type;

export const LinkTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    linkId: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(30),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "LinkTarget" }),
);

export type LinkTarget = typeof LinkTarget.Type;

export const RoutingRuleTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    linkId: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(30),
      schemaPattern_2,
    ),
    ruleId: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(30),
      schemaPattern_6,
    ),
  }).annotate({ identifier: "RoutingRuleTarget" }),
);

export type RoutingRuleTarget = typeof RoutingRuleTarget.Type;

export const FilterType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterType" }),
);

export type FilterType = typeof FilterType.Type;

export const FilterCriterion = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    path: Schema_String,
    values: Schema_Array(Schema_String).check(isMinLength(1)),
  }).annotate({ identifier: "FilterCriterion" }),
);

export type FilterCriterion = typeof FilterCriterion.Type;

export const NoBidAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    noBidReasonCode: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "NoBidAction" }),
);

export type NoBidAction = typeof NoBidAction.Type;

export const HeaderTagAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    value: Schema_String,
  }).annotate({ identifier: "HeaderTagAction" }),
);

export type HeaderTagAction = typeof HeaderTagAction.Type;

export const FailureMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FailureMode" }),
);

export type FailureMode = typeof FailureMode.Type;

export const CreateInboundExternalLinkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
        schemaPattern_2,
      ),
      status: LinkStatus,
      domainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
    }),
  );

export type CreateInboundExternalLinkResponseContent =
  typeof CreateInboundExternalLinkResponseContent.Type;

export const CreateOutboundExternalLinkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
        schemaPattern_2,
      ),
      status: LinkStatus,
    }),
  );

export type CreateOutboundExternalLinkResponseContent =
  typeof CreateOutboundExternalLinkResponseContent.Type;

export const DeleteInboundExternalLinkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      linkId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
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

export const PutLinkFlowsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
        schemaPattern_2,
      ),
      status: LinkStatus,
      updateId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(64),
        schemaPattern_18,
      ),
    }),
);

export type PutLinkFlowsResponseContent =
  typeof PutLinkFlowsResponseContent.Type;

export const UpdateLinkResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    linkId: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(30),
      schemaPattern_2,
    ),
    status: LinkStatus,
    updateId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(64),
      schemaPattern_18,
    ),
  }),
);

export type UpdateLinkResponseContent = typeof UpdateLinkResponseContent.Type;

export const UpdateLinkModuleFlowResponseContent = PutLinkFlowsResponseContent;

export type UpdateLinkModuleFlowResponseContent =
  typeof UpdateLinkModuleFlowResponseContent.Type;

export const AssociateCertificateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      acmCertificateArn: Schema_String.check(
        isMinCodePoints(75),
        isMaxCodePoints(256),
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

export const CertificateAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      acmCertificateArn: Schema_String.check(
        isMinCodePoints(75),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      status: CertificateAssociationStatus,
      associatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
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
    Struct({
      vpcId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(21),
        schemaPattern_8,
      ),
      subnetIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(15),
          isMaxCodePoints(24),
          schemaPattern_9,
        ),
      ).check(isMinLength(1)),
      securityGroupIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(11),
          isMaxCodePoints(43),
          schemaPattern_10,
        ),
      ).check(isMinLength(1)),
      clientToken: Schema_String,
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_11,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
    }),
);

export type CreateRequesterGatewayRequest =
  typeof CreateRequesterGatewayRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1600),
      schemaPattern_19,
    ),
    tags: TagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateLinkRoutingRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ruleId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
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
    Struct({
      ruleId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
        schemaPattern_6,
      ),
      status: RuleStatus,
    }),
  );

export type DeleteLinkRoutingRuleResponseContent =
  typeof DeleteLinkRoutingRuleResponseContent.Type;

export const UpdateLinkRoutingRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ruleId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
        schemaPattern_6,
      ),
      status: RuleStatus,
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updateId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(64),
        schemaPattern_18,
      ),
    }),
  );

export type UpdateLinkRoutingRuleResponseContent =
  typeof UpdateLinkRoutingRuleResponseContent.Type;

export const CreateRequesterGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      domainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
      status: RequesterGatewayStatus,
    }),
  );

export type CreateRequesterGatewayResponseContent =
  typeof CreateRequesterGatewayResponseContent.Type;

export const DeleteRequesterGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      status: RequesterGatewayStatus,
    }),
  );

export type DeleteRequesterGatewayResponseContent =
  typeof DeleteRequesterGatewayResponseContent.Type;

export const UpdateRequesterGatewayResponseContent =
  DeleteRequesterGatewayResponseContent;

export type UpdateRequesterGatewayResponseContent =
  typeof UpdateRequesterGatewayResponseContent.Type;

export const ListenerConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    protocols: Schema_Array(Protocol).check(isMinLength(1), isMaxLength(2)),
  }).annotate({ identifier: "ListenerConfig" }),
);

export type ListenerConfig = typeof ListenerConfig.Type;

export const HealthCheckConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    port: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(80).annotate({
        expected: "a value greater than or equal to 80",
      }),
      isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
    path: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(128),
      schemaPattern_33,
    ),
    protocol: optionalKey(optionalRestJsonMember(Protocol)),
    timeoutMs: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
    intervalSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
    statusCodeMatcher: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
      ),
    ),
    healthyThresholdCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
    unhealthyThresholdCount: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          isLessThanOrEqualTo(10).annotate({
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
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      status: ResponderGatewayStatus,
    }),
  );

export type DeleteResponderGatewayResponseContent =
  typeof DeleteResponderGatewayResponseContent.Type;

export const UpdateResponderGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      status: ResponderGatewayStatus,
      clientRoutingPolicy: optionalKey(
        optionalRestJsonMember(ClientRoutingPolicy),
      ),
      updateId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(64),
        schemaPattern_18,
      ),
    }),
  );

export type UpdateResponderGatewayResponseContent =
  typeof UpdateResponderGatewayResponseContent.Type;

export const ListAvailableModulesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      subscriptionType: optionalKey(optionalRestJsonMember(SubscriptionType)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListAvailableModulesRequest =
  typeof ListAvailableModulesRequest.Type;

export const GetAvailableModuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      moduleId: Schema_String.check(schemaPattern_12),
      moduleArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_13),
      moduleName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(64),
        schemaPattern_14,
      ),
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1024))),
      ),
      subscriptionType: SubscriptionType,
      subscriptionStatus: SubscriptionStatus,
      marketplaceProductId: optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetAvailableModuleResponseContent =
  typeof GetAvailableModuleResponseContent.Type;

export const AvailableModuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    moduleId: Schema_String.check(schemaPattern_12),
    moduleArn: Schema_String.check(isMaxCodePoints(1011), schemaPattern_13),
    moduleName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_14,
    ),
    subscriptionType: SubscriptionType,
    subscriptionStatus: SubscriptionStatus,
    marketplaceProductId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AvailableModuleSummary" }),
);

export type AvailableModuleSummary = typeof AvailableModuleSummary.Type;

export const ListAvailableModuleVersionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      moduleId: Schema_String.check(schemaPattern_12),
      status: optionalKey(optionalRestJsonMember(ModuleVersionStatus)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAvailableModuleVersionsRequest =
  typeof ListAvailableModuleVersionsRequest.Type;

export const AvailableModuleVersionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      version: Schema_String.check(isMaxCodePoints(64), schemaPattern_15),
      moduleVersionArn: Schema_String.check(
        isMaxCodePoints(1011),
        schemaPattern_16,
      ),
      status: ModuleVersionStatus,
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "AvailableModuleVersionSummary" }),
);

export type AvailableModuleVersionSummary =
  typeof AvailableModuleVersionSummary.Type;

export const GetAvailableModuleVersionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      moduleId: Schema_String.check(schemaPattern_12),
      version: Schema_String.check(isMaxCodePoints(64), schemaPattern_15),
      moduleVersionArn: Schema_String.check(
        isMaxCodePoints(1011),
        schemaPattern_16,
      ),
      status: ModuleVersionStatus,
      permissions: Schema_Array(ModulePermission).check(
        isMinLength(1),
        isMaxLength(16),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      configurableActions: Schema_Array(ConfigurableAction).check(
        isMinLength(1),
        isMaxLength(16),
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
      configurationSchema: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(32768))),
      ),
      releaseNotes: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(4096))),
      ),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      updatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type GetAvailableModuleVersionResponseContent =
  typeof GetAvailableModuleVersionResponseContent.Type;

export const ListUpdatesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    linkId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(6),
          isMaxCodePoints(30),
          schemaPattern_2,
        ),
      ),
    ),
    ruleId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(6),
          isMaxCodePoints(30),
          schemaPattern_6,
        ),
      ),
    ),
    type: optionalKey(optionalRestJsonMember(UpdateType)),
    status: optionalKey(optionalRestJsonMember(UpdateStatus)),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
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
  }),
);

export type ListUpdatesRequest = typeof ListUpdatesRequest.Type;

export const UpdateSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    updateId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(64),
      schemaPattern_18,
    ),
    type: UpdateType,
    status: UpdateStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "UpdateSummary" }),
);

export type UpdateSummary = typeof UpdateSummary.Type;

export const ErrorDetail = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    code: ErrorCode,
    message: Schema_String.check(isMaxCodePoints(1024)),
    resourceIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ).check(isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "ErrorDetail" }),
);

export type ErrorDetail = typeof ErrorDetail.Type;

export const RuleCondition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    hostHeader: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_25,
        ),
      ),
    ),
    hostHeaderWildcard: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(255),
          schemaPattern_26,
        ),
      ),
    ),
    pathPrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_27,
        ),
      ),
    ),
    pathExact: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_27,
        ),
      ),
    ),
    queryStringEquals: optionalKey(
      optionalRestJsonMember(QueryStringKeyValuePair),
    ),
    queryStringExists: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_25,
        ),
      ),
    ),
  }).annotate({ identifier: "RuleCondition" }),
);

export type RuleCondition = typeof RuleCondition.Type;

export const ResponderErrorMaskingForHttpCode =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      httpCode: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(7),
        schemaPattern_28,
      ),
      action: ResponderErrorMaskingAction,
      loggingTypes: Schema_Array(ResponderErrorMaskingLoggingType).check(
        isMinLength(1),
        isMaxLength(2),
      ),
      responseLoggingPercentage: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "float" }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100).annotate({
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
    Struct({
      sampling: LinkApplicationLogSampling,
    }).annotate({ identifier: "LinkApplicationLogConfiguration" }),
);

export type LinkApplicationLogConfiguration =
  typeof LinkApplicationLogConfiguration.Type;

export const UpdateTarget = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        gateway: Unit,
      }).annotate({ title: "gateway" }),
      Struct({
        link: LinkTarget,
      }).annotate({ title: "link" }),
      Struct({
        routingRule: RoutingRuleTarget,
      }).annotate({ title: "routingRule" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UpdateTarget" }),
);

export type UpdateTarget = typeof UpdateTarget.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    criteria: Schema_Array(FilterCriterion),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const Action = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        noBid: NoBidAction,
      }).annotate({ title: "noBid" }),
      Struct({
        headerTag: HeaderTagAction,
      }).annotate({ title: "headerTag" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Action" }),
);

export type Action = typeof Action.Type;

export const FlowModule = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_14,
    ),
    moduleVersionArn: Schema_String.check(
      isMaxCodePoints(1011),
      schemaPattern_16,
    ),
    selectedActions: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConfigurableAction).check(
          isMinLength(1),
          isMaxLength(16),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    failureMode: optionalKey(optionalRestJsonMember(FailureMode)),
    activationPercentage: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float" }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    configurationValues: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(10240)),
      ),
    ),
  }).annotate({ identifier: "FlowModule" }),
);

export type FlowModule = typeof FlowModule.Type;

export const ListCertificateAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      certificateAssociations: Schema_Array(CertificateAssociationSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListCertificateAssociationsResponseContent =
  typeof ListCertificateAssociationsResponseContent.Type;

export const CreateResponderGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      status: ResponderGatewayStatus,
      listenerConfig: optionalKey(optionalRestJsonMember(ListenerConfig)),
      externalInboundEndpoint: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      clientRoutingPolicy: optionalKey(
        optionalRestJsonMember(ClientRoutingPolicy),
      ),
    }),
  );

export type CreateResponderGatewayResponseContent =
  typeof CreateResponderGatewayResponseContent.Type;

export const AutoScalingGroupsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      autoScalingGroupNames: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
      roleArn: Schema_String.check(schemaPattern_29),
      healthCheckConfig: optionalKey(optionalRestJsonMember(HealthCheckConfig)),
    }).annotate({ identifier: "AutoScalingGroupsConfiguration" }),
);

export type AutoScalingGroupsConfiguration =
  typeof AutoScalingGroupsConfiguration.Type;

export const ListAvailableModulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      modules: Schema_Array(AvailableModuleSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAvailableModulesResponseContent =
  typeof ListAvailableModulesResponseContent.Type;

export const ListAvailableModuleVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      moduleId: Schema_String.check(schemaPattern_12),
      versions: Schema_Array(AvailableModuleVersionSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAvailableModuleVersionsResponseContent =
  typeof ListAvailableModuleVersionsResponseContent.Type;

export const ListUpdatesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    updates: Schema_Array(UpdateSummary),
    nextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
    ),
  }),
);

export type ListUpdatesResponseContent = typeof ListUpdatesResponseContent.Type;

export const GetCertificateAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      acmCertificateArn: Schema_String.check(
        isMinCodePoints(75),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      status: CertificateAssociationStatus,
      associatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      errorDetails: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ErrorDetail).check(isMaxLength(10)),
        ),
      ),
    }),
  );

export type GetCertificateAssociationResponseContent =
  typeof GetCertificateAssociationResponseContent.Type;

export const GetRequesterGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: RequesterGatewayStatus,
      domainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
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
      errorDetails: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ErrorDetail).check(isMaxLength(10)),
        ),
      ),
      vpcId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(21),
        schemaPattern_8,
      ),
      subnetIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(15),
          isMaxCodePoints(24),
          schemaPattern_9,
        ),
      ).check(isMinLength(1)),
      securityGroupIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(11),
          isMaxCodePoints(43),
          schemaPattern_10,
        ),
      ).check(isMinLength(1)),
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      activeLinksCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalLinksCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetRequesterGatewayResponseContent =
  typeof GetRequesterGatewayResponseContent.Type;

export const CreateLinkRoutingRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: Schema_String,
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
        schemaPattern_2,
      ),
      priority: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      conditions: RuleCondition,
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
    }),
);

export type CreateLinkRoutingRuleRequest =
  typeof CreateLinkRoutingRuleRequest.Type;

export const GetLinkRoutingRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
        schemaPattern_2,
      ),
      ruleId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
        schemaPattern_6,
      ),
      priority: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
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
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      errorDetails: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ErrorDetail).check(isMaxLength(10)),
        ),
      ),
    }),
  );

export type GetLinkRoutingRuleResponseContent =
  typeof GetLinkRoutingRuleResponseContent.Type;

export const UpdateLinkRoutingRuleRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
        schemaPattern_2,
      ),
      ruleId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
        schemaPattern_6,
      ),
      priority: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
      conditions: RuleCondition,
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(128),
            schemaPattern_20,
          ),
        ),
      ),
    }),
);

export type UpdateLinkRoutingRuleRequest =
  typeof UpdateLinkRoutingRuleRequest.Type;

export const LinkRoutingRuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleId: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(30),
      schemaPattern_6,
    ),
    priority: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(1000).annotate({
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
    errorDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(ErrorDetail).check(isMaxLength(10))),
    ),
  }).annotate({ identifier: "LinkRoutingRuleSummary" }),
);

export type LinkRoutingRuleSummary = typeof LinkRoutingRuleSummary.Type;

export const RoutingRuleParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    priority: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
    conditions: RuleCondition,
  }).annotate({ identifier: "RoutingRuleParameters" }),
);

export type RoutingRuleParameters = typeof RoutingRuleParameters.Type;

export const LinkAttributes = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    responderErrorMasking: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ResponderErrorMaskingForHttpCode).check(
          isMinLength(1),
          isMaxLength(200),
        ),
      ),
    ),
    customerProvidedId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern_22,
        ),
      ),
    ),
  }).annotate({ identifier: "LinkAttributes" }),
);

export type LinkAttributes = typeof LinkAttributes.Type;

export const LinkLogSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    applicationLogs: LinkApplicationLogConfiguration,
  }).annotate({ identifier: "LinkLogSettings" }),
);

export type LinkLogSettings = typeof LinkLogSettings.Type;

export const OpenRtbAttributeModuleParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      filterType: FilterType,
      filterConfiguration: Schema_Array(Filter),
      action: Action,
      holdbackPercentage: Schema_Number.annotate({ format: "float" }).check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
        isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    }).annotate({ identifier: "OpenRtbAttributeModuleParameters" }),
  );

export type OpenRtbAttributeModuleParameters =
  typeof OpenRtbAttributeModuleParameters.Type;

export const SequentialPipeline = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modules: Schema_Array(FlowModule).check(isMinLength(1), isMaxLength(8)),
  }).annotate({ identifier: "SequentialPipeline" }),
);

export type SequentialPipeline = typeof SequentialPipeline.Type;

export const FlowPhase = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    modules: Schema_Array(FlowModule).check(isMinLength(1), isMaxLength(8)),
  }).annotate({ identifier: "FlowPhase" }),
);

export type FlowPhase = typeof FlowPhase.Type;

export const ManagedEndpointConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          autoScalingGroups: AutoScalingGroupsConfiguration,
        }).annotate({ title: "autoScalingGroups" }),
        Struct({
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
    Struct({
      rules: optionalKey(
        optionalRestJsonMember(Schema_Array(LinkRoutingRuleSummary)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListLinkRoutingRulesResponseContent =
  typeof ListLinkRoutingRulesResponseContent.Type;

export const AcceptLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    linkId: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(30),
      schemaPattern_2,
    ),
    attributes: optionalKey(optionalRestJsonMember(LinkAttributes)),
    logSettings: LinkLogSettings,
    timeoutInMillis: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(5000).annotate({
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
    Struct({
      clientToken: Schema_String,
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      attributes: optionalKey(optionalRestJsonMember(LinkAttributes)),
      logSettings: LinkLogSettings,
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateInboundExternalLinkRequest =
  typeof CreateInboundExternalLinkRequest.Type;

export const CreateLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    peerGatewayId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    attributes: optionalKey(optionalRestJsonMember(LinkAttributes)),
    httpResponderAllowed: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    logSettings: LinkLogSettings,
    timeoutInMillis: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(5000).annotate({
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
    Struct({
      clientToken: Schema_String,
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      attributes: optionalKey(optionalRestJsonMember(LinkAttributes)),
      publicEndpoint: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(255),
        schemaPattern_7,
      ),
      logSettings: LinkLogSettings,
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateOutboundExternalLinkRequest =
  typeof CreateOutboundExternalLinkRequest.Type;

export const UpdateLinkRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    linkId: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(30),
      schemaPattern_2,
    ),
    logSettings: optionalKey(optionalRestJsonMember(LinkLogSettings)),
    timeoutInMillis: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_20,
        ),
      ),
    ),
  }),
);

export type UpdateLinkRequest = typeof UpdateLinkRequest.Type;

export const LinkConfigParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    logSettings: optionalKey(optionalRestJsonMember(LinkLogSettings)),
    timeoutInMillis: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "LinkConfigParameters" }),
);

export type LinkConfigParameters = typeof LinkConfigParameters.Type;

export const ModuleParameters = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        noBid: NoBidModuleParameters,
      }).annotate({ title: "noBid" }),
      Struct({
        openRtbAttribute: OpenRtbAttributeModuleParameters,
      }).annotate({ title: "openRtbAttribute" }),
      Struct({
        rateLimiter: RateLimiterModuleParameters,
      }).annotate({ title: "rateLimiter" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ModuleParameters" }),
);

export type ModuleParameters = typeof ModuleParameters.Type;

export const PhasedPipeline = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    phases: Schema_Array(FlowPhase).check(isMinLength(1), isMaxLength(8)),
  }).annotate({ identifier: "PhasedPipeline" }),
);

export type PhasedPipeline = typeof PhasedPipeline.Type;

export const CreateResponderGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      vpcId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(21),
        schemaPattern_8,
      ),
      subnetIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(15),
          isMaxCodePoints(24),
          schemaPattern_9,
        ),
      ).check(isMinLength(1)),
      securityGroupIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(11),
          isMaxCodePoints(43),
          schemaPattern_10,
        ),
      ).check(isMinLength(1)),
      domainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      port: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      protocol: Protocol,
      listenerConfig: optionalKey(optionalRestJsonMember(ListenerConfig)),
      trustStoreConfiguration: optionalKey(
        optionalRestJsonMember(TrustStoreConfiguration),
      ),
      managedEndpointConfiguration: optionalKey(
        optionalRestJsonMember(ManagedEndpointConfiguration),
      ),
      clientToken: Schema_String,
      description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_11,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      gatewayType: optionalKey(optionalRestJsonMember(GatewayType)),
      clientRoutingPolicy: optionalKey(
        optionalRestJsonMember(ClientRoutingPolicy),
      ),
    }),
);

export type CreateResponderGatewayRequest =
  typeof CreateResponderGatewayRequest.Type;

export const GetResponderGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vpcId: Schema_String.check(
        isMinCodePoints(12),
        isMaxCodePoints(21),
        schemaPattern_8,
      ),
      subnetIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(15),
          isMaxCodePoints(24),
          schemaPattern_9,
        ),
      ).check(isMinLength(1)),
      securityGroupIds: Schema_Array(
        Schema_String.check(
          isMinCodePoints(11),
          isMaxCodePoints(43),
          schemaPattern_10,
        ),
      ).check(isMinLength(1)),
      status: ResponderGatewayStatus,
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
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
      errorDetails: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ErrorDetail).check(isMaxLength(10)),
        ),
      ),
      domainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      port: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      protocol: Protocol,
      listenerConfig: optionalKey(optionalRestJsonMember(ListenerConfig)),
      trustStoreConfiguration: optionalKey(
        optionalRestJsonMember(TrustStoreConfiguration),
      ),
      managedEndpointConfiguration: optionalKey(
        optionalRestJsonMember(ManagedEndpointConfiguration),
      ),
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      activeLinksCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      totalLinksCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      linksRequestedCount: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      gatewayType: optionalKey(optionalRestJsonMember(GatewayType)),
      externalInboundEndpoint: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      clientRoutingPolicy: optionalKey(
        optionalRestJsonMember(ClientRoutingPolicy),
      ),
    }),
  );

export type GetResponderGatewayResponseContent =
  typeof GetResponderGatewayResponseContent.Type;

export const UpdateResponderGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      port: Schema_Number.check(
        Schema_isFinite(),
        isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      protocol: Protocol,
      listenerConfig: optionalKey(optionalRestJsonMember(ListenerConfig)),
      trustStoreConfiguration: optionalKey(
        optionalRestJsonMember(TrustStoreConfiguration),
      ),
      managedEndpointConfiguration: optionalKey(
        optionalRestJsonMember(ManagedEndpointConfiguration),
      ),
      clientToken: Schema_String,
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      description: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
      ),
      clientRoutingPolicy: optionalKey(
        optionalRestJsonMember(ClientRoutingPolicy),
      ),
    }),
);

export type UpdateResponderGatewayRequest =
  typeof UpdateResponderGatewayRequest.Type;

export const ResponderGatewayConfigParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      description: optionalKey(optionalRestJsonMember(Schema_String)),
      clientRoutingPolicy: optionalKey(
        optionalRestJsonMember(ClientRoutingPolicy),
      ),
      domainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_4,
          ),
        ),
      ),
      port: Schema_Number.check(Schema_isFinite()),
      protocol: Protocol,
      listenerConfig: optionalKey(optionalRestJsonMember(ListenerConfig)),
      trustStoreConfiguration: optionalKey(
        optionalRestJsonMember(TrustStoreConfiguration),
      ),
      managedEndpointConfiguration: optionalKey(
        optionalRestJsonMember(ManagedEndpointConfiguration),
      ),
    }).annotate({ identifier: "ResponderGatewayConfigParameters" }),
  );

export type ResponderGatewayConfigParameters =
  typeof ResponderGatewayConfigParameters.Type;

export const ModuleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(25),
          schemaPattern_23,
        ),
      ),
    ),
    name: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(255),
      schemaPattern_24,
    ),
    dependsOn: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(255),
            schemaPattern_24,
          ),
        ),
      ),
    ),
    moduleParameters: optionalKey(optionalRestJsonMember(ModuleParameters)),
  }).annotate({ identifier: "ModuleConfiguration" }),
);

export type ModuleConfiguration = typeof ModuleConfiguration.Type;

export const FlowPipeline = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        sequential: SequentialPipeline,
      }).annotate({ title: "sequential" }),
      Struct({
        phased: PhasedPipeline,
      }).annotate({ title: "phased" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "FlowPipeline" }),
);

export type FlowPipeline = typeof FlowPipeline.Type;

export const AcceptLinkResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    peerGatewayId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    status: LinkStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    direction: optionalKey(optionalRestJsonMember(LinkDirection)),
    flowModules: optionalKey(
      optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
    ),
    pendingFlowModules: optionalKey(
      optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
    ),
    attributes: optionalKey(optionalRestJsonMember(LinkAttributes)),
    logSettings: optionalKey(optionalRestJsonMember(LinkLogSettings)),
    connectivityType: optionalKey(optionalRestJsonMember(ConnectivityType)),
    errorDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(ErrorDetail).check(isMaxLength(10))),
    ),
    linkId: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(30),
      schemaPattern_2,
    ),
  }),
);

export type AcceptLinkResponseContent = typeof AcceptLinkResponseContent.Type;

export const CreateLinkResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    peerGatewayId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    status: LinkStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    direction: optionalKey(optionalRestJsonMember(LinkDirection)),
    flowModules: optionalKey(
      optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
    ),
    pendingFlowModules: optionalKey(
      optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
    ),
    attributes: optionalKey(optionalRestJsonMember(LinkAttributes)),
    logSettings: optionalKey(optionalRestJsonMember(LinkLogSettings)),
    connectivityType: optionalKey(optionalRestJsonMember(ConnectivityType)),
    errorDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(ErrorDetail).check(isMaxLength(10))),
    ),
    linkId: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(30),
      schemaPattern_2,
    ),
    customerProvidedId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }),
);

export type CreateLinkResponseContent = typeof CreateLinkResponseContent.Type;

export const RejectLinkResponseContent = AcceptLinkResponseContent;

export type RejectLinkResponseContent = typeof RejectLinkResponseContent.Type;

export const UpdateLinkModuleFlowRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: Schema_String,
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
        schemaPattern_2,
      ),
      modules: Schema_Array(ModuleConfiguration),
    }),
);

export type UpdateLinkModuleFlowRequest =
  typeof UpdateLinkModuleFlowRequest.Type;

export const ListLinksResponseStructure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    peerGatewayId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    status: LinkStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    direction: optionalKey(optionalRestJsonMember(LinkDirection)),
    flowModules: optionalKey(
      optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
    ),
    pendingFlowModules: optionalKey(
      optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
    ),
    attributes: optionalKey(optionalRestJsonMember(LinkAttributes)),
    logSettings: optionalKey(optionalRestJsonMember(LinkLogSettings)),
    connectivityType: optionalKey(optionalRestJsonMember(ConnectivityType)),
    errorDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(ErrorDetail).check(isMaxLength(10))),
    ),
    linkId: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(30),
      schemaPattern_2,
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    publicEndpoint: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "ListLinksResponseStructure" }),
);

export type ListLinksResponseStructure = typeof ListLinksResponseStructure.Type;

export const Flow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern_14,
    ),
    pipeline: FlowPipeline,
  }).annotate({ identifier: "Flow" }),
);

export type Flow = typeof Flow.Type;

export const ListLinksResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    links: optionalKey(
      optionalRestJsonMember(Schema_Array(ListLinksResponseStructure)),
    ),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListLinksResponseContent = typeof ListLinksResponseContent.Type;

export const GetInboundExternalLinkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
        schemaPattern_2,
      ),
      status: LinkStatus,
      domainName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern_4,
      ),
      flowModules: optionalKey(
        optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
      ),
      pendingFlowModules: optionalKey(
        optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
      ),
      attributes: optionalKey(optionalRestJsonMember(LinkAttributes)),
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
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      logSettings: optionalKey(optionalRestJsonMember(LinkLogSettings)),
      connectivityType: optionalKey(optionalRestJsonMember(ConnectivityType)),
      errorDetails: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ErrorDetail).check(isMaxLength(10)),
        ),
      ),
      lockToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      flows: optionalKey(
        optionalRestJsonMember(Schema_Array(Flow).check(isMaxLength(1))),
      ),
    }),
  );

export type GetInboundExternalLinkResponseContent =
  typeof GetInboundExternalLinkResponseContent.Type;

export const GetLinkResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    peerGatewayId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    status: LinkStatus,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    direction: optionalKey(optionalRestJsonMember(LinkDirection)),
    flowModules: optionalKey(
      optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
    ),
    pendingFlowModules: optionalKey(
      optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
    ),
    attributes: optionalKey(optionalRestJsonMember(LinkAttributes)),
    logSettings: optionalKey(optionalRestJsonMember(LinkLogSettings)),
    connectivityType: optionalKey(optionalRestJsonMember(ConnectivityType)),
    errorDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(ErrorDetail).check(isMaxLength(10))),
    ),
    linkId: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(30),
      schemaPattern_2,
    ),
    tags: optionalKey(optionalRestJsonMember(TagsMap)),
    httpResponderAllowed: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    timeoutInMillis: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
    lockToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    flows: optionalKey(
      optionalRestJsonMember(Schema_Array(Flow).check(isMaxLength(1))),
    ),
  }),
);

export type GetLinkResponseContent = typeof GetLinkResponseContent.Type;

export const GetOutboundExternalLinkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      gatewayId: Schema_String.check(
        isMinCodePoints(8),
        isMaxCodePoints(32),
        schemaPattern,
      ),
      linkId: Schema_String.check(
        isMinCodePoints(6),
        isMaxCodePoints(30),
        schemaPattern_2,
      ),
      status: LinkStatus,
      publicEndpoint: Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(255),
        schemaPattern_7,
      ),
      flowModules: optionalKey(
        optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
      ),
      pendingFlowModules: optionalKey(
        optionalRestJsonMember(Schema_Array(ModuleConfiguration)),
      ),
      attributes: optionalKey(optionalRestJsonMember(LinkAttributes)),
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
      tags: optionalKey(optionalRestJsonMember(TagsMap)),
      logSettings: optionalKey(optionalRestJsonMember(LinkLogSettings)),
      connectivityType: optionalKey(optionalRestJsonMember(ConnectivityType)),
      errorDetails: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ErrorDetail).check(isMaxLength(10)),
        ),
      ),
      lockToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      flows: optionalKey(
        optionalRestJsonMember(Schema_Array(Flow).check(isMaxLength(1))),
      ),
    }),
  );

export type GetOutboundExternalLinkResponseContent =
  typeof GetOutboundExternalLinkResponseContent.Type;

export const PutLinkFlowsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    gatewayId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(32),
      schemaPattern,
    ),
    linkId: Schema_String.check(
      isMinCodePoints(6),
      isMaxCodePoints(30),
      schemaPattern_2,
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_20,
        ),
      ),
    ),
    lockToken: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    flows: Schema_Array(Flow).check(isMaxLength(1)),
  }),
);

export type PutLinkFlowsRequest = typeof PutLinkFlowsRequest.Type;

export const LinkFlowParameters = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        modules: Schema_Array(ModuleConfiguration),
      }).annotate({ title: "modules" }),
      Struct({
        flows: Schema_Array(Flow).check(isMaxLength(1)),
      }).annotate({ title: "flows" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "LinkFlowParameters" }),
);

export type LinkFlowParameters = typeof LinkFlowParameters.Type;

export const UpdateParameters = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        responderGatewayConfig: ResponderGatewayConfigParameters,
      }).annotate({ title: "responderGatewayConfig" }),
      Struct({
        linkConfig: LinkConfigParameters,
      }).annotate({ title: "linkConfig" }),
      Struct({
        linkFlow: LinkFlowParameters,
      }).annotate({ title: "linkFlow" }),
      Struct({
        routingRule: RoutingRuleParameters,
      }).annotate({ title: "routingRule" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "UpdateParameters" }),
);

export type UpdateParameters = typeof UpdateParameters.Type;

export const Update = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    updateId: Schema_String.check(
      isMinCodePoints(8),
      isMaxCodePoints(64),
      schemaPattern_18,
    ),
    type: UpdateType,
    status: UpdateStatus,
    target: UpdateTarget,
    createdAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    parameters: optionalKey(optionalRestJsonMember(UpdateParameters)),
    errorDetails: optionalKey(
      optionalRestJsonMember(Schema_Array(ErrorDetail).check(isMaxLength(10))),
    ),
  }).annotate({ identifier: "Update" }),
);

export type Update = typeof Update.Type;

export const GetUpdateResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    update: Update,
  }),
);

export type GetUpdateResponseContent = typeof GetUpdateResponseContent.Type;
