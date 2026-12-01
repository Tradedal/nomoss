// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws/rest-xml-codecs";
import { Schema } from "effect";

export type Certificate = {
  readonly CertificateArn?: string;
  readonly IsDefault?: boolean;
};

export const Certificate = awsXmlStruct(
  Schema.Struct({
    CertificateArn: Schema.optionalKey(Schema.String),
    IsDefault: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "Certificate" }),
);

export type Tag = { readonly Key: string; readonly Value?: string };

export const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
      }),
    ),
  Value: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
        }),
      ),
  ),
}).annotate({ identifier: "Tag" });

export type RevocationType = "CRL";

export const RevocationType = Schema.Literal("CRL").annotate({
  identifier: "RevocationType",
});

export type RevocationContent = {
  readonly S3Bucket?: string;
  readonly S3Key?: string;
  readonly S3ObjectVersion?: string;
  readonly RevocationType?: RevocationType;
};

export const RevocationContent = awsXmlStruct(
  Schema.Struct({
    S3Bucket: Schema.optionalKey(Schema.String),
    S3Key: Schema.optionalKey(Schema.String),
    S3ObjectVersion: Schema.optionalKey(Schema.String),
    RevocationType: Schema.optionalKey(RevocationType),
  }).annotate({ identifier: "RevocationContent" }),
);

export type TrustStoreRevocation = {
  readonly TrustStoreArn?: string;
  readonly RevocationId?: number;
  readonly RevocationType?: RevocationType;
  readonly NumberOfRevokedEntries?: number;
};

export const TrustStoreRevocation = awsXmlStruct(
  Schema.Struct({
    TrustStoreArn: Schema.optionalKey(Schema.String),
    RevocationId: Schema.optionalKey(Schema.Finite),
    RevocationType: Schema.optionalKey(RevocationType),
    NumberOfRevokedEntries: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "TrustStoreRevocation" }),
);

export type ProtocolEnum =
  | "HTTP"
  | "HTTPS"
  | "TCP"
  | "TLS"
  | "UDP"
  | "TCP_UDP"
  | "GENEVE"
  | "QUIC"
  | "TCP_QUIC";

export const ProtocolEnum = Schema.Literals([
  "HTTP",
  "HTTPS",
  "TCP",
  "TLS",
  "UDP",
  "TCP_UDP",
  "GENEVE",
  "QUIC",
  "TCP_QUIC",
]).annotate({ identifier: "ProtocolEnum" });

export type ActionTypeEnum =
  | "forward"
  | "authenticate-oidc"
  | "authenticate-cognito"
  | "redirect"
  | "fixed-response"
  | "jwt-validation";

export const ActionTypeEnum = Schema.Literals([
  "forward",
  "authenticate-oidc",
  "authenticate-cognito",
  "redirect",
  "fixed-response",
  "jwt-validation",
]).annotate({ identifier: "ActionTypeEnum" });

export type AuthenticateOidcActionAuthenticationRequestExtraParams = {
  readonly [x: string]: string;
};

export const AuthenticateOidcActionAuthenticationRequestExtraParams =
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      expected: "an object with property names matching the schema",
      identifier: "AuthenticateOidcActionAuthenticationRequestExtraParams",
    }),
  );

export type AuthenticateOidcActionConditionalBehaviorEnum =
  | "deny"
  | "allow"
  | "authenticate";

export const AuthenticateOidcActionConditionalBehaviorEnum = Schema.Literals([
  "deny",
  "allow",
  "authenticate",
]).annotate({ identifier: "AuthenticateOidcActionConditionalBehaviorEnum" });

export type AuthenticateOidcActionConfig = {
  readonly Issuer: string;
  readonly AuthorizationEndpoint: string;
  readonly TokenEndpoint: string;
  readonly UserInfoEndpoint: string;
  readonly ClientId: string;
  readonly ClientSecret?: string;
  readonly SessionCookieName?: string;
  readonly Scope?: string;
  readonly SessionTimeout?: number;
  readonly AuthenticationRequestExtraParams?: AuthenticateOidcActionAuthenticationRequestExtraParams;
  readonly OnUnauthenticatedRequest?: AuthenticateOidcActionConditionalBehaviorEnum;
  readonly UseExistingClientSecret?: boolean;
};

export const AuthenticateOidcActionConfig = Schema.Struct({
  Issuer: Schema.String,
  AuthorizationEndpoint: Schema.String,
  TokenEndpoint: Schema.String,
  UserInfoEndpoint: Schema.String,
  ClientId: Schema.String,
  ClientSecret: Schema.optionalKey(Schema.String),
  SessionCookieName: Schema.optionalKey(Schema.String),
  Scope: Schema.optionalKey(Schema.String),
  SessionTimeout: Schema.optionalKey(Schema.Finite),
  AuthenticationRequestExtraParams: Schema.optionalKey(
    awsXmlMap(
      AuthenticateOidcActionAuthenticationRequestExtraParams,
      "key",
      "value",
      false,
      true,
    ),
  ),
  OnUnauthenticatedRequest: Schema.optionalKey(
    AuthenticateOidcActionConditionalBehaviorEnum,
  ),
  UseExistingClientSecret: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "AuthenticateOidcActionConfig" });

export type AuthenticateCognitoActionAuthenticationRequestExtraParams = {
  readonly [x: string]: string;
};

export const AuthenticateCognitoActionAuthenticationRequestExtraParams =
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      expected: "an object with property names matching the schema",
      identifier: "AuthenticateCognitoActionAuthenticationRequestExtraParams",
    }),
  );

export type AuthenticateCognitoActionConditionalBehaviorEnum =
  | "deny"
  | "allow"
  | "authenticate";

export const AuthenticateCognitoActionConditionalBehaviorEnum = Schema.Literals(
  ["deny", "allow", "authenticate"],
).annotate({ identifier: "AuthenticateCognitoActionConditionalBehaviorEnum" });

export type AuthenticateCognitoActionConfig = {
  readonly UserPoolArn: string;
  readonly UserPoolClientId: string;
  readonly UserPoolDomain: string;
  readonly SessionCookieName?: string;
  readonly Scope?: string;
  readonly SessionTimeout?: number;
  readonly AuthenticationRequestExtraParams?: AuthenticateCognitoActionAuthenticationRequestExtraParams;
  readonly OnUnauthenticatedRequest?: AuthenticateCognitoActionConditionalBehaviorEnum;
};

export const AuthenticateCognitoActionConfig = Schema.Struct({
  UserPoolArn: Schema.String,
  UserPoolClientId: Schema.String,
  UserPoolDomain: Schema.String,
  SessionCookieName: Schema.optionalKey(Schema.String),
  Scope: Schema.optionalKey(Schema.String),
  SessionTimeout: Schema.optionalKey(Schema.Finite),
  AuthenticationRequestExtraParams: Schema.optionalKey(
    awsXmlMap(
      AuthenticateCognitoActionAuthenticationRequestExtraParams,
      "key",
      "value",
      false,
      true,
    ),
  ),
  OnUnauthenticatedRequest: Schema.optionalKey(
    AuthenticateCognitoActionConditionalBehaviorEnum,
  ),
}).annotate({ identifier: "AuthenticateCognitoActionConfig" });

export type RedirectActionStatusCodeEnum = "HTTP_301" | "HTTP_302";

export const RedirectActionStatusCodeEnum = Schema.Literals([
  "HTTP_301",
  "HTTP_302",
]).annotate({ identifier: "RedirectActionStatusCodeEnum" });

export type RedirectActionConfig = {
  readonly Protocol?: string;
  readonly Port?: string;
  readonly Host?: string;
  readonly Path?: string;
  readonly Query?: string;
  readonly StatusCode: RedirectActionStatusCodeEnum;
};

export const RedirectActionConfig = Schema.Struct({
  Protocol: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^(HTTPS?|#\\{protocol\\})$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^(HTTPS?|#\\{protocol\\})$",
      }),
    ),
  ),
  Port: Schema.optionalKey(Schema.String),
  Host: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Path: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Query: Schema.optionalKey(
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
  StatusCode: RedirectActionStatusCodeEnum,
}).annotate({ identifier: "RedirectActionConfig" });

export type FixedResponseActionConfig = {
  readonly MessageBody?: string;
  readonly StatusCode: string;
  readonly ContentType?: string;
};

export const FixedResponseActionConfig = Schema.Struct({
  MessageBody: Schema.optionalKey(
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
  StatusCode: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^(2|4|5)\\d\\d$", "u")).annotate({
      expected: "a string matching the RegExp ^(2|4|5)\\d\\d$",
    }),
  ),
  ContentType: Schema.optionalKey(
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
}).annotate({ identifier: "FixedResponseActionConfig" });

export type TargetGroupTuple = {
  readonly TargetGroupArn?: string;
  readonly Weight?: number;
};

export const TargetGroupTuple = awsXmlStruct(
  Schema.Struct({
    TargetGroupArn: Schema.optionalKey(Schema.String),
    Weight: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "TargetGroupTuple" }),
);

export type TargetGroupStickinessConfig = {
  readonly Enabled?: boolean;
  readonly DurationSeconds?: number;
};

export const TargetGroupStickinessConfig = awsXmlStruct(
  Schema.Struct({
    Enabled: Schema.optionalKey(Schema.Boolean),
    DurationSeconds: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "TargetGroupStickinessConfig" }),
);

export type ForwardActionConfig = {
  readonly TargetGroups?: globalThis.ReadonlyArray<TargetGroupTuple>;
  readonly TargetGroupStickinessConfig?: TargetGroupStickinessConfig;
};

export const ForwardActionConfig = awsXmlStruct(
  Schema.Struct({
    TargetGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(TargetGroupTuple), "member", true),
    ),
    TargetGroupStickinessConfig: Schema.optionalKey(
      TargetGroupStickinessConfig,
    ),
  }).annotate({ identifier: "ForwardActionConfig" }),
);

export type JwtValidationActionAdditionalClaimFormatEnum =
  | "single-string"
  | "string-array"
  | "space-separated-values";

export const JwtValidationActionAdditionalClaimFormatEnum = Schema.Literals([
  "single-string",
  "string-array",
  "space-separated-values",
]).annotate({ identifier: "JwtValidationActionAdditionalClaimFormatEnum" });

export type JwtValidationActionAdditionalClaim = {
  readonly Format: JwtValidationActionAdditionalClaimFormatEnum;
  readonly Name: string;
  readonly Values: globalThis.ReadonlyArray<string>;
};

export const JwtValidationActionAdditionalClaim = Schema.Struct({
  Format: JwtValidationActionAdditionalClaimFormatEnum,
  Name: Schema.String,
  Values: awsXmlList(Schema.Array(Schema.String), "member", true),
}).annotate({ identifier: "JwtValidationActionAdditionalClaim" });

export type JwtValidationActionConfig = {
  readonly JwksEndpoint: string;
  readonly Issuer: string;
  readonly AdditionalClaims?: globalThis.ReadonlyArray<JwtValidationActionAdditionalClaim>;
};

export const JwtValidationActionConfig = Schema.Struct({
  JwksEndpoint: Schema.String,
  Issuer: Schema.String,
  AdditionalClaims: Schema.optionalKey(
    awsXmlList(
      Schema.Array(JwtValidationActionAdditionalClaim),
      "member",
      true,
    ),
  ),
}).annotate({ identifier: "JwtValidationActionConfig" });

