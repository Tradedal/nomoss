// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type Certificate = {
  readonly CertificateArn?: string;
  readonly IsDefault?: boolean;
};

export const Certificate = Schema.Struct({
  CertificateArn: Schema.optionalKey(Schema.String),
  IsDefault: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Certificate" });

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

export const RevocationContent = Schema.Struct({
  S3Bucket: Schema.optionalKey(Schema.String),
  S3Key: Schema.optionalKey(Schema.String),
  S3ObjectVersion: Schema.optionalKey(Schema.String),
  RevocationType: Schema.optionalKey(RevocationType),
}).annotate({ identifier: "RevocationContent" });

export type TrustStoreRevocation = {
  readonly TrustStoreArn?: string;
  readonly RevocationId?: number;
  readonly RevocationType?: RevocationType;
  readonly NumberOfRevokedEntries?: number;
};

export const TrustStoreRevocation = Schema.Struct({
  TrustStoreArn: Schema.optionalKey(Schema.String),
  RevocationId: Schema.optionalKey(Schema.Finite),
  RevocationType: Schema.optionalKey(RevocationType),
  NumberOfRevokedEntries: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "TrustStoreRevocation" });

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
    AuthenticateOidcActionAuthenticationRequestExtraParams,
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
    AuthenticateCognitoActionAuthenticationRequestExtraParams,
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

export const TargetGroupTuple = Schema.Struct({
  TargetGroupArn: Schema.optionalKey(Schema.String),
  Weight: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "TargetGroupTuple" });

export type TargetGroupStickinessConfig = {
  readonly Enabled?: boolean;
  readonly DurationSeconds?: number;
};

export const TargetGroupStickinessConfig = Schema.Struct({
  Enabled: Schema.optionalKey(Schema.Boolean),
  DurationSeconds: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "TargetGroupStickinessConfig" });

export type ForwardActionConfig = {
  readonly TargetGroups?: globalThis.ReadonlyArray<TargetGroupTuple>;
  readonly TargetGroupStickinessConfig?: TargetGroupStickinessConfig;
};

export const ForwardActionConfig = Schema.Struct({
  TargetGroups: Schema.optionalKey(Schema.Array(TargetGroupTuple)),
  TargetGroupStickinessConfig: Schema.optionalKey(TargetGroupStickinessConfig),
}).annotate({ identifier: "ForwardActionConfig" });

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
  Values: Schema.Array(Schema.String),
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
    Schema.Array(JwtValidationActionAdditionalClaim),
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

export const MutualAuthenticationAttributes = Schema.Struct({
  Mode: Schema.optionalKey(Schema.String),
  TrustStoreArn: Schema.optionalKey(Schema.String),
  IgnoreClientCertificateExpiry: Schema.optionalKey(Schema.Boolean),
  TrustStoreAssociationStatus: Schema.optionalKey(
    TrustStoreAssociationStatusEnum,
  ),
  AdvertiseTrustStoreCaNames: Schema.optionalKey(
    AdvertiseTrustStoreCaNamesEnum,
  ),
}).annotate({ identifier: "MutualAuthenticationAttributes" });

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

export const Listener = Schema.Struct({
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
  Certificates: Schema.optionalKey(Schema.Array(Certificate)),
  SslPolicy: Schema.optionalKey(Schema.String),
  DefaultActions: Schema.optionalKey(Schema.Array(Action)),
  AlpnPolicy: Schema.optionalKey(Schema.Array(Schema.String)),
  MutualAuthentication: Schema.optionalKey(MutualAuthenticationAttributes),
}).annotate({ identifier: "Listener" });

export type SubnetMapping = {
  readonly SubnetId?: string;
  readonly AllocationId?: string;
  readonly PrivateIPv4Address?: string;
  readonly IPv6Address?: string;
  readonly SourceNatIpv6Prefix?: string;
};

export const SubnetMapping = Schema.Struct({
  SubnetId: Schema.optionalKey(Schema.String),
  AllocationId: Schema.optionalKey(Schema.String),
  PrivateIPv4Address: Schema.optionalKey(Schema.String),
  IPv6Address: Schema.optionalKey(Schema.String),
  SourceNatIpv6Prefix: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SubnetMapping" });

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

export const IpamPools = Schema.Struct({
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
}).annotate({ identifier: "IpamPools" });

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

export const LoadBalancerState = Schema.Struct({
  Code: Schema.optionalKey(LoadBalancerStateEnum),
  Reason: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "LoadBalancerState" });

export type LoadBalancerAddress = {
  readonly IpAddress?: string;
  readonly AllocationId?: string;
  readonly PrivateIPv4Address?: string;
  readonly IPv6Address?: string;
};

export const LoadBalancerAddress = Schema.Struct({
  IpAddress: Schema.optionalKey(Schema.String),
  AllocationId: Schema.optionalKey(Schema.String),
  PrivateIPv4Address: Schema.optionalKey(Schema.String),
  IPv6Address: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "LoadBalancerAddress" });

export type AvailabilityZone = {
  readonly ZoneName?: string;
  readonly SubnetId?: string;
  readonly OutpostId?: string;
  readonly LoadBalancerAddresses?: globalThis.ReadonlyArray<LoadBalancerAddress>;
  readonly SourceNatIpv6Prefixes?: globalThis.ReadonlyArray<string>;
};

export const AvailabilityZone = Schema.Struct({
  ZoneName: Schema.optionalKey(Schema.String),
  SubnetId: Schema.optionalKey(Schema.String),
  OutpostId: Schema.optionalKey(Schema.String),
  LoadBalancerAddresses: Schema.optionalKey(Schema.Array(LoadBalancerAddress)),
  SourceNatIpv6Prefixes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "AvailabilityZone" });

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

export const LoadBalancer = Schema.Struct({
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
  AvailabilityZones: Schema.optionalKey(Schema.Array(AvailabilityZone)),
  SecurityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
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
}).annotate({ identifier: "LoadBalancer" });

export type HostHeaderConditionConfig = {
  readonly Values?: globalThis.ReadonlyArray<string>;
  readonly RegexValues?: globalThis.ReadonlyArray<string>;
};

export const HostHeaderConditionConfig = Schema.Struct({
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
  RegexValues: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "HostHeaderConditionConfig" });

export type PathPatternConditionConfig = {
  readonly Values?: globalThis.ReadonlyArray<string>;
  readonly RegexValues?: globalThis.ReadonlyArray<string>;
};

export const PathPatternConditionConfig = Schema.Struct({
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
  RegexValues: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "PathPatternConditionConfig" });

export type HttpHeaderConditionConfig = {
  readonly HttpHeaderName?: string;
  readonly Values?: globalThis.ReadonlyArray<string>;
  readonly RegexValues?: globalThis.ReadonlyArray<string>;
};

export const HttpHeaderConditionConfig = Schema.Struct({
  HttpHeaderName: Schema.optionalKey(Schema.String),
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
  RegexValues: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "HttpHeaderConditionConfig" });

export type QueryStringKeyValuePair = {
  readonly Key?: string;
  readonly Value?: string;
};

export const QueryStringKeyValuePair = Schema.Struct({
  Key: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "QueryStringKeyValuePair" });

export type QueryStringConditionConfig = {
  readonly Values?: globalThis.ReadonlyArray<QueryStringKeyValuePair>;
};

export const QueryStringConditionConfig = Schema.Struct({
  Values: Schema.optionalKey(Schema.Array(QueryStringKeyValuePair)),
}).annotate({ identifier: "QueryStringConditionConfig" });

export type HttpRequestMethodConditionConfig = {
  readonly Values?: globalThis.ReadonlyArray<string>;
};

export const HttpRequestMethodConditionConfig = Schema.Struct({
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "HttpRequestMethodConditionConfig" });

export type SourceIpAddressTypeEnum = "ipv4" | "ipv6";

export const SourceIpAddressTypeEnum = Schema.Literals([
  "ipv4",
  "ipv6",
]).annotate({ identifier: "SourceIpAddressTypeEnum" });

export type SourceIpConditionConfig = {
  readonly Values?: globalThis.ReadonlyArray<string>;
  readonly IpAddressType?: SourceIpAddressTypeEnum;
};

export const SourceIpConditionConfig = Schema.Struct({
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
  IpAddressType: Schema.optionalKey(SourceIpAddressTypeEnum),
}).annotate({ identifier: "SourceIpConditionConfig" });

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

export const RuleCondition = Schema.Struct({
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
  Values: Schema.optionalKey(Schema.Array(Schema.String)),
  HostHeaderConfig: Schema.optionalKey(HostHeaderConditionConfig),
  PathPatternConfig: Schema.optionalKey(PathPatternConditionConfig),
  HttpHeaderConfig: Schema.optionalKey(HttpHeaderConditionConfig),
  QueryStringConfig: Schema.optionalKey(QueryStringConditionConfig),
  HttpRequestMethodConfig: Schema.optionalKey(HttpRequestMethodConditionConfig),
  SourceIpConfig: Schema.optionalKey(SourceIpConditionConfig),
  RegexValues: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "RuleCondition" });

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

export const HostHeaderRewriteConfig = Schema.Struct({
  Rewrites: Schema.optionalKey(Schema.Array(RewriteConfig)),
}).annotate({ identifier: "HostHeaderRewriteConfig" });

export type UrlRewriteConfig = {
  readonly Rewrites?: globalThis.ReadonlyArray<RewriteConfig>;
};

export const UrlRewriteConfig = Schema.Struct({
  Rewrites: Schema.optionalKey(Schema.Array(RewriteConfig)),
}).annotate({ identifier: "UrlRewriteConfig" });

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

export const Rule = Schema.Struct({
  RuleArn: Schema.optionalKey(Schema.String),
  Priority: Schema.optionalKey(Schema.String),
  Conditions: Schema.optionalKey(Schema.Array(RuleCondition)),
  Actions: Schema.optionalKey(Schema.Array(Action)),
  IsDefault: Schema.optionalKey(Schema.Boolean),
  Transforms: Schema.optionalKey(Schema.Array(RuleTransform)),
}).annotate({ identifier: "Rule" });

export type Matcher = {
  readonly HttpCode?: string;
  readonly GrpcCode?: string;
};

export const Matcher = Schema.Struct({
  HttpCode: Schema.optionalKey(Schema.String),
  GrpcCode: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Matcher" });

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

export const TargetGroup = Schema.Struct({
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
  LoadBalancerArns: Schema.optionalKey(Schema.Array(Schema.String)),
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
}).annotate({ identifier: "TargetGroup" });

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

export const TrustStore = Schema.Struct({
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
}).annotate({ identifier: "TrustStore" });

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

export const Limit = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Max: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Limit" });

export type MinimumLoadBalancerCapacity = { readonly CapacityUnits?: number };

export const MinimumLoadBalancerCapacity = Schema.Struct({
  CapacityUnits: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "MinimumLoadBalancerCapacity" });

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

export const CapacityReservationStatus = Schema.Struct({
  Code: Schema.optionalKey(CapacityReservationStateEnum),
  Reason: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CapacityReservationStatus" });

export type ZonalCapacityReservationState = {
  readonly State?: CapacityReservationStatus;
  readonly AvailabilityZone?: string;
  readonly EffectiveCapacityUnits?: number;
};

export const ZonalCapacityReservationState = Schema.Struct({
  State: Schema.optionalKey(CapacityReservationStatus),
  AvailabilityZone: Schema.optionalKey(Schema.String),
  EffectiveCapacityUnits: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "ZonalCapacityReservationState" });

export type ListenerAttribute = {
  readonly Key?: string;
  readonly Value?: string;
};

export const ListenerAttribute = Schema.Struct({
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
}).annotate({ identifier: "ListenerAttribute" });

export type LoadBalancerAttribute = {
  readonly Key?: string;
  readonly Value?: string;
};

export const LoadBalancerAttribute = Schema.Struct({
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
}).annotate({ identifier: "LoadBalancerAttribute" });

export type Cipher = { readonly Name?: string; readonly Priority?: number };

export const Cipher = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Priority: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "Cipher" });

export type SslPolicy = {
  readonly SslProtocols?: globalThis.ReadonlyArray<string>;
  readonly Ciphers?: globalThis.ReadonlyArray<Cipher>;
  readonly Name?: string;
  readonly SupportedLoadBalancerTypes?: globalThis.ReadonlyArray<string>;
};

export const SslPolicy = Schema.Struct({
  SslProtocols: Schema.optionalKey(Schema.Array(Schema.String)),
  Ciphers: Schema.optionalKey(Schema.Array(Cipher)),
  Name: Schema.optionalKey(Schema.String),
  SupportedLoadBalancerTypes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "SslPolicy" });

export type TagDescription = {
  readonly ResourceArn?: string;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
};

export const TagDescription = Schema.Struct({
  ResourceArn: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "TagDescription" });

export type TargetGroupAttribute = {
  readonly Key?: string;
  readonly Value?: string;
};

export const TargetGroupAttribute = Schema.Struct({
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
}).annotate({ identifier: "TargetGroupAttribute" });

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

export const TargetHealth = Schema.Struct({
  State: Schema.optionalKey(TargetHealthStateEnum),
  Reason: Schema.optionalKey(TargetHealthReasonEnum),
  Description: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TargetHealth" });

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

export const AnomalyDetection = Schema.Struct({
  Result: Schema.optionalKey(AnomalyResultEnum),
  MitigationInEffect: Schema.optionalKey(MitigationInEffectEnum),
}).annotate({ identifier: "AnomalyDetection" });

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

export const AdministrativeOverride = Schema.Struct({
  State: Schema.optionalKey(TargetAdministrativeOverrideStateEnum),
  Reason: Schema.optionalKey(TargetAdministrativeOverrideReasonEnum),
  Description: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "AdministrativeOverride" });

export type TargetHealthDescription = {
  readonly Target?: TargetDescription;
  readonly HealthCheckPort?: string;
  readonly TargetHealth?: TargetHealth;
  readonly AnomalyDetection?: AnomalyDetection;
  readonly AdministrativeOverride?: AdministrativeOverride;
};

export const TargetHealthDescription = Schema.Struct({
  Target: Schema.optionalKey(TargetDescription),
  HealthCheckPort: Schema.optionalKey(Schema.String),
  TargetHealth: Schema.optionalKey(TargetHealth),
  AnomalyDetection: Schema.optionalKey(AnomalyDetection),
  AdministrativeOverride: Schema.optionalKey(AdministrativeOverride),
}).annotate({ identifier: "TargetHealthDescription" });

export type TrustStoreAssociation = { readonly ResourceArn?: string };

export const TrustStoreAssociation = Schema.Struct({
  ResourceArn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "TrustStoreAssociation" });

export type DescribeTrustStoreRevocation = {
  readonly TrustStoreArn?: string;
  readonly RevocationId?: number;
  readonly RevocationType?: RevocationType;
  readonly NumberOfRevokedEntries?: number;
};

export const DescribeTrustStoreRevocation = Schema.Struct({
  TrustStoreArn: Schema.optionalKey(Schema.String),
  RevocationId: Schema.optionalKey(Schema.Finite),
  RevocationType: Schema.optionalKey(RevocationType),
  NumberOfRevokedEntries: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "DescribeTrustStoreRevocation" });

export type RemoveIpamPoolEnum = "ipv4";

export const RemoveIpamPoolEnum = Schema.Literal("ipv4").annotate({
  identifier: "RemoveIpamPoolEnum",
});

export type RulePriorityPair = {
  readonly RuleArn?: string;
  readonly Priority?: number;
};

export const RulePriorityPair = Schema.Struct({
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
}).annotate({ identifier: "RulePriorityPair" });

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
  Certificates: Schema.Array(Certificate),
});

export type AddListenerCertificatesOutput = {
  readonly Certificates?: globalThis.ReadonlyArray<Certificate>;
};

export const AddListenerCertificatesOutput = Schema.Struct({
  Certificates: Schema.optionalKey(Schema.Array(Certificate)),
});

export type CertificateNotFoundException = { readonly Message?: string };

export const CertificateNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ListenerNotFoundException = { readonly Message?: string };

export const ListenerNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TooManyCertificatesException = { readonly Message?: string };

export const TooManyCertificatesException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type AddTagsInput = {
  readonly ResourceArns: globalThis.ReadonlyArray<string>;
  readonly Tags: globalThis.ReadonlyArray<Tag>;
};

export const AddTagsInput = Schema.Struct({
  ResourceArns: Schema.Array(Schema.String),
  Tags: Schema.Array(Tag).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
});

export type AddTagsOutput = { readonly [x: string]: Schema.Json };

export const AddTagsOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type DuplicateTagKeysException = { readonly Message?: string };

export const DuplicateTagKeysException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type LoadBalancerNotFoundException = { readonly Message?: string };

export const LoadBalancerNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type RuleNotFoundException = { readonly Message?: string };

export const RuleNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TargetGroupNotFoundException = { readonly Message?: string };

export const TargetGroupNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TooManyTagsException = { readonly Message?: string };

export const TooManyTagsException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TrustStoreNotFoundException = { readonly Message?: string };

export const TrustStoreNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type AddTrustStoreRevocationsInput = {
  readonly TrustStoreArn: string;
  readonly RevocationContents?: globalThis.ReadonlyArray<RevocationContent>;
};

export const AddTrustStoreRevocationsInput = Schema.Struct({
  TrustStoreArn: Schema.String,
  RevocationContents: Schema.optionalKey(Schema.Array(RevocationContent)),
});

export type AddTrustStoreRevocationsOutput = {
  readonly TrustStoreRevocations?: globalThis.ReadonlyArray<TrustStoreRevocation>;
};

export const AddTrustStoreRevocationsOutput = Schema.Struct({
  TrustStoreRevocations: Schema.optionalKey(Schema.Array(TrustStoreRevocation)),
});

export type InvalidRevocationContentException = { readonly Message?: string };

export const InvalidRevocationContentException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type RevocationContentNotFoundException = { readonly Message?: string };

export const RevocationContentNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TooManyTrustStoreRevocationEntriesException = {
  readonly Message?: string;
};

export const TooManyTrustStoreRevocationEntriesException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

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
  Certificates: Schema.optionalKey(Schema.Array(Certificate)),
  DefaultActions: Schema.Array(Action),
  AlpnPolicy: Schema.optionalKey(Schema.Array(Schema.String)),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  MutualAuthentication: Schema.optionalKey(MutualAuthenticationAttributes),
});

export type CreateListenerOutput = {
  readonly Listeners?: globalThis.ReadonlyArray<Listener>;
};

export const CreateListenerOutput = Schema.Struct({
  Listeners: Schema.optionalKey(Schema.Array(Listener)),
});

export type ALPNPolicyNotSupportedException = { readonly Message?: string };

export const ALPNPolicyNotSupportedException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DuplicateListenerException = { readonly Message?: string };

export const DuplicateListenerException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type IncompatibleProtocolsException = { readonly Message?: string };

export const IncompatibleProtocolsException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidConfigurationRequestException = {
  readonly Message?: string;
};

export const InvalidConfigurationRequestException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidLoadBalancerActionException = { readonly Message?: string };

export const InvalidLoadBalancerActionException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type SSLPolicyNotFoundException = { readonly Message?: string };

export const SSLPolicyNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TargetGroupAssociationLimitException = {
  readonly Message?: string;
};

export const TargetGroupAssociationLimitException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TooManyActionsException = { readonly Message?: string };

export const TooManyActionsException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TooManyListenersException = { readonly Message?: string };

export const TooManyListenersException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TooManyRegistrationsForTargetIdException = {
  readonly Message?: string;
};

export const TooManyRegistrationsForTargetIdException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TooManyTargetsException = { readonly Message?: string };

export const TooManyTargetsException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TooManyUniqueTargetGroupsPerLoadBalancerException = {
  readonly Message?: string;
};

export const TooManyUniqueTargetGroupsPerLoadBalancerException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TrustStoreNotReadyException = { readonly Message?: string };

export const TrustStoreNotReadyException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type UnsupportedProtocolException = { readonly Message?: string };

export const UnsupportedProtocolException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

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
  Subnets: Schema.optionalKey(Schema.Array(Schema.String)),
  SubnetMappings: Schema.optionalKey(Schema.Array(SubnetMapping)),
  SecurityGroups: Schema.optionalKey(Schema.Array(Schema.String)),
  Scheme: Schema.optionalKey(LoadBalancerSchemeEnum),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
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

export const CreateLoadBalancerOutput = Schema.Struct({
  LoadBalancers: Schema.optionalKey(Schema.Array(LoadBalancer)),
});

export type AllocationIdNotFoundException = { readonly Message?: string };

export const AllocationIdNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type AvailabilityZoneNotSupportedException = {
  readonly Message?: string;
};

export const AvailabilityZoneNotSupportedException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DuplicateLoadBalancerNameException = { readonly Message?: string };

export const DuplicateLoadBalancerNameException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidSchemeException = { readonly Message?: string };

export const InvalidSchemeException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidSecurityGroupException = { readonly Message?: string };

export const InvalidSecurityGroupException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidSubnetException = { readonly Message?: string };

export const InvalidSubnetException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type OperationNotPermittedException = { readonly Message?: string };

export const OperationNotPermittedException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ResourceInUseException = { readonly Message?: string };

export const ResourceInUseException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type SubnetNotFoundException = { readonly Message?: string };

export const SubnetNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TooManyLoadBalancersException = { readonly Message?: string };

export const TooManyLoadBalancersException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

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
  Conditions: Schema.Array(RuleCondition),
  Priority: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(1).annotate({
      expected: "a value greater than or equal to 1",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(50000).annotate({
      expected: "a value less than or equal to 50000",
    }),
  ),
  Actions: Schema.Array(Action),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  Transforms: Schema.optionalKey(Schema.Array(RuleTransform)),
});

export type CreateRuleOutput = {
  readonly Rules?: globalThis.ReadonlyArray<Rule>;
};

export const CreateRuleOutput = Schema.Struct({
  Rules: Schema.optionalKey(Schema.Array(Rule)),
});

export type PriorityInUseException = { readonly Message?: string };

export const PriorityInUseException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TooManyRulesException = { readonly Message?: string };

export const TooManyRulesException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TooManyTargetGroupsException = { readonly Message?: string };

export const TooManyTargetGroupsException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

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
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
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

export const CreateTargetGroupOutput = Schema.Struct({
  TargetGroups: Schema.optionalKey(Schema.Array(TargetGroup)),
});

export type DuplicateTargetGroupNameException = { readonly Message?: string };

export const DuplicateTargetGroupNameException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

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
    Schema.Array(Tag).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type CreateTrustStoreOutput = {
  readonly TrustStores?: globalThis.ReadonlyArray<TrustStore>;
};

export const CreateTrustStoreOutput = Schema.Struct({
  TrustStores: Schema.optionalKey(Schema.Array(TrustStore)),
});

export type CaCertificatesBundleNotFoundException = {
  readonly Message?: string;
};

export const CaCertificatesBundleNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DuplicateTrustStoreNameException = { readonly Message?: string };

export const DuplicateTrustStoreNameException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InvalidCaCertificatesBundleException = {
  readonly Message?: string;
};

export const InvalidCaCertificatesBundleException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TooManyTrustStoresException = { readonly Message?: string };

export const TooManyTrustStoresException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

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

export const DeleteAssociationSameAccountException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type TrustStoreAssociationNotFoundException = {
  readonly Message?: string;
};

export const TrustStoreAssociationNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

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

export const TrustStoreInUseException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DeregisterTargetsInput = {
  readonly TargetGroupArn: string;
  readonly Targets: globalThis.ReadonlyArray<TargetDescription>;
};

export const DeregisterTargetsInput = Schema.Struct({
  TargetGroupArn: Schema.String,
  Targets: Schema.Array(TargetDescription),
});

export type DeregisterTargetsOutput = { readonly [x: string]: Schema.Json };

export const DeregisterTargetsOutput = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type InvalidTargetException = { readonly Message?: string };

export const InvalidTargetException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DescribeAccountLimitsInput = {
  readonly Marker?: string;
  readonly PageSize?: number;
};

export const DescribeAccountLimitsInput = Schema.Struct({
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

export type DescribeAccountLimitsOutput = {
  readonly Limits?: globalThis.ReadonlyArray<Limit>;
  readonly NextMarker?: string;
};

export const DescribeAccountLimitsOutput = Schema.Struct({
  Limits: Schema.optionalKey(Schema.Array(Limit)),
  NextMarker: Schema.optionalKey(Schema.String),
});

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

export const DescribeCapacityReservationOutput = Schema.Struct({
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  DecreaseRequestsRemaining: Schema.optionalKey(Schema.Finite),
  MinimumLoadBalancerCapacity: Schema.optionalKey(MinimumLoadBalancerCapacity),
  CapacityReservationState: Schema.optionalKey(
    Schema.Array(ZonalCapacityReservationState),
  ),
});

export type DescribeListenerAttributesInput = { readonly ListenerArn: string };

export const DescribeListenerAttributesInput = Schema.Struct({
  ListenerArn: Schema.String,
});

export type DescribeListenerAttributesOutput = {
  readonly Attributes?: globalThis.ReadonlyArray<ListenerAttribute>;
};

export const DescribeListenerAttributesOutput = Schema.Struct({
  Attributes: Schema.optionalKey(Schema.Array(ListenerAttribute)),
});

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

export const DescribeListenerCertificatesOutput = Schema.Struct({
  Certificates: Schema.optionalKey(Schema.Array(Certificate)),
  NextMarker: Schema.optionalKey(Schema.String),
});

export type DescribeListenersInput = {
  readonly LoadBalancerArn?: string;
  readonly ListenerArns?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly PageSize?: number;
};

export const DescribeListenersInput = Schema.Struct({
  LoadBalancerArn: Schema.optionalKey(Schema.String),
  ListenerArns: Schema.optionalKey(Schema.Array(Schema.String)),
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

export type DescribeListenersOutput = {
  readonly Listeners?: globalThis.ReadonlyArray<Listener>;
  readonly NextMarker?: string;
};

export const DescribeListenersOutput = Schema.Struct({
  Listeners: Schema.optionalKey(Schema.Array(Listener)),
  NextMarker: Schema.optionalKey(Schema.String),
});

export type DescribeLoadBalancerAttributesInput = {
  readonly LoadBalancerArn: string;
};

export const DescribeLoadBalancerAttributesInput = Schema.Struct({
  LoadBalancerArn: Schema.String,
});

export type DescribeLoadBalancerAttributesOutput = {
  readonly Attributes?: globalThis.ReadonlyArray<LoadBalancerAttribute>;
};

export const DescribeLoadBalancerAttributesOutput = Schema.Struct({
  Attributes: Schema.optionalKey(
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
  ),
});

export type DescribeLoadBalancersInput = {
  readonly LoadBalancerArns?: globalThis.ReadonlyArray<string>;
  readonly Names?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly PageSize?: number;
};

export const DescribeLoadBalancersInput = Schema.Struct({
  LoadBalancerArns: Schema.optionalKey(Schema.Array(Schema.String)),
  Names: Schema.optionalKey(Schema.Array(Schema.String)),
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

export type DescribeLoadBalancersOutput = {
  readonly LoadBalancers?: globalThis.ReadonlyArray<LoadBalancer>;
  readonly NextMarker?: string;
};

export const DescribeLoadBalancersOutput = Schema.Struct({
  LoadBalancers: Schema.optionalKey(Schema.Array(LoadBalancer)),
  NextMarker: Schema.optionalKey(Schema.String),
});

export type DescribeRulesInput = {
  readonly ListenerArn?: string;
  readonly RuleArns?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly PageSize?: number;
};

export const DescribeRulesInput = Schema.Struct({
  ListenerArn: Schema.optionalKey(Schema.String),
  RuleArns: Schema.optionalKey(Schema.Array(Schema.String)),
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

export type DescribeRulesOutput = {
  readonly Rules?: globalThis.ReadonlyArray<Rule>;
  readonly NextMarker?: string;
};

export const DescribeRulesOutput = Schema.Struct({
  Rules: Schema.optionalKey(Schema.Array(Rule)),
  NextMarker: Schema.optionalKey(Schema.String),
});

export type DescribeSSLPoliciesInput = {
  readonly Names?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly PageSize?: number;
  readonly LoadBalancerType?: LoadBalancerTypeEnum;
};

export const DescribeSSLPoliciesInput = Schema.Struct({
  Names: Schema.optionalKey(Schema.Array(Schema.String)),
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
});

export type DescribeSSLPoliciesOutput = {
  readonly SslPolicies?: globalThis.ReadonlyArray<SslPolicy>;
  readonly NextMarker?: string;
};

export const DescribeSSLPoliciesOutput = Schema.Struct({
  SslPolicies: Schema.optionalKey(Schema.Array(SslPolicy)),
  NextMarker: Schema.optionalKey(Schema.String),
});

export type DescribeTagsInput = {
  readonly ResourceArns: globalThis.ReadonlyArray<string>;
};

export const DescribeTagsInput = Schema.Struct({
  ResourceArns: Schema.Array(Schema.String),
});

export type DescribeTagsOutput = {
  readonly TagDescriptions?: globalThis.ReadonlyArray<TagDescription>;
};

export const DescribeTagsOutput = Schema.Struct({
  TagDescriptions: Schema.optionalKey(Schema.Array(TagDescription)),
});

export type DescribeTargetGroupAttributesInput = {
  readonly TargetGroupArn: string;
};

export const DescribeTargetGroupAttributesInput = Schema.Struct({
  TargetGroupArn: Schema.String,
});

export type DescribeTargetGroupAttributesOutput = {
  readonly Attributes?: globalThis.ReadonlyArray<TargetGroupAttribute>;
};

export const DescribeTargetGroupAttributesOutput = Schema.Struct({
  Attributes: Schema.optionalKey(Schema.Array(TargetGroupAttribute)),
});

export type DescribeTargetGroupsInput = {
  readonly LoadBalancerArn?: string;
  readonly TargetGroupArns?: globalThis.ReadonlyArray<string>;
  readonly Names?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly PageSize?: number;
};

export const DescribeTargetGroupsInput = Schema.Struct({
  LoadBalancerArn: Schema.optionalKey(Schema.String),
  TargetGroupArns: Schema.optionalKey(Schema.Array(Schema.String)),
  Names: Schema.optionalKey(Schema.Array(Schema.String)),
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

export type DescribeTargetGroupsOutput = {
  readonly TargetGroups?: globalThis.ReadonlyArray<TargetGroup>;
  readonly NextMarker?: string;
};

export const DescribeTargetGroupsOutput = Schema.Struct({
  TargetGroups: Schema.optionalKey(Schema.Array(TargetGroup)),
  NextMarker: Schema.optionalKey(Schema.String),
});

export type DescribeTargetHealthInput = {
  readonly TargetGroupArn: string;
  readonly Targets?: globalThis.ReadonlyArray<TargetDescription>;
  readonly Include?: globalThis.ReadonlyArray<DescribeTargetHealthInputIncludeEnum>;
};

export const DescribeTargetHealthInput = Schema.Struct({
  TargetGroupArn: Schema.String,
  Targets: Schema.optionalKey(Schema.Array(TargetDescription)),
  Include: Schema.optionalKey(
    Schema.Array(DescribeTargetHealthInputIncludeEnum),
  ),
});

export type DescribeTargetHealthOutput = {
  readonly TargetHealthDescriptions?: globalThis.ReadonlyArray<TargetHealthDescription>;
};

export const DescribeTargetHealthOutput = Schema.Struct({
  TargetHealthDescriptions: Schema.optionalKey(
    Schema.Array(TargetHealthDescription),
  ),
});

export type HealthUnavailableException = { readonly Message?: string };

export const HealthUnavailableException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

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

export const DescribeTrustStoreAssociationsOutput = Schema.Struct({
  TrustStoreAssociations: Schema.optionalKey(
    Schema.Array(TrustStoreAssociation),
  ),
  NextMarker: Schema.optionalKey(Schema.String),
});

export type DescribeTrustStoreRevocationsInput = {
  readonly TrustStoreArn: string;
  readonly RevocationIds?: globalThis.ReadonlyArray<number>;
  readonly Marker?: string;
  readonly PageSize?: number;
};

export const DescribeTrustStoreRevocationsInput = Schema.Struct({
  TrustStoreArn: Schema.String,
  RevocationIds: Schema.optionalKey(Schema.Array(Schema.Finite)),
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

export const DescribeTrustStoreRevocationsOutput = Schema.Struct({
  TrustStoreRevocations: Schema.optionalKey(
    Schema.Array(DescribeTrustStoreRevocation),
  ),
  NextMarker: Schema.optionalKey(Schema.String),
});

export type RevocationIdNotFoundException = { readonly Message?: string };

export const RevocationIdNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type DescribeTrustStoresInput = {
  readonly TrustStoreArns?: globalThis.ReadonlyArray<string>;
  readonly Names?: globalThis.ReadonlyArray<string>;
  readonly Marker?: string;
  readonly PageSize?: number;
};

export const DescribeTrustStoresInput = Schema.Struct({
  TrustStoreArns: Schema.optionalKey(Schema.Array(Schema.String)),
  Names: Schema.optionalKey(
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

export type DescribeTrustStoresOutput = {
  readonly TrustStores?: globalThis.ReadonlyArray<TrustStore>;
  readonly NextMarker?: string;
};

export const DescribeTrustStoresOutput = Schema.Struct({
  TrustStores: Schema.optionalKey(Schema.Array(TrustStore)),
  NextMarker: Schema.optionalKey(Schema.String),
});

export type GetResourcePolicyInput = { readonly ResourceArn: string };

export const GetResourcePolicyInput = Schema.Struct({
  ResourceArn: Schema.String,
});

export type GetResourcePolicyOutput = { readonly Policy?: string };

export const GetResourcePolicyOutput = Schema.Struct({
  Policy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type ResourceNotFoundException = { readonly Message?: string };

export const ResourceNotFoundException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type GetTrustStoreCaCertificatesBundleInput = {
  readonly TrustStoreArn: string;
};

export const GetTrustStoreCaCertificatesBundleInput = Schema.Struct({
  TrustStoreArn: Schema.String,
});

export type GetTrustStoreCaCertificatesBundleOutput = {
  readonly Location?: string;
};

export const GetTrustStoreCaCertificatesBundleOutput = Schema.Struct({
  Location: Schema.optionalKey(Schema.String),
});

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

export const GetTrustStoreRevocationContentOutput = Schema.Struct({
  Location: Schema.optionalKey(Schema.String),
});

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

export const ModifyCapacityReservationOutput = Schema.Struct({
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  DecreaseRequestsRemaining: Schema.optionalKey(Schema.Finite),
  MinimumLoadBalancerCapacity: Schema.optionalKey(MinimumLoadBalancerCapacity),
  CapacityReservationState: Schema.optionalKey(
    Schema.Array(ZonalCapacityReservationState),
  ),
});

export type CapacityDecreaseRequestsLimitExceededException = {
  readonly Message?: string;
};

export const CapacityDecreaseRequestsLimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CapacityReservationPendingException = { readonly Message?: string };

export const CapacityReservationPendingException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type CapacityUnitsLimitExceededException = { readonly Message?: string };

export const CapacityUnitsLimitExceededException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type InsufficientCapacityException = { readonly Message?: string };

export const InsufficientCapacityException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type PriorRequestNotCompleteException = { readonly Message?: string };

export const PriorRequestNotCompleteException = Schema.Struct({
  Message: Schema.optionalKey(Schema.String),
});

export type ModifyIpPoolsInput = {
  readonly LoadBalancerArn: string;
  readonly IpamPools?: IpamPools;
  readonly RemoveIpamPools?: globalThis.ReadonlyArray<RemoveIpamPoolEnum>;
};

export const ModifyIpPoolsInput = Schema.Struct({
  LoadBalancerArn: Schema.String,
  IpamPools: Schema.optionalKey(IpamPools),
  RemoveIpamPools: Schema.optionalKey(Schema.Array(RemoveIpamPoolEnum)),
});

export type ModifyIpPoolsOutput = { readonly IpamPools?: IpamPools };

export const ModifyIpPoolsOutput = Schema.Struct({
  IpamPools: Schema.optionalKey(IpamPools),
});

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
  Certificates: Schema.optionalKey(Schema.Array(Certificate)),
  DefaultActions: Schema.optionalKey(Schema.Array(Action)),
  AlpnPolicy: Schema.optionalKey(Schema.Array(Schema.String)),
  MutualAuthentication: Schema.optionalKey(MutualAuthenticationAttributes),
});

export type ModifyListenerOutput = {
  readonly Listeners?: globalThis.ReadonlyArray<Listener>;
};

export const ModifyListenerOutput = Schema.Struct({
  Listeners: Schema.optionalKey(Schema.Array(Listener)),
});

export type ModifyListenerAttributesInput = {
  readonly ListenerArn: string;
  readonly Attributes: globalThis.ReadonlyArray<ListenerAttribute>;
};

export const ModifyListenerAttributesInput = Schema.Struct({
  ListenerArn: Schema.String,
  Attributes: Schema.Array(ListenerAttribute),
});

export type ModifyListenerAttributesOutput = {
  readonly Attributes?: globalThis.ReadonlyArray<ListenerAttribute>;
};

export const ModifyListenerAttributesOutput = Schema.Struct({
  Attributes: Schema.optionalKey(Schema.Array(ListenerAttribute)),
});

export type ModifyLoadBalancerAttributesInput = {
  readonly LoadBalancerArn: string;
  readonly Attributes: globalThis.ReadonlyArray<LoadBalancerAttribute>;
};

export const ModifyLoadBalancerAttributesInput = Schema.Struct({
  LoadBalancerArn: Schema.String,
  Attributes: Schema.Array(LoadBalancerAttribute)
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
});

export type ModifyLoadBalancerAttributesOutput = {
  readonly Attributes?: globalThis.ReadonlyArray<LoadBalancerAttribute>;
};

export const ModifyLoadBalancerAttributesOutput = Schema.Struct({
  Attributes: Schema.optionalKey(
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
  ),
});

export type ModifyRuleInput = {
  readonly RuleArn: string;
  readonly Conditions?: globalThis.ReadonlyArray<RuleCondition>;
  readonly Actions?: globalThis.ReadonlyArray<Action>;
  readonly Transforms?: globalThis.ReadonlyArray<RuleTransform>;
  readonly ResetTransforms?: boolean;
};

export const ModifyRuleInput = Schema.Struct({
  RuleArn: Schema.String,
  Conditions: Schema.optionalKey(Schema.Array(RuleCondition)),
  Actions: Schema.optionalKey(Schema.Array(Action)),
  Transforms: Schema.optionalKey(Schema.Array(RuleTransform)),
  ResetTransforms: Schema.optionalKey(Schema.Boolean),
});

export type ModifyRuleOutput = {
  readonly Rules?: globalThis.ReadonlyArray<Rule>;
};

export const ModifyRuleOutput = Schema.Struct({
  Rules: Schema.optionalKey(Schema.Array(Rule)),
});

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

export const ModifyTargetGroupOutput = Schema.Struct({
  TargetGroups: Schema.optionalKey(Schema.Array(TargetGroup)),
});

export type ModifyTargetGroupAttributesInput = {
  readonly TargetGroupArn: string;
  readonly Attributes: globalThis.ReadonlyArray<TargetGroupAttribute>;
};

export const ModifyTargetGroupAttributesInput = Schema.Struct({
  TargetGroupArn: Schema.String,
  Attributes: Schema.Array(TargetGroupAttribute),
});

export type ModifyTargetGroupAttributesOutput = {
  readonly Attributes?: globalThis.ReadonlyArray<TargetGroupAttribute>;
};

export const ModifyTargetGroupAttributesOutput = Schema.Struct({
  Attributes: Schema.optionalKey(Schema.Array(TargetGroupAttribute)),
});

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

export const ModifyTrustStoreOutput = Schema.Struct({
  TrustStores: Schema.optionalKey(Schema.Array(TrustStore)),
});

export type RegisterTargetsInput = {
  readonly TargetGroupArn: string;
  readonly Targets: globalThis.ReadonlyArray<TargetDescription>;
};

export const RegisterTargetsInput = Schema.Struct({
  TargetGroupArn: Schema.String,
  Targets: Schema.Array(TargetDescription),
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
  Certificates: Schema.Array(Certificate),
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
  ResourceArns: Schema.Array(Schema.String),
  TagKeys: Schema.Array(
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
  RevocationIds: Schema.Array(Schema.Finite),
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

export const SetIpAddressTypeOutput = Schema.Struct({
  IpAddressType: Schema.optionalKey(IpAddressType),
});

export type SetRulePrioritiesInput = {
  readonly RulePriorities: globalThis.ReadonlyArray<RulePriorityPair>;
};

export const SetRulePrioritiesInput = Schema.Struct({
  RulePriorities: Schema.Array(RulePriorityPair),
});

export type SetRulePrioritiesOutput = {
  readonly Rules?: globalThis.ReadonlyArray<Rule>;
};

export const SetRulePrioritiesOutput = Schema.Struct({
  Rules: Schema.optionalKey(Schema.Array(Rule)),
});

export type SetSecurityGroupsInput = {
  readonly LoadBalancerArn: string;
  readonly SecurityGroups: globalThis.ReadonlyArray<string>;
  readonly EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic?: EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum;
};

export const SetSecurityGroupsInput = Schema.Struct({
  LoadBalancerArn: Schema.String,
  SecurityGroups: Schema.Array(Schema.String),
  EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic: Schema.optionalKey(
    EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum,
  ),
});

export type SetSecurityGroupsOutput = {
  readonly SecurityGroupIds?: globalThis.ReadonlyArray<string>;
  readonly EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic?: EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum;
};

export const SetSecurityGroupsOutput = Schema.Struct({
  SecurityGroupIds: Schema.optionalKey(Schema.Array(Schema.String)),
  EnforceSecurityGroupInboundRulesOnPrivateLinkTraffic: Schema.optionalKey(
    EnforceSecurityGroupInboundRulesOnPrivateLinkTrafficEnum,
  ),
});

export type SetSubnetsInput = {
  readonly LoadBalancerArn: string;
  readonly Subnets?: globalThis.ReadonlyArray<string>;
  readonly SubnetMappings?: globalThis.ReadonlyArray<SubnetMapping>;
  readonly IpAddressType?: IpAddressType;
  readonly EnablePrefixForIpv6SourceNat?: EnablePrefixForIpv6SourceNatEnum;
};

export const SetSubnetsInput = Schema.Struct({
  LoadBalancerArn: Schema.String,
  Subnets: Schema.optionalKey(Schema.Array(Schema.String)),
  SubnetMappings: Schema.optionalKey(Schema.Array(SubnetMapping)),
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

export const SetSubnetsOutput = Schema.Struct({
  AvailabilityZones: Schema.optionalKey(Schema.Array(AvailabilityZone)),
  IpAddressType: Schema.optionalKey(IpAddressType),
  EnablePrefixForIpv6SourceNat: Schema.optionalKey(
    EnablePrefixForIpv6SourceNatEnum,
  ),
});
