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
  isPattern,
  isPropertyNames,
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
  isPattern(
    new globalThis.RegExp(
      "^((svc-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:service\\/svc-[0-9a-z]{17}))$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((listener-[0-9a-z]{17})|(^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:service\\/svc-[0-9a-z]{17}\\/listener\\/listener-[0-9a-z]{17}$))$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("[!-~]+", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((((sn)|(svc)|(rcfg))-[0-9a-z]{17})|(arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:((servicenetwork\\/sn)|(resourceconfiguration\\/rcfg)|(service\\/svc))-[0-9a-z]{17}))$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:([^/].*)?$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^als-[0-9a-z]{17}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:accesslogsubscription\\/als-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^((sn)|(svc))-[0-9a-z]{17}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:((servicenetwork\\/sn)|(service\\/svc)|(resourceconfiguration\\/rcfg))-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?!listener-)(?![-])(?!.*[-]$)(?!.*[-]{2})[a-z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:service\\/svc-[0-9a-z]{17}\\/listener\\/listener-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^listener-[0-9a-z]{17}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:service\\/svc-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^svc-[0-9a-z]{17}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?!rcfg-)(?![-])(?!.*[-]$)(?!.*[-]{2})[a-z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^((\\d{1,5}-\\d{1,5})|(\\d+))$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((rgw-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourcegateway\\/rgw-[0-9a-z]{17}))$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((rcfg-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}))$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((dv-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:domainverification\\/dv-[a-fA-F0-9]{17}))$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^rcfg-[0-9a-z]{17}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9f\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceconfiguration\\/rcfg-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^rgw-[0-9a-z]{17}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^dv-[a-fA-F0-9]{17}$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9f\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:domainverification\\/dv-[a-fA-F0-9]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?!rgw-)(?![-])(?!.*[-]$)(?!.*[-]{2})[a-z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-(([0-9a-z]{8})|([0-9a-z]{17}))$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourcegateway\\/rgw-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?!rule-)(?![-])(?!.*[-]$)(?!.*[-]{2})[a-z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:service\\/svc-[0-9a-z]{17}\\/listener\\/listener-[0-9a-z]{17}\\/rule\\/rule-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^rule-[0-9a-z]{17}$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?!svc-)(?![-])(?!.*[-]$)(?!.*[-]{2})[a-z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(arn(:[a-z0-9]+([.-][a-z0-9]+)*){2}(:([a-z0-9]+([.-][a-z0-9]+)*)?){2}:certificate\\/[0-9a-z-]+)?$",
      "u",
    ),
  ),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^(?![-])(?!.*[-]$)(?!.*[-]{2})[a-z0-9-]+$", "u"),
  ),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sn-[0-9a-z]{17}$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetwork\\/sn-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^snra-[0-9a-f]{17}$", "u")),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetworkresourceassociation\\/snra-[0-9a-f]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((sn-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetwork\\/sn-[0-9a-z]{17}))$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((snsa-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetworkserviceassociation\\/snsa-[0-9a-z]{17}))$",
      "u",
    ),
  ),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetworkserviceassociation\\/snsa-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^snva-[0-9a-z]{17}$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetworkvpcassociation\\/snva-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?!tg-)(?![-])(?!.*[-]$)(?!.*[-]{2})[a-z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^tg-[0-9a-z]{17}$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:targetgroup\\/tg-[0-9a-z]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((als-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:accesslogsubscription\\/als-[0-9a-z]{17}))$",
      "u",
    ),
  ),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((rea-[0-9a-f]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceendpointassociation\\/rea-[0-9a-f]{17}))$",
      "u",
    ),
  ),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^rea-[0-9a-f]{17}$", "u")),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:resourceendpointassociation\\/rea-[0-9a-f]{17}$",
      "u",
    ),
  ),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpce-[0-9a-f]{17}$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((rule-[0-9a-z]{17})|(^arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:service\\/svc-[0-9a-z]{17}\\/listener\\/listener-[0-9a-z]{17}\\/rule\\/rule-[0-9a-z]{17}$))$",
      "u",
    ),
  ),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((snra-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetworkresourceassociation\\/snra-[0-9a-f]{17}))$",
      "u",
    ),
  ),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((snva-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:servicenetworkvpcassociation\\/snva-[0-9a-z]{17}))$",
      "u",
    ),
  ),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^((tg-[0-9a-z]{17})|(arn:[a-z0-9\\-]+:vpc-lattice:[a-zA-Z0-9\\-]+:\\d{12}:targetgroup\\/tg-[0-9a-z]{17}))$",
      "u",
    ),
  ),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*\\S.*$", "u")),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9][-.a-z0-9]{0,62}:vpc-lattice:([a-z0-9][-.a-z0-9]{0,62})?:\\d{12}?:[^/].{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("(^\\/[a-zA-Z0-9@:%_+.~#?&/=-]*$|(^$))", "u"),
  ),
);

const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:[a-z0-9][-.a-z0-9]{0,62}:[a-z0-9][-.a-z0-9]{0,62}:([a-z0-9][-.a-z0-9]{0,62})?:\\d{12}?:[^/].{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_62 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("(^[0-9-,]+$|(^$))", "u")),
);

const schemaPattern_63 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\/[a-zA-Z0-9@:%_+.~#?&/=-]*$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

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

export type ThrottlingException = typeof ThrottlingException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: Schema_String,
      serviceCode: Schema_String,
      quotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DeleteAccessLogSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accessLogSubscriptionIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(2048),
        schemaPattern_48,
      ),
    }),
  );

export type DeleteAccessLogSubscriptionRequest =
  typeof DeleteAccessLogSubscriptionRequest.Type;

export const DeleteAuthPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(200),
      schemaPattern_4,
    ),
  }),
);

export type DeleteAuthPolicyRequest = typeof DeleteAuthPolicyRequest.Type;

export const DeleteDomainVerificationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      domainVerificationIdentifier: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_19,
      ),
    }),
);

export type DeleteDomainVerificationRequest =
  typeof DeleteDomainVerificationRequest.Type;

export const DeleteListenerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    listenerIdentifier: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }),
);

export type DeleteListenerRequest = typeof DeleteListenerRequest.Type;

export const DeleteResourceConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceConfigurationIdentifier: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_18,
      ),
    }),
  );

export type DeleteResourceConfigurationRequest =
  typeof DeleteResourceConfigurationRequest.Type;

export const DeleteResourceEndpointAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceEndpointAssociationIdentifier: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(2048),
        schemaPattern_49,
      ),
    }),
  );

export type DeleteResourceEndpointAssociationRequest =
  typeof DeleteResourceEndpointAssociationRequest.Type;

export const DeleteResourceEndpointAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_50,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(2048),
            schemaPattern_51,
          ),
        ),
      ),
      resourceConfigurationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_20,
          ),
        ),
      ),
      resourceConfigurationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_21,
          ),
        ),
      ),
      vpcEndpointId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_52,
          ),
        ),
      ),
    }),
  );

export type DeleteResourceEndpointAssociationResponseContent =
  typeof DeleteResourceEndpointAssociationResponseContent.Type;

export const DeleteResourceGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceGatewayIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(2048),
        schemaPattern_17,
      ),
    }),
);

export type DeleteResourceGatewayRequest =
  typeof DeleteResourceGatewayRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(200),
        schemaPattern_9,
      ),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DeleteRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    listenerIdentifier: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    ruleIdentifier: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_53,
    ),
  }),
);

export type DeleteRuleRequest = typeof DeleteRuleRequest.Type;

export const DeleteServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
  }),
);

export type DeleteServiceRequest = typeof DeleteServiceRequest.Type;

export const DeleteServiceNetworkRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceNetworkIdentifier: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(2048),
        schemaPattern_40,
      ),
    }),
);

export type DeleteServiceNetworkRequest =
  typeof DeleteServiceNetworkRequest.Type;

export const DeleteServiceNetworkResourceAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceNetworkResourceAssociationIdentifier: Schema_String.check(
        isMinCodePoints(22),
        isMaxCodePoints(2048),
        schemaPattern_54,
      ),
    }),
  );

export type DeleteServiceNetworkResourceAssociationRequest =
  typeof DeleteServiceNetworkResourceAssociationRequest.Type;

export const DeleteServiceNetworkServiceAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceNetworkServiceAssociationIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(2048),
        schemaPattern_41,
      ),
    }),
  );

export type DeleteServiceNetworkServiceAssociationRequest =
  typeof DeleteServiceNetworkServiceAssociationRequest.Type;

export const DeleteServiceNetworkVpcAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceNetworkVpcAssociationIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(2048),
        schemaPattern_55,
      ),
    }),
  );

export type DeleteServiceNetworkVpcAssociationRequest =
  typeof DeleteServiceNetworkVpcAssociationRequest.Type;

export const DeleteTargetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetGroupIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(2048),
      schemaPattern_56,
    ),
  }),
);

export type DeleteTargetGroupRequest = typeof DeleteTargetGroupRequest.Type;

export const GetAccessLogSubscriptionRequest =
  DeleteAccessLogSubscriptionRequest;

export type GetAccessLogSubscriptionRequest =
  typeof GetAccessLogSubscriptionRequest.Type;

export const GetAuthPolicyRequest = DeleteAuthPolicyRequest;

export type GetAuthPolicyRequest = typeof GetAuthPolicyRequest.Type;