export type Action = {
  readonly Type: ActionTypeEnum;
  readonly TargetGroupArn?: string;
  readonly AuthenticateOidcConfig?: AuthenticateOidcActionConfig;
  readonly AuthenticateCognitoConfig?: AuthenticateCognitoActionConfig;
  readonly Order?: number;
  readonly RedirectConfig?: RedirectActionConfig;
  readonly FixedResponseConfig?: FixedResponseActionConfig;
  readonly ForwardConfig?: ForwardActionConfig;
  readonly JwtValidationConfig?: JwtValidationActionConfig;
};

export const Action = Schema.Struct({
  Type: ActionTypeEnum,
  TargetGroupArn: Schema.optionalKey(Schema.String),
  AuthenticateOidcConfig: Schema.optionalKey(AuthenticateOidcActionConfig),
  AuthenticateCognitoConfig: Schema.optionalKey(
    AuthenticateCognitoActionConfig,
  ),
  Order: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(50000).annotate({
        expected: "a value less than or equal to 50000",
      }),
    ),
  ),
  RedirectConfig: Schema.optionalKey(RedirectActionConfig),
  FixedResponseConfig: Schema.optionalKey(FixedResponseActionConfig),
  ForwardConfig: Schema.optionalKey(ForwardActionConfig),
  JwtValidationConfig: Schema.optionalKey(JwtValidationActionConfig),
}).annotate({ identifier: "Action" });

export type TrustStoreAssociationStatusEnum = "active" | "removed";

export const TrustStoreAssociationStatusEnum = Schema.Literals([
  "active",
  "removed",
]).annotate({ identifier: "TrustStoreAssociationStatusEnum" });

export type AdvertiseTrustStoreCaNamesEnum = "on" | "off";

export const AdvertiseTrustStoreCaNamesEnum = Schema.Literals([
  "on",
  "off",
]).annotate({ identifier: "AdvertiseTrustStoreCaNamesEnum" });

export type MutualAuthenticationAttributes = {
  readonly Mode?: string;
  readonly TrustStoreArn?: string;
  readonly IgnoreClientCertificateExpiry?: boolean;
  readonly TrustStoreAssociationStatus?: TrustStoreAssociationStatusEnum;
  readonly AdvertiseTrustStoreCaNames?: AdvertiseTrustStoreCaNamesEnum;
};

export const MutualAuthenticationAttributes = awsXmlStruct(
  Schema.Struct({
    Mode: Schema.optionalKey(Schema.String),
    TrustStoreArn: Schema.optionalKey(Schema.String),
    IgnoreClientCertificateExpiry: Schema.optionalKey(Schema.Boolean),
    TrustStoreAssociationStatus: Schema.optionalKey(
      TrustStoreAssociationStatusEnum,
    ),
    AdvertiseTrustStoreCaNames: Schema.optionalKey(
      AdvertiseTrustStoreCaNamesEnum,
    ),
  }).annotate({ identifier: "MutualAuthenticationAttributes" }),
);

export type Listener = {
  readonly ListenerArn?: string;
  readonly LoadBalancerArn?: string;
  readonly Port?: number;
  readonly Protocol?: ProtocolEnum;
  readonly Certificates?: globalThis.ReadonlyArray<Certificate>;
  readonly SslPolicy?: string;
  readonly DefaultActions?: globalThis.ReadonlyArray<Action>;
  readonly AlpnPolicy?: globalThis.ReadonlyArray<string>;
  readonly MutualAuthentication?: MutualAuthenticationAttributes;
};

export const Listener = awsXmlStruct(
  Schema.Struct({
    ListenerArn: Schema.optionalKey(Schema.String),
    LoadBalancerArn: Schema.optionalKey(Schema.String),
    Port: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    Protocol: Schema.optionalKey(ProtocolEnum),
    Certificates: Schema.optionalKey(
      awsXmlList(Schema.Array(Certificate), "member", true),
    ),
    SslPolicy: Schema.optionalKey(Schema.String),
    DefaultActions: Schema.optionalKey(
      awsXmlList(Schema.Array(Action), "member", true),
    ),
    AlpnPolicy: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    MutualAuthentication: Schema.optionalKey(MutualAuthenticationAttributes),
  }).annotate({ identifier: "Listener" }),
);

export type SubnetMapping = {
  readonly SubnetId?: string;
  readonly AllocationId?: string;
  readonly PrivateIPv4Address?: string;
  readonly IPv6Address?: string;
  readonly SourceNatIpv6Prefix?: string;
};

export const SubnetMapping = awsXmlStruct(
  Schema.Struct({
    SubnetId: Schema.optionalKey(Schema.String),
    AllocationId: Schema.optionalKey(Schema.String),
    PrivateIPv4Address: Schema.optionalKey(Schema.String),
    IPv6Address: Schema.optionalKey(Schema.String),
    SourceNatIpv6Prefix: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "SubnetMapping" }),
);

export type LoadBalancerSchemeEnum = "internet-facing" | "internal";

export const LoadBalancerSchemeEnum = Schema.Literals([
  "internet-facing",
  "internal",
]).annotate({ identifier: "LoadBalancerSchemeEnum" });

export type LoadBalancerTypeEnum = "application" | "network" | "gateway";

export const LoadBalancerTypeEnum = Schema.Literals([
  "application",
  "network",
  "gateway",
]).annotate({ identifier: "LoadBalancerTypeEnum" });

export type IpAddressType =
  | "ipv4"
  | "dualstack"
  | "dualstack-without-public-ipv4";

export const IpAddressType = Schema.Literals([
  "ipv4",
  "dualstack",
  "dualstack-without-public-ipv4",
]).annotate({ identifier: "IpAddressType" });

export type EnablePrefixForIpv6SourceNatEnum = "on" | "off";

export const EnablePrefixForIpv6SourceNatEnum = Schema.Literals([
  "on",
  "off",
]).annotate({ identifier: "EnablePrefixForIpv6SourceNatEnum" });

export type IpamPools = { readonly Ipv4IpamPoolId?: string };

export const IpamPools = awsXmlStruct(
  Schema.Struct({
    Ipv4IpamPoolId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1000).annotate({
            expected: "a string with at most 1000 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(ipam-pool-)[a-zA-Z0-9]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^(ipam-pool-)[a-zA-Z0-9]+$",
          }),
        ),
    ),
  }).annotate({ identifier: "IpamPools" }),
);

export type LoadBalancerStateEnum =
  | "active"
  | "provisioning"
  | "active_impaired"
  | "failed";

export const LoadBalancerStateEnum = Schema.Literals([
  "active",
  "provisioning",
  "active_impaired",
  "failed",
]).annotate({ identifier: "LoadBalancerStateEnum" });

export type LoadBalancerState = {
  readonly Code?: LoadBalancerStateEnum;
  readonly Reason?: string;
};

export const LoadBalancerState = awsXmlStruct(
  Schema.Struct({
    Code: Schema.optionalKey(LoadBalancerStateEnum),
    Reason: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "LoadBalancerState" }),
);

export type LoadBalancerAddress = {
  readonly IpAddress?: string;
  readonly AllocationId?: string;
  readonly PrivateIPv4Address?: string;
  readonly IPv6Address?: string;
};

export const LoadBalancerAddress = awsXmlStruct(
  Schema.Struct({
    IpAddress: Schema.optionalKey(Schema.String),
    AllocationId: Schema.optionalKey(Schema.String),
    PrivateIPv4Address: Schema.optionalKey(Schema.String),
    IPv6Address: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "LoadBalancerAddress" }),
);

export type AvailabilityZone = {
  readonly ZoneName?: string;
  readonly SubnetId?: string;
  readonly OutpostId?: string;
  readonly LoadBalancerAddresses?: globalThis.ReadonlyArray<LoadBalancerAddress>;
  readonly SourceNatIpv6Prefixes?: globalThis.ReadonlyArray<string>;
};

export const AvailabilityZone = awsXmlStruct(
  Schema.Struct({
    ZoneName: Schema.optionalKey(Schema.String),
    SubnetId: Schema.optionalKey(Schema.String),
    OutpostId: Schema.optionalKey(Schema.String),
    LoadBalancerAddresses: Schema.optionalKey(
      awsXmlList(Schema.Array(LoadBalancerAddress), "member", true),
    ),
    SourceNatIpv6Prefixes: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
  }).annotate({ identifier: "AvailabilityZone" }),
);

export type LoadBalancer = {
  readonly LoadBalancerArn?: string;
  readonly DNSName?: string;
  readonly CanonicalHostedZoneId?: string;
  readonly CreatedTime?: string;
  readonly LoadBalancerName?: string;
  readonly Scheme?: LoadBalancerSchemeEnum;
  readonly VpcId?: string;
  readonly State?: LoadBalancerState;
  readonly Type?: LoadBalancerTypeEnum;
  readonly AvailabilityZones?: globalThis.ReadonlyArray<AvailabilityZone>;
  readonly SecurityGroups?: globalThis.ReadonlyArray<string>;
  readonly IpAddressType?: IpAddressType;
  readonly CustomerOwnedIpv4Pool?: string;
  readonly EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic?: string;
  readonly EnablePrefixForIpv6SourceNat?: EnablePrefixForIpv6SourceNatEnum;
  readonly IpamPools?: IpamPools;
};

export const LoadBalancer = awsXmlStruct(
  Schema.Struct({
    LoadBalancerArn: Schema.optionalKey(Schema.String),
    DNSName: Schema.optionalKey(Schema.String),
    CanonicalHostedZoneId: Schema.optionalKey(Schema.String),
    CreatedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    LoadBalancerName: Schema.optionalKey(Schema.String),
    Scheme: Schema.optionalKey(LoadBalancerSchemeEnum),
    VpcId: Schema.optionalKey(Schema.String),
    State: Schema.optionalKey(LoadBalancerState),
    Type: Schema.optionalKey(LoadBalancerTypeEnum),
    AvailabilityZones: Schema.optionalKey(
      awsXmlList(Schema.Array(AvailabilityZone), "member", true),
    ),
    SecurityGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    IpAddressType: Schema.optionalKey(IpAddressType),
    CustomerOwnedIpv4Pool: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^(ipv4pool-coip-)[a-zA-Z0-9]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^(ipv4pool-coip-)[a-zA-Z0-9]+$",
          }),
        ),
    ),
    EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic: Schema.optionalKey(
      Schema.String,
    ),
    EnablePrefixForIpv6SourceNat: Schema.optionalKey(
      EnablePrefixForIpv6SourceNatEnum,
    ),
    IpamPools: Schema.optionalKey(IpamPools),
  }).annotate({ identifier: "LoadBalancer" }),
);

export type HostHeaderConditionConfig = {
  readonly Values?: globalThis.ReadonlyArray<string>;
  readonly RegexValues?: globalThis.ReadonlyArray<string>;
};

export const HostHeaderConditionConfig = awsXmlStruct(
  Schema.Struct({
    Values: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    RegexValues: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
  }).annotate({ identifier: "HostHeaderConditionConfig" }),
);

export type PathPatternConditionConfig = {
  readonly Values?: globalThis.ReadonlyArray<string>;
  readonly RegexValues?: globalThis.ReadonlyArray<string>;
};

export const PathPatternConditionConfig = awsXmlStruct(
  Schema.Struct({
    Values: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    RegexValues: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
  }).annotate({ identifier: "PathPatternConditionConfig" }),
);

export type HttpHeaderConditionConfig = {
  readonly HttpHeaderName?: string;
  readonly Values?: globalThis.ReadonlyArray<string>;
  readonly RegexValues?: globalThis.ReadonlyArray<string>;
};

export const HttpHeaderConditionConfig = awsXmlStruct(
  Schema.Struct({
    HttpHeaderName: Schema.optionalKey(Schema.String),
    Values: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    RegexValues: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
  }).annotate({ identifier: "HttpHeaderConditionConfig" }),
);

