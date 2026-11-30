// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type MutationProtectionStatus = "ENABLED" | "DISABLED";

export const MutationProtectionStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "MutationProtectionStatus" });

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  Value: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "Tag" });

export type FirewallRuleGroupAssociationStatus =
  | "COMPLETE"
  | "DELETING"
  | "UPDATING";

export const FirewallRuleGroupAssociationStatus = Schema.Literals([
  "COMPLETE",
  "DELETING",
  "UPDATING",
]).annotate({ identifier: "FirewallRuleGroupAssociationStatus" });

export type FirewallRuleGroupAssociation = {
  readonly Id?: string;
  readonly Arn?: string;
  readonly FirewallRuleGroupId?: string;
  readonly VpcId?: string;
  readonly Name?: string;
  readonly Priority?: number;
  readonly MutationProtection?: MutationProtectionStatus;
  readonly ManagedOwnerName?: string;
  readonly Status?: FirewallRuleGroupAssociationStatus;
  readonly StatusMessage?: string;
  readonly CreatorRequestId?: string;
  readonly CreationTime?: string;
  readonly ModificationTime?: string;
};

export const FirewallRuleGroupAssociation = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  FirewallRuleGroupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  VpcId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  MutationProtection: Schema.optionalKey(MutationProtectionStatus),
  ManagedOwnerName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(FirewallRuleGroupAssociationStatus),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  CreatorRequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
  ModificationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
}).annotate({ identifier: "FirewallRuleGroupAssociation" });

export type IpAddressUpdate = {
  readonly IpId?: string;
  readonly SubnetId?: string;
  readonly Ip?: string;
  readonly Ipv6?: string;
};

export const IpAddressUpdate = Schema.Struct({
  IpId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  SubnetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  Ip: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  Ipv6: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(39).annotate({
        expected: "a string with at most 39 code points",
      }),
    ),
  ),
}).annotate({ identifier: "IpAddressUpdate" });

export type ResolverEndpointDirection =
  | "INBOUND"
  | "OUTBOUND"
  | "INBOUND_DELEGATION";

export const ResolverEndpointDirection = Schema.Literals([
  "INBOUND",
  "OUTBOUND",
  "INBOUND_DELEGATION",
]).annotate({ identifier: "ResolverEndpointDirection" });

export type ResolverEndpointStatus =
  | "CREATING"
  | "OPERATIONAL"
  | "UPDATING"
  | "AUTO_RECOVERING"
  | "ACTION_NEEDED"
  | "DELETING";

export const ResolverEndpointStatus = Schema.Literals([
  "CREATING",
  "OPERATIONAL",
  "UPDATING",
  "AUTO_RECOVERING",
  "ACTION_NEEDED",
  "DELETING",
]).annotate({ identifier: "ResolverEndpointStatus" });

export type ResolverEndpointType = "IPV6" | "IPV4" | "DUALSTACK";

export const ResolverEndpointType = Schema.Literals([
  "IPV6",
  "IPV4",
  "DUALSTACK",
]).annotate({ identifier: "ResolverEndpointType" });

export type Protocol = "DoH" | "Do53" | "DoH-FIPS";

export const Protocol = Schema.Literals(["DoH", "Do53", "DoH-FIPS"]).annotate({
  identifier: "Protocol",
});

export type ResolverEndpoint = {
  readonly Id?: string;
  readonly CreatorRequestId?: string;
  readonly Arn?: string;
  readonly Name?: string;
  readonly SecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly Direction?: ResolverEndpointDirection;
  readonly IpAddressCount?: number;
  readonly HostVPCId?: string;
  readonly Status?: ResolverEndpointStatus;
  readonly StatusMessage?: string;
  readonly CreationTime?: string;
  readonly ModificationTime?: string;
  readonly OutpostArn?: string;
  readonly PreferredInstanceType?: string;
  readonly ResolverEndpointType?: ResolverEndpointType;
  readonly Protocols?: globalThis.ReadonlyArray<Protocol>;
  readonly RniEnhancedMetricsEnabled?: boolean;
  readonly TargetNameServerMetricsEnabled?: boolean;
  readonly Dns64Enabled?: boolean;
  readonly Ipv6InternetAccessEnabled?: boolean;
};

export const ResolverEndpoint = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  CreatorRequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
  ),
  Direction: Schema.optionalKey(ResolverEndpointDirection),
  IpAddressCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  HostVPCId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(ResolverEndpointStatus),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
  ModificationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
  OutpostArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/op-[a-f0-9]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/op-[a-f0-9]{17}$",
        }),
      ),
  ),
  PreferredInstanceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  ResolverEndpointType: Schema.optionalKey(ResolverEndpointType),
  Protocols: Schema.optionalKey(
    Schema.Array(Protocol)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  RniEnhancedMetricsEnabled: Schema.optionalKey(Schema.Boolean),
  TargetNameServerMetricsEnabled: Schema.optionalKey(Schema.Boolean),
  Dns64Enabled: Schema.optionalKey(Schema.Boolean),
  Ipv6InternetAccessEnabled: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ResolverEndpoint" });

export type ResolverQueryLogConfigAssociationStatus =
  | "CREATING"
  | "ACTIVE"
  | "ACTION_NEEDED"
  | "DELETING"
  | "FAILED";

export const ResolverQueryLogConfigAssociationStatus = Schema.Literals([
  "CREATING",
  "ACTIVE",
  "ACTION_NEEDED",
  "DELETING",
  "FAILED",
]).annotate({ identifier: "ResolverQueryLogConfigAssociationStatus" });

export type ResolverQueryLogConfigAssociationError =
  | "NONE"
  | "DESTINATION_NOT_FOUND"
  | "ACCESS_DENIED"
  | "INTERNAL_SERVICE_ERROR";

export const ResolverQueryLogConfigAssociationError = Schema.Literals([
  "NONE",
  "DESTINATION_NOT_FOUND",
  "ACCESS_DENIED",
  "INTERNAL_SERVICE_ERROR",
]).annotate({ identifier: "ResolverQueryLogConfigAssociationError" });

export type ResolverQueryLogConfigAssociation = {
  readonly Id?: string;
  readonly ResolverQueryLogConfigId?: string;
  readonly ResourceId?: string;
  readonly Status?: ResolverQueryLogConfigAssociationStatus;
  readonly Error?: ResolverQueryLogConfigAssociationError;
  readonly ErrorMessage?: string;
  readonly CreationTime?: string;
};

export const ResolverQueryLogConfigAssociation = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  ResolverQueryLogConfigId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(ResolverQueryLogConfigAssociationStatus),
  Error: Schema.optionalKey(ResolverQueryLogConfigAssociationError),
  ErrorMessage: Schema.optionalKey(Schema.String),
  CreationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ResolverQueryLogConfigAssociation" });

export type ResolverRuleAssociationStatus =
  | "CREATING"
  | "COMPLETE"
  | "DELETING"
  | "FAILED"
  | "OVERRIDDEN";

export const ResolverRuleAssociationStatus = Schema.Literals([
  "CREATING",
  "COMPLETE",
  "DELETING",
  "FAILED",
  "OVERRIDDEN",
]).annotate({ identifier: "ResolverRuleAssociationStatus" });

export type ResolverRuleAssociation = {
  readonly Id?: string;
  readonly ResolverRuleId?: string;
  readonly Name?: string;
  readonly VPCId?: string;
  readonly Status?: ResolverRuleAssociationStatus;
  readonly StatusMessage?: string;
};

export const ResolverRuleAssociation = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  ResolverRuleId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  VPCId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(ResolverRuleAssociationStatus),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ResolverRuleAssociation" });

export type Action = "ALLOW" | "BLOCK" | "ALERT";

export const Action = Schema.Literals(["ALLOW", "BLOCK", "ALERT"]).annotate({
  identifier: "Action",
});

export type BlockResponse = "NODATA" | "NXDOMAIN" | "OVERRIDE";

export const BlockResponse = Schema.Literals([
  "NODATA",
  "NXDOMAIN",
  "OVERRIDE",
]).annotate({ identifier: "BlockResponse" });

export type BlockOverrideDnsType = "CNAME";

export const BlockOverrideDnsType = Schema.Literal("CNAME").annotate({
  identifier: "BlockOverrideDnsType",
});

export type FirewallDomainRedirectionAction =
  | "INSPECT_REDIRECTION_DOMAIN"
  | "TRUST_REDIRECTION_DOMAIN";

export const FirewallDomainRedirectionAction = Schema.Literals([
  "INSPECT_REDIRECTION_DOMAIN",
  "TRUST_REDIRECTION_DOMAIN",
]).annotate({ identifier: "FirewallDomainRedirectionAction" });

export type DnsThreatProtection = "DGA" | "DNS_TUNNELING" | "DICTIONARY_DGA";

export const DnsThreatProtection = Schema.Literals([
  "DGA",
  "DNS_TUNNELING",
  "DICTIONARY_DGA",
]).annotate({ identifier: "DnsThreatProtection" });

export type ConfidenceThreshold = "LOW" | "MEDIUM" | "HIGH";

export const ConfidenceThreshold = Schema.Literals([
  "LOW",
  "MEDIUM",
  "HIGH",
]).annotate({ identifier: "ConfidenceThreshold" });

export type PartnerThreatProtectionConfig = { readonly Partner: string };

export const PartnerThreatProtectionConfig = Schema.Struct({
  Partner: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
}).annotate({ identifier: "PartnerThreatProtectionConfig" });

export type FirewallAdvancedContentCategoryConfig = {
  readonly Category: string;
};

export const FirewallAdvancedContentCategoryConfig = Schema.Struct({
  Category: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
}).annotate({ identifier: "FirewallAdvancedContentCategoryConfig" });

export type FirewallAdvancedThreatCategoryConfig = {
  readonly Category: string;
};

export const FirewallAdvancedThreatCategoryConfig = Schema.Struct({
  Category: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
}).annotate({ identifier: "FirewallAdvancedThreatCategoryConfig" });

export type DnsThreatProtectionRuleTypeConfig = {
  readonly Value: string;
  readonly ConfidenceThreshold: ConfidenceThreshold;
};

export const DnsThreatProtectionRuleTypeConfig = Schema.Struct({
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  ConfidenceThreshold: ConfidenceThreshold,
}).annotate({ identifier: "DnsThreatProtectionRuleTypeConfig" });

export type FirewallRuleType = {
  readonly PartnerThreatProtection?: PartnerThreatProtectionConfig;
  readonly FirewallAdvancedContentCategory?: FirewallAdvancedContentCategoryConfig;
  readonly FirewallAdvancedThreatCategory?: FirewallAdvancedThreatCategoryConfig;
  readonly DnsThreatProtection?: DnsThreatProtectionRuleTypeConfig;
};

export const FirewallRuleType = Schema.Struct({
  PartnerThreatProtection: Schema.optionalKey(PartnerThreatProtectionConfig),
  FirewallAdvancedContentCategory: Schema.optionalKey(
    FirewallAdvancedContentCategoryConfig,
  ),
  FirewallAdvancedThreatCategory: Schema.optionalKey(
    FirewallAdvancedThreatCategoryConfig,
  ),
  DnsThreatProtection: Schema.optionalKey(DnsThreatProtectionRuleTypeConfig),
}).annotate({ identifier: "FirewallRuleType" });

export type CreateFirewallRuleEntry = {
  readonly CreatorRequestId: string;
  readonly FirewallRuleGroupId: string;
  readonly FirewallDomainListId?: string;
  readonly Priority: number;
  readonly Action: Action;
  readonly BlockResponse?: BlockResponse;
  readonly BlockOverrideDomain?: string;
  readonly BlockOverrideDnsType?: BlockOverrideDnsType;
  readonly BlockOverrideTtl?: number;
  readonly Name: string;
  readonly FirewallDomainRedirectionAction?: FirewallDomainRedirectionAction;
  readonly Qtype?: string;
  readonly DnsThreatProtection?: DnsThreatProtection;
  readonly ConfidenceThreshold?: ConfidenceThreshold;
  readonly FirewallRuleType?: FirewallRuleType;
};

export const CreateFirewallRuleEntry = Schema.Struct({
  CreatorRequestId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  FirewallRuleGroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  FirewallDomainListId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Priority: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  Action: Action,
  BlockResponse: Schema.optionalKey(BlockResponse),
  BlockOverrideDomain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  BlockOverrideDnsType: Schema.optionalKey(BlockOverrideDnsType),
  BlockOverrideTtl: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
      }),
    ),
  FirewallDomainRedirectionAction: Schema.optionalKey(
    FirewallDomainRedirectionAction,
  ),
  Qtype: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    ),
  ),
  DnsThreatProtection: Schema.optionalKey(DnsThreatProtection),
  ConfidenceThreshold: Schema.optionalKey(ConfidenceThreshold),
  FirewallRuleType: Schema.optionalKey(FirewallRuleType),
}).annotate({ identifier: "CreateFirewallRuleEntry" });

