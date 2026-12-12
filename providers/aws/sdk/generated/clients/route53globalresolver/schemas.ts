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
  isMaxProperties as Schema_isMaxProperties,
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
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[-.a-z0-9]{1,63}:[-.a-z0-9]{1,63}:[-.a-z0-9]{0,63}:[-.a-z0-9]{0,63}:[^/].{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9-_/' ']+)$", "u"),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-.a-zA-Z0-9]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^\\*?[a-zA-Z0-9!\"#$%&'()*+,./:;<=>?@\\[\\\\\\]^_`{|}~-]+$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((25[0-5]|(2[0-4]|1\\d|[1-9]|)\\d)\\.?\\b){4}$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(?:[A-Fa-f0-9]{0,4}:){2,7}[A-Fa-f0-9]{1,4}$", "u"),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

export const AssociateHostedZoneInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    hostedZoneId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
    ),
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
  }),
);

export type AssociateHostedZoneInput = {
  readonly hostedZoneId: typeof Schema_String.Type;
  readonly resourceArn: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = {
  readonly message: typeof Schema_String.Type;
};

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_String,
  }),
);

export type ConflictException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = {
  readonly message: typeof Schema_String.Type;
  readonly retryAfterSeconds?: typeof Schema_Number.Type;
};

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_String,
      resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: Schema_String,
      serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException = {
  readonly message: typeof Schema_String.Type;
  readonly resourceId?: typeof Schema_String.Type;
  readonly resourceType: typeof Schema_String.Type;
  readonly serviceCode?: typeof Schema_String.Type;
  readonly quotaCode?: typeof Schema_String.Type;
};

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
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

export const DeleteAccessSourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessSourceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
  }),
);

export type DeleteAccessSourceInput = {
  readonly accessSourceId: typeof Schema_String.Type;
};

export const DeleteAccessTokenInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessTokenId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
  }),
);

export type DeleteAccessTokenInput = {
  readonly accessTokenId: typeof Schema_String.Type;
};

export const DeleteDNSViewInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dnsViewId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
  }),
);

export type DeleteDNSViewInput = {
  readonly dnsViewId: typeof Schema_String.Type;
};

export const DeleteFirewallDomainListInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      firewallDomainListId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
    }),
);

export type DeleteFirewallDomainListInput = {
  readonly firewallDomainListId: typeof Schema_String.Type;
};

export const DeleteFirewallRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    firewallRuleId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
  }),
);

export type DeleteFirewallRuleInput = {
  readonly firewallRuleId: typeof Schema_String.Type;
};

export const DeleteGlobalResolverInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    globalResolverId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
  }),
);

export type DeleteGlobalResolverInput = {
  readonly globalResolverId: typeof Schema_String.Type;
};

export const DisableDNSViewInput = DeleteDNSViewInput;

export type DisableDNSViewInput = {
  readonly dnsViewId: typeof Schema_String.Type;
};

export const DisassociateHostedZoneInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      hostedZoneId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32),
      ),
      resourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
);

export type DisassociateHostedZoneInput = {
  readonly hostedZoneId: typeof Schema_String.Type;
  readonly resourceArn: typeof Schema_String.Type;
};

export const EnableDNSViewInput = DeleteDNSViewInput;

export type EnableDNSViewInput = {
  readonly dnsViewId: typeof Schema_String.Type;
};

export const GetAccessSourceInput = DeleteAccessSourceInput;

export type GetAccessSourceInput = {
  readonly accessSourceId: typeof Schema_String.Type;
};

export const GetAccessTokenInput = DeleteAccessTokenInput;

export type GetAccessTokenInput = {
  readonly accessTokenId: typeof Schema_String.Type;
};

export const GetDNSViewInput = DeleteDNSViewInput;

export type GetDNSViewInput = {
  readonly dnsViewId: typeof Schema_String.Type;
};

export const GetFirewallDomainListInput = DeleteFirewallDomainListInput;

export type GetFirewallDomainListInput = {
  readonly firewallDomainListId: typeof Schema_String.Type;
};

export const GetFirewallRuleInput = DeleteFirewallRuleInput;

export type GetFirewallRuleInput = {
  readonly firewallRuleId: typeof Schema_String.Type;
};

export const GetGlobalResolverInput = DeleteGlobalResolverInput;

export type GetGlobalResolverInput = {
  readonly globalResolverId: typeof Schema_String.Type;
};

export const GetHostedZoneAssociationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      hostedZoneAssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
    }),
);

export type GetHostedZoneAssociationInput = {
  readonly hostedZoneAssociationId: typeof Schema_String.Type;
};

export const GetManagedFirewallDomainListInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      managedFirewallDomainListId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
    }),
  );

export type GetManagedFirewallDomainListInput = {
  readonly managedFirewallDomainListId: typeof Schema_String.Type;
};

export const GetManagedFirewallDomainListResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      managedListType: Schema_String,
    }),
  );

export type GetManagedFirewallDomainListResponseContent = {
  readonly description?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly managedListType: typeof Schema_String.Type;
};

export const ImportFirewallDomainsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domainFileUrl: Schema_String,
    firewallDomainListId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    operation: Schema_String,
  }),
);

export type ImportFirewallDomainsInput = {
  readonly domainFileUrl: typeof Schema_String.Type;
  readonly firewallDomainListId: typeof Schema_String.Type;
  readonly operation: typeof Schema_String.Type;
};

export const ListDNSViewsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    globalResolverId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
  }),
);

export type ListDNSViewsInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly globalResolverId: typeof Schema_String.Type;
};

export const ListFirewallDomainListsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      globalResolverId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type ListFirewallDomainListsInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly globalResolverId?: typeof Schema_String.Type;
};

export const ListFirewallDomainsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    firewallDomainListId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
  }),
);

export type ListFirewallDomainsInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly firewallDomainListId: typeof Schema_String.Type;
};

export const ListFirewallDomainsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      domains: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    }),
  );

export type ListFirewallDomainsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly domains: ReadonlyArray<typeof Schema_String.Type>;
};

export const ListGlobalResolversInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListGlobalResolversInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListHostedZoneAssociationsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type ListHostedZoneAssociationsInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly resourceArn?: typeof Schema_String.Type;
};

export const ListManagedFirewallDomainListsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      managedFirewallDomainListType: Schema_String,
    }),
  );

export type ListManagedFirewallDomainListsInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly managedFirewallDomainListType: typeof Schema_String.Type;
};

export const ListSharedDNSViewsInput = ListGlobalResolversInput;

export type ListSharedDNSViewsInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
};

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ),
  }),
);