export const GetDomainVerificationRequest = DeleteDomainVerificationRequest;

export type GetDomainVerificationRequest =
  typeof GetDomainVerificationRequest.Type;

export const GetListenerRequest = DeleteListenerRequest;

export type GetListenerRequest = typeof GetListenerRequest.Type;

export const GetResourceConfigurationRequest =
  DeleteResourceConfigurationRequest;

export type GetResourceConfigurationRequest =
  typeof GetResourceConfigurationRequest.Type;

export const GetResourceGatewayRequest = DeleteResourceGatewayRequest;

export type GetResourceGatewayRequest = typeof GetResourceGatewayRequest.Type;

export const GetResourcePolicyRequest = DeleteResourcePolicyRequest;

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(10000),
            schemaPattern_57,
          ),
        ),
      ),
    }),
  );

export type GetResourcePolicyResponseContent =
  typeof GetResourcePolicyResponseContent.Type;

export const GetRuleRequest = DeleteRuleRequest;

export type GetRuleRequest = typeof GetRuleRequest.Type;

export const GetServiceRequest = DeleteServiceRequest;

export type GetServiceRequest = typeof GetServiceRequest.Type;

export const GetServiceNetworkRequest = DeleteServiceNetworkRequest;

export type GetServiceNetworkRequest = typeof GetServiceNetworkRequest.Type;

export const GetServiceNetworkResourceAssociationRequest =
  DeleteServiceNetworkResourceAssociationRequest;

export type GetServiceNetworkResourceAssociationRequest =
  typeof GetServiceNetworkResourceAssociationRequest.Type;

export const GetServiceNetworkServiceAssociationRequest =
  DeleteServiceNetworkServiceAssociationRequest;

export type GetServiceNetworkServiceAssociationRequest =
  typeof GetServiceNetworkServiceAssociationRequest.Type;

export const GetServiceNetworkVpcAssociationRequest =
  DeleteServiceNetworkVpcAssociationRequest;

export type GetServiceNetworkVpcAssociationRequest =
  typeof GetServiceNetworkVpcAssociationRequest.Type;

export const GetTargetGroupRequest = DeleteTargetGroupRequest;

export type GetTargetGroupRequest = typeof GetTargetGroupRequest.Type;

export const ListAccessLogSubscriptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(200),
        schemaPattern_4,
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListAccessLogSubscriptionsRequest =
  typeof ListAccessLogSubscriptionsRequest.Type;

export const ListDomainVerificationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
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

export type ListDomainVerificationsRequest =
  typeof ListDomainVerificationsRequest.Type;

export const ListListenersRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(2048),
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListListenersRequest = typeof ListListenersRequest.Type;

export const ListResourceConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceGatewayIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(17),
            isMaxCodePoints(2048),
            schemaPattern_17,
          ),
        ),
      ),
      resourceConfigurationGroupIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_18,
          ),
        ),
      ),
      domainVerificationIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_19,
          ),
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListResourceConfigurationsRequest =
  typeof ListResourceConfigurationsRequest.Type;

export const ListResourceEndpointAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceConfigurationIdentifier: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_18,
      ),
      resourceEndpointAssociationIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(2048),
            schemaPattern_49,
          ),
        ),
      ),
      vpcEndpointId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_52,
          ),
        ),
      ),
      vpcEndpointOwner: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_58,
          ),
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListResourceEndpointAssociationsRequest =
  typeof ListResourceEndpointAssociationsRequest.Type;

export const ListResourceGatewaysRequest = ListDomainVerificationsRequest;

export type ListResourceGatewaysRequest =
  typeof ListResourceGatewaysRequest.Type;

export const ListRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    listenerIdentifier: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListRulesRequest = typeof ListRulesRequest.Type;

export const ListServiceNetworkResourceAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceNetworkIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(2048),
            schemaPattern_40,
          ),
        ),
      ),
      resourceConfigurationIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_18,
          ),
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
      includeChildren: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
  );

export type ListServiceNetworkResourceAssociationsRequest =
  typeof ListServiceNetworkResourceAssociationsRequest.Type;

export const ListServiceNetworkServiceAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceNetworkIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(2048),
            schemaPattern_40,
          ),
        ),
      ),
      serviceIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(17),
            isMaxCodePoints(2048),
            schemaPattern,
          ),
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListServiceNetworkServiceAssociationsRequest =
  typeof ListServiceNetworkServiceAssociationsRequest.Type;

export const ListServiceNetworkVpcAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceNetworkIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(2048),
            schemaPattern_40,
          ),
        ),
      ),
      vpcIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(50),
            schemaPattern_26,
          ),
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListServiceNetworkVpcAssociationsRequest =
  typeof ListServiceNetworkVpcAssociationsRequest.Type;

export const ListServiceNetworkVpcEndpointAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceNetworkIdentifier: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(2048),
        schemaPattern_40,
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
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListServiceNetworkVpcEndpointAssociationsRequest =
  typeof ListServiceNetworkVpcEndpointAssociationsRequest.Type;

export const ListServiceNetworksRequest = ListDomainVerificationsRequest;

export type ListServiceNetworksRequest = typeof ListServiceNetworksRequest.Type;

export const ListServicesRequest = ListDomainVerificationsRequest;

export type ListServicesRequest = typeof ListServicesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMaxCodePoints(1224), schemaPattern_59),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutAuthPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(200),
      schemaPattern_4,
    ),
    policy: Schema_String.check(isMaxCodePoints(102400)),
  }),
);

export type PutAuthPolicyRequest = typeof PutAuthPolicyRequest.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(200),
      schemaPattern_9,
    ),
    policy: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(10000),
      schemaPattern_57,
    ),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMaxCodePoints(1224), schemaPattern_59),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateAccessLogSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accessLogSubscriptionIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(2048),
        schemaPattern_48,
      ),
      destinationArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
    }),
  );

export type UpdateAccessLogSubscriptionRequest =
  typeof UpdateAccessLogSubscriptionRequest.Type;

export const UpdateAccessLogSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_6,
      ),
      arn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      resourceId: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(50),
        schemaPattern_8,
      ),
      resourceArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(200),
        schemaPattern_9,
      ),
      destinationArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
    }),
  );

export type UpdateAccessLogSubscriptionResponseContent =
  typeof UpdateAccessLogSubscriptionResponseContent.Type;

export const RuleUpdateFailure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_53,
        ),
      ),
    ),
    failureCode: optionalKey(optionalRestJsonMember(Schema_String)),
    failureMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "RuleUpdateFailure" }),
);

export type RuleUpdateFailure = typeof RuleUpdateFailure.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const ServiceNetworkLogType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceNetworkLogType" }),
);

export type ServiceNetworkLogType = typeof ServiceNetworkLogType.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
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

export const ListenerProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ListenerProtocol" }),
);

export type ListenerProtocol = typeof ListenerProtocol.Type;

export const ResourceConfigurationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceConfigurationType" }),
);

export type ResourceConfigurationType = typeof ResourceConfigurationType.Type;

export const ProtocolType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProtocolType" }),
);

export type ProtocolType = typeof ProtocolType.Type;

export const ResourceConfigurationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ResourceConfigurationStatus" }),
);

export type ResourceConfigurationStatus =
  typeof ResourceConfigurationStatus.Type;

export const ResourceGatewayIpAddressType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ResourceGatewayIpAddressType" }),
);

export type ResourceGatewayIpAddressType =
  typeof ResourceGatewayIpAddressType.Type;

export const ResourceConfigDnsResolution = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ResourceConfigDnsResolution" }),
);

export type ResourceConfigDnsResolution =
  typeof ResourceConfigDnsResolution.Type;

export const ResourceGatewayStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceGatewayStatus" }),
);

export type ResourceGatewayStatus = typeof ResourceGatewayStatus.Type;

export const AuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthType" }),
);

export type AuthType = typeof AuthType.Type;

export const ServiceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ServiceStatus" }),
);

export type ServiceStatus = typeof ServiceStatus.Type;

export const DnsEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: optionalKey(optionalRestJsonMember(Schema_String)),
    hostedZoneId: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DnsEntry" }),
);

export type DnsEntry = typeof DnsEntry.Type;

export const SharingConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "SharingConfig" }),
);

export type SharingConfig = typeof SharingConfig.Type;

export const ServiceNetworkResourceAssociationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ServiceNetworkResourceAssociationStatus",
    }),
  );

export type ServiceNetworkResourceAssociationStatus =
  typeof ServiceNetworkResourceAssociationStatus.Type;

export const ServiceNetworkServiceAssociationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ServiceNetworkServiceAssociationStatus",
    }),
  );

export type ServiceNetworkServiceAssociationStatus =
  typeof ServiceNetworkServiceAssociationStatus.Type;

export const ServiceNetworkVpcAssociationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ServiceNetworkVpcAssociationStatus",
    }),
  );

export type ServiceNetworkVpcAssociationStatus =
  typeof ServiceNetworkVpcAssociationStatus.Type;

export const TargetGroupType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetGroupType" }),
);

export type TargetGroupType = typeof TargetGroupType.Type;

export const TargetGroupStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetGroupStatus" }),
);

export type TargetGroupStatus = typeof TargetGroupStatus.Type;

export const Target = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
    port: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Target" }),
);

export type Target = typeof Target.Type;

export const TargetFailure = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    port: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    failureCode: optionalKey(optionalRestJsonMember(Schema_String)),
    failureMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TargetFailure" }),
);