export type FirewallRule = {
  readonly FirewallRuleGroupId?: string;
  readonly FirewallDomainListId?: string;
  readonly FirewallThreatProtectionId?: string;
  readonly Name?: string;
  readonly Priority?: number;
  readonly Action?: Action;
  readonly BlockResponse?: BlockResponse;
  readonly BlockOverrideDomain?: string;
  readonly BlockOverrideDnsType?: BlockOverrideDnsType;
  readonly BlockOverrideTtl?: number;
  readonly CreatorRequestId?: string;
  readonly CreationTime?: string;
  readonly ModificationTime?: string;
  readonly FirewallDomainRedirectionAction?: FirewallDomainRedirectionAction;
  readonly Qtype?: string;
  readonly DnsThreatProtection?: DnsThreatProtection;
  readonly ConfidenceThreshold?: ConfidenceThreshold;
  readonly FirewallRuleType?: FirewallRuleType;
  readonly Status?: string;
  readonly StatusMessage?: string;
};

export const FirewallRule = Schema.Struct({
  FirewallRuleGroupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  FirewallDomainListId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  FirewallThreatProtectionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Action: Schema.optionalKey(Action),
  BlockResponse: Schema.optionalKey(BlockResponse),
  BlockOverrideDomain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  BlockOverrideDnsType: Schema.optionalKey(BlockOverrideDnsType),
  BlockOverrideTtl: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  CreatorRequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
  ModificationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
  FirewallDomainRedirectionAction: Schema.optionalKey(
    FirewallDomainRedirectionAction,
  ),
  Qtype: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    ),
  ),
  DnsThreatProtection: Schema.optionalKey(DnsThreatProtection),
  ConfidenceThreshold: Schema.optionalKey(ConfidenceThreshold),
  FirewallRuleType: Schema.optionalKey(FirewallRuleType),
  Status: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
}).annotate({ identifier: "FirewallRule" });

export type BatchCreateFirewallRuleError = {
  readonly FirewallRule?: CreateFirewallRuleEntry;
  readonly Code?: string;
  readonly Message?: string;
};

export const BatchCreateFirewallRuleError = Schema.Struct({
  FirewallRule: Schema.optionalKey(CreateFirewallRuleEntry),
  Code: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BatchCreateFirewallRuleError" });

export type DeleteFirewallRuleEntry = {
  readonly FirewallRuleGroupId: string;
  readonly FirewallDomainListId?: string;
  readonly FirewallThreatProtectionId?: string;
  readonly Qtype?: string;
};

export const DeleteFirewallRuleEntry = Schema.Struct({
  FirewallRuleGroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  FirewallDomainListId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  FirewallThreatProtectionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Qtype: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    ),
  ),
}).annotate({ identifier: "DeleteFirewallRuleEntry" });

export type BatchDeleteFirewallRuleError = {
  readonly FirewallRule?: DeleteFirewallRuleEntry;
  readonly Code?: string;
  readonly Message?: string;
};

export const BatchDeleteFirewallRuleError = Schema.Struct({
  FirewallRule: Schema.optionalKey(DeleteFirewallRuleEntry),
  Code: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BatchDeleteFirewallRuleError" });

export type UpdateFirewallRuleEntry = {
  readonly FirewallRuleGroupId: string;
  readonly FirewallDomainListId?: string;
  readonly FirewallThreatProtectionId?: string;
  readonly Priority?: number;
  readonly Action?: Action;
  readonly BlockResponse?: BlockResponse;
  readonly BlockOverrideDomain?: string;
  readonly BlockOverrideDnsType?: BlockOverrideDnsType;
  readonly BlockOverrideTtl?: number;
  readonly Name?: string;
  readonly FirewallDomainRedirectionAction?: FirewallDomainRedirectionAction;
  readonly Qtype?: string;
  readonly DnsThreatProtection?: DnsThreatProtection;
  readonly ConfidenceThreshold?: ConfidenceThreshold;
  readonly FirewallRuleType?: FirewallRuleType;
};

export const UpdateFirewallRuleEntry = Schema.Struct({
  FirewallRuleGroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  FirewallDomainListId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  FirewallThreatProtectionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Action: Schema.optionalKey(Action),
  BlockResponse: Schema.optionalKey(BlockResponse),
  BlockOverrideDomain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  BlockOverrideDnsType: Schema.optionalKey(BlockOverrideDnsType),
  BlockOverrideTtl: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  FirewallDomainRedirectionAction: Schema.optionalKey(
    FirewallDomainRedirectionAction,
  ),
  Qtype: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    ),
  ),
  DnsThreatProtection: Schema.optionalKey(DnsThreatProtection),
  ConfidenceThreshold: Schema.optionalKey(ConfidenceThreshold),
  FirewallRuleType: Schema.optionalKey(FirewallRuleType),
}).annotate({ identifier: "UpdateFirewallRuleEntry" });

export type BatchUpdateFirewallRuleError = {
  readonly FirewallRule?: UpdateFirewallRuleEntry;
  readonly Code?: string;
  readonly Message?: string;
};

export const BatchUpdateFirewallRuleError = Schema.Struct({
  FirewallRule: Schema.optionalKey(UpdateFirewallRuleEntry),
  Code: Schema.optionalKey(Schema.String),
  Message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BatchUpdateFirewallRuleError" });

export type FirewallDomainListStatus =
  | "COMPLETE"
  | "COMPLETE_IMPORT_FAILED"
  | "IMPORTING"
  | "DELETING"
  | "UPDATING";

export const FirewallDomainListStatus = Schema.Literals([
  "COMPLETE",
  "COMPLETE_IMPORT_FAILED",
  "IMPORTING",
  "DELETING",
  "UPDATING",
]).annotate({ identifier: "FirewallDomainListStatus" });

export type DomainListType = "THREAT" | "CONTENT";

export const DomainListType = Schema.Literals(["THREAT", "CONTENT"]).annotate({
  identifier: "DomainListType",
});

export type FirewallDomainList = {
  readonly Id?: string;
  readonly Arn?: string;
  readonly Name?: string;
  readonly DomainCount?: number;
  readonly Status?: FirewallDomainListStatus;
  readonly StatusMessage?: string;
  readonly ManagedOwnerName?: string;
  readonly CreatorRequestId?: string;
  readonly CreationTime?: string;
  readonly ModificationTime?: string;
  readonly Category?: string;
  readonly ManagedListType?: DomainListType;
};

export const FirewallDomainList = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  DomainCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Status: Schema.optionalKey(FirewallDomainListStatus),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  ManagedOwnerName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  CreatorRequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
  ModificationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
  Category: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ManagedListType: Schema.optionalKey(DomainListType),
}).annotate({ identifier: "FirewallDomainList" });

export type FirewallRuleGroupStatus = "COMPLETE" | "DELETING" | "UPDATING";

export const FirewallRuleGroupStatus = Schema.Literals([
  "COMPLETE",
  "DELETING",
  "UPDATING",
]).annotate({ identifier: "FirewallRuleGroupStatus" });

export type ShareStatus = "NOT_SHARED" | "SHARED_WITH_ME" | "SHARED_BY_ME";

export const ShareStatus = Schema.Literals([
  "NOT_SHARED",
  "SHARED_WITH_ME",
  "SHARED_BY_ME",
]).annotate({ identifier: "ShareStatus" });