export type UntagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateAccessTokenInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessTokenId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(32),
      schemaPattern_2,
    ),
  }),
);

export type UpdateAccessTokenInput = {
  readonly accessTokenId: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const UpdateAccessTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32),
        schemaPattern_2,
      ),
    }),
  );

export type UpdateAccessTokenResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
};

export const UpdateFirewallDomainsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domains: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
    ),
    firewallDomainListId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    operation: Schema_String,
  }),
);

export type UpdateFirewallDomainsInput = {
  readonly domains: ReadonlyArray<typeof Schema_String.Type>;
  readonly firewallDomainListId: typeof Schema_String.Type;
  readonly operation: typeof Schema_String.Type;
};

export const UpdateHostedZoneAssociationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      hostedZoneAssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type UpdateHostedZoneAssociationInput = {
  readonly hostedZoneAssociationId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
};

export const HostedZoneAssociationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "HostedZoneAssociationStatus" }),
);

export type HostedZoneAssociationStatus = typeof Schema_String.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof Schema_String.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = {
  readonly name: typeof Schema_String.Type;
  readonly message: typeof Schema_String.Type;
};

export const BatchDeleteFirewallRuleInputItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      firewallRuleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
    }).annotate({ identifier: "BatchDeleteFirewallRuleInputItem" }),
  );

export type BatchDeleteFirewallRuleInputItem = {
  readonly firewallRuleId: typeof Schema_String.Type;
};

export const IpAddressType: Schema_Codec<IpAddressType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "IpAddressType" }),
  );

export type IpAddressType = typeof Schema_String.Type;

export const DnsProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DnsProtocol" }),
);

export type DnsProtocol = typeof Schema_String.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_7),
  ).check(
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
    ).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const CRResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CRResourceStatus" }),
);

export type CRResourceStatus = typeof Schema_String.Type;

export const TokenStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TokenStatus" }),
);

export type TokenStatus = typeof Schema_String.Type;

export const DnsSecValidationType: Schema_Codec<DnsSecValidationType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DnsSecValidationType" }),
  );

export type DnsSecValidationType = typeof Schema_String.Type;

export const EdnsClientSubnetType: Schema_Codec<EdnsClientSubnetType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "EdnsClientSubnetType" }),
  );

export type EdnsClientSubnetType = typeof Schema_String.Type;

export const FirewallRulesFailOpenType: Schema_Codec<FirewallRulesFailOpenType> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "FirewallRulesFailOpenType" }),
  );

export type FirewallRulesFailOpenType = typeof Schema_String.Type;

export const ProfileResourceStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProfileResourceStatus" }),
);

export type ProfileResourceStatus = typeof Schema_String.Type;

export const FirewallRuleAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FirewallRuleAction" }),
);

export type FirewallRuleAction = typeof Schema_String.Type;

export const BlockOverrideDnsQueryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BlockOverrideDnsQueryType" }),
);

export type BlockOverrideDnsQueryType = typeof Schema_String.Type;

export const FirewallBlockResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FirewallBlockResponse" }),
);

export type FirewallBlockResponse = typeof Schema_String.Type;

export const ConfidenceThreshold = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfidenceThreshold" }),
);

export type ConfidenceThreshold = typeof Schema_String.Type;

export const DnsAdvancedProtection = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DnsAdvancedProtection" }),
);

export type DnsAdvancedProtection = typeof Schema_String.Type;

export const GlobalResolverIpAddressType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "GlobalResolverIpAddressType" }),
);

export type GlobalResolverIpAddressType = typeof Schema_String.Type;

export const Filters = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Schema_String)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Filters",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Filters = Readonly<
  Record<typeof Schema_String.Type, ReadonlyArray<typeof Schema_String.Type>>
>;

export const ManagedFirewallDomainListsItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      managedListType: Schema_String,
    }).annotate({ identifier: "ManagedFirewallDomainListsItem" }),
);

export type ManagedFirewallDomainListsItem = {
  readonly description?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly managedListType: typeof Schema_String.Type;
};

export const AssociateHostedZoneResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      resourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      hostedZoneId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32),
      ),
      hostedZoneName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      status: HostedZoneAssociationStatus,
    }),
  );

export type AssociateHostedZoneResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly resourceArn: typeof Schema_String.Type;
  readonly hostedZoneId: typeof Schema_String.Type;
  readonly hostedZoneName: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: HostedZoneAssociationStatus;
};

export const DisassociateHostedZoneResponseContent =
  AssociateHostedZoneResponseContent;

export type DisassociateHostedZoneResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly resourceArn: typeof Schema_String.Type;
  readonly hostedZoneId: typeof Schema_String.Type;
  readonly hostedZoneName: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: HostedZoneAssociationStatus;
};

export const GetHostedZoneAssociationResponseContent =
  AssociateHostedZoneResponseContent;

export type GetHostedZoneAssociationResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly resourceArn: typeof Schema_String.Type;
  readonly hostedZoneId: typeof Schema_String.Type;
  readonly hostedZoneName: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: HostedZoneAssociationStatus;
};

export const UpdateHostedZoneAssociationResponseContent =
  AssociateHostedZoneResponseContent;

export type UpdateHostedZoneAssociationResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly resourceArn: typeof Schema_String.Type;
  readonly hostedZoneId: typeof Schema_String.Type;
  readonly hostedZoneName: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: HostedZoneAssociationStatus;
};

export const HostedZoneAssociationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      resourceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      hostedZoneId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32),
      ),
      hostedZoneName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      status: HostedZoneAssociationStatus,
    }).annotate({ identifier: "HostedZoneAssociationSummary" }),
);

export type HostedZoneAssociationSummary = {
  readonly id: typeof Schema_String.Type;
  readonly resourceArn: typeof Schema_String.Type;
  readonly hostedZoneId: typeof Schema_String.Type;
  readonly hostedZoneName: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: HostedZoneAssociationStatus;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = {
  readonly message: typeof Schema_String.Type;
  readonly reason: ValidationExceptionReason;
  readonly fieldList?: ReadonlyArray<ValidationExceptionField>;
};

export const BatchDeleteFirewallRuleInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      firewallRules: Schema_Array(BatchDeleteFirewallRuleInputItem),
    }),
);

export type BatchDeleteFirewallRuleInput = {
  readonly firewallRules: ReadonlyArray<BatchDeleteFirewallRuleInputItem>;
};

export const UpdateAccessSourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessSourceId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    cidr: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(43)),
      ),
    ),
    ipAddressType: Schema_optionalKey(optionalRestJsonMember(IpAddressType)),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_2,
        ),
      ),
    ),
    protocol: Schema_optionalKey(optionalRestJsonMember(DnsProtocol)),
  }),
);