export type TargetFailure = typeof TargetFailure.Type;

export const AuthPolicyState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthPolicyState" }),
);

export type AuthPolicyState = typeof AuthPolicyState.Type;

export const VerificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VerificationStatus" }),
);

export type VerificationStatus = typeof VerificationStatus.Type;

export const TxtMethodConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    value: Schema_String,
    name: Schema_String,
  }).annotate({ identifier: "TxtMethodConfig" }),
);

export type TxtMethodConfig = typeof TxtMethodConfig.Type;

export const RuleSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_30,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(22),
          schemaPattern_31,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(63),
          schemaPattern_29,
        ),
      ),
    ),
    isDefault: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "RuleSummary" }),
);

export type RuleSummary = typeof RuleSummary.Type;

export const ServiceNetworkEndpointAssociation =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      vpcEndpointId: optionalKey(optionalRestJsonMember(Schema_String)),
      vpcId: optionalKey(optionalRestJsonMember(Schema_String)),
      vpcEndpointOwnerId: optionalKey(optionalRestJsonMember(Schema_String)),
      id: optionalKey(optionalRestJsonMember(Schema_String)),
      state: optionalKey(optionalRestJsonMember(Schema_String)),
      serviceNetworkArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(2048),
            schemaPattern_36,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "ServiceNetworkEndpointAssociation" }),
  );

export type ServiceNetworkEndpointAssociation =
  typeof ServiceNetworkEndpointAssociation.Type;

export const ServiceNetworkSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern_35,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(63),
          schemaPattern_34,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(2048),
          schemaPattern_36,
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    numberOfAssociatedVPCs: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfAssociatedServices: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfAssociatedResourceConfigurations: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ServiceNetworkSummary" }),
);

export type ServiceNetworkSummary = typeof ServiceNetworkSummary.Type;

export const IpAddressType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IpAddressType" }),
);

export type IpAddressType = typeof IpAddressType.Type;

export const FixedResponseAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    statusCode: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(100).annotate({
        expected: "a value greater than or equal to 100",
      }),
      isLessThanOrEqualTo(599).annotate({
        expected: "a value less than or equal to 599",
      }),
    ),
  }).annotate({ identifier: "FixedResponseAction" }),
);

export type FixedResponseAction = typeof FixedResponseAction.Type;

export const IpResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ipAddress: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(4), isMaxCodePoints(39)),
      ),
    ),
  }).annotate({ identifier: "IpResource" }),
);

export type IpResource = typeof IpResource.Type;

export const ArnResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_61,
        ),
      ),
    ),
  }).annotate({ identifier: "ArnResource" }),
);

export type ArnResource = typeof ArnResource.Type;

export const CidrResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    cidrRanges: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(50)),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "CidrResource" }),
);

export type CidrResource = typeof CidrResource.Type;

export const PrivateDnsPreference = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrivateDnsPreference" }),
);

export type PrivateDnsPreference = typeof PrivateDnsPreference.Type;

export const TargetGroupProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetGroupProtocol" }),
);

export type TargetGroupProtocol = typeof TargetGroupProtocol.Type;

export const TargetGroupProtocolVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetGroupProtocolVersion" }),
);

export type TargetGroupProtocolVersion = typeof TargetGroupProtocolVersion.Type;

export const LambdaEventStructureVersion = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "LambdaEventStructureVersion" }),
);

export type LambdaEventStructureVersion =
  typeof LambdaEventStructureVersion.Type;

export const TargetStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetStatus" }),
);

export type TargetStatus = typeof TargetStatus.Type;

export const HealthCheckProtocolVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HealthCheckProtocolVersion" }),
);

export type HealthCheckProtocolVersion = typeof HealthCheckProtocolVersion.Type;

export const Matcher = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        httpCode: Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2000),
          schemaPattern_62,
        ),
      }).annotate({ title: "httpCode" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Matcher" }),
);

export type Matcher = typeof Matcher.Type;

export const WeightedTargetGroup = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetGroupIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(2048),
      schemaPattern_56,
    ),
    weight: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(999).annotate({
            expected: "a value less than or equal to 999",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "WeightedTargetGroup" }),
);

export type WeightedTargetGroup = typeof WeightedTargetGroup.Type;

export const ResourceConfigurationIpAddressType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ResourceConfigurationIpAddressType",
    }),
  );

export type ResourceConfigurationIpAddressType =
  typeof ResourceConfigurationIpAddressType.Type;

export const PayerResponsibilityScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PayerResponsibilityScope" }),
);

export type PayerResponsibilityScope = typeof PayerResponsibilityScope.Type;

export const PayerResponsibilityPayer = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PayerResponsibilityPayer" }),
);

export type PayerResponsibilityPayer = typeof PayerResponsibilityPayer.Type;

export const PathMatchType = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        exact: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(200),
          schemaPattern_63,
        ),
      }).annotate({ title: "exact" }),
      Struct({
        prefix: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(200),
          schemaPattern_63,
        ),
      }).annotate({ title: "prefix" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PathMatchType" }),
);

export type PathMatchType = typeof PathMatchType.Type;

export const HeaderMatchType = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        exact: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      }).annotate({ title: "exact" }),
      Struct({
        prefix: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      }).annotate({ title: "prefix" }),
      Struct({
        contains: Schema_String.check(isMinLength(1), isMaxCodePoints(200)),
      }).annotate({ title: "contains" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "HeaderMatchType" }),
);

export type HeaderMatchType = typeof HeaderMatchType.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateAccessLogSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_6,
      ),
      arn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      resourceId: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(50),
        schemaPattern_8,
      ),
      resourceArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(200),
        schemaPattern_9,
      ),
      serviceNetworkLogType: optionalKey(
        optionalRestJsonMember(ServiceNetworkLogType),
      ),
      destinationArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
    }),
  );

export type CreateAccessLogSubscriptionResponseContent =
  typeof CreateAccessLogSubscriptionResponseContent.Type;

export const GetAccessLogSubscriptionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_6,
      ),
      arn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      resourceId: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(50),
        schemaPattern_8,
      ),
      resourceArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(200),
        schemaPattern_9,
      ),
      destinationArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      serviceNetworkLogType: optionalKey(
        optionalRestJsonMember(ServiceNetworkLogType),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type GetAccessLogSubscriptionResponseContent =
  typeof GetAccessLogSubscriptionResponseContent.Type;

export const AccessLogSubscriptionSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(21),
        isMaxCodePoints(21),
        schemaPattern_6,
      ),
      arn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_7,
      ),
      resourceId: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(50),
        schemaPattern_8,
      ),
      resourceArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(200),
        schemaPattern_9,
      ),
      destinationArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      serviceNetworkLogType: optionalKey(
        optionalRestJsonMember(ServiceNetworkLogType),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    }).annotate({ identifier: "AccessLogSubscriptionSummary" }),
);

export type AccessLogSubscriptionSummary =
  typeof AccessLogSubscriptionSummary.Type;

export const CreateAccessLogSubscriptionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      resourceIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(200),
        schemaPattern_4,
      ),
      destinationArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_5,
      ),
      serviceNetworkLogType: optionalKey(
        optionalRestJsonMember(ServiceNetworkLogType),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateAccessLogSubscriptionRequest =
  typeof CreateAccessLogSubscriptionRequest.Type;

export const CreateServiceNetworkResourceAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      resourceConfigurationIdentifier: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_18,
      ),
      serviceNetworkIdentifier: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(2048),
      ),
      privateDnsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateServiceNetworkResourceAssociationRequest =
  typeof CreateServiceNetworkResourceAssociationRequest.Type;

export const CreateServiceNetworkServiceAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      serviceIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(2048),
        schemaPattern,
      ),
      serviceNetworkIdentifier: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(2048),
        schemaPattern_40,
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateServiceNetworkServiceAssociationRequest =
  typeof CreateServiceNetworkServiceAssociationRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const StartDomainVerificationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      domainName: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type StartDomainVerificationRequest =
  typeof StartDomainVerificationRequest.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(isMaxCodePoints(1224), schemaPattern_59),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ListenerSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_11,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(26),
          isMaxCodePoints(26),
          schemaPattern_12,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(63),
          schemaPattern_10,
        ),
      ),
    ),
    protocol: optionalKey(optionalRestJsonMember(ListenerProtocol)),
    port: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ListenerSummary" }),
);

export type ListenerSummary = typeof ListenerSummary.Type;

export const ResourceConfigurationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_20,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(40),
            schemaPattern_15,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_21,
          ),
        ),
      ),
      resourceGatewayId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_22,
          ),
        ),
      ),
      resourceConfigurationGroupId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_20,
          ),
        ),
      ),
      type: optionalKey(optionalRestJsonMember(ResourceConfigurationType)),
      status: optionalKey(optionalRestJsonMember(ResourceConfigurationStatus)),
      amazonManaged: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      customDomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
        ),
      ),
      domainVerificationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_23,
          ),
        ),
      ),
      groupDomain: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
        ),
      ),
    }).annotate({ identifier: "ResourceConfigurationSummary" }),
);

export type ResourceConfigurationSummary =
  typeof ResourceConfigurationSummary.Type;