export type QueryStringKeyValuePair = {
  readonly Key?: string;
  readonly Value?: string;
};

export const QueryStringKeyValuePair = awsXmlStruct(
  Schema.Struct({
    Key: Schema.optionalKey(Schema.String),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "QueryStringKeyValuePair" }),
);

export type QueryStringConditionConfig = {
  readonly Values?: globalThis.ReadonlyArray<QueryStringKeyValuePair>;
};

export const QueryStringConditionConfig = awsXmlStruct(
  Schema.Struct({
    Values: Schema.optionalKey(
      awsXmlList(Schema.Array(QueryStringKeyValuePair), "member", true),
    ),
  }).annotate({ identifier: "QueryStringConditionConfig" }),
);

export type HttpRequestMethodConditionConfig = {
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const HttpRequestMethodConditionConfig = awsXmlStruct(
  Schema.Struct({
    Values: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
  }).annotate({ identifier: "HttpRequestMethodConditionConfig" }),
);

export type SourceIpAddressTypeEnum = "ipv4" | "ipv6";

export const SourceIpAddressTypeEnum = Schema.Literals([
  "ipv4",
  "ipv6",
]).annotate({ identifier: "SourceIpAddressTypeEnum" });

export type SourceIpConditionConfig = {
  readonly Values?: globalThis.ReadonlyArray<string>;
  readonly IpAddressType?: SourceIpAddressTypeEnum;
};

export const SourceIpConditionConfig = awsXmlStruct(
  Schema.Struct({
    Values: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    IpAddressType: Schema.optionalKey(SourceIpAddressTypeEnum),
  }).annotate({ identifier: "SourceIpConditionConfig" }),
);

export type RuleCondition = {
  readonly Field?: string;
  readonly Values?: globalThis.ReadonlyArray<string>;
  readonly HostHeaderConfig?: HostHeaderConditionConfig;
  readonly PathPatternConfig?: PathPatternConditionConfig;
  readonly HttpHeaderConfig?: HttpHeaderConditionConfig;
  readonly QueryStringConfig?: QueryStringConditionConfig;
  readonly HttpRequestMethodConfig?: HttpRequestMethodConditionConfig;
  readonly SourceIpConfig?: SourceIpConditionConfig;
  readonly RegexValues?: globalThis.ReadonlyArray<string>;
};

export const RuleCondition = awsXmlStruct(
  Schema.Struct({
    Field: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    ),
    Values: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    HostHeaderConfig: Schema.optionalKey(HostHeaderConditionConfig),
    PathPatternConfig: Schema.optionalKey(PathPatternConditionConfig),
    HttpHeaderConfig: Schema.optionalKey(HttpHeaderConditionConfig),
    QueryStringConfig: Schema.optionalKey(QueryStringConditionConfig),
    HttpRequestMethodConfig: Schema.optionalKey(
      HttpRequestMethodConditionConfig,
    ),
    SourceIpConfig: Schema.optionalKey(SourceIpConditionConfig),
    RegexValues: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
  }).annotate({ identifier: "RuleCondition" }),
);

export type TransformTypeEnum = "host-header-rewrite" | "url-rewrite";

export const TransformTypeEnum = Schema.Literals([
  "host-header-rewrite",
  "url-rewrite",
]).annotate({ identifier: "TransformTypeEnum" });

export type RewriteConfig = {
  readonly Regex: string;
  readonly Replace: string;
};

export const RewriteConfig = Schema.Struct({
  Regex: Schema.String,
  Replace: Schema.String,
}).annotate({ identifier: "RewriteConfig" });

export type HostHeaderRewriteConfig = {
  readonly Rewrites?: globalThis.ReadonlyArray<RewriteConfig>;
};

export const HostHeaderRewriteConfig = awsXmlStruct(
  Schema.Struct({
    Rewrites: Schema.optionalKey(
      awsXmlList(Schema.Array(RewriteConfig), "member", true),
    ),
  }).annotate({ identifier: "HostHeaderRewriteConfig" }),
);

export type UrlRewriteConfig = {
  readonly Rewrites?: globalThis.ReadonlyArray<RewriteConfig>;
};

export const UrlRewriteConfig = awsXmlStruct(
  Schema.Struct({
    Rewrites: Schema.optionalKey(
      awsXmlList(Schema.Array(RewriteConfig), "member", true),
    ),
  }).annotate({ identifier: "UrlRewriteConfig" }),
);

export type RuleTransform = {
  readonly Type: TransformTypeEnum;
  readonly HostHeaderRewriteConfig?: HostHeaderRewriteConfig;
  readonly UrlRewriteConfig?: UrlRewriteConfig;
};

export const RuleTransform = Schema.Struct({
  Type: TransformTypeEnum,
  HostHeaderRewriteConfig: Schema.optionalKey(HostHeaderRewriteConfig),
  UrlRewriteConfig: Schema.optionalKey(UrlRewriteConfig),
}).annotate({ identifier: "RuleTransform" });

export type Rule = {
  readonly RuleArn?: string;
  readonly Priority?: string;
  readonly Conditions?: globalThis.ReadonlyArray<RuleCondition>;
  readonly Actions?: globalThis.ReadonlyArray<Action>;
  readonly IsDefault?: boolean;
  readonly Transforms?: globalThis.ReadonlyArray<RuleTransform>;
};

export const Rule = awsXmlStruct(
  Schema.Struct({
    RuleArn: Schema.optionalKey(Schema.String),
    Priority: Schema.optionalKey(Schema.String),
    Conditions: Schema.optionalKey(
      awsXmlList(Schema.Array(RuleCondition), "member", true),
    ),
    Actions: Schema.optionalKey(
      awsXmlList(Schema.Array(Action), "member", true),
    ),
    IsDefault: Schema.optionalKey(Schema.Boolean),
    Transforms: Schema.optionalKey(
      awsXmlList(Schema.Array(RuleTransform), "member", true),
    ),
  }).annotate({ identifier: "Rule" }),
);

export type Matcher = {
  readonly HttpCode?: string;
  readonly GrpcCode?: string;
};

export const Matcher = awsXmlStruct(
  Schema.Struct({
    HttpCode: Schema.optionalKey(Schema.String),
    GrpcCode: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Matcher" }),
);

export type TargetTypeEnum = "instance" | "ip" | "lambda" | "alb";

export const TargetTypeEnum = Schema.Literals([
  "instance",
  "ip",
  "lambda",
  "alb",
]).annotate({ identifier: "TargetTypeEnum" });

export type TargetGroupIpAddressTypeEnum = "ipv4" | "ipv6";

export const TargetGroupIpAddressTypeEnum = Schema.Literals([
  "ipv4",
  "ipv6",
]).annotate({ identifier: "TargetGroupIpAddressTypeEnum" });

export type TargetGroup = {
  readonly TargetGroupArn?: string;
  readonly TargetGroupName?: string;
  readonly Protocol?: ProtocolEnum;
  readonly Port?: number;
  readonly VpcId?: string;
  readonly HealthCheckProtocol?: ProtocolEnum;
  readonly HealthCheckPort?: string;
  readonly HealthCheckEnabled?: boolean;
  readonly HealthCheckIntervalSeconds?: number;
  readonly HealthCheckTimeoutSeconds?: number;
  readonly HealthyThresholdCount?: number;
  readonly UnhealthyThresholdCount?: number;
  readonly HealthCheckPath?: string;
  readonly Matcher?: Matcher;
  readonly LoadBalancerArns?: globalThis.ReadonlyArray<string>;
  readonly TargetType?: TargetTypeEnum;
  readonly ProtocolVersion?: string;
  readonly IpAddressType?: TargetGroupIpAddressTypeEnum;
  readonly TargetControlPort?: number;
};

export const TargetGroup = awsXmlStruct(
  Schema.Struct({
    TargetGroupArn: Schema.optionalKey(Schema.String),
    TargetGroupName: Schema.optionalKey(Schema.String),
    Protocol: Schema.optionalKey(ProtocolEnum),
    Port: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
    VpcId: Schema.optionalKey(Schema.String),
    HealthCheckProtocol: Schema.optionalKey(ProtocolEnum),
    HealthCheckPort: Schema.optionalKey(Schema.String),
    HealthCheckEnabled: Schema.optionalKey(Schema.Boolean),
    HealthCheckIntervalSeconds: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(5).annotate({
          expected: "a value greater than or equal to 5",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
    HealthCheckTimeoutSeconds: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(120).annotate({
          expected: "a value less than or equal to 120",
        }),
      ),
    ),
    HealthyThresholdCount: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    UnhealthyThresholdCount: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
    HealthCheckPath: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      ),
    ),
    Matcher: Schema.optionalKey(Matcher),
    LoadBalancerArns: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    TargetType: Schema.optionalKey(TargetTypeEnum),
    ProtocolVersion: Schema.optionalKey(Schema.String),
    IpAddressType: Schema.optionalKey(TargetGroupIpAddressTypeEnum),
    TargetControlPort: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
    ),
  }).annotate({ identifier: "TargetGroup" }),
);

export type TrustStoreStatus = "ACTIVE" | "CREATING";

export const TrustStoreStatus = Schema.Literals([
  "ACTIVE",
  "CREATING",
]).annotate({ identifier: "TrustStoreStatus" });

export type TrustStore = {
  readonly Name?: string;
  readonly TrustStoreArn?: string;
  readonly Status?: TrustStoreStatus;
  readonly NumberOfCaCertificates?: number;
  readonly TotalRevokedEntries?: number;
};

export const TrustStore = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(32).annotate({
            expected: "a string with at most 32 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^([a-zA-Z0-9]+-)*[a-zA-Z0-9]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^([a-zA-Z0-9]+-)*[a-zA-Z0-9]+$",
          }),
        ),
    ),
    TrustStoreArn: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(TrustStoreStatus),
    NumberOfCaCertificates: Schema.optionalKey(Schema.Finite),
    TotalRevokedEntries: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "TrustStore" }),
);

export type TargetDescription = {
  readonly Id: string;
  readonly Port?: number;
  readonly AvailabilityZone?: string;
  readonly QuicServerId?: string;
};

export const TargetDescription = Schema.Struct({
  Id: Schema.String,
  Port: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  ),
  AvailabilityZone: Schema.optionalKey(Schema.String),
  QuicServerId: Schema.optionalKey(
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
}).annotate({ identifier: "TargetDescription" });

export type Limit = { readonly Name?: string; readonly Max?: string };

export const Limit = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    Max: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "Limit" }),
);

export type MinimumLoadBalancerCapacity = { readonly CapacityUnits?: number };

export const MinimumLoadBalancerCapacity = awsXmlStruct(
  Schema.Struct({ CapacityUnits: Schema.optionalKey(Schema.Finite) }).annotate({
    identifier: "MinimumLoadBalancerCapacity",
  }),
);

export type CapacityReservationStateEnum =
  | "provisioned"
  | "pending"
  | "rebalancing"
  | "failed";

export const CapacityReservationStateEnum = Schema.Literals([
  "provisioned",
  "pending",
  "rebalancing",
  "failed",
]).annotate({ identifier: "CapacityReservationStateEnum" });

export type CapacityReservationStatus = {
  readonly Code?: CapacityReservationStateEnum;
  readonly Reason?: string;
};

export const CapacityReservationStatus = awsXmlStruct(
  Schema.Struct({
    Code: Schema.optionalKey(CapacityReservationStateEnum),
    Reason: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "CapacityReservationStatus" }),
);

export type ZonalCapacityReservationState = {
  readonly State?: CapacityReservationStatus;
  readonly AvailabilityZone?: string;
  readonly EffectiveCapacityUnits?: number;
};