export type UpdateAccessSourceInput = {
  readonly accessSourceId: typeof Schema_String.Type;
  readonly cidr?: typeof Schema_String.Type;
  readonly ipAddressType?: IpAddressType;
  readonly name?: typeof Schema_String.Type;
  readonly protocol?: DnsProtocol;
};

export const CreateAccessSourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cidr: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(43),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    ipAddressType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<IpAddressType> => IpAddressType,
        ).annotate({ default: "IPV4" }),
      ),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_2,
        ),
      ),
    ),
    dnsViewId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    protocol: DnsProtocol,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateAccessSourceInput = {
  readonly cidr: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly ipAddressType?: IpAddressType;
  readonly name?: typeof Schema_String.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly protocol: DnsProtocol;
  readonly tags?: Tags;
};

export const CreateAccessTokenInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    dnsViewId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    expiresAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_2,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateAccessTokenInput = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly expiresAt?: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const CreateDNSViewInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    globalResolverId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    dnssecValidation: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<DnsSecValidationType> => DnsSecValidationType,
        ).annotate({ default: "DISABLED" }),
      ),
    ),
    ednsClientSubnet: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<EdnsClientSubnetType> => EdnsClientSubnetType,
        ).annotate({ default: "DISABLED" }),
      ),
    ),
    firewallRulesFailOpen: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_suspend(
          (): Schema_Codec<FirewallRulesFailOpenType> =>
            FirewallRulesFailOpenType,
        ).annotate({ default: "DISABLED" }),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateDNSViewInput = {
  readonly globalResolverId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly dnssecValidation?: DnsSecValidationType;
  readonly ednsClientSubnet?: EdnsClientSubnetType;
  readonly firewallRulesFailOpen?: FirewallRulesFailOpenType;
  readonly description?: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const CreateFirewallDomainListInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      globalResolverId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreateFirewallDomainListInput = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly globalResolverId: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly tags?: Tags;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly tags?: Tags;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    tags: Tags,
  }),
);

export type TagResourceRequest = {
  readonly resourceArn: typeof Schema_String.Type;
  readonly tags: Tags;
};

export const CreateAccessSourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      cidr: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(43),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      ipAddressType: IpAddressType,
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
            schemaPattern_2,
          ),
        ),
      ),
      dnsViewId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      protocol: DnsProtocol,
      status: CRResourceStatus,
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateAccessSourceResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly cidr: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly ipAddressType: IpAddressType;
  readonly name?: typeof Schema_String.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly protocol: DnsProtocol;
  readonly status: CRResourceStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const CreateFirewallDomainListResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      globalResolverId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      domainCount: Schema_Number.check(Schema_isFinite()),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      status: CRResourceStatus,
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateFirewallDomainListResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly globalResolverId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly domainCount: typeof Schema_Number.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: CRResourceStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const DeleteAccessSourceResponseContent =
  CreateAccessSourceResponseContent;

export type DeleteAccessSourceResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly cidr: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly ipAddressType: IpAddressType;
  readonly name?: typeof Schema_String.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly protocol: DnsProtocol;
  readonly status: CRResourceStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const DeleteFirewallDomainListResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      status: CRResourceStatus,
    }),
  );

export type DeleteFirewallDomainListResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: CRResourceStatus;
};

export const GetAccessSourceResponseContent = CreateAccessSourceResponseContent;

export type GetAccessSourceResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly cidr: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly ipAddressType: IpAddressType;
  readonly name?: typeof Schema_String.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly protocol: DnsProtocol;
  readonly status: CRResourceStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const GetFirewallDomainListResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      globalResolverId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      domainCount: Schema_Number.check(Schema_isFinite()),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      status: CRResourceStatus,
      statusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type GetFirewallDomainListResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly globalResolverId: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly domainCount: typeof Schema_Number.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: CRResourceStatus;
  readonly statusMessage?: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
};

export const ImportFirewallDomainsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      status: CRResourceStatus,
    }),
  );

export type ImportFirewallDomainsResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: CRResourceStatus;
};

export const UpdateAccessSourceResponseContent =
  CreateAccessSourceResponseContent;

export type UpdateAccessSourceResponseContent = {
  readonly arn: typeof Schema_String.Type;
  readonly cidr: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly ipAddressType: IpAddressType;
  readonly name?: typeof Schema_String.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly protocol: DnsProtocol;
  readonly status: CRResourceStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateFirewallDomainsResponseContent =
  ImportFirewallDomainsResponseContent;

export type UpdateFirewallDomainsResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: CRResourceStatus;
};

export const AccessSourcesItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    cidr: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(43),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    ipAddressType: IpAddressType,
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_2,
        ),
      ),
    ),
    dnsViewId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    protocol: DnsProtocol,
    status: CRResourceStatus,
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "AccessSourcesItem" }),
);

export type AccessSourcesItem = {
  readonly arn: typeof Schema_String.Type;
  readonly cidr: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly ipAddressType: IpAddressType;
  readonly name?: typeof Schema_String.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly protocol: DnsProtocol;
  readonly status: CRResourceStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const FirewallDomainListsItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    globalResolverId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    status: CRResourceStatus,
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "FirewallDomainListsItem" }),
);

export type FirewallDomainListsItem = {
  readonly arn: typeof Schema_String.Type;
  readonly globalResolverId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly status: CRResourceStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const BatchDeleteFirewallRuleResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(CRResourceStatus)),
    }).annotate({ identifier: "BatchDeleteFirewallRuleResult" }),
);

export type BatchDeleteFirewallRuleResult = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly status?: CRResourceStatus;
};

export const CreateAccessTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      dnsViewId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      expiresAt: Schema_String.annotate({ format: "date-time" }),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
            schemaPattern_2,
          ),
        ),
      ),
      status: TokenStatus,
      value: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(100),
      ),
    }),
  );

export type CreateAccessTokenResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly expiresAt: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly status: TokenStatus;
  readonly value: typeof Schema_String.Type;
};

export const DeleteAccessTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      status: TokenStatus,
      deletedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type DeleteAccessTokenResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly status: TokenStatus;
  readonly deletedAt: typeof Schema_String.Type;
};

export const GetAccessTokenResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      dnsViewId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      expiresAt: Schema_String.annotate({ format: "date-time" }),
      globalResolverId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
            schemaPattern_2,
          ),
        ),
      ),
      status: TokenStatus,
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      value: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(100),
      ),
    }),
);