export const CreateResourceGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(40),
        schemaPattern_25,
      ),
      vpcIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(50),
            schemaPattern_26,
          ),
        ),
      ),
      subnetIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(5), isMaxCodePoints(200)),
          ),
        ),
      ),
      securityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(5),
              isMaxCodePoints(200),
              schemaPattern_27,
            ),
          ).check(isMinLength(0), isMaxLength(5)),
        ),
      ),
      ipAddressType: optionalKey(
        optionalRestJsonMember(ResourceGatewayIpAddressType),
      ),
      ipv4AddressesPerEni: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(62).annotate({
              expected: "a value less than or equal to 62",
            }),
          ),
        ),
      ),
      resourceConfigDnsResolution: optionalKey(
        optionalRestJsonMember(ResourceConfigDnsResolution),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateResourceGatewayRequest =
  typeof CreateResourceGatewayRequest.Type;

export const UpdateResourceGatewayRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      resourceGatewayIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(2048),
        schemaPattern_17,
      ),
      securityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(5),
              isMaxCodePoints(200),
              schemaPattern_27,
            ),
          ).check(isMinLength(0), isMaxLength(5)),
        ),
      ),
      resourceConfigDnsResolution: optionalKey(
        optionalRestJsonMember(ResourceConfigDnsResolution),
      ),
    }),
);

export type UpdateResourceGatewayRequest =
  typeof UpdateResourceGatewayRequest.Type;

export const CreateResourceGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(40),
            schemaPattern_25,
          ),
        ),
      ),
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_22,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_28,
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(ResourceGatewayStatus)),
      vpcIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(50),
            schemaPattern_26,
          ),
        ),
      ),
      subnetIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(5), isMaxCodePoints(200)),
          ),
        ),
      ),
      securityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(5),
              isMaxCodePoints(200),
              schemaPattern_27,
            ),
          ),
        ),
      ),
      ipAddressType: optionalKey(
        optionalRestJsonMember(ResourceGatewayIpAddressType),
      ),
      ipv4AddressesPerEni: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(62).annotate({
              expected: "a value less than or equal to 62",
            }),
          ),
        ),
      ),
      resourceConfigDnsResolution: optionalKey(
        optionalRestJsonMember(ResourceConfigDnsResolution),
      ),
    }),
  );

export type CreateResourceGatewayResponseContent =
  typeof CreateResourceGatewayResponseContent.Type;

export const DeleteResourceGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_22,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_28,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(40),
            schemaPattern_25,
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(ResourceGatewayStatus)),
    }),
  );

export type DeleteResourceGatewayResponseContent =
  typeof DeleteResourceGatewayResponseContent.Type;

export const GetResourceGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(40),
            schemaPattern_25,
          ),
        ),
      ),
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_22,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_28,
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(ResourceGatewayStatus)),
      vpcId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(50),
            schemaPattern_26,
          ),
        ),
      ),
      subnetIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(5), isMaxCodePoints(200)),
          ),
        ),
      ),
      serviceManaged: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      managedBy: optionalKey(optionalRestJsonMember(Schema_String)),
      securityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(5),
              isMaxCodePoints(200),
              schemaPattern_27,
            ),
          ),
        ),
      ),
      ipAddressType: optionalKey(
        optionalRestJsonMember(ResourceGatewayIpAddressType),
      ),
      ipv4AddressesPerEni: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(62).annotate({
              expected: "a value less than or equal to 62",
            }),
          ),
        ),
      ),
      resourceConfigDnsResolution: optionalKey(
        optionalRestJsonMember(ResourceConfigDnsResolution),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetResourceGatewayResponseContent =
  typeof GetResourceGatewayResponseContent.Type;

export const ResourceGatewaySummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(40),
          schemaPattern_25,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(21),
          isMaxCodePoints(21),
          schemaPattern_22,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_28,
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(ResourceGatewayStatus)),
    vpcIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(50),
          schemaPattern_26,
        ),
      ),
    ),
    subnetIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinCodePoints(5), isMaxCodePoints(200)),
        ),
      ),
    ),
    securityGroupIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(200),
            schemaPattern_27,
          ),
        ),
      ),
    ),
    ipAddressType: optionalKey(
      optionalRestJsonMember(ResourceGatewayIpAddressType),
    ),
    ipv4AddressesPerEni: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(62).annotate({
            expected: "a value less than or equal to 62",
          }),
        ),
      ),
    ),
    resourceConfigDnsResolution: optionalKey(
      optionalRestJsonMember(ResourceConfigDnsResolution),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "ResourceGatewaySummary" }),
);

export type ResourceGatewaySummary = typeof ResourceGatewaySummary.Type;

export const CreateServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(40),
      schemaPattern_32,
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    customDomainName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      ),
    ),
    certificateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_33),
      ),
    ),
    authType: optionalKey(optionalRestJsonMember(AuthType)),
    idleTimeoutSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
    ),
    maxRequestDurationSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(1800).annotate({
            expected: "a value less than or equal to 1800",
          }),
        ),
      ),
    ),
  }),
);

export type CreateServiceRequest = typeof CreateServiceRequest.Type;

export const UpdateServiceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    certificateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_33),
      ),
    ),
    authType: optionalKey(optionalRestJsonMember(AuthType)),
    idleTimeoutSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
    ),
    maxRequestDurationSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(1800).annotate({
            expected: "a value less than or equal to 1800",
          }),
        ),
      ),
    ),
  }),
);

export type UpdateServiceRequest = typeof UpdateServiceRequest.Type;

export const UpdateServiceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_14,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(40),
            schemaPattern_32,
          ),
        ),
      ),
      customDomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
        ),
      ),
      certificateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(2048), schemaPattern_33),
        ),
      ),
      authType: optionalKey(optionalRestJsonMember(AuthType)),
      idleTimeoutSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            isLessThanOrEqualTo(600).annotate({
              expected: "a value less than or equal to 600",
            }),
          ),
        ),
      ),
      maxRequestDurationSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            isLessThanOrEqualTo(1800).annotate({
              expected: "a value less than or equal to 1800",
            }),
          ),
        ),
      ),
    }),
);

export type UpdateServiceResponseContent =
  typeof UpdateServiceResponseContent.Type;

export const UpdateServiceNetworkRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      serviceNetworkIdentifier: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(2048),
        schemaPattern_40,
      ),
      authType: AuthType,
    }),
);

export type UpdateServiceNetworkRequest =
  typeof UpdateServiceNetworkRequest.Type;

export const UpdateServiceNetworkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_35,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(63),
            schemaPattern_34,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(2048),
            schemaPattern_36,
          ),
        ),
      ),
      authType: optionalKey(optionalRestJsonMember(AuthType)),
    }),
  );

export type UpdateServiceNetworkResponseContent =
  typeof UpdateServiceNetworkResponseContent.Type;

export const DeleteServiceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_14,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(40),
            schemaPattern_32,
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(ServiceStatus)),
    }),
);

export type DeleteServiceResponseContent =
  typeof DeleteServiceResponseContent.Type;

export const CreateServiceResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_14,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(40),
            schemaPattern_32,
          ),
        ),
      ),
      customDomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
        ),
      ),
      certificateArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMaxCodePoints(2048), schemaPattern_33),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(ServiceStatus)),
      authType: optionalKey(optionalRestJsonMember(AuthType)),
      idleTimeoutSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            isLessThanOrEqualTo(600).annotate({
              expected: "a value less than or equal to 600",
            }),
          ),
        ),
      ),
      maxRequestDurationSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            isLessThanOrEqualTo(1800).annotate({
              expected: "a value less than or equal to 1800",
            }),
          ),
        ),
      ),
      dnsEntry: optionalKey(optionalRestJsonMember(DnsEntry)),
    }),
);

export type CreateServiceResponseContent =
  typeof CreateServiceResponseContent.Type;

export const GetServiceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(21),
          isMaxCodePoints(21),
          schemaPattern_14,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(40),
          schemaPattern_32,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_13,
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    dnsEntry: optionalKey(optionalRestJsonMember(DnsEntry)),
    customDomainName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      ),
    ),
    certificateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMaxCodePoints(2048), schemaPattern_33),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(ServiceStatus)),
    authType: optionalKey(optionalRestJsonMember(AuthType)),
    idleTimeoutSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
    ),
    maxRequestDurationSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(60).annotate({
            expected: "a value greater than or equal to 60",
          }),
          isLessThanOrEqualTo(1800).annotate({
            expected: "a value less than or equal to 1800",
          }),
        ),
      ),
    ),
    failureCode: optionalKey(optionalRestJsonMember(Schema_String)),
    failureMessage: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetServiceResponseContent = typeof GetServiceResponseContent.Type;

export const ServiceSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(21),
          isMaxCodePoints(21),
          schemaPattern_14,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(40),
          schemaPattern_32,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_13,
        ),
      ),
    ),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    dnsEntry: optionalKey(optionalRestJsonMember(DnsEntry)),
    customDomainName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(ServiceStatus)),
  }).annotate({ identifier: "ServiceSummary" }),
);

export type ServiceSummary = typeof ServiceSummary.Type;

export const CreateServiceNetworkRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(63),
        schemaPattern_34,
      ),
      authType: optionalKey(optionalRestJsonMember(AuthType)),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      sharingConfig: optionalKey(optionalRestJsonMember(SharingConfig)),
    }),
);

export type CreateServiceNetworkRequest =
  typeof CreateServiceNetworkRequest.Type;

export const CreateServiceNetworkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_35,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(63),
            schemaPattern_34,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(2048),
            schemaPattern_36,
          ),
        ),
      ),
      sharingConfig: optionalKey(optionalRestJsonMember(SharingConfig)),
      authType: optionalKey(optionalRestJsonMember(AuthType)),
    }),
  );