export const ZonalCapacityReservationState = awsXmlStruct(
  Schema.Struct({
    State: Schema.optionalKey(CapacityReservationStatus),
    AvailabilityZone: Schema.optionalKey(Schema.String),
    EffectiveCapacityUnits: Schema.optionalKey(
      Schema.Number.annotate({ format: "double" }).check(
        Schema.isFinite().annotate({ expected: "a finite number" }),
      ),
    ),
  }).annotate({ identifier: "ZonalCapacityReservationState" }),
);

export type ListenerAttribute = {
  readonly Key?: string;
  readonly Value?: string;
};

export const ListenerAttribute = awsXmlStruct(
  Schema.Struct({
    Key: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9._]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9._]+$",
          }),
        ),
    ),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ListenerAttribute" }),
);

export type LoadBalancerAttribute = {
  readonly Key?: string;
  readonly Value?: string;
};

export const LoadBalancerAttribute = awsXmlStruct(
  Schema.Struct({
    Key: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9._]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9._]+$",
          }),
        ),
    ),
    Value: Schema.optionalKey(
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
  }).annotate({ identifier: "LoadBalancerAttribute" }),
);

export type Cipher = { readonly Name?: string; readonly Priority?: number };

export const Cipher = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    Priority: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "Cipher" }),
);

export type SslPolicy = {
  readonly SslProtocols?: globalThis.ReadonlyArray<string>;
  readonly Ciphers?: globalThis.ReadonlyArray<Cipher>;
  readonly Name?: string;
  readonly SupportedLoadBalancerTypes?: globalThis.ReadonlyArray<string>;
};

export const SslPolicy = awsXmlStruct(
  Schema.Struct({
    SslProtocols: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    Ciphers: Schema.optionalKey(
      awsXmlList(Schema.Array(Cipher), "member", true),
    ),
    Name: Schema.optionalKey(Schema.String),
    SupportedLoadBalancerTypes: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
  }).annotate({ identifier: "SslPolicy" }),
);

export type TagDescription = {
  readonly ResourceArn?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const TagDescription = awsXmlStruct(
  Schema.Struct({
    ResourceArn: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Tag).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        ),
        "member",
        true,
      ),
    ),
  }).annotate({ identifier: "TagDescription" }),
);

export type TargetGroupAttribute = {
  readonly Key?: string;
  readonly Value?: string;
};

export const TargetGroupAttribute = awsXmlStruct(
  Schema.Struct({
    Key: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9._]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9._]+$",
          }),
        ),
    ),
    Value: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "TargetGroupAttribute" }),
);

export type DescribeTargetHealthInputIncludeEnum = "AnomalyDetection" | "All";

export const DescribeTargetHealthInputIncludeEnum = Schema.Literals([
  "AnomalyDetection",
  "All",
]).annotate({ identifier: "DescribeTargetHealthInputIncludeEnum" });

export type TargetHealthStateEnum =
  | "initial"
  | "healthy"
  | "unhealthy"
  | "unhealthy.draining"
  | "unused"
  | "draining"
  | "unavailable";

export const TargetHealthStateEnum = Schema.Literals([
  "initial",
  "healthy",
  "unhealthy",
  "unhealthy.draining",
  "unused",
  "draining",
  "unavailable",
]).annotate({ identifier: "TargetHealthStateEnum" });

export type TargetHealthReasonEnum =
  | "Elb.RegistrationInProgress"
  | "Elb.InitialHealthChecking"
  | "Target.ResponseCodeMismatch"
  | "Target.Timeout"
  | "Target.FailedHealthChecks"
  | "Target.NotRegistered"
  | "Target.NotInUse"
  | "Target.DeregistrationInProgress"
  | "Target.InvalidState"
  | "Target.IpUnusable"
  | "Target.HealthCheckDisabled"
  | "Elb.InternalError";

export const TargetHealthReasonEnum = Schema.Literals([
  "Elb.RegistrationInProgress",
  "Elb.InitialHealthChecking",
  "Target.ResponseCodeMismatch",
  "Target.Timeout",
  "Target.FailedHealthChecks",
  "Target.NotRegistered",
  "Target.NotInUse",
  "Target.DeregistrationInProgress",
  "Target.InvalidState",
  "Target.IpUnusable",
  "Target.HealthCheckDisabled",
  "Elb.InternalError",
]).annotate({ identifier: "TargetHealthReasonEnum" });

export type TargetHealth = {
  readonly State?: TargetHealthStateEnum;
  readonly Reason?: TargetHealthReasonEnum;
  readonly Description?: string;
};

export const TargetHealth = awsXmlStruct(
  Schema.Struct({
    State: Schema.optionalKey(TargetHealthStateEnum),
    Reason: Schema.optionalKey(TargetHealthReasonEnum),
    Description: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "TargetHealth" }),
);

export type AnomalyResultEnum = "anomalous" | "normal";

export const AnomalyResultEnum = Schema.Literals([
  "anomalous",
  "normal",
]).annotate({ identifier: "AnomalyResultEnum" });

export type MitigationInEffectEnum = "yes" | "no";

export const MitigationInEffectEnum = Schema.Literals(["yes", "no"]).annotate({
  identifier: "MitigationInEffectEnum",
});

export type AnomalyDetection = {
  readonly Result?: AnomalyResultEnum;
  readonly MitigationInEffect?: MitigationInEffectEnum;
};

export const AnomalyDetection = awsXmlStruct(
  Schema.Struct({
    Result: Schema.optionalKey(AnomalyResultEnum),
    MitigationInEffect: Schema.optionalKey(MitigationInEffectEnum),
  }).annotate({ identifier: "AnomalyDetection" }),
);

export type TargetAdministrativeOverrideStateEnum =
  | "unknown"
  | "no_override"
  | "zonal_shift_active"
  | "zonal_shift_delegated_to_dns";

export const TargetAdministrativeOverrideStateEnum = Schema.Literals([
  "unknown",
  "no_override",
  "zonal_shift_active",
  "zonal_shift_delegated_to_dns",
]).annotate({ identifier: "TargetAdministrativeOverrideStateEnum" });

export type TargetAdministrativeOverrideReasonEnum =
  | "AdministrativeOverride.Unknown"
  | "AdministrativeOverride.NoOverride"
  | "AdministrativeOverride.ZonalShiftActive"
  | "AdministrativeOverride.ZonalShiftDelegatedToDns";

export const TargetAdministrativeOverrideReasonEnum = Schema.Literals([
  "AdministrativeOverride.Unknown",
  "AdministrativeOverride.NoOverride",
  "AdministrativeOverride.ZonalShiftActive",
  "AdministrativeOverride.ZonalShiftDelegatedToDns",
]).annotate({ identifier: "TargetAdministrativeOverrideReasonEnum" });

export type AdministrativeOverride = {
  readonly State?: TargetAdministrativeOverrideStateEnum;
  readonly Reason?: TargetAdministrativeOverrideReasonEnum;
  readonly Description?: string;
};

export const AdministrativeOverride = awsXmlStruct(
  Schema.Struct({
    State: Schema.optionalKey(TargetAdministrativeOverrideStateEnum),
    Reason: Schema.optionalKey(TargetAdministrativeOverrideReasonEnum),
    Description: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "AdministrativeOverride" }),
);

export type TargetHealthDescription = {
  readonly Target?: TargetDescription;
  readonly HealthCheckPort?: string;
  readonly TargetHealth?: TargetHealth;
  readonly AnomalyDetection?: AnomalyDetection;
  readonly AdministrativeOverride?: AdministrativeOverride;
};

export const TargetHealthDescription = awsXmlStruct(
  Schema.Struct({
    Target: Schema.optionalKey(TargetDescription),
    HealthCheckPort: Schema.optionalKey(Schema.String),
    TargetHealth: Schema.optionalKey(TargetHealth),
    AnomalyDetection: Schema.optionalKey(AnomalyDetection),
    AdministrativeOverride: Schema.optionalKey(AdministrativeOverride),
  }).annotate({ identifier: "TargetHealthDescription" }),
);

export type TrustStoreAssociation = { readonly ResourceArn?: string };

export const TrustStoreAssociation = awsXmlStruct(
  Schema.Struct({ ResourceArn: Schema.optionalKey(Schema.String) }).annotate({
    identifier: "TrustStoreAssociation",
  }),
);

export type DescribeTrustStoreRevocation = {
  readonly TrustStoreArn?: string;
  readonly RevocationId?: number;
  readonly RevocationType?: RevocationType;
  readonly NumberOfRevokedEntries?: number;
};

export const DescribeTrustStoreRevocation = awsXmlStruct(
  Schema.Struct({
    TrustStoreArn: Schema.optionalKey(Schema.String),
    RevocationId: Schema.optionalKey(Schema.Finite),
    RevocationType: Schema.optionalKey(RevocationType),
    NumberOfRevokedEntries: Schema.optionalKey(Schema.Finite),
  }).annotate({ identifier: "DescribeTrustStoreRevocation" }),
);

export type RemoveIpamPoolEnum = "ipv4";

export const RemoveIpamPoolEnum = Schema.Literal("ipv4").annotate({
  identifier: "RemoveIpamPoolEnum",
});

export type RulePriorityPair = {
  readonly RuleArn?: string;
  readonly Priority?: number;
};

export const RulePriorityPair = awsXmlStruct(
  Schema.Struct({
    RuleArn: Schema.optionalKey(Schema.String),
    Priority: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(50000).annotate({
          expected: "a value less than or equal to 50000",
        }),
      ),
    ),
  }).annotate({ identifier: "RulePriorityPair" }),
);

export type EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum =
  | "on"
  | "off";

export const EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum =
  Schema.Literals(["on", "off"]).annotate({
    identifier: "EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum",
  });

export type AddListenerCertificatesInput = {
  readonly ListenerArn: string;
  readonly Certificates: globalThis.ReadonlyArray<Certificate>;
};

export const AddListenerCertificatesInput = Schema.Struct({
  ListenerArn: Schema.String,
  Certificates: awsXmlList(Schema.Array(Certificate), "member", true),
});

export type AddListenerCertificatesOutput = {
  readonly Certificates?: globalThis.ReadonlyArray<Certificate>;
};

export const AddListenerCertificatesOutput = awsXmlStruct(
  Schema.Struct({
    Certificates: Schema.optionalKey(
      awsXmlList(Schema.Array(Certificate), "member", true),
    ),
  }),
);

export type CertificateNotFoundException = { readonly Message?: string };

export const CertificateNotFoundException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type ListenerNotFoundException = { readonly Message?: string };

export const ListenerNotFoundException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyCertificatesException = { readonly Message?: string };