export type GetAccessTokenResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly expiresAt: typeof Schema_String.Type;
  readonly globalResolverId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly status: TokenStatus;
  readonly updatedAt: typeof Schema_String.Type;
  readonly value: typeof Schema_String.Type;
};

export const AccessTokenItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    dnsViewId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    expiresAt: Schema_String.annotate({ format: "date-time" }),
    globalResolverId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_2,
        ),
      ),
    ),
    status: TokenStatus,
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "AccessTokenItem" }),
);

export type AccessTokenItem = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly expiresAt: typeof Schema_String.Type;
  readonly globalResolverId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly status: TokenStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateDNSViewInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dnsViewId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    dnssecValidation: Schema_optionalKey(
      optionalRestJsonMember(DnsSecValidationType),
    ),
    ednsClientSubnet: Schema_optionalKey(
      optionalRestJsonMember(EdnsClientSubnetType),
    ),
    firewallRulesFailOpen: Schema_optionalKey(
      optionalRestJsonMember(FirewallRulesFailOpenType),
    ),
  }),
);

export type UpdateDNSViewInput = {
  readonly dnsViewId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dnssecValidation?: DnsSecValidationType;
  readonly ednsClientSubnet?: EdnsClientSubnetType;
  readonly firewallRulesFailOpen?: FirewallRulesFailOpenType;
};

export const CreateDNSViewResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      dnssecValidation: DnsSecValidationType,
      ednsClientSubnet: EdnsClientSubnetType,
      firewallRulesFailOpen: FirewallRulesFailOpenType,
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      globalResolverId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      status: ProfileResourceStatus,
    }),
);

export type CreateDNSViewResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly dnssecValidation: DnsSecValidationType;
  readonly ednsClientSubnet: EdnsClientSubnetType;
  readonly firewallRulesFailOpen: FirewallRulesFailOpenType;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly globalResolverId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: ProfileResourceStatus;
};

export const DeleteDNSViewResponseContent = CreateDNSViewResponseContent;

export type DeleteDNSViewResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly dnssecValidation: DnsSecValidationType;
  readonly ednsClientSubnet: EdnsClientSubnetType;
  readonly firewallRulesFailOpen: FirewallRulesFailOpenType;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly globalResolverId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: ProfileResourceStatus;
};

export const DisableDNSViewResponseContent = CreateDNSViewResponseContent;

export type DisableDNSViewResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly dnssecValidation: DnsSecValidationType;
  readonly ednsClientSubnet: EdnsClientSubnetType;
  readonly firewallRulesFailOpen: FirewallRulesFailOpenType;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly globalResolverId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: ProfileResourceStatus;
};

export const EnableDNSViewResponseContent = CreateDNSViewResponseContent;

export type EnableDNSViewResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly dnssecValidation: DnsSecValidationType;
  readonly ednsClientSubnet: EdnsClientSubnetType;
  readonly firewallRulesFailOpen: FirewallRulesFailOpenType;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly globalResolverId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: ProfileResourceStatus;
};

export const GetDNSViewResponseContent = CreateDNSViewResponseContent;

export type GetDNSViewResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly dnssecValidation: DnsSecValidationType;
  readonly ednsClientSubnet: EdnsClientSubnetType;
  readonly firewallRulesFailOpen: FirewallRulesFailOpenType;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly globalResolverId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: ProfileResourceStatus;
};

export const UpdateDNSViewResponseContent = CreateDNSViewResponseContent;

export type UpdateDNSViewResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clientToken?: typeof Schema_String.Type;
  readonly dnssecValidation: DnsSecValidationType;
  readonly ednsClientSubnet: EdnsClientSubnetType;
  readonly firewallRulesFailOpen: FirewallRulesFailOpenType;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly globalResolverId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: ProfileResourceStatus;
};

export const DNSViewSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    dnssecValidation: DnsSecValidationType,
    ednsClientSubnet: EdnsClientSubnetType,
    firewallRulesFailOpen: FirewallRulesFailOpenType,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    globalResolverId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    status: ProfileResourceStatus,
  }).annotate({ identifier: "DNSViewSummary" }),
);

export type DNSViewSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clientToken: typeof Schema_String.Type;
  readonly dnssecValidation: DnsSecValidationType;
  readonly ednsClientSubnet: EdnsClientSubnetType;
  readonly firewallRulesFailOpen: FirewallRulesFailOpenType;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly globalResolverId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: ProfileResourceStatus;
};

export const SharedDNSViewSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    dnssecValidation: DnsSecValidationType,
    ednsClientSubnet: EdnsClientSubnetType,
    firewallRulesFailOpen: FirewallRulesFailOpenType,
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    globalResolverId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    status: ProfileResourceStatus,
    ownerAccountId: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(32),
      schemaPattern_8,
    ),
  }).annotate({ identifier: "SharedDNSViewSummary" }),
);

export type SharedDNSViewSummary = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clientToken: typeof Schema_String.Type;
  readonly dnssecValidation: DnsSecValidationType;
  readonly ednsClientSubnet: EdnsClientSubnetType;
  readonly firewallRulesFailOpen: FirewallRulesFailOpenType;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly globalResolverId: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: ProfileResourceStatus;
  readonly ownerAccountId: typeof Schema_String.Type;
};

export const CreateFirewallRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: FirewallRuleAction,
    blockOverrideDnsType: Schema_optionalKey(
      optionalRestJsonMember(BlockOverrideDnsQueryType),
    ),
    blockOverrideDomain: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    blockOverrideTtl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(604800).annotate({
            expected: "a value less than or equal to 604800",
          }),
        ),
      ),
    ),
    blockResponse: Schema_optionalKey(
      optionalRestJsonMember(FirewallBlockResponse),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    confidenceThreshold: Schema_optionalKey(
      optionalRestJsonMember(ConfidenceThreshold),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    dnsAdvancedProtection: Schema_optionalKey(
      optionalRestJsonMember(DnsAdvancedProtection),
    ),
    firewallDomainListId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    dnsViewId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    qType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(16),
        ),
      ),
    ),
  }),
);

export type CreateFirewallRuleInput = {
  readonly action: FirewallRuleAction;
  readonly blockOverrideDnsType?: BlockOverrideDnsQueryType;
  readonly blockOverrideDomain?: typeof Schema_String.Type;
  readonly blockOverrideTtl?: typeof Schema_Number.Type;
  readonly blockResponse?: FirewallBlockResponse;
  readonly clientToken?: typeof Schema_String.Type;
  readonly confidenceThreshold?: ConfidenceThreshold;
  readonly description?: typeof Schema_String.Type;
  readonly dnsAdvancedProtection?: DnsAdvancedProtection;
  readonly firewallDomainListId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly priority?: typeof Schema_Number.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly qType?: typeof Schema_String.Type;
};