export type CreateServiceNetworkResponseContent =
  typeof CreateServiceNetworkResponseContent.Type;

export const GetServiceNetworkResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_35,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(63),
            schemaPattern_34,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(2048),
            schemaPattern_36,
          ),
        ),
      ),
      authType: optionalKey(optionalRestJsonMember(AuthType)),
      sharingConfig: optionalKey(optionalRestJsonMember(SharingConfig)),
      numberOfAssociatedVPCs: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      numberOfAssociatedServices: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetServiceNetworkResponseContent =
  typeof GetServiceNetworkResponseContent.Type;

export const CreateServiceNetworkResourceAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_37,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(2048),
            schemaPattern_38,
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(ServiceNetworkResourceAssociationStatus),
      ),
      createdBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(12),
            schemaPattern_39,
          ),
        ),
      ),
      privateDnsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
  );

export type CreateServiceNetworkResourceAssociationResponseContent =
  typeof CreateServiceNetworkResourceAssociationResponseContent.Type;

export const DeleteServiceNetworkResourceAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_37,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(2048),
            schemaPattern_38,
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(ServiceNetworkResourceAssociationStatus),
      ),
    }),
  );

export type DeleteServiceNetworkResourceAssociationResponseContent =
  typeof DeleteServiceNetworkResourceAssociationResponseContent.Type;

export const ServiceNetworkResourceAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_37,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(2048),
            schemaPattern_38,
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(ServiceNetworkResourceAssociationStatus),
      ),
      createdBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(12),
            schemaPattern_39,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      resourceConfigurationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_20,
          ),
        ),
      ),
      resourceConfigurationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_21,
          ),
        ),
      ),
      resourceConfigurationName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(40),
            schemaPattern_15,
          ),
        ),
      ),
      serviceNetworkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(2048)),
        ),
      ),
      serviceNetworkArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(10), isMaxCodePoints(2048)),
        ),
      ),
      serviceNetworkName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
        ),
      ),
      dnsEntry: optionalKey(optionalRestJsonMember(DnsEntry)),
      privateDnsEntry: optionalKey(optionalRestJsonMember(DnsEntry)),
      isManagedAssociation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      failureCode: optionalKey(optionalRestJsonMember(Schema_String)),
      privateDnsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }).annotate({ identifier: "ServiceNetworkResourceAssociationSummary" }),
  );

export type ServiceNetworkResourceAssociationSummary =
  typeof ServiceNetworkResourceAssociationSummary.Type;

export const CreateServiceNetworkServiceAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(17),
            isMaxCodePoints(2048),
            schemaPattern_41,
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(ServiceNetworkServiceAssociationStatus),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_42,
          ),
        ),
      ),
      createdBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(12),
            schemaPattern_39,
          ),
        ),
      ),
      customDomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
        ),
      ),
      dnsEntry: optionalKey(optionalRestJsonMember(DnsEntry)),
    }),
  );

export type CreateServiceNetworkServiceAssociationResponseContent =
  typeof CreateServiceNetworkServiceAssociationResponseContent.Type;

export const DeleteServiceNetworkServiceAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(17),
            isMaxCodePoints(2048),
            schemaPattern_41,
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(ServiceNetworkServiceAssociationStatus),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_42,
          ),
        ),
      ),
    }),
  );

export type DeleteServiceNetworkServiceAssociationResponseContent =
  typeof DeleteServiceNetworkServiceAssociationResponseContent.Type;

export const GetServiceNetworkServiceAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(17),
            isMaxCodePoints(2048),
            schemaPattern_41,
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(ServiceNetworkServiceAssociationStatus),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_42,
          ),
        ),
      ),
      createdBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(12),
            schemaPattern_39,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      serviceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_14,
          ),
        ),
      ),
      serviceName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(40),
            schemaPattern_32,
          ),
        ),
      ),
      serviceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
      serviceNetworkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_35,
          ),
        ),
      ),
      serviceNetworkName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(63),
            schemaPattern_34,
          ),
        ),
      ),
      serviceNetworkArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(2048),
            schemaPattern_36,
          ),
        ),
      ),
      dnsEntry: optionalKey(optionalRestJsonMember(DnsEntry)),
      customDomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
        ),
      ),
      failureMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      failureCode: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetServiceNetworkServiceAssociationResponseContent =
  typeof GetServiceNetworkServiceAssociationResponseContent.Type;

export const ServiceNetworkServiceAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(17),
            isMaxCodePoints(2048),
            schemaPattern_41,
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(ServiceNetworkServiceAssociationStatus),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_42,
          ),
        ),
      ),
      createdBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(12),
            schemaPattern_39,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      serviceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_14,
          ),
        ),
      ),
      serviceName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(40),
            schemaPattern_32,
          ),
        ),
      ),
      serviceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
      serviceNetworkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_35,
          ),
        ),
      ),
      serviceNetworkName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(63),
            schemaPattern_34,
          ),
        ),
      ),
      serviceNetworkArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(2048),
            schemaPattern_36,
          ),
        ),
      ),
      dnsEntry: optionalKey(optionalRestJsonMember(DnsEntry)),
      customDomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
        ),
      ),
    }).annotate({ identifier: "ServiceNetworkServiceAssociationSummary" }),
  );

export type ServiceNetworkServiceAssociationSummary =
  typeof ServiceNetworkServiceAssociationSummary.Type;

export const DeleteServiceNetworkVpcAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_43,
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(ServiceNetworkVpcAssociationStatus),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_44,
          ),
        ),
      ),
    }),
  );

export type DeleteServiceNetworkVpcAssociationResponseContent =
  typeof DeleteServiceNetworkVpcAssociationResponseContent.Type;

export const ListTargetGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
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
    vpcIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(50),
          schemaPattern_26,
        ),
      ),
    ),
    targetGroupType: optionalKey(optionalRestJsonMember(TargetGroupType)),
  }),
);

export type ListTargetGroupsRequest = typeof ListTargetGroupsRequest.Type;

export const DeleteTargetGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_46,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_47,
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(TargetGroupStatus)),
    }),
  );

export type DeleteTargetGroupResponseContent =
  typeof DeleteTargetGroupResponseContent.Type;

export const DeregisterTargetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetGroupIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(2048),
      schemaPattern_56,
    ),
    targets: Schema_Array(Target).check(isMinLength(1), isMaxLength(100)),
  }),
);

export type DeregisterTargetsRequest = typeof DeregisterTargetsRequest.Type;

export const ListTargetsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetGroupIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(2048),
      schemaPattern_56,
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
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    targets: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Target).check(isMinLength(0), isMaxLength(20)),
      ),
    ),
  }),
);

export type ListTargetsRequest = typeof ListTargetsRequest.Type;

export const RegisterTargetsRequest = DeregisterTargetsRequest;

export type RegisterTargetsRequest = typeof RegisterTargetsRequest.Type;

export const DeregisterTargetsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      successful: optionalKey(optionalRestJsonMember(Schema_Array(Target))),
      unsuccessful: optionalKey(
        optionalRestJsonMember(Schema_Array(TargetFailure)),
      ),
    }),
  );

export type DeregisterTargetsResponseContent =
  typeof DeregisterTargetsResponseContent.Type;

export const RegisterTargetsResponseContent = DeregisterTargetsResponseContent;

export type RegisterTargetsResponseContent =
  typeof RegisterTargetsResponseContent.Type;

export const GetAuthPolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      policy: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(102400))),
      ),
      state: optionalKey(optionalRestJsonMember(AuthPolicyState)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
);

export type GetAuthPolicyResponseContent =
  typeof GetAuthPolicyResponseContent.Type;

export const PutAuthPolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      policy: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(102400))),
      ),
      state: optionalKey(optionalRestJsonMember(AuthPolicyState)),
    }),
);

export type PutAuthPolicyResponseContent =
  typeof PutAuthPolicyResponseContent.Type;

export const GetServiceNetworkResourceAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_37,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(2048),
            schemaPattern_38,
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(ServiceNetworkResourceAssociationStatus),
      ),
      createdBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(12),
            schemaPattern_39,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      resourceConfigurationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_20,
          ),
        ),
      ),
      resourceConfigurationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_21,
          ),
        ),
      ),
      resourceConfigurationName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(40),
            schemaPattern_15,
          ),
        ),
      ),
      serviceNetworkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(2048)),
        ),
      ),
      serviceNetworkArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(2048)),
        ),
      ),
      serviceNetworkName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(100)),
        ),
      ),
      failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
      failureCode: optionalKey(optionalRestJsonMember(Schema_String)),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      privateDnsEntry: optionalKey(optionalRestJsonMember(DnsEntry)),
      privateDnsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      dnsEntry: optionalKey(optionalRestJsonMember(DnsEntry)),
      isManagedAssociation: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      domainVerificationStatus: optionalKey(
        optionalRestJsonMember(VerificationStatus),
      ),
    }),
  );

export type GetServiceNetworkResourceAssociationResponseContent =
  typeof GetServiceNetworkResourceAssociationResponseContent.Type;

export const GetDomainVerificationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(20),
        schemaPattern_23,
      ),
      arn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_24,
      ),
      domainName: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      status: VerificationStatus,
      txtMethodConfig: optionalKey(optionalRestJsonMember(TxtMethodConfig)),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      lastVerifiedTime: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetDomainVerificationResponseContent =
  typeof GetDomainVerificationResponseContent.Type;