export type FirewallRuleGroup = {
  readonly Id?: string;
  readonly Arn?: string;
  readonly Name?: string;
  readonly RuleCount?: number;
  readonly Status?: FirewallRuleGroupStatus;
  readonly StatusMessage?: string;
  readonly OwnerId?: string;
  readonly CreatorRequestId?: string;
  readonly ShareStatus?: ShareStatus;
  readonly CreationTime?: string;
  readonly ModificationTime?: string;
};

export const FirewallRuleGroup = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  RuleCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Status: Schema.optionalKey(FirewallRuleGroupStatus),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  CreatorRequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  ShareStatus: Schema.optionalKey(ShareStatus),
  CreationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
  ModificationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
}).annotate({ identifier: "FirewallRuleGroup" });

export type OutpostResolverStatus =
  | "CREATING"
  | "OPERATIONAL"
  | "UPDATING"
  | "DELETING"
  | "ACTION_NEEDED"
  | "FAILED_CREATION"
  | "FAILED_DELETION";

export const OutpostResolverStatus = Schema.Literals([
  "CREATING",
  "OPERATIONAL",
  "UPDATING",
  "DELETING",
  "ACTION_NEEDED",
  "FAILED_CREATION",
  "FAILED_DELETION",
]).annotate({ identifier: "OutpostResolverStatus" });

export type OutpostResolver = {
  readonly Arn?: string;
  readonly CreationTime?: string;
  readonly ModificationTime?: string;
  readonly CreatorRequestId?: string;
  readonly Id?: string;
  readonly InstanceCount?: number;
  readonly PreferredInstanceType?: string;
  readonly Name?: string;
  readonly Status?: OutpostResolverStatus;
  readonly StatusMessage?: string;
  readonly OutpostArn?: string;
};

export const OutpostResolver = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
  ModificationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
  CreatorRequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  InstanceCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  PreferredInstanceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(OutpostResolverStatus),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  ),
  OutpostArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/op-[a-f0-9]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/op-[a-f0-9]{17}$",
        }),
      ),
  ),
}).annotate({ identifier: "OutpostResolver" });

export type IpAddressRequest = {
  readonly SubnetId: string;
  readonly Ip?: string;
  readonly Ipv6?: string;
};

export const IpAddressRequest = Schema.Struct({
  SubnetId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  Ip: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  Ipv6: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(39).annotate({
        expected: "a string with at most 39 code points",
      }),
    ),
  ),
}).annotate({ identifier: "IpAddressRequest" });

export type ResolverQueryLogConfigStatus =
  | "CREATING"
  | "CREATED"
  | "DELETING"
  | "FAILED";

export const ResolverQueryLogConfigStatus = Schema.Literals([
  "CREATING",
  "CREATED",
  "DELETING",
  "FAILED",
]).annotate({ identifier: "ResolverQueryLogConfigStatus" });

export type ResolverQueryLogConfig = {
  readonly Id?: string;
  readonly OwnerId?: string;
  readonly Status?: ResolverQueryLogConfigStatus;
  readonly ShareStatus?: ShareStatus;
  readonly AssociationCount?: number;
  readonly Arn?: string;
  readonly Name?: string;
  readonly DestinationArn?: string;
  readonly CreatorRequestId?: string;
  readonly CreationTime?: string;
};

export const ResolverQueryLogConfig = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(ResolverQueryLogConfigStatus),
  ShareStatus: Schema.optionalKey(ShareStatus),
  AssociationCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  DestinationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(600).annotate({
        expected: "a string with at most 600 code points",
      }),
    ),
  ),
  CreatorRequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ResolverQueryLogConfig" });

export type RuleTypeOption = "FORWARD" | "SYSTEM" | "RECURSIVE" | "DELEGATE";

export const RuleTypeOption = Schema.Literals([
  "FORWARD",
  "SYSTEM",
  "RECURSIVE",
  "DELEGATE",
]).annotate({ identifier: "RuleTypeOption" });

export type TargetAddress = {
  readonly Ip?: string;
  readonly Port?: number;
  readonly Ipv6?: string;
  readonly Protocol?: Protocol;
  readonly ServerNameIndication?: string;
};

export const TargetAddress = Schema.Struct({
  Ip: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  Port: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
  ),
  Ipv6: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(39).annotate({
        expected: "a string with at most 39 code points",
      }),
    ),
  ),
  Protocol: Schema.optionalKey(Protocol),
  ServerNameIndication: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
}).annotate({ identifier: "TargetAddress" });

export type ResolverRuleStatus =
  | "COMPLETE"
  | "DELETING"
  | "UPDATING"
  | "FAILED";

export const ResolverRuleStatus = Schema.Literals([
  "COMPLETE",
  "DELETING",
  "UPDATING",
  "FAILED",
]).annotate({ identifier: "ResolverRuleStatus" });

export type ResolverRule = {
  readonly Id?: string;
  readonly CreatorRequestId?: string;
  readonly Arn?: string;
  readonly DomainName?: string;
  readonly Status?: ResolverRuleStatus;
  readonly StatusMessage?: string;
  readonly RuleType?: RuleTypeOption;
  readonly Name?: string;
  readonly TargetIps?: globalThis.ReadonlyArray<TargetAddress>;
  readonly ResolverEndpointId?: string;
  readonly OwnerId?: string;
  readonly ShareStatus?: ShareStatus;
  readonly CreationTime?: string;
  readonly ModificationTime?: string;
  readonly DelegationRecord?: string;
};

export const ResolverRule = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  CreatorRequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  DomainName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(ResolverRuleStatus),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  RuleType: Schema.optionalKey(RuleTypeOption),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  TargetIps: Schema.optionalKey(
    Schema.Array(TargetAddress).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  ResolverEndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  ShareStatus: Schema.optionalKey(ShareStatus),
  CreationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
  ModificationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
  DelegationRecord: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ResolverRule" });

export type FirewallFailOpenStatus =
  | "ENABLED"
  | "DISABLED"
  | "USE_LOCAL_RESOURCE_SETTING";

export const FirewallFailOpenStatus = Schema.Literals([
  "ENABLED",
  "DISABLED",
  "USE_LOCAL_RESOURCE_SETTING",
]).annotate({ identifier: "FirewallFailOpenStatus" });

export type FirewallConfig = {
  readonly Id?: string;
  readonly ResourceId?: string;
  readonly OwnerId?: string;
  readonly FirewallFailOpen?: FirewallFailOpenStatus;
};

export const FirewallConfig = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  FirewallFailOpen: Schema.optionalKey(FirewallFailOpenStatus),
}).annotate({ identifier: "FirewallConfig" });

export type ResolverAutodefinedReverseStatus =
  | "ENABLING"
  | "ENABLED"
  | "DISABLING"
  | "DISABLED"
  | "UPDATING_TO_USE_LOCAL_RESOURCE_SETTING"
  | "USE_LOCAL_RESOURCE_SETTING";

export const ResolverAutodefinedReverseStatus = Schema.Literals([
  "ENABLING",
  "ENABLED",
  "DISABLING",
  "DISABLED",
  "UPDATING_TO_USE_LOCAL_RESOURCE_SETTING",
  "USE_LOCAL_RESOURCE_SETTING",
]).annotate({ identifier: "ResolverAutodefinedReverseStatus" });

export type ResolverConfig = {
  readonly Id?: string;
  readonly ResourceId?: string;
  readonly OwnerId?: string;
  readonly AutodefinedReverse?: ResolverAutodefinedReverseStatus;
};

export const ResolverConfig = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  AutodefinedReverse: Schema.optionalKey(ResolverAutodefinedReverseStatus),
}).annotate({ identifier: "ResolverConfig" });

export type ResolverDNSSECValidationStatus =
  | "ENABLING"
  | "ENABLED"
  | "DISABLING"
  | "DISABLED"
  | "UPDATING_TO_USE_LOCAL_RESOURCE_SETTING"
  | "USE_LOCAL_RESOURCE_SETTING";

export const ResolverDNSSECValidationStatus = Schema.Literals([
  "ENABLING",
  "ENABLED",
  "DISABLING",
  "DISABLED",
  "UPDATING_TO_USE_LOCAL_RESOURCE_SETTING",
  "USE_LOCAL_RESOURCE_SETTING",
]).annotate({ identifier: "ResolverDNSSECValidationStatus" });

export type ResolverDnssecConfig = {
  readonly Id?: string;
  readonly OwnerId?: string;
  readonly ResourceId?: string;
  readonly ValidationStatus?: ResolverDNSSECValidationStatus;
};

export const ResolverDnssecConfig = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  ResourceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  ValidationStatus: Schema.optionalKey(ResolverDNSSECValidationStatus),
}).annotate({ identifier: "ResolverDnssecConfig" });

export type FirewallDomainImportOperation = "REPLACE";

export const FirewallDomainImportOperation = Schema.Literal("REPLACE").annotate(
  { identifier: "FirewallDomainImportOperation" },
);

export type FirewallDomainListMetadata = {
  readonly Id?: string;
  readonly Arn?: string;
  readonly Name?: string;
  readonly CreatorRequestId?: string;
  readonly ManagedOwnerName?: string;
  readonly ManagedListType?: DomainListType;
  readonly Category?: string;
};

export const FirewallDomainListMetadata = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  CreatorRequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  ManagedOwnerName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  ManagedListType: Schema.optionalKey(DomainListType),
  Category: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "FirewallDomainListMetadata" });

export type FirewallRuleGroupMetadata = {
  readonly Id?: string;
  readonly Arn?: string;
  readonly Name?: string;
  readonly OwnerId?: string;
  readonly CreatorRequestId?: string;
  readonly ShareStatus?: ShareStatus;
};

export const FirewallRuleGroupMetadata = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  OwnerId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  CreatorRequestId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  ShareStatus: Schema.optionalKey(ShareStatus),
}).annotate({ identifier: "FirewallRuleGroupMetadata" });

export type SubscriptionInfo = {
  readonly VendorName?: string;
  readonly ProductId?: string;
};

export const SubscriptionInfo = Schema.Struct({
  VendorName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  ProductId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "SubscriptionInfo" });

export type FirewallRuleTypeDefinition = {
  readonly RuleType?: string;
  readonly Value?: string;
  readonly DisplayName?: string;
  readonly Description?: string;
  readonly SubscriptionInfo?: SubscriptionInfo;
};