export const CreateFirewallRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      action: FirewallRuleAction,
      blockOverrideDnsType: Schema_optionalKey(
        optionalRestJsonMember(BlockOverrideDnsQueryType),
      ),
      blockOverrideDomain: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      blockOverrideTtl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      blockResponse: Schema_optionalKey(
        optionalRestJsonMember(FirewallBlockResponse),
      ),
      confidenceThreshold: Schema_optionalKey(
        optionalRestJsonMember(ConfidenceThreshold),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      dnsAdvancedProtection: Schema_optionalKey(
        optionalRestJsonMember(DnsAdvancedProtection),
      ),
      firewallDomainListId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      priority: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
      dnsViewId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      queryType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(16),
          ),
        ),
      ),
      status: CRResourceStatus,
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateFirewallRuleResponseContent = {
  readonly action: FirewallRuleAction;
  readonly blockOverrideDnsType?: BlockOverrideDnsQueryType;
  readonly blockOverrideDomain?: typeof Schema_String.Type;
  readonly blockOverrideTtl?: typeof Schema_Number.Type;
  readonly blockResponse?: FirewallBlockResponse;
  readonly confidenceThreshold?: ConfidenceThreshold;
  readonly createdAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dnsAdvancedProtection?: DnsAdvancedProtection;
  readonly firewallDomainListId?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly queryType?: typeof Schema_String.Type;
  readonly status: CRResourceStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const DeleteFirewallRuleResponseContent =
  CreateFirewallRuleResponseContent;

export type DeleteFirewallRuleResponseContent = {
  readonly action: FirewallRuleAction;
  readonly blockOverrideDnsType?: BlockOverrideDnsQueryType;
  readonly blockOverrideDomain?: typeof Schema_String.Type;
  readonly blockOverrideTtl?: typeof Schema_Number.Type;
  readonly blockResponse?: FirewallBlockResponse;
  readonly confidenceThreshold?: ConfidenceThreshold;
  readonly createdAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dnsAdvancedProtection?: DnsAdvancedProtection;
  readonly firewallDomainListId?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly queryType?: typeof Schema_String.Type;
  readonly status: CRResourceStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const GetFirewallRuleResponseContent = CreateFirewallRuleResponseContent;

export type GetFirewallRuleResponseContent = {
  readonly action: FirewallRuleAction;
  readonly blockOverrideDnsType?: BlockOverrideDnsQueryType;
  readonly blockOverrideDomain?: typeof Schema_String.Type;
  readonly blockOverrideTtl?: typeof Schema_Number.Type;
  readonly blockResponse?: FirewallBlockResponse;
  readonly confidenceThreshold?: ConfidenceThreshold;
  readonly createdAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dnsAdvancedProtection?: DnsAdvancedProtection;
  readonly firewallDomainListId?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly queryType?: typeof Schema_String.Type;
  readonly status: CRResourceStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const UpdateFirewallRuleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: Schema_optionalKey(optionalRestJsonMember(FirewallRuleAction)),
    blockOverrideDnsType: Schema_optionalKey(
      optionalRestJsonMember(BlockOverrideDnsQueryType),
    ),
    blockOverrideDomain: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    blockOverrideTtl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(604800).annotate({
            expected: "a value less than or equal to 604800",
          }),
        ),
      ),
    ),
    blockResponse: Schema_optionalKey(
      optionalRestJsonMember(FirewallBlockResponse),
    ),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    confidenceThreshold: Schema_optionalKey(
      optionalRestJsonMember(ConfidenceThreshold),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    dnsAdvancedProtection: Schema_optionalKey(
      optionalRestJsonMember(DnsAdvancedProtection),
    ),
    firewallRuleId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
  }),
);

export type UpdateFirewallRuleInput = {
  readonly action?: FirewallRuleAction;
  readonly blockOverrideDnsType?: BlockOverrideDnsQueryType;
  readonly blockOverrideDomain?: typeof Schema_String.Type;
  readonly blockOverrideTtl?: typeof Schema_Number.Type;
  readonly blockResponse?: FirewallBlockResponse;
  readonly clientToken: typeof Schema_String.Type;
  readonly confidenceThreshold?: ConfidenceThreshold;
  readonly description?: typeof Schema_String.Type;
  readonly dnsAdvancedProtection?: DnsAdvancedProtection;
  readonly firewallRuleId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly priority?: typeof Schema_Number.Type;
};

export const UpdateFirewallRuleResponseContent =
  CreateFirewallRuleResponseContent;

export type UpdateFirewallRuleResponseContent = {
  readonly action: FirewallRuleAction;
  readonly blockOverrideDnsType?: BlockOverrideDnsQueryType;
  readonly blockOverrideDomain?: typeof Schema_String.Type;
  readonly blockOverrideTtl?: typeof Schema_Number.Type;
  readonly blockResponse?: FirewallBlockResponse;
  readonly confidenceThreshold?: ConfidenceThreshold;
  readonly createdAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dnsAdvancedProtection?: DnsAdvancedProtection;
  readonly firewallDomainListId?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly queryType?: typeof Schema_String.Type;
  readonly status: CRResourceStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const BatchCreateFirewallRuleInputItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      action: FirewallRuleAction,
      blockOverrideDnsType: Schema_optionalKey(
        optionalRestJsonMember(BlockOverrideDnsQueryType),
      ),
      blockOverrideDomain: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      blockOverrideTtl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      blockResponse: Schema_optionalKey(
        optionalRestJsonMember(FirewallBlockResponse),
      ),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      confidenceThreshold: Schema_optionalKey(
        optionalRestJsonMember(ConfidenceThreshold),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      dnsAdvancedProtection: Schema_optionalKey(
        optionalRestJsonMember(DnsAdvancedProtection),
      ),
      firewallDomainListId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      priority: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      dnsViewId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      qType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(16),
          ),
        ),
      ),
    }).annotate({ identifier: "BatchCreateFirewallRuleInputItem" }),
  );

export type BatchCreateFirewallRuleInputItem = {
  readonly action: FirewallRuleAction;
  readonly blockOverrideDnsType?: BlockOverrideDnsQueryType;
  readonly blockOverrideDomain?: typeof Schema_String.Type;
  readonly blockOverrideTtl?: typeof Schema_Number.Type;
  readonly blockResponse?: FirewallBlockResponse;
  readonly clientToken: typeof Schema_String.Type;
  readonly confidenceThreshold?: ConfidenceThreshold;
  readonly description?: typeof Schema_String.Type;
  readonly dnsAdvancedProtection?: DnsAdvancedProtection;
  readonly firewallDomainListId?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly priority?: typeof Schema_Number.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly qType?: typeof Schema_String.Type;
};

export const BatchUpdateFirewallRuleInputItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      action: Schema_optionalKey(optionalRestJsonMember(FirewallRuleAction)),
      blockOverrideDnsType: Schema_optionalKey(
        optionalRestJsonMember(BlockOverrideDnsQueryType),
      ),
      blockOverrideDomain: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      blockOverrideTtl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      blockResponse: Schema_optionalKey(
        optionalRestJsonMember(FirewallBlockResponse),
      ),
      confidenceThreshold: Schema_optionalKey(
        optionalRestJsonMember(ConfidenceThreshold),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      dnsAdvancedProtection: Schema_optionalKey(
        optionalRestJsonMember(DnsAdvancedProtection),
      ),
      firewallRuleId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      priority: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "BatchUpdateFirewallRuleInputItem" }),
  );

export type BatchUpdateFirewallRuleInputItem = {
  readonly action?: FirewallRuleAction;
  readonly blockOverrideDnsType?: BlockOverrideDnsQueryType;
  readonly blockOverrideDomain?: typeof Schema_String.Type;
  readonly blockOverrideTtl?: typeof Schema_Number.Type;
  readonly blockResponse?: FirewallBlockResponse;
  readonly confidenceThreshold?: ConfidenceThreshold;
  readonly description?: typeof Schema_String.Type;
  readonly dnsAdvancedProtection?: DnsAdvancedProtection;
  readonly firewallRuleId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly priority?: typeof Schema_Number.Type;
};

export const FirewallRulesItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    action: FirewallRuleAction,
    blockOverrideDnsType: Schema_optionalKey(
      optionalRestJsonMember(BlockOverrideDnsQueryType),
    ),
    blockOverrideDomain: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    blockOverrideTtl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(604800).annotate({
            expected: "a value less than or equal to 604800",
          }),
        ),
      ),
    ),
    blockResponse: Schema_optionalKey(
      optionalRestJsonMember(FirewallBlockResponse),
    ),
    confidenceThreshold: Schema_optionalKey(
      optionalRestJsonMember(ConfidenceThreshold),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    dnsAdvancedProtection: Schema_optionalKey(
      optionalRestJsonMember(DnsAdvancedProtection),
    ),
    firewallDomainListId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    priority: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
    dnsViewId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    queryType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(16),
        ),
      ),
    ),
    status: CRResourceStatus,
    updatedAt: Schema_String.annotate({ format: "date-time" }),
  }).annotate({ identifier: "FirewallRulesItem" }),
);

export type FirewallRulesItem = {
  readonly action: FirewallRuleAction;
  readonly blockOverrideDnsType?: BlockOverrideDnsQueryType;
  readonly blockOverrideDomain?: typeof Schema_String.Type;
  readonly blockOverrideTtl?: typeof Schema_Number.Type;
  readonly blockResponse?: FirewallBlockResponse;
  readonly confidenceThreshold?: ConfidenceThreshold;
  readonly createdAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dnsAdvancedProtection?: DnsAdvancedProtection;
  readonly firewallDomainListId?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly priority: typeof Schema_Number.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly queryType?: typeof Schema_String.Type;
  readonly status: CRResourceStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const BatchCreateFirewallRuleResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      action: FirewallRuleAction,
      blockOverrideDnsType: Schema_optionalKey(
        optionalRestJsonMember(BlockOverrideDnsQueryType),
      ),
      blockOverrideDomain: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      blockOverrideTtl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      blockResponse: Schema_optionalKey(
        optionalRestJsonMember(FirewallBlockResponse),
      ),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      confidenceThreshold: Schema_optionalKey(
        optionalRestJsonMember(ConfidenceThreshold),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      dnsAdvancedProtection: Schema_optionalKey(
        optionalRestJsonMember(DnsAdvancedProtection),
      ),
      firewallDomainListId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      managedDomainListName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      priority: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      dnsViewId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      queryType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(16),
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(CRResourceStatus)),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "BatchCreateFirewallRuleResult" }),
);

export type BatchCreateFirewallRuleResult = {
  readonly action: FirewallRuleAction;
  readonly blockOverrideDnsType?: BlockOverrideDnsQueryType;
  readonly blockOverrideDomain?: typeof Schema_String.Type;
  readonly blockOverrideTtl?: typeof Schema_Number.Type;
  readonly blockResponse?: FirewallBlockResponse;
  readonly clientToken: typeof Schema_String.Type;
  readonly confidenceThreshold?: ConfidenceThreshold;
  readonly createdAt?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dnsAdvancedProtection?: DnsAdvancedProtection;
  readonly firewallDomainListId?: typeof Schema_String.Type;
  readonly id?: typeof Schema_String.Type;
  readonly managedDomainListName?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly priority?: typeof Schema_Number.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly queryType?: typeof Schema_String.Type;
  readonly status?: CRResourceStatus;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const BatchUpdateFirewallRuleResult = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      action: Schema_optionalKey(optionalRestJsonMember(FirewallRuleAction)),
      blockOverrideDnsType: Schema_optionalKey(
        optionalRestJsonMember(BlockOverrideDnsQueryType),
      ),
      blockOverrideDomain: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      blockOverrideTtl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      blockResponse: Schema_optionalKey(
        optionalRestJsonMember(FirewallBlockResponse),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      confidenceThreshold: Schema_optionalKey(
        optionalRestJsonMember(ConfidenceThreshold),
      ),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      dnsAdvancedProtection: Schema_optionalKey(
        optionalRestJsonMember(DnsAdvancedProtection),
      ),
      firewallDomainListId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      priority: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      dnsViewId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_3,
          ),
        ),
      ),
      queryType: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(16),
          ),
        ),
      ),
      status: Schema_optionalKey(optionalRestJsonMember(CRResourceStatus)),
      updatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }).annotate({ identifier: "BatchUpdateFirewallRuleResult" }),
);