export const StartDomainVerificationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(20),
        schemaPattern_23,
      ),
      arn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_24,
      ),
      domainName: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      status: VerificationStatus,
      txtMethodConfig: optionalKey(optionalRestJsonMember(TxtMethodConfig)),
    }),
  );

export type StartDomainVerificationResponseContent =
  typeof StartDomainVerificationResponseContent.Type;

export const DomainVerificationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(20),
      schemaPattern_23,
    ),
    arn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_24,
    ),
    domainName: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
    status: VerificationStatus,
    txtMethodConfig: optionalKey(optionalRestJsonMember(TxtMethodConfig)),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    lastVerifiedTime: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }).annotate({ identifier: "DomainVerificationSummary" }),
);

export type DomainVerificationSummary = typeof DomainVerificationSummary.Type;

export const ListRulesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(RuleSummary),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListRulesResponseContent = typeof ListRulesResponseContent.Type;

export const ListServiceNetworkVpcEndpointAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(ServiceNetworkEndpointAssociation),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListServiceNetworkVpcEndpointAssociationsResponseContent =
  typeof ListServiceNetworkVpcEndpointAssociationsResponseContent.Type;

export const ListServiceNetworksResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(ServiceNetworkSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListServiceNetworksResponseContent =
  typeof ListServiceNetworksResponseContent.Type;

export const UpdateResourceGatewayResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(40),
            schemaPattern_25,
          ),
        ),
      ),
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_22,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_28,
          ),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(ResourceGatewayStatus)),
      vpcId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(50),
            schemaPattern_26,
          ),
        ),
      ),
      subnetIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinCodePoints(5), isMaxCodePoints(200)),
          ),
        ),
      ),
      securityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(5),
              isMaxCodePoints(200),
              schemaPattern_27,
            ),
          ),
        ),
      ),
      ipAddressType: optionalKey(optionalRestJsonMember(IpAddressType)),
      resourceConfigDnsResolution: optionalKey(
        optionalRestJsonMember(ResourceConfigDnsResolution),
      ),
    }),
  );

export type UpdateResourceGatewayResponseContent =
  typeof UpdateResourceGatewayResponseContent.Type;

export const DnsOptions = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    privateDnsPreference: optionalKey(
      optionalRestJsonMember(PrivateDnsPreference),
    ),
    privateDnsSpecifiedDomains: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ).check(isMinLength(1), isMaxLength(10)),
      ),
    ),
  }).annotate({ identifier: "DnsOptions" }),
);

export type DnsOptions = typeof DnsOptions.Type;

export const TargetGroupSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(20),
          schemaPattern_46,
        ),
      ),
    ),
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_47,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(128),
          schemaPattern_45,
        ),
      ),
    ),
    type: optionalKey(optionalRestJsonMember(TargetGroupType)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    port: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    protocol: optionalKey(optionalRestJsonMember(TargetGroupProtocol)),
    ipAddressType: optionalKey(optionalRestJsonMember(IpAddressType)),
    vpcIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(50),
          schemaPattern_26,
        ),
      ),
    ),
    lastUpdatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    status: optionalKey(optionalRestJsonMember(TargetGroupStatus)),
    serviceArns: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
    ),
    lambdaEventStructureVersion: optionalKey(
      optionalRestJsonMember(LambdaEventStructureVersion),
    ),
  }).annotate({ identifier: "TargetGroupSummary" }),
);

export type TargetGroupSummary = typeof TargetGroupSummary.Type;

export const TargetSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    port: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    status: optionalKey(optionalRestJsonMember(TargetStatus)),
    reasonCode: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TargetSummary" }),
);

export type TargetSummary = typeof TargetSummary.Type;

export const HealthCheckConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    protocol: optionalKey(optionalRestJsonMember(TargetGroupProtocol)),
    protocolVersion: optionalKey(
      optionalRestJsonMember(HealthCheckProtocolVersion),
    ),
    port: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_60,
        ),
      ),
    ),
    healthCheckIntervalSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(300).annotate({
            expected: "a value less than or equal to 300",
          }),
        ),
      ),
    ),
    healthCheckTimeoutSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(120).annotate({
            expected: "a value less than or equal to 120",
          }),
        ),
      ),
    ),
    healthyThresholdCount: optionalKey(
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
    unhealthyThresholdCount: optionalKey(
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
    matcher: optionalKey(optionalRestJsonMember(Matcher)),
  }).annotate({ identifier: "HealthCheckConfig" }),
);

export type HealthCheckConfig = typeof HealthCheckConfig.Type;

export const ForwardAction = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetGroups: Schema_Array(WeightedTargetGroup).check(
      isMinLength(1),
      isMaxLength(10),
    ),
  }).annotate({ identifier: "ForwardAction" }),
);

export type ForwardAction = typeof ForwardAction.Type;

export const DnsResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    domainName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
      ),
    ),
    ipAddressType: optionalKey(
      optionalRestJsonMember(ResourceConfigurationIpAddressType),
    ),
  }).annotate({ identifier: "DnsResource" }),
);

export type DnsResource = typeof DnsResource.Type;

export const PayerResponsibilityEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scope: optionalKey(optionalRestJsonMember(PayerResponsibilityScope)),
    payerResponsibilityType: optionalKey(
      optionalRestJsonMember(PayerResponsibilityPayer),
    ),
  }).annotate({ identifier: "PayerResponsibilityEntry" }),
);

export type PayerResponsibilityEntry = typeof PayerResponsibilityEntry.Type;

export const PathMatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    match: PathMatchType,
    caseSensitive: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "PathMatch" }),
);

export type PathMatch = typeof PathMatch.Type;

export const HeaderMatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(isMinLength(1), isMaxCodePoints(100)),
    match: HeaderMatchType,
    caseSensitive: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "HeaderMatch" }),
);

export type HeaderMatch = typeof HeaderMatch.Type;

export const ListAccessLogSubscriptionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(AccessLogSubscriptionSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListAccessLogSubscriptionsResponseContent =
  typeof ListAccessLogSubscriptionsResponseContent.Type;

export const ListListenersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: Schema_Array(ListenerSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListListenersResponseContent =
  typeof ListListenersResponseContent.Type;

export const ListResourceConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceConfigurationSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListResourceConfigurationsResponseContent =
  typeof ListResourceConfigurationsResponseContent.Type;

export const ListResourceGatewaysResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceGatewaySummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListResourceGatewaysResponseContent =
  typeof ListResourceGatewaysResponseContent.Type;

export const ListServicesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(optionalRestJsonMember(Schema_Array(ServiceSummary))),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListServicesResponseContent =
  typeof ListServicesResponseContent.Type;

export const ListServiceNetworkResourceAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(ServiceNetworkResourceAssociationSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListServiceNetworkResourceAssociationsResponseContent =
  typeof ListServiceNetworkResourceAssociationsResponseContent.Type;

export const ListServiceNetworkServiceAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(ServiceNetworkServiceAssociationSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListServiceNetworkServiceAssociationsResponseContent =
  typeof ListServiceNetworkServiceAssociationsResponseContent.Type;

export const ListDomainVerificationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(DomainVerificationSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListDomainVerificationsResponseContent =
  typeof ListDomainVerificationsResponseContent.Type;

export const CreateServiceNetworkVpcAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      serviceNetworkIdentifier: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(2048),
      ),
      vpcIdentifier: Schema_String.check(
        isMinCodePoints(5),
        isMaxCodePoints(50),
        schemaPattern_26,
      ),
      privateDnsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      securityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(5),
              isMaxCodePoints(200),
              schemaPattern_27,
            ),
          ).check(isMinLength(0), isMaxLength(5)),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      dnsOptions: optionalKey(optionalRestJsonMember(DnsOptions)),
    }),
  );

export type CreateServiceNetworkVpcAssociationRequest =
  typeof CreateServiceNetworkVpcAssociationRequest.Type;

export const CreateServiceNetworkVpcAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_43,
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(ServiceNetworkVpcAssociationStatus),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_44,
          ),
        ),
      ),
      createdBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(12),
            schemaPattern_39,
          ),
        ),
      ),
      securityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(5),
              isMaxCodePoints(200),
              schemaPattern_27,
            ),
          ),
        ),
      ),
      privateDnsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      dnsOptions: optionalKey(optionalRestJsonMember(DnsOptions)),
    }),
  );

export type CreateServiceNetworkVpcAssociationResponseContent =
  typeof CreateServiceNetworkVpcAssociationResponseContent.Type;

export const GetServiceNetworkVpcAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_43,
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(ServiceNetworkVpcAssociationStatus),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_44,
          ),
        ),
      ),
      createdBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(12),
            schemaPattern_39,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      serviceNetworkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_35,
          ),
        ),
      ),
      serviceNetworkName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(63),
            schemaPattern_34,
          ),
        ),
      ),
      serviceNetworkArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(2048),
            schemaPattern_36,
          ),
        ),
      ),
      vpcId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(50),
            schemaPattern_26,
          ),
        ),
      ),
      securityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(5),
              isMaxCodePoints(200),
              schemaPattern_27,
            ),
          ),
        ),
      ),
      privateDnsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      failureMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      failureCode: optionalKey(optionalRestJsonMember(Schema_String)),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      dnsOptions: optionalKey(optionalRestJsonMember(DnsOptions)),
    }),
  );