export const FirewallRuleTypeDefinition = Schema.Struct({
  RuleType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Value: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  DisplayName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  SubscriptionInfo: Schema.optionalKey(SubscriptionInfo),
}).annotate({ identifier: "FirewallRuleTypeDefinition" });

export type Filter = {
  readonly Name?: string;
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const Filter = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(600).annotate({
          expected: "a string with at most 600 code points",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "Filter" });

export type IpAddressStatus =
  | "CREATING"
  | "FAILED_CREATION"
  | "FAILED_CREATION_INSUFFICIENT_EC2_CAPACITY_IN_OUTPOST"
  | "ATTACHING"
  | "ATTACHED"
  | "REMAP_DETACHING"
  | "REMAP_ATTACHING"
  | "DETACHING"
  | "FAILED_RESOURCE_GONE"
  | "DELETING"
  | "DELETE_FAILED_FAS_EXPIRED"
  | "UPDATING"
  | "UPDATE_FAILED"
  | "ISOLATED";

export const IpAddressStatus = Schema.Literals([
  "CREATING",
  "FAILED_CREATION",
  "FAILED_CREATION_INSUFFICIENT_EC2_CAPACITY_IN_OUTPOST",
  "ATTACHING",
  "ATTACHED",
  "REMAP_DETACHING",
  "REMAP_ATTACHING",
  "DETACHING",
  "FAILED_RESOURCE_GONE",
  "DELETING",
  "DELETE_FAILED_FAS_EXPIRED",
  "UPDATING",
  "UPDATE_FAILED",
  "ISOLATED",
]).annotate({ identifier: "IpAddressStatus" });

export type IpAddressResponse = {
  readonly IpId?: string;
  readonly SubnetId?: string;
  readonly Ip?: string;
  readonly Ipv6?: string;
  readonly Status?: IpAddressStatus;
  readonly StatusMessage?: string;
  readonly CreationTime?: string;
  readonly ModificationTime?: string;
};

export const IpAddressResponse = Schema.Struct({
  IpId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  SubnetId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  Ip: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  Ipv6: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(7).annotate({
        expected: "a string with at least 7 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(39).annotate({
        expected: "a string with at most 39 code points",
      }),
    ),
  ),
  Status: Schema.optionalKey(IpAddressStatus),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
  ModificationTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(20).annotate({
        expected: "a string with at least 20 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(40).annotate({
        expected: "a string with at most 40 code points",
      }),
    ),
  ),
}).annotate({ identifier: "IpAddressResponse" });

export type SortOrder = "ASCENDING" | "DESCENDING";

export const SortOrder = Schema.Literals(["ASCENDING", "DESCENDING"]).annotate({
  identifier: "SortOrder",
});

export type FirewallDomainUpdateOperation = "ADD" | "REMOVE" | "REPLACE";

export const FirewallDomainUpdateOperation = Schema.Literals([
  "ADD",
  "REMOVE",
  "REPLACE",
]).annotate({ identifier: "FirewallDomainUpdateOperation" });

export type AutodefinedReverseFlag =
  | "ENABLE"
  | "DISABLE"
  | "USE_LOCAL_RESOURCE_SETTING";

export const AutodefinedReverseFlag = Schema.Literals([
  "ENABLE",
  "DISABLE",
  "USE_LOCAL_RESOURCE_SETTING",
]).annotate({ identifier: "AutodefinedReverseFlag" });

export type Validation = "ENABLE" | "DISABLE" | "USE_LOCAL_RESOURCE_SETTING";

export const Validation = Schema.Literals([
  "ENABLE",
  "DISABLE",
  "USE_LOCAL_RESOURCE_SETTING",
]).annotate({ identifier: "Validation" });

export type UpdateIpAddress = { readonly IpId: string; readonly Ipv6: string };

export const UpdateIpAddress = Schema.Struct({
  IpId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  Ipv6: Schema.String.check(
    Schema.isMinCodePoints(7).annotate({
      expected: "a string with at least 7 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(39).annotate({
      expected: "a string with at most 39 code points",
    }),
  ),
}).annotate({ identifier: "UpdateIpAddress" });

export type ResolverRuleConfig = {
  readonly Name?: string;
  readonly TargetIps?: globalThis.ReadonlyArray<TargetAddress>;
  readonly ResolverEndpointId?: string;
};

export const ResolverRuleConfig = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  TargetIps: Schema.optionalKey(
    Schema.Array(TargetAddress).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  ResolverEndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
}).annotate({ identifier: "ResolverRuleConfig" });

export type AssociateFirewallRuleGroupRequest = {
  readonly CreatorRequestId: string;
  readonly FirewallRuleGroupId: string;
  readonly VpcId: string;
  readonly Priority: number;
  readonly Name: string;
  readonly MutationProtection?: MutationProtectionStatus;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const AssociateFirewallRuleGroupRequest = Schema.Struct({
  CreatorRequestId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  FirewallRuleGroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  VpcId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  Priority: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
      }),
    ),
  MutationProtection: Schema.optionalKey(MutationProtectionStatus),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
});

export type AssociateFirewallRuleGroupResponse = {
  readonly FirewallRuleGroupAssociation?: FirewallRuleGroupAssociation;
};

export const AssociateFirewallRuleGroupResponse = Schema.Struct({
  FirewallRuleGroupAssociation: Schema.optionalKey(
    FirewallRuleGroupAssociation,
  ),
});

export type AccessDeniedException = { readonly Message?: string };

export const AccessDeniedException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ConflictException = { readonly Message?: string };

export const ConflictException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InternalServiceErrorException = { readonly Message?: string };

export const InternalServiceErrorException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type LimitExceededException = {
  readonly Message?: string;
  readonly ResourceType?: string;
};

export const LimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  ResourceType: Schema.optionalKey(Schema.String),
});

export type ResourceNotFoundException = {
  readonly Message?: string;
  readonly ResourceType?: string;
};

export const ResourceNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  ResourceType: Schema.optionalKey(Schema.String),
});

export type ThrottlingException = { readonly Message?: string };

export const ThrottlingException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ValidationException = { readonly Message?: string };

export const ValidationException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type AssociateResolverEndpointIpAddressRequest = {
  readonly ResolverEndpointId: string;
  readonly IpAddress: IpAddressUpdate;
};

export const AssociateResolverEndpointIpAddressRequest = Schema.Struct({
  ResolverEndpointId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  IpAddress: IpAddressUpdate,
});

export type AssociateResolverEndpointIpAddressResponse = {
  readonly ResolverEndpoint?: ResolverEndpoint;
};

export const AssociateResolverEndpointIpAddressResponse = Schema.Struct({
  ResolverEndpoint: Schema.optionalKey(ResolverEndpoint),
});

export type InvalidParameterException = {
  readonly Message: string;
  readonly FieldName?: string;
};

export const InvalidParameterException = Schema.Struct({
  Message: Schema.String,
  FieldName: Schema.optionalKey(Schema.String),
});

export type InvalidRequestException = { readonly Message?: string };

export const InvalidRequestException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ResourceExistsException = {
  readonly Message?: string;
  readonly ResourceType?: string;
};

export const ResourceExistsException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  ResourceType: Schema.optionalKey(Schema.String),
});

export type AssociateResolverQueryLogConfigRequest = {
  readonly ResolverQueryLogConfigId: string;
  readonly ResourceId: string;
};