export type BatchUpdateFirewallRuleResult = {
  readonly action?: FirewallRuleAction;
  readonly blockOverrideDnsType?: BlockOverrideDnsQueryType;
  readonly blockOverrideDomain?: typeof Schema_String.Type;
  readonly blockOverrideTtl?: typeof Schema_Number.Type;
  readonly blockResponse?: FirewallBlockResponse;
  readonly clientToken?: typeof Schema_String.Type;
  readonly confidenceThreshold?: ConfidenceThreshold;
  readonly createdAt?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dnsAdvancedProtection?: DnsAdvancedProtection;
  readonly firewallDomainListId?: typeof Schema_String.Type;
  readonly id: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly priority?: typeof Schema_Number.Type;
  readonly dnsViewId?: typeof Schema_String.Type;
  readonly queryType?: typeof Schema_String.Type;
  readonly status?: CRResourceStatus;
  readonly updatedAt?: typeof Schema_String.Type;
};

export const CreateGlobalResolverInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    ipAddressType: Schema_optionalKey(
      optionalRestJsonMember(GlobalResolverIpAddressType),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    observabilityRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(32),
        ),
      ),
    ),
    regions: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(32),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateGlobalResolverInput = {
  readonly clientToken?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly ipAddressType?: GlobalResolverIpAddressType;
  readonly name: typeof Schema_String.Type;
  readonly observabilityRegion?: typeof Schema_String.Type;
  readonly regions: ReadonlyArray<typeof Schema_String.Type>;
  readonly tags?: Tags;
};

export const CreateGlobalResolverResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      dnsName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      ipAddressType: Schema_optionalKey(
        optionalRestJsonMember(GlobalResolverIpAddressType),
      ),
      ipv4Addresses: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(15),
          schemaPattern_5,
        ),
      ),
      ipv6Addresses: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(39),
              schemaPattern_6,
            ),
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      observabilityRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(32),
          ),
        ),
      ),
      regions: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(32),
        ),
      ),
      status: CRResourceStatus,
      updatedAt: Schema_String.annotate({ format: "date-time" }),
    }),
  );

export type CreateGlobalResolverResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clientToken: typeof Schema_String.Type;
  readonly createdAt: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly dnsName: typeof Schema_String.Type;
  readonly ipAddressType?: GlobalResolverIpAddressType;
  readonly ipv4Addresses: ReadonlyArray<typeof Schema_String.Type>;
  readonly ipv6Addresses?: ReadonlyArray<typeof Schema_String.Type>;
  readonly name: typeof Schema_String.Type;
  readonly observabilityRegion?: typeof Schema_String.Type;
  readonly regions: ReadonlyArray<typeof Schema_String.Type>;
  readonly status: CRResourceStatus;
  readonly updatedAt: typeof Schema_String.Type;
};

export const DeleteGlobalResolverResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_3,
      ),
      arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      clientToken: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
      ),
      dnsName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
      observabilityRegion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(32),
          ),
        ),
      ),
      name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
          ),
        ),
      ),
      regions: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(32),
        ),
      ),
      createdAt: Schema_String.annotate({ format: "date-time" }),
      updatedAt: Schema_String.annotate({ format: "date-time" }),
      status: CRResourceStatus,
      ipv4Addresses: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(15),
          schemaPattern_5,
        ),
      ),
      ipv6Addresses: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(39),
              schemaPattern_6,
            ),
          ),
        ),
      ),
      ipAddressType: Schema_optionalKey(
        optionalRestJsonMember(GlobalResolverIpAddressType),
      ),
    }),
  );

export type DeleteGlobalResolverResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clientToken: typeof Schema_String.Type;
  readonly dnsName: typeof Schema_String.Type;
  readonly observabilityRegion?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly regions: ReadonlyArray<typeof Schema_String.Type>;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: CRResourceStatus;
  readonly ipv4Addresses: ReadonlyArray<typeof Schema_String.Type>;
  readonly ipv6Addresses?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ipAddressType?: GlobalResolverIpAddressType;
};

export const GetGlobalResolverResponseContent =
  DeleteGlobalResolverResponseContent;

export type GetGlobalResolverResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clientToken: typeof Schema_String.Type;
  readonly dnsName: typeof Schema_String.Type;
  readonly observabilityRegion?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly regions: ReadonlyArray<typeof Schema_String.Type>;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: CRResourceStatus;
  readonly ipv4Addresses: ReadonlyArray<typeof Schema_String.Type>;
  readonly ipv6Addresses?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ipAddressType?: GlobalResolverIpAddressType;
};

export const UpdateGlobalResolverInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    globalResolverId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    observabilityRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(32),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    ipAddressType: Schema_optionalKey(
      optionalRestJsonMember(GlobalResolverIpAddressType),
    ),
    regions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(32),
          ),
        ),
      ),
    ),
  }),
);

export type UpdateGlobalResolverInput = {
  readonly globalResolverId: typeof Schema_String.Type;
  readonly name?: typeof Schema_String.Type;
  readonly observabilityRegion?: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly ipAddressType?: GlobalResolverIpAddressType;
  readonly regions?: ReadonlyArray<typeof Schema_String.Type>;
};

export const UpdateGlobalResolverResponseContent =
  DeleteGlobalResolverResponseContent;

export type UpdateGlobalResolverResponseContent = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clientToken: typeof Schema_String.Type;
  readonly dnsName: typeof Schema_String.Type;
  readonly observabilityRegion?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly regions: ReadonlyArray<typeof Schema_String.Type>;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: CRResourceStatus;
  readonly ipv4Addresses: ReadonlyArray<typeof Schema_String.Type>;
  readonly ipv6Addresses?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ipAddressType?: GlobalResolverIpAddressType;
};

export const GlobalResolversItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    clientToken: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
    ),
    dnsName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    observabilityRegion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(32),
        ),
      ),
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
      ),
    ),
    regions: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(32),
      ),
    ),
    createdAt: Schema_String.annotate({ format: "date-time" }),
    updatedAt: Schema_String.annotate({ format: "date-time" }),
    status: CRResourceStatus,
    ipv4Addresses: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(15),
        schemaPattern_5,
      ),
    ),
    ipv6Addresses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(39),
            schemaPattern_6,
          ),
        ),
      ),
    ),
    ipAddressType: Schema_optionalKey(
      optionalRestJsonMember(GlobalResolverIpAddressType),
    ),
  }).annotate({ identifier: "GlobalResolversItem" }),
);

export type GlobalResolversItem = {
  readonly id: typeof Schema_String.Type;
  readonly arn: typeof Schema_String.Type;
  readonly clientToken: typeof Schema_String.Type;
  readonly dnsName: typeof Schema_String.Type;
  readonly observabilityRegion?: typeof Schema_String.Type;
  readonly name: typeof Schema_String.Type;
  readonly description?: typeof Schema_String.Type;
  readonly regions: ReadonlyArray<typeof Schema_String.Type>;
  readonly createdAt: typeof Schema_String.Type;
  readonly updatedAt: typeof Schema_String.Type;
  readonly status: CRResourceStatus;
  readonly ipv4Addresses: ReadonlyArray<typeof Schema_String.Type>;
  readonly ipv6Addresses?: ReadonlyArray<typeof Schema_String.Type>;
  readonly ipAddressType?: GlobalResolverIpAddressType;
};