export type GetServiceNetworkVpcAssociationResponseContent =
  typeof GetServiceNetworkVpcAssociationResponseContent.Type;

export const UpdateServiceNetworkVpcAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceNetworkVpcAssociationIdentifier: Schema_String.check(
        isMinCodePoints(17),
        isMaxCodePoints(2048),
        schemaPattern_55,
      ),
      securityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(5),
              isMaxCodePoints(200),
              schemaPattern_27,
            ),
          ).check(isMinLength(1), isMaxLength(5)),
        ),
      ),
      privateDnsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      dnsOptions: optionalKey(optionalRestJsonMember(DnsOptions)),
    }),
  );

export type UpdateServiceNetworkVpcAssociationRequest =
  typeof UpdateServiceNetworkVpcAssociationRequest.Type;

export const UpdateServiceNetworkVpcAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_43,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_44,
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(ServiceNetworkVpcAssociationStatus),
      ),
      createdBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(12),
            schemaPattern_39,
          ),
        ),
      ),
      securityGroupIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(5),
              isMaxCodePoints(200),
              schemaPattern_27,
            ),
          ),
        ),
      ),
      privateDnsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      dnsOptions: optionalKey(optionalRestJsonMember(DnsOptions)),
    }),
  );

export type UpdateServiceNetworkVpcAssociationResponseContent =
  typeof UpdateServiceNetworkVpcAssociationResponseContent.Type;

export const ServiceNetworkVpcAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_43,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_44,
          ),
        ),
      ),
      status: optionalKey(
        optionalRestJsonMember(ServiceNetworkVpcAssociationStatus),
      ),
      createdBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(12),
            schemaPattern_39,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      serviceNetworkId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_35,
          ),
        ),
      ),
      serviceNetworkName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(63),
            schemaPattern_34,
          ),
        ),
      ),
      serviceNetworkArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(32),
            isMaxCodePoints(2048),
            schemaPattern_36,
          ),
        ),
      ),
      privateDnsEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      dnsOptions: optionalKey(optionalRestJsonMember(DnsOptions)),
      vpcId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(5),
            isMaxCodePoints(50),
            schemaPattern_26,
          ),
        ),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "ServiceNetworkVpcAssociationSummary" }),
  );

export type ServiceNetworkVpcAssociationSummary =
  typeof ServiceNetworkVpcAssociationSummary.Type;

export const ListTargetGroupsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      items: optionalKey(
        optionalRestJsonMember(Schema_Array(TargetGroupSummary)),
      ),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListTargetGroupsResponseContent =
  typeof ListTargetGroupsResponseContent.Type;

export const ListTargetsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    items: Schema_Array(TargetSummary),
    nextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }),
);

export type ListTargetsResponseContent = typeof ListTargetsResponseContent.Type;

export const UpdateTargetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetGroupIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(2048),
      schemaPattern_56,
    ),
    healthCheck: HealthCheckConfig,
  }),
);

export type UpdateTargetGroupRequest = typeof UpdateTargetGroupRequest.Type;

export const TargetGroupConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    port: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    protocol: optionalKey(optionalRestJsonMember(TargetGroupProtocol)),
    protocolVersion: optionalKey(
      optionalRestJsonMember(TargetGroupProtocolVersion),
    ),
    ipAddressType: optionalKey(optionalRestJsonMember(IpAddressType)),
    vpcIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(50),
          schemaPattern_26,
        ),
      ),
    ),
    healthCheck: optionalKey(optionalRestJsonMember(HealthCheckConfig)),
    lambdaEventStructureVersion: optionalKey(
      optionalRestJsonMember(LambdaEventStructureVersion),
    ),
  }).annotate({ identifier: "TargetGroupConfig" }),
);

export type TargetGroupConfig = typeof TargetGroupConfig.Type;

export const RuleAction = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        forward: ForwardAction,
      }).annotate({ title: "forward" }),
      Struct({
        fixedResponse: FixedResponseAction,
      }).annotate({ title: "fixedResponse" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RuleAction" }),
);

export type RuleAction = typeof RuleAction.Type;

export const ResourceConfigurationDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Union(
      [
        Struct({
          dnsResource: DnsResource,
        }).annotate({ title: "dnsResource" }),
        Struct({
          ipResource: IpResource,
        }).annotate({ title: "ipResource" }),
        Struct({
          arnResource: ArnResource,
        }).annotate({ title: "arnResource" }),
        Struct({
          cidrResource: CidrResource,
        }).annotate({ title: "cidrResource" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "ResourceConfigurationDefinition" }),
);

export type ResourceConfigurationDefinition =
  typeof ResourceConfigurationDefinition.Type;

export const ResourceEndpointAssociationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_50,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(2048),
            schemaPattern_51,
          ),
        ),
      ),
      resourceConfigurationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_20,
          ),
        ),
      ),
      resourceConfigurationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_21,
          ),
        ),
      ),
      resourceConfigurationName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(40),
            schemaPattern_15,
          ),
        ),
      ),
      vpcEndpointId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_52,
          ),
        ),
      ),
      vpcEndpointOwner: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(12),
            isMaxCodePoints(12),
            schemaPattern_58,
          ),
        ),
      ),
      createdBy: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(12),
            schemaPattern_39,
          ),
        ),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      payerResponsibility: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PayerResponsibilityEntry).check(
            isMinLength(1),
            isMaxLength(10),
          ),
        ),
      ),
    }).annotate({ identifier: "ResourceEndpointAssociationSummary" }),
  );

export type ResourceEndpointAssociationSummary =
  typeof ResourceEndpointAssociationSummary.Type;

export const HttpMatch = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    method: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(16))),
    ),
    pathMatch: optionalKey(optionalRestJsonMember(PathMatch)),
    headerMatches: optionalKey(
      optionalRestJsonMember(
        Schema_Array(HeaderMatch).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "HttpMatch" }),
);

export type HttpMatch = typeof HttpMatch.Type;

export const ListServiceNetworkVpcAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(ServiceNetworkVpcAssociationSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListServiceNetworkVpcAssociationsResponseContent =
  typeof ListServiceNetworkVpcAssociationsResponseContent.Type;

export const CreateTargetGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(128),
      schemaPattern_45,
    ),
    type: TargetGroupType,
    config: optionalKey(optionalRestJsonMember(TargetGroupConfig)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateTargetGroupRequest = typeof CreateTargetGroupRequest.Type;

export const CreateTargetGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_46,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_47,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(128),
            schemaPattern_45,
          ),
        ),
      ),
      type: optionalKey(optionalRestJsonMember(TargetGroupType)),
      config: optionalKey(optionalRestJsonMember(TargetGroupConfig)),
      status: optionalKey(optionalRestJsonMember(TargetGroupStatus)),
    }),
  );

export type CreateTargetGroupResponseContent =
  typeof CreateTargetGroupResponseContent.Type;

export const GetTargetGroupResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_46,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_47,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(128),
            schemaPattern_45,
          ),
        ),
      ),
      type: optionalKey(optionalRestJsonMember(TargetGroupType)),
      config: optionalKey(optionalRestJsonMember(TargetGroupConfig)),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      status: optionalKey(optionalRestJsonMember(TargetGroupStatus)),
      serviceArns: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinCodePoints(20),
              isMaxCodePoints(2048),
              schemaPattern_13,
            ),
          ),
        ),
      ),
      failureMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      failureCode: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetTargetGroupResponseContent =
  typeof GetTargetGroupResponseContent.Type;

export const UpdateTargetGroupResponseContent =
  CreateTargetGroupResponseContent;

export type UpdateTargetGroupResponseContent =
  typeof UpdateTargetGroupResponseContent.Type;

export const CreateListenerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
      schemaPattern_10,
    ),
    protocol: ListenerProtocol,
    port: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    defaultAction: RuleAction,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateListenerRequest = typeof CreateListenerRequest.Type;

export const CreateListenerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_11,
          ),
        ),
      ),
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(26),
            isMaxCodePoints(26),
            schemaPattern_12,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(63),
            schemaPattern_10,
          ),
        ),
      ),
      protocol: optionalKey(optionalRestJsonMember(ListenerProtocol)),
      port: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(65535).annotate({
              expected: "a value less than or equal to 65535",
            }),
          ),
        ),
      ),
      serviceArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
      serviceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_14,
          ),
        ),
      ),
      defaultAction: optionalKey(optionalRestJsonMember(RuleAction)),
    }),
);

export type CreateListenerResponseContent =
  typeof CreateListenerResponseContent.Type;

export const GetListenerResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_11,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(26),
          isMaxCodePoints(26),
          schemaPattern_12,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(63),
          schemaPattern_10,
        ),
      ),
    ),
    protocol: optionalKey(optionalRestJsonMember(ListenerProtocol)),
    port: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    serviceArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_13,
        ),
      ),
    ),
    serviceId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(21),
          isMaxCodePoints(21),
          schemaPattern_14,
        ),
      ),
    ),
    defaultAction: optionalKey(optionalRestJsonMember(RuleAction)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }),
);

export type GetListenerResponseContent = typeof GetListenerResponseContent.Type;

export const UpdateListenerRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    listenerIdentifier: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    defaultAction: RuleAction,
  }),
);

export type UpdateListenerRequest = typeof UpdateListenerRequest.Type;

export const UpdateListenerResponseContent = CreateListenerResponseContent;

export type UpdateListenerResponseContent =
  typeof UpdateListenerResponseContent.Type;