export const TooManyCertificatesException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type AddTagsInput = {
  readonly ResourceArns: globalThis.ReadonlyArray<string>;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const AddTagsInput = Schema.Struct({
  ResourceArns: awsXmlList(Schema.Array(Schema.String), "member", true),
  Tags: awsXmlList(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    "member",
    true,
  ),
});

export type AddTagsOutput = { readonly [x: string]: Schema.Json };

export const AddTagsOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DuplicateTagKeysException = { readonly Message?: string };

export const DuplicateTagKeysException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type LoadBalancerNotFoundException = { readonly Message?: string };

export const LoadBalancerNotFoundException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type RuleNotFoundException = { readonly Message?: string };

export const RuleNotFoundException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TargetGroupNotFoundException = { readonly Message?: string };

export const TargetGroupNotFoundException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyTagsException = { readonly Message?: string };

export const TooManyTagsException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TrustStoreNotFoundException = { readonly Message?: string };

export const TrustStoreNotFoundException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type AddTrustStoreRevocationsInput = {
  readonly TrustStoreArn: string;
  readonly RevocationContents?: globalThis.ReadonlyArray<RevocationContent>;
};

export const AddTrustStoreRevocationsInput = Schema.Struct({
  TrustStoreArn: Schema.String,
  RevocationContents: Schema.optionalKey(
    awsXmlList(Schema.Array(RevocationContent), "member", true),
  ),
});

export type AddTrustStoreRevocationsOutput = {
  readonly TrustStoreRevocations?: globalThis.ReadonlyArray<TrustStoreRevocation>;
};

export const AddTrustStoreRevocationsOutput = awsXmlStruct(
  Schema.Struct({
    TrustStoreRevocations: Schema.optionalKey(
      awsXmlList(Schema.Array(TrustStoreRevocation), "member", true),
    ),
  }),
);

export type InvalidRevocationContentException = { readonly Message?: string };

export const InvalidRevocationContentException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type RevocationContentNotFoundException = { readonly Message?: string };

export const RevocationContentNotFoundException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyTrustStoreRevocationEntriesException = {
  readonly Message?: string;
};

export const TooManyTrustStoreRevocationEntriesException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateListenerInput = {
  readonly LoadBalancerArn: string;
  readonly Protocol?: ProtocolEnum;
  readonly Port?: number;
  readonly SslPolicy?: string;
  readonly Certificates?: globalThis.ReadonlyArray<Certificate>;
  readonly DefaultActions: globalThis.ReadonlyArray<Action>;
  readonly AlpnPolicy?: globalThis.ReadonlyArray<string>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly MutualAuthentication?: MutualAuthenticationAttributes;
};

export const CreateListenerInput = Schema.Struct({
  LoadBalancerArn: Schema.String,
  Protocol: Schema.optionalKey(ProtocolEnum),
  Port: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  ),
  SslPolicy: Schema.optionalKey(Schema.String),
  Certificates: Schema.optionalKey(
    awsXmlList(Schema.Array(Certificate), "member", true),
  ),
  DefaultActions: awsXmlList(Schema.Array(Action), "member", true),
  AlpnPolicy: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  Tags: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
      "member",
      true,
    ),
  ),
  MutualAuthentication: Schema.optionalKey(MutualAuthenticationAttributes),
});

export type CreateListenerOutput = {
  readonly Listeners?: globalThis.ReadonlyArray<Listener>;
};

export const CreateListenerOutput = awsXmlStruct(
  Schema.Struct({
    Listeners: Schema.optionalKey(
      awsXmlList(Schema.Array(Listener), "member", true),
    ),
  }),
);

export type ALPNPolicyNotSupportedException = { readonly Message?: string };

export const ALPNPolicyNotSupportedException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DuplicateListenerException = { readonly Message?: string };

export const DuplicateListenerException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type IncompatibleProtocolsException = { readonly Message?: string };

export const IncompatibleProtocolsException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidConfigurationRequestException = {
  readonly Message?: string;
};

export const InvalidConfigurationRequestException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidLoadBalancerActionException = { readonly Message?: string };

export const InvalidLoadBalancerActionException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type SSLPolicyNotFoundException = { readonly Message?: string };

export const SSLPolicyNotFoundException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TargetGroupAssociationLimitException = {
  readonly Message?: string;
};

export const TargetGroupAssociationLimitException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyActionsException = { readonly Message?: string };

export const TooManyActionsException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyListenersException = { readonly Message?: string };

export const TooManyListenersException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyRegistrationsForTargetIdException = {
  readonly Message?: string;
};

export const TooManyRegistrationsForTargetIdException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyTargetsException = { readonly Message?: string };

export const TooManyTargetsException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyUniqueTargetGroupsPerLoadBalancerException = {
  readonly Message?: string;
};

export const TooManyUniqueTargetGroupsPerLoadBalancerException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TrustStoreNotReadyException = { readonly Message?: string };

export const TrustStoreNotReadyException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type UnsupportedProtocolException = { readonly Message?: string };

export const UnsupportedProtocolException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateLoadBalancerInput = {
  readonly Name: string;
  readonly Subnets?: globalThis.ReadonlyArray<string>;
  readonly SubnetMappings?: globalThis.ReadonlyArray<SubnetMapping>;
  readonly SecurityGroups?: globalThis.ReadonlyArray<string>;
  readonly Scheme?: LoadBalancerSchemeEnum;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly Type?: LoadBalancerTypeEnum;
  readonly IpAddressType?: IpAddressType;
  readonly CustomerOwnedIpv4Pool?: string;
  readonly EnablePrefixForIpv6SourceNat?: EnablePrefixForIpv6SourceNatEnum;
  readonly IpamPools?: IpamPools;
};

export const CreateLoadBalancerInput = Schema.Struct({
  Name: Schema.String,
  Subnets: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  SubnetMappings: Schema.optionalKey(
    awsXmlList(Schema.Array(SubnetMapping), "member", true),
  ),
  SecurityGroups: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  Scheme: Schema.optionalKey(LoadBalancerSchemeEnum),
  Tags: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
      "member",
      true,
    ),
  ),
  Type: Schema.optionalKey(LoadBalancerTypeEnum),
  IpAddressType: Schema.optionalKey(IpAddressType),
  CustomerOwnedIpv4Pool: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^(ipv4pool-coip-)[a-zA-Z0-9]+$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^(ipv4pool-coip-)[a-zA-Z0-9]+$",
        }),
      ),
  ),
  EnablePrefixForIpv6SourceNat: Schema.optionalKey(
    EnablePrefixForIpv6SourceNatEnum,
  ),
  IpamPools: Schema.optionalKey(IpamPools),
});

export type CreateLoadBalancerOutput = {
  readonly LoadBalancers?: globalThis.ReadonlyArray<LoadBalancer>;
};

export const CreateLoadBalancerOutput = awsXmlStruct(
  Schema.Struct({
    LoadBalancers: Schema.optionalKey(
      awsXmlList(Schema.Array(LoadBalancer), "member", true),
    ),
  }),
);

export type AllocationIdNotFoundException = { readonly Message?: string };

export const AllocationIdNotFoundException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type AvailabilityZoneNotSupportedException = {
  readonly Message?: string;
};

export const AvailabilityZoneNotSupportedException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DuplicateLoadBalancerNameException = { readonly Message?: string };

export const DuplicateLoadBalancerNameException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidSchemeException = { readonly Message?: string };

export const InvalidSchemeException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidSecurityGroupException = { readonly Message?: string };

export const InvalidSecurityGroupException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidSubnetException = { readonly Message?: string };

export const InvalidSubnetException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type OperationNotPermittedException = { readonly Message?: string };

export const OperationNotPermittedException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type ResourceInUseException = { readonly Message?: string };

export const ResourceInUseException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type SubnetNotFoundException = { readonly Message?: string };

export const SubnetNotFoundException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyLoadBalancersException = { readonly Message?: string };

export const TooManyLoadBalancersException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateRuleInput = {
  readonly ListenerArn: string;
  readonly Conditions: globalThis.ReadonlyArray<RuleCondition>;
  readonly Priority: number;
  readonly Actions: globalThis.ReadonlyArray<Action>;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly Transforms?: globalThis.ReadonlyArray<RuleTransform>;
};

export const CreateRuleInput = Schema.Struct({
  ListenerArn: Schema.String,
  Conditions: awsXmlList(Schema.Array(RuleCondition), "member", true),
  Priority: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(50000).annotate({
      expected: "a value less than or equal to 50000",
    }),
  ),
  Actions: awsXmlList(Schema.Array(Action), "member", true),
  Tags: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
      "member",
      true,
    ),
  ),
  Transforms: Schema.optionalKey(
    awsXmlList(Schema.Array(RuleTransform), "member", true),
  ),
});

export type CreateRuleOutput = {
  readonly Rules?: globalThis.ReadonlyArray<Rule>;
};

export const CreateRuleOutput = awsXmlStruct(
  Schema.Struct({
    Rules: Schema.optionalKey(awsXmlList(Schema.Array(Rule), "member", true)),
  }),
);

export type PriorityInUseException = { readonly Message?: string };

export const PriorityInUseException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyRulesException = { readonly Message?: string };

export const TooManyRulesException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyTargetGroupsException = { readonly Message?: string };

export const TooManyTargetGroupsException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateTargetGroupInput = {
  readonly Name: string;
  readonly Protocol?: ProtocolEnum;
  readonly ProtocolVersion?: string;
  readonly Port?: number;
  readonly VpcId?: string;
  readonly HealthCheckProtocol?: ProtocolEnum;
  readonly HealthCheckPort?: string;
  readonly HealthCheckEnabled?: boolean;
  readonly HealthCheckPath?: string;
  readonly HealthCheckIntervalSeconds?: number;
  readonly HealthCheckTimeoutSeconds?: number;
  readonly HealthyThresholdCount?: number;
  readonly UnhealthyThresholdCount?: number;
  readonly Matcher?: Matcher;
  readonly TargetType?: TargetTypeEnum;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
  readonly IpAddressType?: TargetGroupIpAddressTypeEnum;
  readonly TargetControlPort?: number;
};

export const CreateTargetGroupInput = Schema.Struct({
  Name: Schema.String,
  Protocol: Schema.optionalKey(ProtocolEnum),
  ProtocolVersion: Schema.optionalKey(Schema.String),
  Port: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  ),
  VpcId: Schema.optionalKey(Schema.String),
  HealthCheckProtocol: Schema.optionalKey(ProtocolEnum),
  HealthCheckPort: Schema.optionalKey(Schema.String),
  HealthCheckEnabled: Schema.optionalKey(Schema.Boolean),
  HealthCheckPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  HealthCheckIntervalSeconds: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(5).annotate({
        expected: "a value greater than or equal to 5",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(300).annotate({
        expected: "a value less than or equal to 300",
      }),
    ),
  ),
  HealthCheckTimeoutSeconds: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(120).annotate({
        expected: "a value less than or equal to 120",
      }),
    ),
  ),
  HealthyThresholdCount: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  ),
  UnhealthyThresholdCount: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  ),
  Matcher: Schema.optionalKey(Matcher),
  TargetType: Schema.optionalKey(TargetTypeEnum),
  Tags: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
      "member",
      true,
    ),
  ),
  IpAddressType: Schema.optionalKey(TargetGroupIpAddressTypeEnum),
  TargetControlPort: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  ),
});

export type CreateTargetGroupOutput = {
  readonly TargetGroups?: globalThis.ReadonlyArray<TargetGroup>;
};

export const CreateTargetGroupOutput = awsXmlStruct(
  Schema.Struct({
    TargetGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(TargetGroup), "member", true),
    ),
  }),
);

export type DuplicateTargetGroupNameException = { readonly Message?: string };

export const DuplicateTargetGroupNameException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateTrustStoreInput = {
  readonly Name: string;
  readonly CaCertificatesBundleS3Bucket: string;
  readonly CaCertificatesBundleS3Key: string;
  readonly CaCertificatesBundleS3ObjectVersion?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const CreateTrustStoreInput = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([a-zA-Z0-9]+-)*[a-zA-Z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^([a-zA-Z0-9]+-)*[a-zA-Z0-9]+$",
      }),
    ),
  CaCertificatesBundleS3Bucket: Schema.String,
  CaCertificatesBundleS3Key: Schema.String,
  CaCertificatesBundleS3ObjectVersion: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(
    awsXmlList(
      Schema.Array(Tag).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
      "member",
      true,
    ),
  ),
});

export type CreateTrustStoreOutput = {
  readonly TrustStores?: globalThis.ReadonlyArray<TrustStore>;
};