export const AssociateResolverQueryLogConfigRequest = Schema.Struct({
  ResolverQueryLogConfigId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type AssociateResolverQueryLogConfigResponse = {
  readonly ResolverQueryLogConfigAssociation?: ResolverQueryLogConfigAssociation;
};

export const AssociateResolverQueryLogConfigResponse = Schema.Struct({
  ResolverQueryLogConfigAssociation: Schema.optionalKey(
    ResolverQueryLogConfigAssociation,
  ),
});

export type AssociateResolverRuleRequest = {
  readonly ResolverRuleId: string;
  readonly Name?: string;
  readonly VPCId: string;
};

export const AssociateResolverRuleRequest = Schema.Struct({
  ResolverRuleId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  VPCId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type AssociateResolverRuleResponse = {
  readonly ResolverRuleAssociation?: ResolverRuleAssociation;
};

export const AssociateResolverRuleResponse = Schema.Struct({
  ResolverRuleAssociation: Schema.optionalKey(ResolverRuleAssociation),
});

export type ResourceUnavailableException = {
  readonly Message?: string;
  readonly ResourceType?: string;
};

export const ResourceUnavailableException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  ResourceType: Schema.optionalKey(Schema.String),
});

export type BatchCreateFirewallRuleRequest = {
  readonly CreateFirewallRuleEntries: globalThis.ReadonlyArray<CreateFirewallRuleEntry>;
};

export const BatchCreateFirewallRuleRequest = Schema.Struct({
  CreateFirewallRuleEntries: Schema.Array(CreateFirewallRuleEntry),
});

export type BatchCreateFirewallRuleResponse = {
  readonly CreatedFirewallRules?: globalThis.ReadonlyArray<FirewallRule>;
  readonly CreateErrors?: globalThis.ReadonlyArray<BatchCreateFirewallRuleError>;
};

export const BatchCreateFirewallRuleResponse = Schema.Struct({
  CreatedFirewallRules: Schema.optionalKey(Schema.Array(FirewallRule)),
  CreateErrors: Schema.optionalKey(Schema.Array(BatchCreateFirewallRuleError)),
});

export type BatchDeleteFirewallRuleRequest = {
  readonly DeleteFirewallRuleEntries: globalThis.ReadonlyArray<DeleteFirewallRuleEntry>;
};

export const BatchDeleteFirewallRuleRequest = Schema.Struct({
  DeleteFirewallRuleEntries: Schema.Array(DeleteFirewallRuleEntry),
});

export type BatchDeleteFirewallRuleResponse = {
  readonly DeletedFirewallRules?: globalThis.ReadonlyArray<FirewallRule>;
  readonly DeleteErrors?: globalThis.ReadonlyArray<BatchDeleteFirewallRuleError>;
};

export const BatchDeleteFirewallRuleResponse = Schema.Struct({
  DeletedFirewallRules: Schema.optionalKey(Schema.Array(FirewallRule)),
  DeleteErrors: Schema.optionalKey(Schema.Array(BatchDeleteFirewallRuleError)),
});

export type BatchUpdateFirewallRuleRequest = {
  readonly UpdateFirewallRuleEntries: globalThis.ReadonlyArray<UpdateFirewallRuleEntry>;
};

export const BatchUpdateFirewallRuleRequest = Schema.Struct({
  UpdateFirewallRuleEntries: Schema.Array(UpdateFirewallRuleEntry),
});

export type BatchUpdateFirewallRuleResponse = {
  readonly UpdatedFirewallRules?: globalThis.ReadonlyArray<FirewallRule>;
  readonly UpdateErrors?: globalThis.ReadonlyArray<BatchUpdateFirewallRuleError>;
};

export const BatchUpdateFirewallRuleResponse = Schema.Struct({
  UpdatedFirewallRules: Schema.optionalKey(Schema.Array(FirewallRule)),
  UpdateErrors: Schema.optionalKey(Schema.Array(BatchUpdateFirewallRuleError)),
});

export type CreateFirewallDomainListRequest = {
  readonly CreatorRequestId: string;
  readonly Name: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateFirewallDomainListRequest = Schema.Struct({
  CreatorRequestId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
      }),
    ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
});

export type CreateFirewallDomainListResponse = {
  readonly FirewallDomainList?: FirewallDomainList;
};

export const CreateFirewallDomainListResponse = Schema.Struct({
  FirewallDomainList: Schema.optionalKey(FirewallDomainList),
});

export type CreateFirewallRuleRequest = {
  readonly CreatorRequestId: string;
  readonly FirewallRuleGroupId: string;
  readonly FirewallDomainListId?: string;
  readonly Priority: number;
  readonly Action: Action;
  readonly BlockResponse?: BlockResponse;
  readonly BlockOverrideDomain?: string;
  readonly BlockOverrideDnsType?: BlockOverrideDnsType;
  readonly BlockOverrideTtl?: number;
  readonly Name: string;
  readonly FirewallDomainRedirectionAction?: FirewallDomainRedirectionAction;
  readonly Qtype?: string;
  readonly DnsThreatProtection?: DnsThreatProtection;
  readonly ConfidenceThreshold?: ConfidenceThreshold;
  readonly FirewallRuleType?: FirewallRuleType;
};

export const CreateFirewallRuleRequest = Schema.Struct({
  CreatorRequestId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  FirewallRuleGroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  FirewallDomainListId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Priority: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
  Action: Action,
  BlockResponse: Schema.optionalKey(BlockResponse),
  BlockOverrideDomain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  BlockOverrideDnsType: Schema.optionalKey(BlockOverrideDnsType),
  BlockOverrideTtl: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
      }),
    ),
  FirewallDomainRedirectionAction: Schema.optionalKey(
    FirewallDomainRedirectionAction,
  ),
  Qtype: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    ),
  ),
  DnsThreatProtection: Schema.optionalKey(DnsThreatProtection),
  ConfidenceThreshold: Schema.optionalKey(ConfidenceThreshold),
  FirewallRuleType: Schema.optionalKey(FirewallRuleType),
});

export type CreateFirewallRuleResponse = {
  readonly FirewallRule?: FirewallRule;
};

export const CreateFirewallRuleResponse = Schema.Struct({
  FirewallRule: Schema.optionalKey(FirewallRule),
});

export type CreateFirewallRuleGroupRequest = {
  readonly CreatorRequestId: string;
  readonly Name: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateFirewallRuleGroupRequest = Schema.Struct({
  CreatorRequestId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Name: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
      }),
    ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
});

export type CreateFirewallRuleGroupResponse = {
  readonly FirewallRuleGroup?: FirewallRuleGroup;
};

export const CreateFirewallRuleGroupResponse = Schema.Struct({
  FirewallRuleGroup: Schema.optionalKey(FirewallRuleGroup),
});

export type CreateOutpostResolverRequest = {
  readonly CreatorRequestId: string;
  readonly Name: string;
  readonly InstanceCount?: number;
  readonly PreferredInstanceType: string;
  readonly OutpostArn: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateOutpostResolverRequest = Schema.Struct({
  CreatorRequestId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  InstanceCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  PreferredInstanceType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  OutpostArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/op-[a-f0-9]{17}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/op-[a-f0-9]{17}$",
      }),
    ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
});

export type CreateOutpostResolverResponse = {
  readonly OutpostResolver?: OutpostResolver;
};

export const CreateOutpostResolverResponse = Schema.Struct({
  OutpostResolver: Schema.optionalKey(OutpostResolver),
});

export type ServiceQuotaExceededException = { readonly Message?: string };

export const ServiceQuotaExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CreateResolverEndpointRequest = {
  readonly CreatorRequestId: string;
  readonly Name?: string;
  readonly SecurityGroupIds: globalThis.ReadonlyArray<string>;
  readonly Direction: ResolverEndpointDirection;
  readonly IpAddresses: globalThis.ReadonlyArray<IpAddressRequest>;
  readonly OutpostArn?: string;
  readonly PreferredInstanceType?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly ResolverEndpointType?: ResolverEndpointType;
  readonly Protocols?: globalThis.ReadonlyArray<Protocol>;
  readonly RniEnhancedMetricsEnabled?: boolean;
  readonly TargetNameServerMetricsEnabled?: boolean;
  readonly Dns64Enabled?: boolean;
  readonly Ipv6InternetAccessEnabled?: boolean;
};

export const CreateResolverEndpointRequest = Schema.Struct({
  CreatorRequestId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  SecurityGroupIds: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Direction: ResolverEndpointDirection,
  IpAddresses: Schema.Array(IpAddressRequest)
    .check(
      Schema.isMinLength(2).annotate({
        expected: "a value with a length of at least 2",
      }),
    )
    .check(
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
  OutpostArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/op-[a-f0-9]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/op-[a-f0-9]{17}$",
        }),
      ),
  ),
  PreferredInstanceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
  ResolverEndpointType: Schema.optionalKey(ResolverEndpointType),
  Protocols: Schema.optionalKey(
    Schema.Array(Protocol)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  RniEnhancedMetricsEnabled: Schema.optionalKey(Schema.Boolean),
  TargetNameServerMetricsEnabled: Schema.optionalKey(Schema.Boolean),
  Dns64Enabled: Schema.optionalKey(Schema.Boolean),
  Ipv6InternetAccessEnabled: Schema.optionalKey(Schema.Boolean),
});

export type CreateResolverEndpointResponse = {
  readonly ResolverEndpoint?: ResolverEndpoint;
};

export const CreateResolverEndpointResponse = Schema.Struct({
  ResolverEndpoint: Schema.optionalKey(ResolverEndpoint),
});

export type CreateResolverQueryLogConfigRequest = {
  readonly Name: string;
  readonly DestinationArn: string;
  readonly CreatorRequestId: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateResolverQueryLogConfigRequest = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
      }),
    ),
  DestinationArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(600).annotate({
      expected: "a string with at most 600 code points",
    }),
  ),
  CreatorRequestId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
});

export type CreateResolverQueryLogConfigResponse = {
  readonly ResolverQueryLogConfig?: ResolverQueryLogConfig;
};

export const CreateResolverQueryLogConfigResponse = Schema.Struct({
  ResolverQueryLogConfig: Schema.optionalKey(ResolverQueryLogConfig),
});

export type CreateResolverRuleRequest = {
  readonly CreatorRequestId: string;
  readonly Name?: string;
  readonly RuleType: RuleTypeOption;
  readonly DomainName?: string;
  readonly TargetIps?: globalThis.ReadonlyArray<TargetAddress>;
  readonly ResolverEndpointId?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly DelegationRecord?: string;
};