export const ListAccessSourcesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    filters: Schema_optionalKey(optionalRestJsonMember(Filters)),
  }),
);

export type ListAccessSourcesInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly filters?: Filters;
};

export const ListAccessTokensInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dnsViewId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_3,
    ),
    filters: Schema_optionalKey(optionalRestJsonMember(Filters)),
  }),
);

export type ListAccessTokensInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly filters?: Filters;
};

export const ListFirewallRulesInput = ListAccessTokensInput;

export type ListFirewallRulesInput = {
  readonly maxResults?: typeof Schema_Number.Type;
  readonly nextToken?: typeof Schema_String.Type;
  readonly dnsViewId: typeof Schema_String.Type;
  readonly filters?: Filters;
};

export const ListManagedFirewallDomainListsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      managedFirewallDomainLists: Schema_Array(ManagedFirewallDomainListsItem),
    }),
  );

export type ListManagedFirewallDomainListsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly managedFirewallDomainLists: ReadonlyArray<ManagedFirewallDomainListsItem>;
};

export const ListHostedZoneAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      hostedZoneAssociations: Schema_Array(HostedZoneAssociationSummary),
    }),
  );

export type ListHostedZoneAssociationsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly hostedZoneAssociations: ReadonlyArray<HostedZoneAssociationSummary>;
};

export const ListAccessSourcesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      accessSources: Schema_Array(AccessSourcesItem),
    }),
  );

export type ListAccessSourcesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly accessSources: ReadonlyArray<AccessSourcesItem>;
};

export const ListFirewallDomainListsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      firewallDomainLists: Schema_Array(FirewallDomainListsItem),
    }),
  );

export type ListFirewallDomainListsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly firewallDomainLists: ReadonlyArray<FirewallDomainListsItem>;
};

export const BatchDeleteFirewallRuleOutputItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      firewallRule: BatchDeleteFirewallRuleResult,
      code: Schema_Number.check(Schema_isFinite()),
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchDeleteFirewallRuleOutputItem" }),
  );

export type BatchDeleteFirewallRuleOutputItem = {
  readonly firewallRule: BatchDeleteFirewallRuleResult;
  readonly code: typeof Schema_Number.Type;
  readonly message?: typeof Schema_String.Type;
};

export const ListAccessTokensResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      accessTokens: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AccessTokenItem)),
      ),
    }),
);

export type ListAccessTokensResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly accessTokens?: ReadonlyArray<AccessTokenItem>;
};

export const ListDNSViewsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      dnsViews: Schema_Array(DNSViewSummary),
    }),
);

export type ListDNSViewsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly dnsViews: ReadonlyArray<DNSViewSummary>;
};

export const ListSharedDNSViewsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      dnsViews: Schema_Array(SharedDNSViewSummary),
    }),
  );

export type ListSharedDNSViewsResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly dnsViews: ReadonlyArray<SharedDNSViewSummary>;
};

export const BatchCreateFirewallRuleInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      firewallRules: Schema_Array(BatchCreateFirewallRuleInputItem),
    }),
);

export type BatchCreateFirewallRuleInput = {
  readonly firewallRules: ReadonlyArray<BatchCreateFirewallRuleInputItem>;
};

export const BatchUpdateFirewallRuleInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      firewallRules: Schema_Array(BatchUpdateFirewallRuleInputItem),
    }),
);

export type BatchUpdateFirewallRuleInput = {
  readonly firewallRules: ReadonlyArray<BatchUpdateFirewallRuleInputItem>;
};

export const ListFirewallRulesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      firewallRules: Schema_Array(FirewallRulesItem),
    }),
  );

export type ListFirewallRulesResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly firewallRules: ReadonlyArray<FirewallRulesItem>;
};

export const BatchCreateFirewallRuleOutputItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      firewallRule: BatchCreateFirewallRuleResult,
      code: Schema_Number.check(Schema_isFinite()),
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchCreateFirewallRuleOutputItem" }),
  );

export type BatchCreateFirewallRuleOutputItem = {
  readonly firewallRule: BatchCreateFirewallRuleResult;
  readonly code: typeof Schema_Number.Type;
  readonly message?: typeof Schema_String.Type;
};

export const BatchUpdateFirewallRuleOutputItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      firewallRule: BatchUpdateFirewallRuleResult,
      code: Schema_Number.check(Schema_isFinite()),
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchUpdateFirewallRuleOutputItem" }),
  );

export type BatchUpdateFirewallRuleOutputItem = {
  readonly firewallRule: BatchUpdateFirewallRuleResult;
  readonly code: typeof Schema_Number.Type;
  readonly message?: typeof Schema_String.Type;
};

export const ListGlobalResolversResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      globalResolvers: Schema_Array(GlobalResolversItem),
    }),
  );

export type ListGlobalResolversResponseContent = {
  readonly nextToken?: typeof Schema_String.Type;
  readonly globalResolvers: ReadonlyArray<GlobalResolversItem>;
};

export const BatchDeleteFirewallRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      failures: Schema_Array(BatchDeleteFirewallRuleOutputItem),
      successes: Schema_Array(BatchDeleteFirewallRuleOutputItem),
    }),
  );

export type BatchDeleteFirewallRuleResponseContent = {
  readonly failures: ReadonlyArray<BatchDeleteFirewallRuleOutputItem>;
  readonly successes: ReadonlyArray<BatchDeleteFirewallRuleOutputItem>;
};

export const BatchCreateFirewallRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      failures: Schema_Array(BatchCreateFirewallRuleOutputItem),
      successes: Schema_Array(BatchCreateFirewallRuleOutputItem),
    }),
  );

export type BatchCreateFirewallRuleResponseContent = {
  readonly failures: ReadonlyArray<BatchCreateFirewallRuleOutputItem>;
  readonly successes: ReadonlyArray<BatchCreateFirewallRuleOutputItem>;
};

export const BatchUpdateFirewallRuleResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      failures: Schema_Array(BatchUpdateFirewallRuleOutputItem),
      successes: Schema_Array(BatchUpdateFirewallRuleOutputItem),
    }),
  );

export type BatchUpdateFirewallRuleResponseContent = {
  readonly failures: ReadonlyArray<BatchUpdateFirewallRuleOutputItem>;
  readonly successes: ReadonlyArray<BatchUpdateFirewallRuleOutputItem>;
};