export const CreateTrustStoreOutput = awsXmlStruct(
  Schema.Struct({
    TrustStores: Schema.optionalKey(
      awsXmlList(Schema.Array(TrustStore), "member", true),
    ),
  }),
);

export type CaCertificatesBundleNotFoundException = {
  readonly Message?: string;
};

export const CaCertificatesBundleNotFoundException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DuplicateTrustStoreNameException = { readonly Message?: string };

export const DuplicateTrustStoreNameException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidCaCertificatesBundleException = {
  readonly Message?: string;
};

export const InvalidCaCertificatesBundleException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyTrustStoresException = { readonly Message?: string };

export const TooManyTrustStoresException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteListenerInput = { readonly ListenerArn: string };

export const DeleteListenerInput = Schema.Struct({
  ListenerArn: Schema.String,
});

export type DeleteListenerOutput = { readonly [x: string]: Schema.Json };

export const DeleteListenerOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DeleteLoadBalancerInput = { readonly LoadBalancerArn: string };

export const DeleteLoadBalancerInput = Schema.Struct({
  LoadBalancerArn: Schema.String,
});

export type DeleteLoadBalancerOutput = { readonly [x: string]: Schema.Json };

export const DeleteLoadBalancerOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DeleteRuleInput = { readonly RuleArn: string };

export const DeleteRuleInput = Schema.Struct({ RuleArn: Schema.String });

export type DeleteRuleOutput = { readonly [x: string]: Schema.Json };

export const DeleteRuleOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DeleteSharedTrustStoreAssociationInput = {
  readonly TrustStoreArn: string;
  readonly ResourceArn: string;
};

export const DeleteSharedTrustStoreAssociationInput = Schema.Struct({
  TrustStoreArn: Schema.String,
  ResourceArn: Schema.String,
});

export type DeleteSharedTrustStoreAssociationOutput = {
  readonly [x: string]: Schema.Json;
};

export const DeleteSharedTrustStoreAssociationOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DeleteAssociationSameAccountException = {
  readonly Message?: string;
};

export const DeleteAssociationSameAccountException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TrustStoreAssociationNotFoundException = {
  readonly Message?: string;
};

export const TrustStoreAssociationNotFoundException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteTargetGroupInput = { readonly TargetGroupArn: string };

export const DeleteTargetGroupInput = Schema.Struct({
  TargetGroupArn: Schema.String,
});

export type DeleteTargetGroupOutput = { readonly [x: string]: Schema.Json };

export const DeleteTargetGroupOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DeleteTrustStoreInput = { readonly TrustStoreArn: string };

export const DeleteTrustStoreInput = Schema.Struct({
  TrustStoreArn: Schema.String,
});

export type DeleteTrustStoreOutput = { readonly [x: string]: Schema.Json };

export const DeleteTrustStoreOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type TrustStoreInUseException = { readonly Message?: string };

export const TrustStoreInUseException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeregisterTargetsInput = {
  readonly TargetGroupArn: string;
  readonly Targets: globalThis.ReadonlyArray<TargetDescription>;
};

export const DeregisterTargetsInput = Schema.Struct({
  TargetGroupArn: Schema.String,
  Targets: awsXmlList(Schema.Array(TargetDescription), "member", true),
});

export type DeregisterTargetsOutput = { readonly [x: string]: Schema.Json };

export const DeregisterTargetsOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvalidTargetException = { readonly Message?: string };

export const InvalidTargetException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DescribeAccountLimitsInput = {
  readonly Marker?: string;
  readonly PageSize?: number;
};

export const DescribeAccountLimitsInput = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    PageSize: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(400).annotate({
          expected: "a value less than or equal to 400",
        }),
      ),
    ),
  }),
);

export type DescribeAccountLimitsOutput = {
  readonly Limits?: globalThis.ReadonlyArray<Limit>;
  readonly NextMarker?: string;
};

export const DescribeAccountLimitsOutput = awsXmlStruct(
  Schema.Struct({
    Limits: Schema.optionalKey(awsXmlList(Schema.Array(Limit), "member", true)),
    NextMarker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeCapacityReservationInput = {
  readonly LoadBalancerArn: string;
};

export const DescribeCapacityReservationInput = Schema.Struct({
  LoadBalancerArn: Schema.String,
});

export type DescribeCapacityReservationOutput = {
  readonly LastModifiedTime?: string;
  readonly DecreaseRequestsRemaining?: number;
  readonly MinimumLoadBalancerCapacity?: MinimumLoadBalancerCapacity;
  readonly CapacityReservationState?: globalThis.ReadonlyArray<ZonalCapacityReservationState>;
};

export const DescribeCapacityReservationOutput = awsXmlStruct(
  Schema.Struct({
    LastModifiedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    DecreaseRequestsRemaining: Schema.optionalKey(Schema.Finite),
    MinimumLoadBalancerCapacity: Schema.optionalKey(
      MinimumLoadBalancerCapacity,
    ),
    CapacityReservationState: Schema.optionalKey(
      awsXmlList(Schema.Array(ZonalCapacityReservationState), "member", true),
    ),
  }),
);

export type DescribeListenerAttributesInput = { readonly ListenerArn: string };

export const DescribeListenerAttributesInput = Schema.Struct({
  ListenerArn: Schema.String,
});

export type DescribeListenerAttributesOutput = {
  readonly Attributes?: globalThis.ReadonlyArray<ListenerAttribute>;
};

export const DescribeListenerAttributesOutput = awsXmlStruct(
  Schema.Struct({
    Attributes: Schema.optionalKey(
      awsXmlList(Schema.Array(ListenerAttribute), "member", true),
    ),
  }),
);

export type DescribeListenerCertificatesInput = {
  readonly ListenerArn: string;
  readonly Marker?: string;
  readonly PageSize?: number;
};

export const DescribeListenerCertificatesInput = Schema.Struct({
  ListenerArn: Schema.String,
  Marker: Schema.optionalKey(Schema.String),
  PageSize: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(400).annotate({
        expected: "a value less than or equal to 400",
      }),
    ),
  ),
});

export type DescribeListenerCertificatesOutput = {
  readonly Certificates?: globalThis.ReadonlyArray<Certificate>;
  readonly NextMarker?: string;
};

export const DescribeListenerCertificatesOutput = awsXmlStruct(
  Schema.Struct({
    Certificates: Schema.optionalKey(
      awsXmlList(Schema.Array(Certificate), "member", true),
    ),
    NextMarker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeListenersInput = {
  readonly LoadBalancerArn?: string;
  readonly ListenerArns?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly PageSize?: number;
};

export const DescribeListenersInput = awsXmlStruct(
  Schema.Struct({
    LoadBalancerArn: Schema.optionalKey(Schema.String),
    ListenerArns: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
    PageSize: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(400).annotate({
          expected: "a value less than or equal to 400",
        }),
      ),
    ),
  }),
);

export type DescribeListenersOutput = {
  readonly Listeners?: globalThis.ReadonlyArray<Listener>;
  readonly NextMarker?: string;
};

export const DescribeListenersOutput = awsXmlStruct(
  Schema.Struct({
    Listeners: Schema.optionalKey(
      awsXmlList(Schema.Array(Listener), "member", true),
    ),
    NextMarker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeLoadBalancerAttributesInput = {
  readonly LoadBalancerArn: string;
};

export const DescribeLoadBalancerAttributesInput = Schema.Struct({
  LoadBalancerArn: Schema.String,
});

export type DescribeLoadBalancerAttributesOutput = {
  readonly Attributes?: globalThis.ReadonlyArray<LoadBalancerAttribute>;
};

export const DescribeLoadBalancerAttributesOutput = awsXmlStruct(
  Schema.Struct({
    Attributes: Schema.optionalKey(
      awsXmlList(
        Schema.Array(LoadBalancerAttribute)
          .check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
          )
          .check(
            Schema.isMaxLength(20).annotate({
              expected: "a value with a length of at most 20",
            }),
          ),
        "member",
        true,
      ),
    ),
  }),
);

export type DescribeLoadBalancersInput = {
  readonly LoadBalancerArns?: globalThis.ReadonlyArray<string>;
  readonly Names?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly PageSize?: number;
};

export const DescribeLoadBalancersInput = awsXmlStruct(
  Schema.Struct({
    LoadBalancerArns: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    Names: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
    PageSize: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(400).annotate({
          expected: "a value less than or equal to 400",
        }),
      ),
    ),
  }),
);

export type DescribeLoadBalancersOutput = {
  readonly LoadBalancers?: globalThis.ReadonlyArray<LoadBalancer>;
  readonly NextMarker?: string;
};

export const DescribeLoadBalancersOutput = awsXmlStruct(
  Schema.Struct({
    LoadBalancers: Schema.optionalKey(
      awsXmlList(Schema.Array(LoadBalancer), "member", true),
    ),
    NextMarker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeRulesInput = {
  readonly ListenerArn?: string;
  readonly RuleArns?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly PageSize?: number;
};

export const DescribeRulesInput = awsXmlStruct(
  Schema.Struct({
    ListenerArn: Schema.optionalKey(Schema.String),
    RuleArns: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
    PageSize: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(400).annotate({
          expected: "a value less than or equal to 400",
        }),
      ),
    ),
  }),
);

export type DescribeRulesOutput = {
  readonly Rules?: globalThis.ReadonlyArray<Rule>;
  readonly NextMarker?: string;
};

export const DescribeRulesOutput = awsXmlStruct(
  Schema.Struct({
    Rules: Schema.optionalKey(awsXmlList(Schema.Array(Rule), "member", true)),
    NextMarker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeSSLPoliciesInput = {
  readonly Names?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly PageSize?: number;
  readonly LoadBalancerType?: LoadBalancerTypeEnum;
};

export const DescribeSSLPoliciesInput = awsXmlStruct(
  Schema.Struct({
    Names: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
    PageSize: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(400).annotate({
          expected: "a value less than or equal to 400",
        }),
      ),
    ),
    LoadBalancerType: Schema.optionalKey(LoadBalancerTypeEnum),
  }),
);

export type DescribeSSLPoliciesOutput = {
  readonly SslPolicies?: globalThis.ReadonlyArray<SslPolicy>;
  readonly NextMarker?: string;
};

export const DescribeSSLPoliciesOutput = awsXmlStruct(
  Schema.Struct({
    SslPolicies: Schema.optionalKey(
      awsXmlList(Schema.Array(SslPolicy), "member", true),
    ),
    NextMarker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeTagsInput = {
  readonly ResourceArns: globalThis.ReadonlyArray<string>;
};

export const DescribeTagsInput = Schema.Struct({
  ResourceArns: awsXmlList(Schema.Array(Schema.String), "member", true),
});

export type DescribeTagsOutput = {
  readonly TagDescriptions?: globalThis.ReadonlyArray<TagDescription>;
};

export const DescribeTagsOutput = awsXmlStruct(
  Schema.Struct({
    TagDescriptions: Schema.optionalKey(
      awsXmlList(Schema.Array(TagDescription), "member", true),
    ),
  }),
);

export type DescribeTargetGroupAttributesInput = {
  readonly TargetGroupArn: string;
};

export const DescribeTargetGroupAttributesInput = Schema.Struct({
  TargetGroupArn: Schema.String,
});

export type DescribeTargetGroupAttributesOutput = {
  readonly Attributes?: globalThis.ReadonlyArray<TargetGroupAttribute>;
};

export const DescribeTargetGroupAttributesOutput = awsXmlStruct(
  Schema.Struct({
    Attributes: Schema.optionalKey(
      awsXmlList(Schema.Array(TargetGroupAttribute), "member", true),
    ),
  }),
);

export type DescribeTargetGroupsInput = {
  readonly LoadBalancerArn?: string;
  readonly TargetGroupArns?: globalThis.ReadonlyArray<string>;
  readonly Names?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly PageSize?: number;
};

export const DescribeTargetGroupsInput = awsXmlStruct(
  Schema.Struct({
    LoadBalancerArn: Schema.optionalKey(Schema.String),
    TargetGroupArns: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    Names: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    Marker: Schema.optionalKey(Schema.String),
    PageSize: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(400).annotate({
          expected: "a value less than or equal to 400",
        }),
      ),
    ),
  }),
);

export type DescribeTargetGroupsOutput = {
  readonly TargetGroups?: globalThis.ReadonlyArray<TargetGroup>;
  readonly NextMarker?: string;
};

export const DescribeTargetGroupsOutput = awsXmlStruct(
  Schema.Struct({
    TargetGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(TargetGroup), "member", true),
    ),
    NextMarker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeTargetHealthInput = {
  readonly TargetGroupArn: string;
  readonly Targets?: globalThis.ReadonlyArray<TargetDescription>;
  readonly Include?: globalThis.ReadonlyArray<DescribeTargetHealthInputIncludeEnum>;
};

export const DescribeTargetHealthInput = Schema.Struct({
  TargetGroupArn: Schema.String,
  Targets: Schema.optionalKey(
    awsXmlList(Schema.Array(TargetDescription), "member", true),
  ),
  Include: Schema.optionalKey(
    awsXmlList(
      Schema.Array(DescribeTargetHealthInputIncludeEnum),
      "member",
      true,
    ),
  ),
});

export type DescribeTargetHealthOutput = {
  readonly TargetHealthDescriptions?: globalThis.ReadonlyArray<TargetHealthDescription>;
};

export const DescribeTargetHealthOutput = awsXmlStruct(
  Schema.Struct({
    TargetHealthDescriptions: Schema.optionalKey(
      awsXmlList(Schema.Array(TargetHealthDescription), "member", true),
    ),
  }),
);

export type HealthUnavailableException = { readonly Message?: string };

export const HealthUnavailableException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DescribeTrustStoreAssociationsInput = {
  readonly TrustStoreArn: string;
  readonly Marker?: string;
  readonly PageSize?: number;
};

export const DescribeTrustStoreAssociationsInput = Schema.Struct({
  TrustStoreArn: Schema.String,
  Marker: Schema.optionalKey(Schema.String),
  PageSize: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(400).annotate({
        expected: "a value less than or equal to 400",
      }),
    ),
  ),
});

export type DescribeTrustStoreAssociationsOutput = {
  readonly TrustStoreAssociations?: globalThis.ReadonlyArray<TrustStoreAssociation>;
  readonly NextMarker?: string;
};

export const DescribeTrustStoreAssociationsOutput = awsXmlStruct(
  Schema.Struct({
    TrustStoreAssociations: Schema.optionalKey(
      awsXmlList(Schema.Array(TrustStoreAssociation), "member", true),
    ),
    NextMarker: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeTrustStoreRevocationsInput = {
  readonly TrustStoreArn: string;
  readonly RevocationIds?: globalThis.ReadonlyArray<number>;
  readonly Marker?: string;
  readonly PageSize?: number;
};

export const DescribeTrustStoreRevocationsInput = Schema.Struct({
  TrustStoreArn: Schema.String,
  RevocationIds: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.Finite), "member", true),
  ),
  Marker: Schema.optionalKey(Schema.String),
  PageSize: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(400).annotate({
        expected: "a value less than or equal to 400",
      }),
    ),
  ),
});

export type DescribeTrustStoreRevocationsOutput = {
  readonly TrustStoreRevocations?: globalThis.ReadonlyArray<DescribeTrustStoreRevocation>;
  readonly NextMarker?: string;
};

export const DescribeTrustStoreRevocationsOutput = awsXmlStruct(
  Schema.Struct({
    TrustStoreRevocations: Schema.optionalKey(
      awsXmlList(Schema.Array(DescribeTrustStoreRevocation), "member", true),
    ),
    NextMarker: Schema.optionalKey(Schema.String),
  }),
);

export type RevocationIdNotFoundException = { readonly Message?: string };

export const RevocationIdNotFoundException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DescribeTrustStoresInput = {
  readonly TrustStoreArns?: globalThis.ReadonlyArray<string>;
  readonly Names?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly PageSize?: number;
};

export const DescribeTrustStoresInput = awsXmlStruct(
  Schema.Struct({
    TrustStoreArns: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    Names: Schema.optionalKey(
      awsXmlList(
        Schema.Array(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
          )
            .check(
              Schema.isMaxCodePoints(32).annotate({
                expected: "a string with at most 32 code points",
              }),
            )
            .check(
              Schema.isPattern(
                new globalThis.RegExp("^([a-zA-Z0-9]+-)*[a-zA-Z0-9]+$", "u"),
              ).annotate({
                expected:
                  "a string matching the RegExp ^([a-zA-Z0-9]+-)*[a-zA-Z0-9]+$",
              }),
            ),
        ),
        "member",
        true,
      ),
    ),
    Marker: Schema.optionalKey(Schema.String),
    PageSize: Schema.optionalKey(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(400).annotate({
          expected: "a value less than or equal to 400",
        }),
      ),
    ),
  }),
);