export const CreateResolverRuleRequest = Schema.Struct({
  CreatorRequestId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  RuleType: RuleTypeOption,
  DomainName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  TargetIps: Schema.optionalKey(
    Schema.Array(TargetAddress).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  ResolverEndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
  DelegationRecord: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
});

export type CreateResolverRuleResponse = {
  readonly ResolverRule?: ResolverRule;
};

export const CreateResolverRuleResponse = Schema.Struct({
  ResolverRule: Schema.optionalKey(ResolverRule),
});

export type DeleteFirewallDomainListRequest = {
  readonly FirewallDomainListId: string;
};

export const DeleteFirewallDomainListRequest = Schema.Struct({
  FirewallDomainListId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type DeleteFirewallDomainListResponse = {
  readonly FirewallDomainList?: FirewallDomainList;
};

export const DeleteFirewallDomainListResponse = Schema.Struct({
  FirewallDomainList: Schema.optionalKey(FirewallDomainList),
});

export type DeleteFirewallRuleRequest = {
  readonly FirewallRuleGroupId: string;
  readonly FirewallDomainListId?: string;
  readonly FirewallThreatProtectionId?: string;
  readonly Qtype?: string;
};

export const DeleteFirewallRuleRequest = Schema.Struct({
  FirewallRuleGroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  FirewallDomainListId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  FirewallThreatProtectionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Qtype: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    ),
  ),
});

export type DeleteFirewallRuleResponse = {
  readonly FirewallRule?: FirewallRule;
};

export const DeleteFirewallRuleResponse = Schema.Struct({
  FirewallRule: Schema.optionalKey(FirewallRule),
});

export type DeleteFirewallRuleGroupRequest = {
  readonly FirewallRuleGroupId: string;
};

export const DeleteFirewallRuleGroupRequest = Schema.Struct({
  FirewallRuleGroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type DeleteFirewallRuleGroupResponse = {
  readonly FirewallRuleGroup?: FirewallRuleGroup;
};

export const DeleteFirewallRuleGroupResponse = Schema.Struct({
  FirewallRuleGroup: Schema.optionalKey(FirewallRuleGroup),
});

export type DeleteOutpostResolverRequest = { readonly Id: string };

export const DeleteOutpostResolverRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type DeleteOutpostResolverResponse = {
  readonly OutpostResolver?: OutpostResolver;
};

export const DeleteOutpostResolverResponse = Schema.Struct({
  OutpostResolver: Schema.optionalKey(OutpostResolver),
});

export type DeleteResolverEndpointRequest = {
  readonly ResolverEndpointId: string;
};

export const DeleteResolverEndpointRequest = Schema.Struct({
  ResolverEndpointId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type DeleteResolverEndpointResponse = {
  readonly ResolverEndpoint?: ResolverEndpoint;
};

export const DeleteResolverEndpointResponse = Schema.Struct({
  ResolverEndpoint: Schema.optionalKey(ResolverEndpoint),
});

export type DeleteResolverQueryLogConfigRequest = {
  readonly ResolverQueryLogConfigId: string;
};

export const DeleteResolverQueryLogConfigRequest = Schema.Struct({
  ResolverQueryLogConfigId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type DeleteResolverQueryLogConfigResponse = {
  readonly ResolverQueryLogConfig?: ResolverQueryLogConfig;
};

export const DeleteResolverQueryLogConfigResponse = Schema.Struct({
  ResolverQueryLogConfig: Schema.optionalKey(ResolverQueryLogConfig),
});

export type DeleteResolverRuleRequest = { readonly ResolverRuleId: string };

export const DeleteResolverRuleRequest = Schema.Struct({
  ResolverRuleId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type DeleteResolverRuleResponse = {
  readonly ResolverRule?: ResolverRule;
};

export const DeleteResolverRuleResponse = Schema.Struct({
  ResolverRule: Schema.optionalKey(ResolverRule),
});

export type ResourceInUseException = {
  readonly Message?: string;
  readonly ResourceType?: string;
};

export const ResourceInUseException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
  ResourceType: Schema.optionalKey(Schema.String),
});

export type DisassociateFirewallRuleGroupRequest = {
  readonly FirewallRuleGroupAssociationId: string;
};

export const DisassociateFirewallRuleGroupRequest = Schema.Struct({
  FirewallRuleGroupAssociationId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type DisassociateFirewallRuleGroupResponse = {
  readonly FirewallRuleGroupAssociation?: FirewallRuleGroupAssociation;
};

export const DisassociateFirewallRuleGroupResponse = Schema.Struct({
  FirewallRuleGroupAssociation: Schema.optionalKey(
    FirewallRuleGroupAssociation,
  ),
});

export type DisassociateResolverEndpointIpAddressRequest = {
  readonly ResolverEndpointId: string;
  readonly IpAddress: IpAddressUpdate;
};

export const DisassociateResolverEndpointIpAddressRequest = Schema.Struct({
  ResolverEndpointId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  IpAddress: IpAddressUpdate,
});

export type DisassociateResolverEndpointIpAddressResponse = {
  readonly ResolverEndpoint?: ResolverEndpoint;
};

export const DisassociateResolverEndpointIpAddressResponse = Schema.Struct({
  ResolverEndpoint: Schema.optionalKey(ResolverEndpoint),
});

export type DisassociateResolverQueryLogConfigRequest = {
  readonly ResolverQueryLogConfigId: string;
  readonly ResourceId: string;
};

export const DisassociateResolverQueryLogConfigRequest = Schema.Struct({
  ResolverQueryLogConfigId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type DisassociateResolverQueryLogConfigResponse = {
  readonly ResolverQueryLogConfigAssociation?: ResolverQueryLogConfigAssociation;
};

export const DisassociateResolverQueryLogConfigResponse = Schema.Struct({
  ResolverQueryLogConfigAssociation: Schema.optionalKey(
    ResolverQueryLogConfigAssociation,
  ),
});

export type DisassociateResolverRuleRequest = {
  readonly VPCId: string;
  readonly ResolverRuleId: string;
};

export const DisassociateResolverRuleRequest = Schema.Struct({
  VPCId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  ResolverRuleId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type DisassociateResolverRuleResponse = {
  readonly ResolverRuleAssociation?: ResolverRuleAssociation;
};

export const DisassociateResolverRuleResponse = Schema.Struct({
  ResolverRuleAssociation: Schema.optionalKey(ResolverRuleAssociation),
});

export type GetFirewallConfigRequest = { readonly ResourceId: string };

export const GetFirewallConfigRequest = Schema.Struct({
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type GetFirewallConfigResponse = {
  readonly FirewallConfig?: FirewallConfig;
};

export const GetFirewallConfigResponse = Schema.Struct({
  FirewallConfig: Schema.optionalKey(FirewallConfig),
});

export type GetFirewallDomainListRequest = {
  readonly FirewallDomainListId: string;
};

export const GetFirewallDomainListRequest = Schema.Struct({
  FirewallDomainListId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type GetFirewallDomainListResponse = {
  readonly FirewallDomainList?: FirewallDomainList;
};

export const GetFirewallDomainListResponse = Schema.Struct({
  FirewallDomainList: Schema.optionalKey(FirewallDomainList),
});

export type GetFirewallRuleGroupRequest = {
  readonly FirewallRuleGroupId: string;
};

export const GetFirewallRuleGroupRequest = Schema.Struct({
  FirewallRuleGroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type GetFirewallRuleGroupResponse = {
  readonly FirewallRuleGroup?: FirewallRuleGroup;
};

export const GetFirewallRuleGroupResponse = Schema.Struct({
  FirewallRuleGroup: Schema.optionalKey(FirewallRuleGroup),
});

export type GetFirewallRuleGroupAssociationRequest = {
  readonly FirewallRuleGroupAssociationId: string;
};

export const GetFirewallRuleGroupAssociationRequest = Schema.Struct({
  FirewallRuleGroupAssociationId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type GetFirewallRuleGroupAssociationResponse = {
  readonly FirewallRuleGroupAssociation?: FirewallRuleGroupAssociation;
};

export const GetFirewallRuleGroupAssociationResponse = Schema.Struct({
  FirewallRuleGroupAssociation: Schema.optionalKey(
    FirewallRuleGroupAssociation,
  ),
});

export type GetFirewallRuleGroupPolicyRequest = { readonly Arn: string };

export const GetFirewallRuleGroupPolicyRequest = Schema.Struct({
  Arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type GetFirewallRuleGroupPolicyResponse = {
  readonly FirewallRuleGroupPolicy?: string;
};

export const GetFirewallRuleGroupPolicyResponse = Schema.Struct({
  FirewallRuleGroupPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30000).annotate({
        expected: "a string with at most 30000 code points",
      }),
    ),
  ),
});

export type GetOutpostResolverRequest = { readonly Id: string };

export const GetOutpostResolverRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type GetOutpostResolverResponse = {
  readonly OutpostResolver?: OutpostResolver;
};

export const GetOutpostResolverResponse = Schema.Struct({
  OutpostResolver: Schema.optionalKey(OutpostResolver),
});

export type GetResolverConfigRequest = { readonly ResourceId: string };

export const GetResolverConfigRequest = Schema.Struct({
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type GetResolverConfigResponse = {
  readonly ResolverConfig?: ResolverConfig;
};

export const GetResolverConfigResponse = Schema.Struct({
  ResolverConfig: Schema.optionalKey(ResolverConfig),
});

export type GetResolverDnssecConfigRequest = { readonly ResourceId: string };

export const GetResolverDnssecConfigRequest = Schema.Struct({
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type GetResolverDnssecConfigResponse = {
  readonly ResolverDNSSECConfig?: ResolverDnssecConfig;
};

export const GetResolverDnssecConfigResponse = Schema.Struct({
  ResolverDNSSECConfig: Schema.optionalKey(ResolverDnssecConfig),
});

export type GetResolverEndpointRequest = {
  readonly ResolverEndpointId: string;
};

export const GetResolverEndpointRequest = Schema.Struct({
  ResolverEndpointId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type GetResolverEndpointResponse = {
  readonly ResolverEndpoint?: ResolverEndpoint;
};

export const GetResolverEndpointResponse = Schema.Struct({
  ResolverEndpoint: Schema.optionalKey(ResolverEndpoint),
});

export type GetResolverQueryLogConfigRequest = {
  readonly ResolverQueryLogConfigId: string;
};

export const GetResolverQueryLogConfigRequest = Schema.Struct({
  ResolverQueryLogConfigId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type GetResolverQueryLogConfigResponse = {
  readonly ResolverQueryLogConfig?: ResolverQueryLogConfig;
};

export const GetResolverQueryLogConfigResponse = Schema.Struct({
  ResolverQueryLogConfig: Schema.optionalKey(ResolverQueryLogConfig),
});

export type GetResolverQueryLogConfigAssociationRequest = {
  readonly ResolverQueryLogConfigAssociationId: string;
};

export const GetResolverQueryLogConfigAssociationRequest = Schema.Struct({
  ResolverQueryLogConfigAssociationId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type GetResolverQueryLogConfigAssociationResponse = {
  readonly ResolverQueryLogConfigAssociation?: ResolverQueryLogConfigAssociation;
};

export const GetResolverQueryLogConfigAssociationResponse = Schema.Struct({
  ResolverQueryLogConfigAssociation: Schema.optionalKey(
    ResolverQueryLogConfigAssociation,
  ),
});

export type GetResolverQueryLogConfigPolicyRequest = { readonly Arn: string };

export const GetResolverQueryLogConfigPolicyRequest = Schema.Struct({
  Arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type GetResolverQueryLogConfigPolicyResponse = {
  readonly ResolverQueryLogConfigPolicy?: string;
};

export const GetResolverQueryLogConfigPolicyResponse = Schema.Struct({
  ResolverQueryLogConfigPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30000).annotate({
        expected: "a string with at most 30000 code points",
      }),
    ),
  ),
});

export type UnknownResourceException = { readonly Message?: string };

export const UnknownResourceException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type GetResolverRuleRequest = { readonly ResolverRuleId: string };

export const GetResolverRuleRequest = Schema.Struct({
  ResolverRuleId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type GetResolverRuleResponse = { readonly ResolverRule?: ResolverRule };

export const GetResolverRuleResponse = Schema.Struct({
  ResolverRule: Schema.optionalKey(ResolverRule),
});

export type GetResolverRuleAssociationRequest = {
  readonly ResolverRuleAssociationId: string;
};

export const GetResolverRuleAssociationRequest = Schema.Struct({
  ResolverRuleAssociationId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
});

export type GetResolverRuleAssociationResponse = {
  readonly ResolverRuleAssociation?: ResolverRuleAssociation;
};

export const GetResolverRuleAssociationResponse = Schema.Struct({
  ResolverRuleAssociation: Schema.optionalKey(ResolverRuleAssociation),
});

export type GetResolverRulePolicyRequest = { readonly Arn: string };

export const GetResolverRulePolicyRequest = Schema.Struct({
  Arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
});

export type GetResolverRulePolicyResponse = {
  readonly ResolverRulePolicy?: string;
};

export const GetResolverRulePolicyResponse = Schema.Struct({
  ResolverRulePolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(30000).annotate({
        expected: "a string with at most 30000 code points",
      }),
    ),
  ),
});

export type ImportFirewallDomainsRequest = {
  readonly FirewallDomainListId: string;
  readonly Operation: FirewallDomainImportOperation;
  readonly DomainFileUrl: string;
};

export const ImportFirewallDomainsRequest = Schema.Struct({
  FirewallDomainListId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  Operation: FirewallDomainImportOperation,
  DomainFileUrl: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
});

export type ImportFirewallDomainsResponse = {
  readonly Id?: string;
  readonly Name?: string;
  readonly Status?: FirewallDomainListStatus;
  readonly StatusMessage?: string;
};

export const ImportFirewallDomainsResponse = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  Status: Schema.optionalKey(FirewallDomainListStatus),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
});

export type ListFirewallConfigsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListFirewallConfigsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListFirewallConfigsResponse = {
  readonly NextToken?: string;
  readonly FirewallConfigs?: globalThis.ReadonlyArray<FirewallConfig>;
};

export const ListFirewallConfigsResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  FirewallConfigs: Schema.optionalKey(Schema.Array(FirewallConfig)),
});

export type ListFirewallDomainListsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListFirewallDomainListsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListFirewallDomainListsResponse = {
  readonly NextToken?: string;
  readonly FirewallDomainLists?: globalThis.ReadonlyArray<FirewallDomainListMetadata>;
};

export const ListFirewallDomainListsResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  FirewallDomainLists: Schema.optionalKey(
    Schema.Array(FirewallDomainListMetadata),
  ),
});

export type ListFirewallDomainsRequest = {
  readonly FirewallDomainListId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListFirewallDomainsRequest = Schema.Struct({
  FirewallDomainListId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(5000).annotate({
          expected: "a value less than or equal to 5000",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListFirewallDomainsResponse = {
  readonly NextToken?: string;
  readonly Domains?: globalThis.ReadonlyArray<string>;
};

export const ListFirewallDomainsResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  Domains: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
    ),
  ),
});

export type ListFirewallRuleGroupAssociationsRequest = {
  readonly FirewallRuleGroupId?: string;
  readonly VpcId?: string;
  readonly Priority?: number;
  readonly Status?: FirewallRuleGroupAssociationStatus;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListFirewallRuleGroupAssociationsRequest = Schema.Struct({
  FirewallRuleGroupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  VpcId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Status: Schema.optionalKey(FirewallRuleGroupAssociationStatus),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListFirewallRuleGroupAssociationsResponse = {
  readonly NextToken?: string;
  readonly FirewallRuleGroupAssociations?: globalThis.ReadonlyArray<FirewallRuleGroupAssociation>;
};

export const ListFirewallRuleGroupAssociationsResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  FirewallRuleGroupAssociations: Schema.optionalKey(
    Schema.Array(FirewallRuleGroupAssociation),
  ),
});

export type ListFirewallRuleGroupsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListFirewallRuleGroupsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListFirewallRuleGroupsResponse = {
  readonly NextToken?: string;
  readonly FirewallRuleGroups?: globalThis.ReadonlyArray<FirewallRuleGroupMetadata>;
};

export const ListFirewallRuleGroupsResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  FirewallRuleGroups: Schema.optionalKey(
    Schema.Array(FirewallRuleGroupMetadata),
  ),
});

export type ListFirewallRuleTypesRequest = {
  readonly RuleType?: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListFirewallRuleTypesRequest = Schema.Struct({
  RuleType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListFirewallRuleTypesResponse = {
  readonly FirewallRuleTypes?: globalThis.ReadonlyArray<FirewallRuleTypeDefinition>;
  readonly NextToken?: string;
};

export const ListFirewallRuleTypesResponse = Schema.Struct({
  FirewallRuleTypes: Schema.optionalKey(
    Schema.Array(FirewallRuleTypeDefinition),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListFirewallRulesRequest = {
  readonly FirewallRuleGroupId: string;
  readonly Priority?: number;
  readonly Action?: Action;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListFirewallRulesRequest = Schema.Struct({
  FirewallRuleGroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Action: Schema.optionalKey(Action),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListFirewallRulesResponse = {
  readonly NextToken?: string;
  readonly FirewallRules?: globalThis.ReadonlyArray<FirewallRule>;
};

export const ListFirewallRulesResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  FirewallRules: Schema.optionalKey(Schema.Array(FirewallRule)),
});

export type ListOutpostResolversRequest = {
  readonly OutpostArn?: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListOutpostResolversRequest = Schema.Struct({
  OutpostArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/op-[a-f0-9]{17}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z-]+)?:outposts:[a-z\\d-]+:\\d{12}:outpost\\/op-[a-f0-9]{17}$",
        }),
      ),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListOutpostResolversResponse = {
  readonly OutpostResolvers?: globalThis.ReadonlyArray<OutpostResolver>;
  readonly NextToken?: string;
};

export const ListOutpostResolversResponse = Schema.Struct({
  OutpostResolvers: Schema.optionalKey(Schema.Array(OutpostResolver)),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListResolverConfigsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListResolverConfigsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListResolverConfigsResponse = {
  readonly NextToken?: string;
  readonly ResolverConfigs?: globalThis.ReadonlyArray<ResolverConfig>;
};

export const ListResolverConfigsResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  ResolverConfigs: Schema.optionalKey(Schema.Array(ResolverConfig)),
});

export type InvalidNextTokenException = { readonly Message?: string };

export const InvalidNextTokenException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ListResolverDnssecConfigsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const ListResolverDnssecConfigsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
});

export type ListResolverDnssecConfigsResponse = {
  readonly NextToken?: string;
  readonly ResolverDnssecConfigs?: globalThis.ReadonlyArray<ResolverDnssecConfig>;
};

export const ListResolverDnssecConfigsResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  ResolverDnssecConfigs: Schema.optionalKey(Schema.Array(ResolverDnssecConfig)),
});

export type ListResolverEndpointIpAddressesRequest = {
  readonly ResolverEndpointId: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListResolverEndpointIpAddressesRequest = Schema.Struct({
  ResolverEndpointId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListResolverEndpointIpAddressesResponse = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly IpAddresses?: globalThis.ReadonlyArray<IpAddressResponse>;
};

export const ListResolverEndpointIpAddressesResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  IpAddresses: Schema.optionalKey(Schema.Array(IpAddressResponse)),
});

export type ListResolverEndpointsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const ListResolverEndpointsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
});

export type ListResolverEndpointsResponse = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly ResolverEndpoints?: globalThis.ReadonlyArray<ResolverEndpoint>;
};

export const ListResolverEndpointsResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  ResolverEndpoints: Schema.optionalKey(Schema.Array(ResolverEndpoint)),
});

export type ListResolverQueryLogConfigAssociationsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly SortBy?: string;
  readonly SortOrder?: SortOrder;
};

export const ListResolverQueryLogConfigAssociationsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  SortBy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  SortOrder: Schema.optionalKey(SortOrder),
});

export type ListResolverQueryLogConfigAssociationsResponse = {
  readonly NextToken?: string;
  readonly TotalCount?: number;
  readonly TotalFilteredCount?: number;
  readonly ResolverQueryLogConfigAssociations?: globalThis.ReadonlyArray<ResolverQueryLogConfigAssociation>;
};

export const ListResolverQueryLogConfigAssociationsResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  TotalCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  TotalFilteredCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ResolverQueryLogConfigAssociations: Schema.optionalKey(
    Schema.Array(ResolverQueryLogConfigAssociation),
  ),
});

export type ListResolverQueryLogConfigsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
  readonly SortBy?: string;
  readonly SortOrder?: SortOrder;
};

export const ListResolverQueryLogConfigsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
  SortBy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  SortOrder: Schema.optionalKey(SortOrder),
});

export type ListResolverQueryLogConfigsResponse = {
  readonly NextToken?: string;
  readonly TotalCount?: number;
  readonly TotalFilteredCount?: number;
  readonly ResolverQueryLogConfigs?: globalThis.ReadonlyArray<ResolverQueryLogConfig>;
};

export const ListResolverQueryLogConfigsResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  TotalCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  TotalFilteredCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  ResolverQueryLogConfigs: Schema.optionalKey(
    Schema.Array(ResolverQueryLogConfig),
  ),
});

export type ListResolverRuleAssociationsRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const ListResolverRuleAssociationsRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
});

export type ListResolverRuleAssociationsResponse = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly ResolverRuleAssociations?: globalThis.ReadonlyArray<ResolverRuleAssociation>;
};

export const ListResolverRuleAssociationsResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  ResolverRuleAssociations: Schema.optionalKey(
    Schema.Array(ResolverRuleAssociation),
  ),
});

export type ListResolverRulesRequest = {
  readonly MaxResults?: number;
  readonly NextToken?: string;
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const ListResolverRulesRequest = Schema.Struct({
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
  Filters: Schema.optionalKey(Schema.Array(Filter)),
});

export type ListResolverRulesResponse = {
  readonly NextToken?: string;
  readonly MaxResults?: number;
  readonly ResolverRules?: globalThis.ReadonlyArray<ResolverRule>;
};

export const ListResolverRulesResponse = Schema.Struct({
  NextToken: Schema.optionalKey(Schema.String),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  ResolverRules: Schema.optionalKey(Schema.Array(ResolverRule)),
});

export type ListTagsForResourceRequest = {
  readonly ResourceArn: string;
  readonly MaxResults?: number;
  readonly NextToken?: string;
};

export const ListTagsForResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  MaxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type ListTagsForResourceResponse = {
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly NextToken?: string;
};

export const ListTagsForResourceResponse = Schema.Struct({
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
  NextToken: Schema.optionalKey(Schema.String),
});

export type PutFirewallRuleGroupPolicyRequest = {
  readonly Arn: string;
  readonly FirewallRuleGroupPolicy: string;
};

export const PutFirewallRuleGroupPolicyRequest = Schema.Struct({
  Arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  FirewallRuleGroupPolicy: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(30000).annotate({
      expected: "a string with at most 30000 code points",
    }),
  ),
});

export type PutFirewallRuleGroupPolicyResponse = {
  readonly ReturnValue?: boolean;
};

export const PutFirewallRuleGroupPolicyResponse = Schema.Struct({
  ReturnValue: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type PutResolverQueryLogConfigPolicyRequest = {
  readonly Arn: string;
  readonly ResolverQueryLogConfigPolicy: string;
};

export const PutResolverQueryLogConfigPolicyRequest = Schema.Struct({
  Arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  ResolverQueryLogConfigPolicy: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(30000).annotate({
      expected: "a string with at most 30000 code points",
    }),
  ),
});

export type PutResolverQueryLogConfigPolicyResponse = {
  readonly ReturnValue?: boolean;
};

export const PutResolverQueryLogConfigPolicyResponse = Schema.Struct({
  ReturnValue: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type InvalidPolicyDocument = { readonly Message?: string };

export const InvalidPolicyDocument = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type PutResolverRulePolicyRequest = {
  readonly Arn: string;
  readonly ResolverRulePolicy: string;
};

export const PutResolverRulePolicyRequest = Schema.Struct({
  Arn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  ResolverRulePolicy: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(30000).annotate({
      expected: "a string with at most 30000 code points",
    }),
  ),
});

export type PutResolverRulePolicyResponse = { readonly ReturnValue?: boolean };

export const PutResolverRulePolicyResponse = Schema.Struct({
  ReturnValue: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type TagResourceRequest = {
  readonly ResourceArn: string;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const TagResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Tags: Schema.Array(Tag)
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
});

export type InvalidTagException = { readonly Message?: string };

export const InvalidTagException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type UntagResourceRequest = {
  readonly ResourceArn: string;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  ResourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  TagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(200).annotate({
        expected: "a value with a length of at most 200",
      }),
    ),
});

export type UpdateFirewallConfigRequest = {
  readonly ResourceId: string;
  readonly FirewallFailOpen: FirewallFailOpenStatus;
};

export const UpdateFirewallConfigRequest = Schema.Struct({
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  FirewallFailOpen: FirewallFailOpenStatus,
});

export type UpdateFirewallConfigResponse = {
  readonly FirewallConfig?: FirewallConfig;
};

export const UpdateFirewallConfigResponse = Schema.Struct({
  FirewallConfig: Schema.optionalKey(FirewallConfig),
});

export type UpdateFirewallDomainsRequest = {
  readonly FirewallDomainListId: string;
  readonly Operation: FirewallDomainUpdateOperation;
  readonly Domains: globalThis.ReadonlyArray<string>;
};

export const UpdateFirewallDomainsRequest = Schema.Struct({
  FirewallDomainListId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  Operation: FirewallDomainUpdateOperation,
  Domains: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
});

export type UpdateFirewallDomainsResponse = {
  readonly Id?: string;
  readonly Name?: string;
  readonly Status?: FirewallDomainListStatus;
  readonly StatusMessage?: string;
};

export const UpdateFirewallDomainsResponse = Schema.Struct({
  Id: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  Status: Schema.optionalKey(FirewallDomainListStatus),
  StatusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
});

export type UpdateFirewallRuleRequest = {
  readonly FirewallRuleGroupId: string;
  readonly FirewallDomainListId?: string;
  readonly FirewallThreatProtectionId?: string;
  readonly Priority?: number;
  readonly Action?: Action;
  readonly BlockResponse?: BlockResponse;
  readonly BlockOverrideDomain?: string;
  readonly BlockOverrideDnsType?: BlockOverrideDnsType;
  readonly BlockOverrideTtl?: number;
  readonly Name?: string;
  readonly FirewallDomainRedirectionAction?: FirewallDomainRedirectionAction;
  readonly Qtype?: string;
  readonly DnsThreatProtection?: DnsThreatProtection;
  readonly ConfidenceThreshold?: ConfidenceThreshold;
  readonly FirewallRuleType?: FirewallRuleType;
};

export const UpdateFirewallRuleRequest = Schema.Struct({
  FirewallRuleGroupId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  FirewallDomainListId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  FirewallThreatProtectionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  Action: Schema.optionalKey(Action),
  BlockResponse: Schema.optionalKey(BlockResponse),
  BlockOverrideDomain: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  BlockOverrideDnsType: Schema.optionalKey(BlockOverrideDnsType),
  BlockOverrideTtl: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  FirewallDomainRedirectionAction: Schema.optionalKey(
    FirewallDomainRedirectionAction,
  ),
  Qtype: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(16).annotate({
        expected: "a string with at most 16 code points",
      }),
    ),
  ),
  DnsThreatProtection: Schema.optionalKey(DnsThreatProtection),
  ConfidenceThreshold: Schema.optionalKey(ConfidenceThreshold),
  FirewallRuleType: Schema.optionalKey(FirewallRuleType),
});

export type UpdateFirewallRuleResponse = {
  readonly FirewallRule?: FirewallRule;
};

export const UpdateFirewallRuleResponse = Schema.Struct({
  FirewallRule: Schema.optionalKey(FirewallRule),
});

export type UpdateFirewallRuleGroupAssociationRequest = {
  readonly FirewallRuleGroupAssociationId: string;
  readonly Priority?: number;
  readonly MutationProtection?: MutationProtectionStatus;
  readonly Name?: string;
};

export const UpdateFirewallRuleGroupAssociationRequest = Schema.Struct({
  FirewallRuleGroupAssociationId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  Priority: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  MutationProtection: Schema.optionalKey(MutationProtectionStatus),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
});

export type UpdateFirewallRuleGroupAssociationResponse = {
  readonly FirewallRuleGroupAssociation?: FirewallRuleGroupAssociation;
};

export const UpdateFirewallRuleGroupAssociationResponse = Schema.Struct({
  FirewallRuleGroupAssociation: Schema.optionalKey(
    FirewallRuleGroupAssociation,
  ),
});

export type UpdateOutpostResolverRequest = {
  readonly Id: string;
  readonly Name?: string;
  readonly InstanceCount?: number;
  readonly PreferredInstanceType?: string;
};

export const UpdateOutpostResolverRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  InstanceCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  PreferredInstanceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
});

export type UpdateOutpostResolverResponse = {
  readonly OutpostResolver?: OutpostResolver;
};

export const UpdateOutpostResolverResponse = Schema.Struct({
  OutpostResolver: Schema.optionalKey(OutpostResolver),
});

export type UpdateResolverConfigRequest = {
  readonly ResourceId: string;
  readonly AutodefinedReverseFlag: AutodefinedReverseFlag;
};

export const UpdateResolverConfigRequest = Schema.Struct({
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  AutodefinedReverseFlag: AutodefinedReverseFlag,
});

export type UpdateResolverConfigResponse = {
  readonly ResolverConfig?: ResolverConfig;
};

export const UpdateResolverConfigResponse = Schema.Struct({
  ResolverConfig: Schema.optionalKey(ResolverConfig),
});

export type UpdateResolverDnssecConfigRequest = {
  readonly ResourceId: string;
  readonly Validation: Validation;
};

export const UpdateResolverDnssecConfigRequest = Schema.Struct({
  ResourceId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  Validation: Validation,
});

export type UpdateResolverDnssecConfigResponse = {
  readonly ResolverDNSSECConfig?: ResolverDnssecConfig;
};

export const UpdateResolverDnssecConfigResponse = Schema.Struct({
  ResolverDNSSECConfig: Schema.optionalKey(ResolverDnssecConfig),
});

export type UpdateResolverEndpointRequest = {
  readonly ResolverEndpointId: string;
  readonly Name?: string;
  readonly ResolverEndpointType?: ResolverEndpointType;
  readonly UpdateIpAddresses?: globalThis.ReadonlyArray<UpdateIpAddress>;
  readonly Protocols?: globalThis.ReadonlyArray<Protocol>;
  readonly RniEnhancedMetricsEnabled?: boolean;
  readonly TargetNameServerMetricsEnabled?: boolean;
  readonly Dns64Enabled?: boolean;
  readonly Ipv6InternetAccessEnabled?: boolean;
};

export const UpdateResolverEndpointRequest = Schema.Struct({
  ResolverEndpointId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(?!^[0-9]+$)([a-zA-Z0-9\\-_' ']+)$",
        }),
      ),
  ),
  ResolverEndpointType: Schema.optionalKey(ResolverEndpointType),
  UpdateIpAddresses: Schema.optionalKey(
    Schema.Array(UpdateIpAddress)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  Protocols: Schema.optionalKey(
    Schema.Array(Protocol)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  RniEnhancedMetricsEnabled: Schema.optionalKey(Schema.Boolean),
  TargetNameServerMetricsEnabled: Schema.optionalKey(Schema.Boolean),
  Dns64Enabled: Schema.optionalKey(Schema.Boolean),
  Ipv6InternetAccessEnabled: Schema.optionalKey(Schema.Boolean),
});

export type UpdateResolverEndpointResponse = {
  readonly ResolverEndpoint?: ResolverEndpoint;
};

export const UpdateResolverEndpointResponse = Schema.Struct({
  ResolverEndpoint: Schema.optionalKey(ResolverEndpoint),
});

export type UpdateResolverRuleRequest = {
  readonly ResolverRuleId: string;
  readonly Config: ResolverRuleConfig;
};

export const UpdateResolverRuleRequest = Schema.Struct({
  ResolverRuleId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  Config: ResolverRuleConfig,
});

export type UpdateResolverRuleResponse = {
  readonly ResolverRule?: ResolverRule;
};

export const UpdateResolverRuleResponse = Schema.Struct({
  ResolverRule: Schema.optionalKey(ResolverRule),
});