export const CreateResourceConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      name: Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(40),
        schemaPattern_15,
      ),
      type: ResourceConfigurationType,
      portRanges: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(11),
              schemaPattern_16,
            ),
          ),
        ),
      ),
      protocol: optionalKey(optionalRestJsonMember(ProtocolType)),
      resourceGatewayIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(17),
            isMaxCodePoints(2048),
            schemaPattern_17,
          ),
        ),
      ),
      resourceConfigurationGroupIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_18,
          ),
        ),
      ),
      resourceConfigurationDefinition: optionalKey(
        optionalRestJsonMember(ResourceConfigurationDefinition),
      ),
      allowAssociationToShareableServiceNetwork: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      customDomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
        ),
      ),
      groupDomain: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
        ),
      ),
      domainVerificationIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_19,
          ),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateResourceConfigurationRequest =
  typeof CreateResourceConfigurationRequest.Type;

export const CreateResourceConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_20,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(40),
            schemaPattern_15,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_21,
          ),
        ),
      ),
      resourceGatewayId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_22,
          ),
        ),
      ),
      resourceConfigurationGroupId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_20,
          ),
        ),
      ),
      type: optionalKey(optionalRestJsonMember(ResourceConfigurationType)),
      portRanges: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(11),
              schemaPattern_16,
            ),
          ),
        ),
      ),
      protocol: optionalKey(optionalRestJsonMember(ProtocolType)),
      status: optionalKey(optionalRestJsonMember(ResourceConfigurationStatus)),
      resourceConfigurationDefinition: optionalKey(
        optionalRestJsonMember(ResourceConfigurationDefinition),
      ),
      allowAssociationToShareableServiceNetwork: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
      customDomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
        ),
      ),
      domainVerificationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_23,
          ),
        ),
      ),
      groupDomain: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
        ),
      ),
      domainVerificationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_24,
          ),
        ),
      ),
    }),
  );

export type CreateResourceConfigurationResponseContent =
  typeof CreateResourceConfigurationResponseContent.Type;

export const GetResourceConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_20,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(40),
            schemaPattern_15,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_21,
          ),
        ),
      ),
      resourceGatewayId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_22,
          ),
        ),
      ),
      resourceConfigurationGroupId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_20,
          ),
        ),
      ),
      type: optionalKey(optionalRestJsonMember(ResourceConfigurationType)),
      allowAssociationToShareableServiceNetwork: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      portRanges: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(11),
              schemaPattern_16,
            ),
          ),
        ),
      ),
      protocol: optionalKey(optionalRestJsonMember(ProtocolType)),
      customDomainName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
        ),
      ),
      status: optionalKey(optionalRestJsonMember(ResourceConfigurationStatus)),
      resourceConfigurationDefinition: optionalKey(
        optionalRestJsonMember(ResourceConfigurationDefinition),
      ),
      createdAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      amazonManaged: optionalKey(optionalRestJsonMember(Schema_Boolean)),
      failureReason: optionalKey(optionalRestJsonMember(Schema_String)),
      lastUpdatedAt: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      domainVerificationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(20),
            schemaPattern_23,
          ),
        ),
      ),
      domainVerificationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_24,
          ),
        ),
      ),
      domainVerificationStatus: optionalKey(
        optionalRestJsonMember(VerificationStatus),
      ),
      groupDomain: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(3), isMaxCodePoints(255)),
        ),
      ),
    }),
  );

export type GetResourceConfigurationResponseContent =
  typeof GetResourceConfigurationResponseContent.Type;

export const UpdateResourceConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      resourceConfigurationIdentifier: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(2048),
        schemaPattern_18,
      ),
      resourceConfigurationDefinition: optionalKey(
        optionalRestJsonMember(ResourceConfigurationDefinition),
      ),
      allowAssociationToShareableServiceNetwork: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      portRanges: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(11),
              schemaPattern_16,
            ),
          ),
        ),
      ),
    }),
  );

export type UpdateResourceConfigurationRequest =
  typeof UpdateResourceConfigurationRequest.Type;

export const UpdateResourceConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_20,
          ),
        ),
      ),
      name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(40),
            schemaPattern_15,
          ),
        ),
      ),
      arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_21,
          ),
        ),
      ),
      resourceGatewayId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(21),
            isMaxCodePoints(21),
            schemaPattern_22,
          ),
        ),
      ),
      resourceConfigurationGroupId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(22),
            isMaxCodePoints(22),
            schemaPattern_20,
          ),
        ),
      ),
      type: optionalKey(optionalRestJsonMember(ResourceConfigurationType)),
      portRanges: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(11),
              schemaPattern_16,
            ),
          ),
        ),
      ),
      allowAssociationToShareableServiceNetwork: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      protocol: optionalKey(optionalRestJsonMember(ProtocolType)),
      status: optionalKey(optionalRestJsonMember(ResourceConfigurationStatus)),
      resourceConfigurationDefinition: optionalKey(
        optionalRestJsonMember(ResourceConfigurationDefinition),
      ),
    }),
  );

export type UpdateResourceConfigurationResponseContent =
  typeof UpdateResourceConfigurationResponseContent.Type;

export const ListResourceEndpointAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      items: Schema_Array(ResourceEndpointAssociationSummary),
      nextToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
        ),
      ),
    }),
  );

export type ListResourceEndpointAssociationsResponseContent =
  typeof ListResourceEndpointAssociationsResponseContent.Type;

export const RuleMatch = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        httpMatch: HttpMatch,
      }).annotate({ title: "httpMatch" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "RuleMatch" }),
);

export type RuleMatch = typeof RuleMatch.Type;

export const CreateRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    listenerIdentifier: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    name: Schema_String.check(
      isMinCodePoints(3),
      isMaxCodePoints(63),
      schemaPattern_29,
    ),
    match: RuleMatch,
    priority: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      isLessThanOrEqualTo(2000).annotate({
        expected: "a value less than or equal to 2000",
      }),
    ),
    action: RuleAction,
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateRuleRequest = typeof CreateRuleRequest.Type;

export const CreateRuleResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_30,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(22),
          schemaPattern_31,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(63),
          schemaPattern_29,
        ),
      ),
    ),
    match: optionalKey(optionalRestJsonMember(RuleMatch)),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    action: optionalKey(optionalRestJsonMember(RuleAction)),
  }),
);

export type CreateRuleResponseContent = typeof CreateRuleResponseContent.Type;

export const GetRuleResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_30,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(22),
          schemaPattern_31,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(63),
          schemaPattern_29,
        ),
      ),
    ),
    isDefault: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    match: optionalKey(optionalRestJsonMember(RuleMatch)),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    action: optionalKey(optionalRestJsonMember(RuleAction)),
    createdAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    lastUpdatedAt: optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }),
);

export type GetRuleResponseContent = typeof GetRuleResponseContent.Type;

export const UpdateRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    listenerIdentifier: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    ruleIdentifier: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_53,
    ),
    match: optionalKey(optionalRestJsonMember(RuleMatch)),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    action: optionalKey(optionalRestJsonMember(RuleAction)),
  }),
);

export type UpdateRuleRequest = typeof UpdateRuleRequest.Type;

export const UpdateRuleResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_30,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(22),
          schemaPattern_31,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(63),
          schemaPattern_29,
        ),
      ),
    ),
    isDefault: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    match: optionalKey(optionalRestJsonMember(RuleMatch)),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    action: optionalKey(optionalRestJsonMember(RuleAction)),
  }),
);

export type UpdateRuleResponseContent = typeof UpdateRuleResponseContent.Type;

export const RuleUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ruleIdentifier: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_53,
    ),
    match: optionalKey(optionalRestJsonMember(RuleMatch)),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    action: optionalKey(optionalRestJsonMember(RuleAction)),
  }).annotate({ identifier: "RuleUpdate" }),
);

export type RuleUpdate = typeof RuleUpdate.Type;

export const RuleUpdateSuccess = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_30,
        ),
      ),
    ),
    id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(5),
          isMaxCodePoints(22),
          schemaPattern_31,
        ),
      ),
    ),
    name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(3),
          isMaxCodePoints(63),
          schemaPattern_29,
        ),
      ),
    ),
    isDefault: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    match: optionalKey(optionalRestJsonMember(RuleMatch)),
    priority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2000).annotate({
            expected: "a value less than or equal to 2000",
          }),
        ),
      ),
    ),
    action: optionalKey(optionalRestJsonMember(RuleAction)),
  }).annotate({ identifier: "RuleUpdateSuccess" }),
);

export type RuleUpdateSuccess = typeof RuleUpdateSuccess.Type;

export const BatchUpdateRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    serviceIdentifier: Schema_String.check(
      isMinCodePoints(17),
      isMaxCodePoints(2048),
      schemaPattern,
    ),
    listenerIdentifier: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    rules: Schema_Array(RuleUpdate).check(isMinLength(1), isMaxLength(10)),
  }),
);

export type BatchUpdateRuleRequest = typeof BatchUpdateRuleRequest.Type;

export const BatchUpdateRuleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      successful: optionalKey(
        optionalRestJsonMember(Schema_Array(RuleUpdateSuccess)),
      ),
      unsuccessful: optionalKey(
        optionalRestJsonMember(Schema_Array(RuleUpdateFailure)),
      ),
    }),
);

export type BatchUpdateRuleResponseContent =
  typeof BatchUpdateRuleResponseContent.Type;