export type DescribeTrustStoresOutput = {
  readonly TrustStores?: globalThis.ReadonlyArray<TrustStore>;
  readonly NextMarker?: string;
};

export const DescribeTrustStoresOutput = awsXmlStruct(
  Schema.Struct({
    TrustStores: Schema.optionalKey(
      awsXmlList(Schema.Array(TrustStore), "member", true),
    ),
    NextMarker: Schema.optionalKey(Schema.String),
  }),
);

export type GetResourcePolicyInput = { readonly ResourceArn: string };

export const GetResourcePolicyInput = Schema.Struct({
  ResourceArn: Schema.String,
});

export type GetResourcePolicyOutput = { readonly Policy?: string };

export const GetResourcePolicyOutput = awsXmlStruct(
  Schema.Struct({
    Policy: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ),
    ),
  }),
);

export type ResourceNotFoundException = { readonly Message?: string };

export const ResourceNotFoundException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type GetTrustStoreCaCertificatesBundleInput = {
  readonly TrustStoreArn: string;
};

export const GetTrustStoreCaCertificatesBundleInput = Schema.Struct({
  TrustStoreArn: Schema.String,
});

export type GetTrustStoreCaCertificatesBundleOutput = {
  readonly Location?: string;
};

export const GetTrustStoreCaCertificatesBundleOutput = awsXmlStruct(
  Schema.Struct({ Location: Schema.optionalKey(Schema.String) }),
);

export type GetTrustStoreRevocationContentInput = {
  readonly TrustStoreArn: string;
  readonly RevocationId: number;
};

export const GetTrustStoreRevocationContentInput = Schema.Struct({
  TrustStoreArn: Schema.String,
  RevocationId: Schema.Finite,
});

export type GetTrustStoreRevocationContentOutput = {
  readonly Location?: string;
};

export const GetTrustStoreRevocationContentOutput = awsXmlStruct(
  Schema.Struct({ Location: Schema.optionalKey(Schema.String) }),
);

export type ModifyCapacityReservationInput = {
  readonly LoadBalancerArn: string;
  readonly MinimumLoadBalancerCapacity?: MinimumLoadBalancerCapacity;
  readonly ResetCapacityReservation?: boolean;
};

export const ModifyCapacityReservationInput = Schema.Struct({
  LoadBalancerArn: Schema.String,
  MinimumLoadBalancerCapacity: Schema.optionalKey(MinimumLoadBalancerCapacity),
  ResetCapacityReservation: Schema.optionalKey(Schema.Boolean),
});

export type ModifyCapacityReservationOutput = {
  readonly LastModifiedTime?: string;
  readonly DecreaseRequestsRemaining?: number;
  readonly MinimumLoadBalancerCapacity?: MinimumLoadBalancerCapacity;
  readonly CapacityReservationState?: globalThis.ReadonlyArray<ZonalCapacityReservationState>;
};

export const ModifyCapacityReservationOutput = awsXmlStruct(
  Schema.Struct({
    LastModifiedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    DecreaseRequestsRemaining: Schema.optionalKey(Schema.Finite),
    MinimumLoadBalancerCapacity: Schema.optionalKey(
      MinimumLoadBalancerCapacity,
    ),
    CapacityReservationState: Schema.optionalKey(
      awsXmlList(Schema.Array(ZonalCapacityReservationState), "member", true),
    ),
  }),
);

export type CapacityDecreaseRequestsLimitExceededException = {
  readonly Message?: string;
};

export const CapacityDecreaseRequestsLimitExceededException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CapacityReservationPendingException = { readonly Message?: string };

export const CapacityReservationPendingException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CapacityUnitsLimitExceededException = { readonly Message?: string };

export const CapacityUnitsLimitExceededException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InsufficientCapacityException = { readonly Message?: string };

export const InsufficientCapacityException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type PriorRequestNotCompleteException = { readonly Message?: string };

export const PriorRequestNotCompleteException = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type ModifyIpPoolsInput = {
  readonly LoadBalancerArn: string;
  readonly IpamPools?: IpamPools;
  readonly RemoveIpamPools?: globalThis.ReadonlyArray<RemoveIpamPoolEnum>;
};

export const ModifyIpPoolsInput = Schema.Struct({
  LoadBalancerArn: Schema.String,
  IpamPools: Schema.optionalKey(IpamPools),
  RemoveIpamPools: Schema.optionalKey(
    awsXmlList(Schema.Array(RemoveIpamPoolEnum), "member", true),
  ),
});

export type ModifyIpPoolsOutput = { readonly IpamPools?: IpamPools };

export const ModifyIpPoolsOutput = awsXmlStruct(
  Schema.Struct({ IpamPools: Schema.optionalKey(IpamPools) }),
);

export type ModifyListenerInput = {
  readonly ListenerArn: string;
  readonly Port?: number;
  readonly Protocol?: ProtocolEnum;
  readonly SslPolicy?: string;
  readonly Certificates?: globalThis.ReadonlyArray<Certificate>;
  readonly DefaultActions?: globalThis.ReadonlyArray<Action>;
  readonly AlpnPolicy?: globalThis.ReadonlyArray<string>;
  readonly MutualAuthentication?: MutualAuthenticationAttributes;
};

export const ModifyListenerInput = Schema.Struct({
  ListenerArn: Schema.String,
  Port: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(65535).annotate({
        expected: "a value less than or equal to 65535",
      }),
    ),
  ),
  Protocol: Schema.optionalKey(ProtocolEnum),
  SslPolicy: Schema.optionalKey(Schema.String),
  Certificates: Schema.optionalKey(
    awsXmlList(Schema.Array(Certificate), "member", true),
  ),
  DefaultActions: Schema.optionalKey(
    awsXmlList(Schema.Array(Action), "member", true),
  ),
  AlpnPolicy: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  MutualAuthentication: Schema.optionalKey(MutualAuthenticationAttributes),
});

export type ModifyListenerOutput = {
  readonly Listeners?: globalThis.ReadonlyArray<Listener>;
};

export const ModifyListenerOutput = awsXmlStruct(
  Schema.Struct({
    Listeners: Schema.optionalKey(
      awsXmlList(Schema.Array(Listener), "member", true),
    ),
  }),
);

export type ModifyListenerAttributesInput = {
  readonly ListenerArn: string;
  readonly Attributes: globalThis.ReadonlyArray<ListenerAttribute>;
};

export const ModifyListenerAttributesInput = Schema.Struct({
  ListenerArn: Schema.String,
  Attributes: awsXmlList(Schema.Array(ListenerAttribute), "member", true),
});

export type ModifyListenerAttributesOutput = {
  readonly Attributes?: globalThis.ReadonlyArray<ListenerAttribute>;
};

export const ModifyListenerAttributesOutput = awsXmlStruct(
  Schema.Struct({
    Attributes: Schema.optionalKey(
      awsXmlList(Schema.Array(ListenerAttribute), "member", true),
    ),
  }),
);

export type ModifyLoadBalancerAttributesInput = {
  readonly LoadBalancerArn: string;
  readonly Attributes: globalThis.ReadonlyArray<LoadBalancerAttribute>;
};

export const ModifyLoadBalancerAttributesInput = Schema.Struct({
  LoadBalancerArn: Schema.String,
  Attributes: awsXmlList(
    Schema.Array(LoadBalancerAttribute)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
    "member",
    true,
  ),
});

export type ModifyLoadBalancerAttributesOutput = {
  readonly Attributes?: globalThis.ReadonlyArray<LoadBalancerAttribute>;
};

export const ModifyLoadBalancerAttributesOutput = awsXmlStruct(
  Schema.Struct({
    Attributes: Schema.optionalKey(
      awsXmlList(
        Schema.Array(LoadBalancerAttribute)
          .check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
          )
          .check(
            Schema.isMaxLength(20).annotate({
              expected: "a value with a length of at most 20",
            }),
          ),
        "member",
        true,
      ),
    ),
  }),
);

export type ModifyRuleInput = {
  readonly RuleArn: string;
  readonly Conditions?: globalThis.ReadonlyArray<RuleCondition>;
  readonly Actions?: globalThis.ReadonlyArray<Action>;
  readonly Transforms?: globalThis.ReadonlyArray<RuleTransform>;
  readonly ResetTransforms?: boolean;
};

export const ModifyRuleInput = Schema.Struct({
  RuleArn: Schema.String,
  Conditions: Schema.optionalKey(
    awsXmlList(Schema.Array(RuleCondition), "member", true),
  ),
  Actions: Schema.optionalKey(awsXmlList(Schema.Array(Action), "member", true)),
  Transforms: Schema.optionalKey(
    awsXmlList(Schema.Array(RuleTransform), "member", true),
  ),
  ResetTransforms: Schema.optionalKey(Schema.Boolean),
});

export type ModifyRuleOutput = {
  readonly Rules?: globalThis.ReadonlyArray<Rule>;
};

export const ModifyRuleOutput = awsXmlStruct(
  Schema.Struct({
    Rules: Schema.optionalKey(awsXmlList(Schema.Array(Rule), "member", true)),
  }),
);

export type ModifyTargetGroupInput = {
  readonly TargetGroupArn: string;
  readonly HealthCheckProtocol?: ProtocolEnum;
  readonly HealthCheckPort?: string;
  readonly HealthCheckPath?: string;
  readonly HealthCheckEnabled?: boolean;
  readonly HealthCheckIntervalSeconds?: number;
  readonly HealthCheckTimeoutSeconds?: number;
  readonly HealthyThresholdCount?: number;
  readonly UnhealthyThresholdCount?: number;
  readonly Matcher?: Matcher;
};

export const ModifyTargetGroupInput = Schema.Struct({
  TargetGroupArn: Schema.String,
  HealthCheckProtocol: Schema.optionalKey(ProtocolEnum),
  HealthCheckPort: Schema.optionalKey(Schema.String),
  HealthCheckPath: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  HealthCheckEnabled: Schema.optionalKey(Schema.Boolean),
  HealthCheckIntervalSeconds: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(5).annotate({
        expected: "a value greater than or equal to 5",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(300).annotate({
        expected: "a value less than or equal to 300",
      }),
    ),
  ),
  HealthCheckTimeoutSeconds: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(120).annotate({
        expected: "a value less than or equal to 120",
      }),
    ),
  ),
  HealthyThresholdCount: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  ),
  UnhealthyThresholdCount: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  ),
  Matcher: Schema.optionalKey(Matcher),
});

export type ModifyTargetGroupOutput = {
  readonly TargetGroups?: globalThis.ReadonlyArray<TargetGroup>;
};

export const ModifyTargetGroupOutput = awsXmlStruct(
  Schema.Struct({
    TargetGroups: Schema.optionalKey(
      awsXmlList(Schema.Array(TargetGroup), "member", true),
    ),
  }),
);

export type ModifyTargetGroupAttributesInput = {
  readonly TargetGroupArn: string;
  readonly Attributes: globalThis.ReadonlyArray<TargetGroupAttribute>;
};

export const ModifyTargetGroupAttributesInput = Schema.Struct({
  TargetGroupArn: Schema.String,
  Attributes: awsXmlList(Schema.Array(TargetGroupAttribute), "member", true),
});

export type ModifyTargetGroupAttributesOutput = {
  readonly Attributes?: globalThis.ReadonlyArray<TargetGroupAttribute>;
};

export const ModifyTargetGroupAttributesOutput = awsXmlStruct(
  Schema.Struct({
    Attributes: Schema.optionalKey(
      awsXmlList(Schema.Array(TargetGroupAttribute), "member", true),
    ),
  }),
);

export type ModifyTrustStoreInput = {
  readonly TrustStoreArn: string;
  readonly CaCertificatesBundleS3Bucket: string;
  readonly CaCertificatesBundleS3Key: string;
  readonly CaCertificatesBundleS3ObjectVersion?: string;
};

export const ModifyTrustStoreInput = Schema.Struct({
  TrustStoreArn: Schema.String,
  CaCertificatesBundleS3Bucket: Schema.String,
  CaCertificatesBundleS3Key: Schema.String,
  CaCertificatesBundleS3ObjectVersion: Schema.optionalKey(Schema.String),
});

export type ModifyTrustStoreOutput = {
  readonly TrustStores?: globalThis.ReadonlyArray<TrustStore>;
};

export const ModifyTrustStoreOutput = awsXmlStruct(
  Schema.Struct({
    TrustStores: Schema.optionalKey(
      awsXmlList(Schema.Array(TrustStore), "member", true),
    ),
  }),
);

export type RegisterTargetsInput = {
  readonly TargetGroupArn: string;
  readonly Targets: globalThis.ReadonlyArray<TargetDescription>;
};

export const RegisterTargetsInput = Schema.Struct({
  TargetGroupArn: Schema.String,
  Targets: awsXmlList(Schema.Array(TargetDescription), "member", true),
});

export type RegisterTargetsOutput = { readonly [x: string]: Schema.Json };

export const RegisterTargetsOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type RemoveListenerCertificatesInput = {
  readonly ListenerArn: string;
  readonly Certificates: globalThis.ReadonlyArray<Certificate>;
};

export const RemoveListenerCertificatesInput = Schema.Struct({
  ListenerArn: Schema.String,
  Certificates: awsXmlList(Schema.Array(Certificate), "member", true),
});

export type RemoveListenerCertificatesOutput = {
  readonly [x: string]: Schema.Json;
};

export const RemoveListenerCertificatesOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type RemoveTagsInput = {
  readonly ResourceArns: globalThis.ReadonlyArray<string>;
  readonly TagKeys: globalThis.ReadonlyArray<string>;
};

export const RemoveTagsInput = Schema.Struct({
  ResourceArns: awsXmlList(Schema.Array(Schema.String), "member", true),
  TagKeys: awsXmlList(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
          }),
        ),
    ),
    "member",
    true,
  ),
});

export type RemoveTagsOutput = { readonly [x: string]: Schema.Json };

export const RemoveTagsOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type RemoveTrustStoreRevocationsInput = {
  readonly TrustStoreArn: string;
  readonly RevocationIds: globalThis.ReadonlyArray<number>;
};

export const RemoveTrustStoreRevocationsInput = Schema.Struct({
  TrustStoreArn: Schema.String,
  RevocationIds: awsXmlList(Schema.Array(Schema.Finite), "member", true),
});

export type RemoveTrustStoreRevocationsOutput = {
  readonly [x: string]: Schema.Json;
};

export const RemoveTrustStoreRevocationsOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type SetIpAddressTypeInput = {
  readonly LoadBalancerArn: string;
  readonly IpAddressType: IpAddressType;
};

export const SetIpAddressTypeInput = Schema.Struct({
  LoadBalancerArn: Schema.String,
  IpAddressType: IpAddressType,
});

export type SetIpAddressTypeOutput = { readonly IpAddressType?: IpAddressType };

export const SetIpAddressTypeOutput = awsXmlStruct(
  Schema.Struct({ IpAddressType: Schema.optionalKey(IpAddressType) }),
);

export type SetRulePrioritiesInput = {
  readonly RulePriorities: globalThis.ReadonlyArray<RulePriorityPair>;
};

export const SetRulePrioritiesInput = Schema.Struct({
  RulePriorities: awsXmlList(Schema.Array(RulePriorityPair), "member", true),
});

export type SetRulePrioritiesOutput = {
  readonly Rules?: globalThis.ReadonlyArray<Rule>;
};

export const SetRulePrioritiesOutput = awsXmlStruct(
  Schema.Struct({
    Rules: Schema.optionalKey(awsXmlList(Schema.Array(Rule), "member", true)),
  }),
);

export type SetSecurityGroupsInput = {
  readonly LoadBalancerArn: string;
  readonly SecurityGroups: globalThis.ReadonlyArray<string>;
  readonly EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic?: EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum;
};

export const SetSecurityGroupsInput = Schema.Struct({
  LoadBalancerArn: Schema.String,
  SecurityGroups: awsXmlList(Schema.Array(Schema.String), "member", true),
  EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic: Schema.optionalKey(
    EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum,
  ),
});

export type SetSecurityGroupsOutput = {
  readonly SecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic?: EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum;
};

export const SetSecurityGroupsOutput = awsXmlStruct(
  Schema.Struct({
    SecurityGroupIds: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "member", true),
    ),
    EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic: Schema.optionalKey(
      EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum,
    ),
  }),
);

export type SetSubnetsInput = {
  readonly LoadBalancerArn: string;
  readonly Subnets?: globalThis.ReadonlyArray<string>;
  readonly SubnetMappings?: globalThis.ReadonlyArray<SubnetMapping>;
  readonly IpAddressType?: IpAddressType;
  readonly EnablePrefixForIpv6SourceNat?: EnablePrefixForIpv6SourceNatEnum;
};

export const SetSubnetsInput = Schema.Struct({
  LoadBalancerArn: Schema.String,
  Subnets: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "member", true),
  ),
  SubnetMappings: Schema.optionalKey(
    awsXmlList(Schema.Array(SubnetMapping), "member", true),
  ),
  IpAddressType: Schema.optionalKey(IpAddressType),
  EnablePrefixForIpv6SourceNat: Schema.optionalKey(
    EnablePrefixForIpv6SourceNatEnum,
  ),
});

export type SetSubnetsOutput = {
  readonly AvailabilityZones?: globalThis.ReadonlyArray<AvailabilityZone>;
  readonly IpAddressType?: IpAddressType;
  readonly EnablePrefixForIpv6SourceNat?: EnablePrefixForIpv6SourceNatEnum;
};

export const SetSubnetsOutput = awsXmlStruct(
  Schema.Struct({
    AvailabilityZones: Schema.optionalKey(
      awsXmlList(Schema.Array(AvailabilityZone), "member", true),
    ),
    IpAddressType: Schema.optionalKey(IpAddressType),
    EnablePrefixForIpv6SourceNat: Schema.optionalKey(
      EnablePrefixForIpv6SourceNatEnum,
    ),
  }),
);
