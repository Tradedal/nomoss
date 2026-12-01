// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { awsXmlList, awsXmlStruct } from "@nomoss/aws/rest-xml-codecs";
import { Schema } from "effect";

export type KeyPairIds = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<string>;
};

export const KeyPairIds = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "KeyPairId"),
  ),
}).annotate({ identifier: "KeyPairIds" });

export type Signer = {
  readonly AwsAccountNumber?: string;
  readonly KeyPairIds?: KeyPairIds;
};

export const Signer = awsXmlStruct(
  Schema.Struct({
    AwsAccountNumber: Schema.optionalKey(Schema.String),
    KeyPairIds: Schema.optionalKey(KeyPairIds),
  }).annotate({ identifier: "Signer" }),
);

export type ActiveTrustedSigners = {
  readonly Enabled: boolean;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<Signer>;
};

export const ActiveTrustedSigners = Schema.Struct({
  Enabled: Schema.Boolean,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(awsXmlList(Schema.Array(Signer), "Signer")),
}).annotate({ identifier: "ActiveTrustedSigners" });

export type KGKeyPairIds = {
  readonly KeyGroupId?: string;
  readonly KeyPairIds?: KeyPairIds;
};

export const KGKeyPairIds = awsXmlStruct(
  Schema.Struct({
    KeyGroupId: Schema.optionalKey(Schema.String),
    KeyPairIds: Schema.optionalKey(KeyPairIds),
  }).annotate({ identifier: "KGKeyPairIds" }),
);

export type ActiveTrustedKeyGroups = {
  readonly Enabled: boolean;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<KGKeyPairIds>;
};

export const ActiveTrustedKeyGroups = Schema.Struct({
  Enabled: Schema.Boolean,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(awsXmlList(Schema.Array(KGKeyPairIds), "KeyGroup")),
}).annotate({ identifier: "ActiveTrustedKeyGroups" });

export type Aliases = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<string>;
};

export const Aliases = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(awsXmlList(Schema.Array(Schema.String), "CNAME")),
}).annotate({ identifier: "Aliases" });

export type OriginCustomHeader = {
  readonly HeaderName: string;
  readonly HeaderValue: string;
};

export const OriginCustomHeader = Schema.Struct({
  HeaderName: Schema.String,
  HeaderValue: Schema.String.annotate({ format: "password" }),
}).annotate({ identifier: "OriginCustomHeader" });

export type CustomHeaders = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<OriginCustomHeader>;
};

export const CustomHeaders = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(OriginCustomHeader), "OriginCustomHeader"),
  ),
}).annotate({ identifier: "CustomHeaders" });

export type S3OriginConfig = {
  readonly OriginAccessIdentity: string;
  readonly OriginReadTimeout?: number;
};

export const S3OriginConfig = Schema.Struct({
  OriginAccessIdentity: Schema.String.annotate({ default: "" }),
  OriginReadTimeout: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "S3OriginConfig" });

export type OriginProtocolPolicy = "http-only" | "match-viewer" | "https-only";

export const OriginProtocolPolicy = Schema.Literals([
  "http-only",
  "match-viewer",
  "https-only",
]).annotate({ identifier: "OriginProtocolPolicy" });

export type SslProtocol = "SSLv3" | "TLSv1" | "TLSv1.1" | "TLSv1.2";

export const SslProtocol = Schema.Literals([
  "SSLv3",
  "TLSv1",
  "TLSv1.1",
  "TLSv1.2",
]).annotate({ identifier: "SslProtocol" });

export type OriginSslProtocols = {
  readonly Quantity: number;
  readonly Items: globalThis.ReadonlyArray<SslProtocol>;
};

export const OriginSslProtocols = Schema.Struct({
  Quantity: Schema.Finite,
  Items: awsXmlList(Schema.Array(SslProtocol), "SslProtocol"),
}).annotate({ identifier: "OriginSslProtocols" });

export type IpAddressType = "ipv4" | "ipv6" | "dualstack";

export const IpAddressType = Schema.Literals([
  "ipv4",
  "ipv6",
  "dualstack",
]).annotate({ identifier: "IpAddressType" });

export type OriginMtlsConfig = { readonly ClientCertificateArn: string };

export const OriginMtlsConfig = Schema.Struct({
  ClientCertificateArn: Schema.String,
}).annotate({ identifier: "OriginMtlsConfig" });

export type CustomOriginConfig = {
  readonly HTTPPort: number;
  readonly HTTPSPort: number;
  readonly OriginProtocolPolicy: OriginProtocolPolicy;
  readonly OriginSslProtocols?: OriginSslProtocols;
  readonly OriginReadTimeout?: number;
  readonly OriginKeepaliveTimeout?: number;
  readonly IpAddressType?: IpAddressType;
  readonly OriginMtlsConfig?: OriginMtlsConfig;
};

export const CustomOriginConfig = Schema.Struct({
  HTTPPort: Schema.Finite,
  HTTPSPort: Schema.Finite,
  OriginProtocolPolicy: OriginProtocolPolicy,
  OriginSslProtocols: Schema.optionalKey(OriginSslProtocols),
  OriginReadTimeout: Schema.optionalKey(Schema.Finite),
  OriginKeepaliveTimeout: Schema.optionalKey(Schema.Finite),
  IpAddressType: Schema.optionalKey(IpAddressType),
  OriginMtlsConfig: Schema.optionalKey(OriginMtlsConfig),
}).annotate({ identifier: "CustomOriginConfig" });

export type VpcOriginConfig = {
  readonly VpcOriginId: string;
  readonly OwnerAccountId?: string;
  readonly OriginReadTimeout?: number;
  readonly OriginKeepaliveTimeout?: number;
};

export const VpcOriginConfig = Schema.Struct({
  VpcOriginId: Schema.String,
  OwnerAccountId: Schema.optionalKey(Schema.String),
  OriginReadTimeout: Schema.optionalKey(Schema.Finite),
  OriginKeepaliveTimeout: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "VpcOriginConfig" });

export type OriginShield = {
  readonly Enabled: boolean;
  readonly OriginShieldRegion?: string;
};

export const OriginShield = Schema.Struct({
  Enabled: Schema.Boolean,
  OriginShieldRegion: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-z]{2}-[a-z]+-\\d$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-z]{2}-[a-z]+-\\d$",
        }),
      ),
  ),
}).annotate({ identifier: "OriginShield" });

export type Origin = {
  readonly Id: string;
  readonly DomainName: string;
  readonly OriginPath?: string;
  readonly CustomHeaders?: CustomHeaders;
  readonly S3OriginConfig?: S3OriginConfig;
  readonly CustomOriginConfig?: CustomOriginConfig;
  readonly VpcOriginConfig?: VpcOriginConfig;
  readonly ConnectionAttempts?: number;
  readonly ConnectionTimeout?: number;
  readonly ResponseCompletionTimeout?: number;
  readonly OriginShield?: OriginShield;
  readonly OriginAccessControlId?: string;
};

export const Origin = Schema.Struct({
  Id: Schema.String,
  DomainName: Schema.String,
  OriginPath: Schema.optionalKey(Schema.String),
  CustomHeaders: Schema.optionalKey(CustomHeaders),
  S3OriginConfig: Schema.optionalKey(S3OriginConfig),
  CustomOriginConfig: Schema.optionalKey(CustomOriginConfig),
  VpcOriginConfig: Schema.optionalKey(VpcOriginConfig),
  ConnectionAttempts: Schema.optionalKey(Schema.Finite),
  ConnectionTimeout: Schema.optionalKey(Schema.Finite),
  ResponseCompletionTimeout: Schema.optionalKey(Schema.Finite),
  OriginShield: Schema.optionalKey(OriginShield),
  OriginAccessControlId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Origin" });

export type Origins = {
  readonly Quantity: number;
  readonly Items: globalThis.ReadonlyArray<Origin>;
};

export const Origins = Schema.Struct({
  Quantity: Schema.Finite,
  Items: awsXmlList(
    Schema.Array(Origin).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    "Origin",
  ),
}).annotate({ identifier: "Origins" });

export type StatusCodes = {
  readonly Quantity: number;
  readonly Items: globalThis.ReadonlyArray<number>;
};

export const StatusCodes = Schema.Struct({
  Quantity: Schema.Finite,
  Items: awsXmlList(
    Schema.Array(Schema.Finite).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
    "StatusCode",
  ),
}).annotate({ identifier: "StatusCodes" });

export type OriginGroupFailoverCriteria = { readonly StatusCodes: StatusCodes };

export const OriginGroupFailoverCriteria = Schema.Struct({
  StatusCodes: StatusCodes,
}).annotate({ identifier: "OriginGroupFailoverCriteria" });

export type OriginGroupMember = { readonly OriginId: string };

export const OriginGroupMember = Schema.Struct({
  OriginId: Schema.String,
}).annotate({ identifier: "OriginGroupMember" });

export type OriginGroupMembers = {
  readonly Quantity: number;
  readonly Items: globalThis.ReadonlyArray<OriginGroupMember>;
};

export const OriginGroupMembers = Schema.Struct({
  Quantity: Schema.Finite,
  Items: awsXmlList(
    Schema.Array(OriginGroupMember)
      .check(
        Schema.isMinLength(2).annotate({
          expected: "a value with a length of at least 2",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
    "OriginGroupMember",
  ),
}).annotate({ identifier: "OriginGroupMembers" });

export type OriginGroupSelectionCriteria = "default" | "media-quality-based";

export const OriginGroupSelectionCriteria = Schema.Literals([
  "default",
  "media-quality-based",
]).annotate({ identifier: "OriginGroupSelectionCriteria" });

export type OriginGroup = {
  readonly Id: string;
  readonly FailoverCriteria: OriginGroupFailoverCriteria;
  readonly Members: OriginGroupMembers;
  readonly SelectionCriteria?: OriginGroupSelectionCriteria;
};

export const OriginGroup = Schema.Struct({
  Id: Schema.String,
  FailoverCriteria: OriginGroupFailoverCriteria,
  Members: OriginGroupMembers,
  SelectionCriteria: Schema.optionalKey(OriginGroupSelectionCriteria),
}).annotate({ identifier: "OriginGroup" });

export type OriginGroups = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<OriginGroup>;
};

export const OriginGroups = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(OriginGroup), "OriginGroup"),
  ),
}).annotate({ identifier: "OriginGroups" });

export type TrustedSigners = {
  readonly Enabled: boolean;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<string>;
};

export const TrustedSigners = Schema.Struct({
  Enabled: Schema.Boolean,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "AwsAccountNumber"),
  ),
}).annotate({ identifier: "TrustedSigners" });

export type TrustedKeyGroups = {
  readonly Enabled: boolean;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<string>;
};

export const TrustedKeyGroups = Schema.Struct({
  Enabled: Schema.Boolean,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "KeyGroup"),
  ),
}).annotate({ identifier: "TrustedKeyGroups" });

export type ViewerProtocolPolicy =
  | "allow-all"
  | "https-only"
  | "redirect-to-https";

export const ViewerProtocolPolicy = Schema.Literals([
  "allow-all",
  "https-only",
  "redirect-to-https",
]).annotate({ identifier: "ViewerProtocolPolicy" });

export type Method =
  | "GET"
  | "HEAD"
  | "POST"
  | "PUT"
  | "PATCH"
  | "OPTIONS"
  | "DELETE";

export const Method = Schema.Literals([
  "GET",
  "HEAD",
  "POST",
  "PUT",
  "PATCH",
  "OPTIONS",
  "DELETE",
]).annotate({ identifier: "Method" });

export type CachedMethods = {
  readonly Quantity: number;
  readonly Items: globalThis.ReadonlyArray<Method>;
};

export const CachedMethods = Schema.Struct({
  Quantity: Schema.Finite,
  Items: awsXmlList(Schema.Array(Method), "Method"),
}).annotate({ identifier: "CachedMethods" });

export type AllowedMethods = {
  readonly Quantity: number;
  readonly Items: globalThis.ReadonlyArray<Method>;
  readonly CachedMethods?: CachedMethods;
};

export const AllowedMethods = Schema.Struct({
  Quantity: Schema.Finite,
  Items: awsXmlList(Schema.Array(Method), "Method"),
  CachedMethods: Schema.optionalKey(CachedMethods),
}).annotate({ identifier: "AllowedMethods" });

export type EventType =
  | "viewer-request"
  | "viewer-response"
  | "origin-request"
  | "origin-response";

export const EventType = Schema.Literals([
  "viewer-request",
  "viewer-response",
  "origin-request",
  "origin-response",
]).annotate({ identifier: "EventType" });

export type LambdaFunctionAssociation = {
  readonly LambdaFunctionARN: string;
  readonly EventType: EventType;
  readonly IncludeBody?: boolean;
};

export const LambdaFunctionAssociation = Schema.Struct({
  LambdaFunctionARN: Schema.String,
  EventType: EventType,
  IncludeBody: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "LambdaFunctionAssociation" });

export type LambdaFunctionAssociations = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<LambdaFunctionAssociation>;
};

export const LambdaFunctionAssociations = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(
      Schema.Array(LambdaFunctionAssociation),
      "LambdaFunctionAssociation",
    ),
  ),
}).annotate({ identifier: "LambdaFunctionAssociations" });

export type FunctionAssociation = {
  readonly FunctionARN: string;
  readonly EventType: EventType;
};

export const FunctionAssociation = Schema.Struct({
  FunctionARN: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(108).annotate({
        expected: "a string with at most 108 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws:cloudfront::[0-9]{12}:function\\/[a-zA-Z0-9-_]{1,64}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws:cloudfront::[0-9]{12}:function\\/[a-zA-Z0-9-_]{1,64}$",
      }),
    ),
  EventType: EventType,
}).annotate({ identifier: "FunctionAssociation" });

export type FunctionAssociations = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<FunctionAssociation>;
};

export const FunctionAssociations = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(FunctionAssociation), "FunctionAssociation"),
  ),
}).annotate({ identifier: "FunctionAssociations" });

export type GrpcConfig = { readonly Enabled: boolean };

export const GrpcConfig = Schema.Struct({ Enabled: Schema.Boolean }).annotate({
  identifier: "GrpcConfig",
});

export type ItemSelection = "none" | "whitelist" | "all";

export const ItemSelection = Schema.Literals([
  "none",
  "whitelist",
  "all",
]).annotate({ identifier: "ItemSelection" });

export type CookieNames = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<string>;
};

export const CookieNames = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(awsXmlList(Schema.Array(Schema.String), "Name")),
}).annotate({ identifier: "CookieNames" });

export type CookiePreference = {
  readonly Forward: ItemSelection;
  readonly WhitelistedNames?: CookieNames;
};

export const CookiePreference = Schema.Struct({
  Forward: ItemSelection,
  WhitelistedNames: Schema.optionalKey(CookieNames),
}).annotate({ identifier: "CookiePreference" });

export type Headers = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<string>;
};

export const Headers = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(awsXmlList(Schema.Array(Schema.String), "Name")),
}).annotate({ identifier: "Headers" });

export type QueryStringCacheKeys = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<string>;
};

export const QueryStringCacheKeys = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(awsXmlList(Schema.Array(Schema.String), "Name")),
}).annotate({ identifier: "QueryStringCacheKeys" });

export type ForwardedValues = {
  readonly QueryString: boolean;
  readonly Cookies: CookiePreference;
  readonly Headers?: Headers;
  readonly QueryStringCacheKeys?: QueryStringCacheKeys;
};

export const ForwardedValues = Schema.Struct({
  QueryString: Schema.Boolean,
  Cookies: CookiePreference,
  Headers: Schema.optionalKey(Headers),
  QueryStringCacheKeys: Schema.optionalKey(QueryStringCacheKeys),
}).annotate({ identifier: "ForwardedValues" });

export type DefaultCacheBehavior = {
  readonly TargetOriginId: string;
  readonly TrustedSigners?: TrustedSigners;
  readonly TrustedKeyGroups?: TrustedKeyGroups;
  readonly ViewerProtocolPolicy: ViewerProtocolPolicy;
  readonly AllowedMethods?: AllowedMethods;
  readonly SmoothStreaming?: boolean;
  readonly Compress?: boolean;
  readonly LambdaFunctionAssociations?: LambdaFunctionAssociations;
  readonly FunctionAssociations?: FunctionAssociations;
  readonly FieldLevelEncryptionId?: string;
  readonly RealtimeLogConfigArn?: string;
  readonly CachePolicyId?: string;
  readonly OriginRequestPolicyId?: string;
  readonly ResponseHeadersPolicyId?: string;
  readonly GrpcConfig?: GrpcConfig;
  readonly ForwardedValues?: ForwardedValues;
  readonly MinTTL?: number;
  readonly DefaultTTL?: number;
  readonly MaxTTL?: number;
};

export const DefaultCacheBehavior = Schema.Struct({
  TargetOriginId: Schema.String,
  TrustedSigners: Schema.optionalKey(TrustedSigners),
  TrustedKeyGroups: Schema.optionalKey(TrustedKeyGroups),
  ViewerProtocolPolicy: ViewerProtocolPolicy,
  AllowedMethods: Schema.optionalKey(AllowedMethods),
  SmoothStreaming: Schema.optionalKey(Schema.Boolean),
  Compress: Schema.optionalKey(Schema.Boolean),
  LambdaFunctionAssociations: Schema.optionalKey(LambdaFunctionAssociations),
  FunctionAssociations: Schema.optionalKey(FunctionAssociations),
  FieldLevelEncryptionId: Schema.optionalKey(Schema.String),
  RealtimeLogConfigArn: Schema.optionalKey(Schema.String),
  CachePolicyId: Schema.optionalKey(Schema.String),
  OriginRequestPolicyId: Schema.optionalKey(Schema.String),
  ResponseHeadersPolicyId: Schema.optionalKey(Schema.String),
  GrpcConfig: Schema.optionalKey(GrpcConfig),
  ForwardedValues: Schema.optionalKey(ForwardedValues),
  MinTTL: Schema.optionalKey(Schema.Finite),
  DefaultTTL: Schema.optionalKey(Schema.Finite),
  MaxTTL: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "DefaultCacheBehavior" });

export type CacheBehavior = {
  readonly PathPattern: string;
  readonly TargetOriginId: string;
  readonly TrustedSigners?: TrustedSigners;
  readonly TrustedKeyGroups?: TrustedKeyGroups;
  readonly ViewerProtocolPolicy: ViewerProtocolPolicy;
  readonly AllowedMethods?: AllowedMethods;
  readonly SmoothStreaming?: boolean;
  readonly Compress?: boolean;
  readonly LambdaFunctionAssociations?: LambdaFunctionAssociations;
  readonly FunctionAssociations?: FunctionAssociations;
  readonly FieldLevelEncryptionId?: string;
  readonly RealtimeLogConfigArn?: string;
  readonly CachePolicyId?: string;
  readonly OriginRequestPolicyId?: string;
  readonly ResponseHeadersPolicyId?: string;
  readonly GrpcConfig?: GrpcConfig;
  readonly ForwardedValues?: ForwardedValues;
  readonly MinTTL?: number;
  readonly DefaultTTL?: number;
  readonly MaxTTL?: number;
};

export const CacheBehavior = Schema.Struct({
  PathPattern: Schema.String,
  TargetOriginId: Schema.String,
  TrustedSigners: Schema.optionalKey(TrustedSigners),
  TrustedKeyGroups: Schema.optionalKey(TrustedKeyGroups),
  ViewerProtocolPolicy: ViewerProtocolPolicy,
  AllowedMethods: Schema.optionalKey(AllowedMethods),
  SmoothStreaming: Schema.optionalKey(Schema.Boolean),
  Compress: Schema.optionalKey(Schema.Boolean),
  LambdaFunctionAssociations: Schema.optionalKey(LambdaFunctionAssociations),
  FunctionAssociations: Schema.optionalKey(FunctionAssociations),
  FieldLevelEncryptionId: Schema.optionalKey(Schema.String),
  RealtimeLogConfigArn: Schema.optionalKey(Schema.String),
  CachePolicyId: Schema.optionalKey(Schema.String),
  OriginRequestPolicyId: Schema.optionalKey(Schema.String),
  ResponseHeadersPolicyId: Schema.optionalKey(Schema.String),
  GrpcConfig: Schema.optionalKey(GrpcConfig),
  ForwardedValues: Schema.optionalKey(ForwardedValues),
  MinTTL: Schema.optionalKey(Schema.Finite),
  DefaultTTL: Schema.optionalKey(Schema.Finite),
  MaxTTL: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "CacheBehavior" });

export type CacheBehaviors = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<CacheBehavior>;
};

export const CacheBehaviors = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(CacheBehavior), "CacheBehavior"),
  ),
}).annotate({ identifier: "CacheBehaviors" });

export type CustomErrorResponse = {
  readonly ErrorCode: number;
  readonly ResponsePagePath?: string;
  readonly ResponseCode?: string;
  readonly ErrorCachingMinTTL?: number;
};

export const CustomErrorResponse = Schema.Struct({
  ErrorCode: Schema.Finite,
  ResponsePagePath: Schema.optionalKey(Schema.String),
  ResponseCode: Schema.optionalKey(Schema.String),
  ErrorCachingMinTTL: Schema.optionalKey(Schema.Finite),
}).annotate({ identifier: "CustomErrorResponse" });

export type CustomErrorResponses = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<CustomErrorResponse>;
};

export const CustomErrorResponses = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(CustomErrorResponse), "CustomErrorResponse"),
  ),
}).annotate({ identifier: "CustomErrorResponses" });

export type LoggingConfig = {
  readonly Enabled?: boolean;
  readonly IncludeCookies?: boolean;
  readonly Bucket?: string;
  readonly Prefix?: string;
};

export const LoggingConfig = awsXmlStruct(
  Schema.Struct({
    Enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
    IncludeCookies: Schema.optionalKey(
      Schema.Boolean.annotate({ default: false }),
    ),
    Bucket: Schema.optionalKey(Schema.String.annotate({ default: "" })),
    Prefix: Schema.optionalKey(Schema.String.annotate({ default: "" })),
  }).annotate({ identifier: "LoggingConfig" }),
);

export type PriceClass =
  | "PriceClass_100"
  | "PriceClass_200"
  | "PriceClass_All"
  | "None";

export const PriceClass = Schema.Literals([
  "PriceClass_100",
  "PriceClass_200",
  "PriceClass_All",
  "None",
]).annotate({ identifier: "PriceClass" });

export type SSLSupportMethod = "sni-only" | "vip" | "static-ip";

export const SSLSupportMethod = Schema.Literals([
  "sni-only",
  "vip",
  "static-ip",
]).annotate({ identifier: "SSLSupportMethod" });

export type MinimumProtocolVersion =
  | "SSLv3"
  | "TLSv1"
  | "TLSv1_2016"
  | "TLSv1.1_2016"
  | "TLSv1.2_2018"
  | "TLSv1.2_2019"
  | "TLSv1.2_2021"
  | "TLSv1.3_2025"
  | "TLSv1.2_2025";

export const MinimumProtocolVersion = Schema.Literals([
  "SSLv3",
  "TLSv1",
  "TLSv1_2016",
  "TLSv1.1_2016",
  "TLSv1.2_2018",
  "TLSv1.2_2019",
  "TLSv1.2_2021",
  "TLSv1.3_2025",
  "TLSv1.2_2025",
]).annotate({ identifier: "MinimumProtocolVersion" });

export type CertificateSource = "cloudfront" | "iam" | "acm";

export const CertificateSource = Schema.Literals([
  "cloudfront",
  "iam",
  "acm",
]).annotate({ identifier: "CertificateSource" });

export type ViewerCertificate = {
  readonly CloudFrontDefaultCertificate?: boolean;
  readonly IAMCertificateId?: string;
  readonly ACMCertificateArn?: string;
  readonly SSLSupportMethod?: SSLSupportMethod;
  readonly MinimumProtocolVersion?: MinimumProtocolVersion;
  readonly Certificate?: string;
  readonly CertificateSource?: CertificateSource;
};

export const ViewerCertificate = awsXmlStruct(
  Schema.Struct({
    CloudFrontDefaultCertificate: Schema.optionalKey(Schema.Boolean),
    IAMCertificateId: Schema.optionalKey(
      Schema.String.check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
    ),
    ACMCertificateArn: Schema.optionalKey(Schema.String),
    SSLSupportMethod: Schema.optionalKey(SSLSupportMethod),
    MinimumProtocolVersion: Schema.optionalKey(MinimumProtocolVersion),
    Certificate: Schema.optionalKey(Schema.String),
    CertificateSource: Schema.optionalKey(CertificateSource),
  }).annotate({ identifier: "ViewerCertificate" }),
);

export type GeoRestrictionType = "blacklist" | "whitelist" | "none";

export const GeoRestrictionType = Schema.Literals([
  "blacklist",
  "whitelist",
  "none",
]).annotate({ identifier: "GeoRestrictionType" });

export type GeoRestriction = {
  readonly RestrictionType: GeoRestrictionType;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<string>;
};

export const GeoRestriction = Schema.Struct({
  RestrictionType: GeoRestrictionType,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "Location"),
  ),
}).annotate({ identifier: "GeoRestriction" });

export type Restrictions = { readonly GeoRestriction: GeoRestriction };

export const Restrictions = Schema.Struct({
  GeoRestriction: GeoRestriction,
}).annotate({ identifier: "Restrictions" });

export type HttpVersion = "http1.1" | "http2" | "http3" | "http2and3";

export const HttpVersion = Schema.Literals([
  "http1.1",
  "http2",
  "http3",
  "http2and3",
]).annotate({ identifier: "HttpVersion" });

export type StringSchemaConfig = {
  readonly Comment?: string;
  readonly DefaultValue?: string;
  readonly Required: boolean;
};

export const StringSchemaConfig = Schema.Struct({
  Comment: Schema.optionalKey(Schema.String.annotate({ format: "password" })),
  DefaultValue: Schema.optionalKey(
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
  Required: Schema.Boolean,
}).annotate({ identifier: "StringSchemaConfig" });

export type ParameterDefinitionSchema = {
  readonly StringSchema?: StringSchemaConfig;
};

export const ParameterDefinitionSchema = awsXmlStruct(
  Schema.Struct({
    StringSchema: Schema.optionalKey(StringSchemaConfig),
  }).annotate({ identifier: "ParameterDefinitionSchema" }),
);

export type ParameterDefinition = {
  readonly Name: string;
  readonly Definition: ParameterDefinitionSchema;
};

export const ParameterDefinition = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[a-zA-Z0-9-_]+$" },
      ),
    ),
  Definition: ParameterDefinitionSchema,
}).annotate({ identifier: "ParameterDefinition" });

export type TenantConfig = {
  readonly ParameterDefinitions?: globalThis.ReadonlyArray<ParameterDefinition>;
};

export const TenantConfig = awsXmlStruct(
  Schema.Struct({
    ParameterDefinitions: Schema.optionalKey(
      awsXmlList(Schema.Array(ParameterDefinition), "member"),
    ),
  }).annotate({ identifier: "TenantConfig" }),
);

export type ConnectionMode = "direct" | "tenant-only";

export const ConnectionMode = Schema.Literals([
  "direct",
  "tenant-only",
]).annotate({ identifier: "ConnectionMode" });

export type ViewerMtlsMode = "required" | "optional" | "passthrough";

export const ViewerMtlsMode = Schema.Literals([
  "required",
  "optional",
  "passthrough",
]).annotate({ identifier: "ViewerMtlsMode" });

export type TrustStoreConfig = {
  readonly TrustStoreId: string;
  readonly AdvertiseTrustStoreCaNames?: boolean;
  readonly IgnoreCertificateExpiry?: boolean;
};

export const TrustStoreConfig = Schema.Struct({
  TrustStoreId: Schema.String,
  AdvertiseTrustStoreCaNames: Schema.optionalKey(Schema.Boolean),
  IgnoreCertificateExpiry: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "TrustStoreConfig" });

export type ViewerMtlsConfig = {
  readonly Mode?: ViewerMtlsMode;
  readonly TrustStoreConfig?: TrustStoreConfig;
};

export const ViewerMtlsConfig = awsXmlStruct(
  Schema.Struct({
    Mode: Schema.optionalKey(
      Schema.suspend(
        (): Schema.Codec<ViewerMtlsMode> => ViewerMtlsMode,
      ).annotate({ default: "required" }),
    ),
    TrustStoreConfig: Schema.optionalKey(TrustStoreConfig),
  }).annotate({ identifier: "ViewerMtlsConfig" }),
);

export type ConnectionFunctionAssociation = { readonly Id: string };

export const ConnectionFunctionAssociation = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
}).annotate({ identifier: "ConnectionFunctionAssociation" });

export type CacheTagConfig = { readonly HeaderName: string };

export const CacheTagConfig = Schema.Struct({
  HeaderName: Schema.String,
}).annotate({ identifier: "CacheTagConfig" });

export type DistributionConfig = {
  readonly CallerReference: string;
  readonly Aliases?: Aliases;
  readonly DefaultRootObject?: string;
  readonly Origins: Origins;
  readonly OriginGroups?: OriginGroups;
  readonly DefaultCacheBehavior: DefaultCacheBehavior;
  readonly CacheBehaviors?: CacheBehaviors;
  readonly CustomErrorResponses?: CustomErrorResponses;
  readonly Comment: string;
  readonly Logging?: LoggingConfig;
  readonly PriceClass?: PriceClass;
  readonly Enabled: boolean;
  readonly ViewerCertificate?: ViewerCertificate;
  readonly Restrictions?: Restrictions;
  readonly WebACLId?: string;
  readonly HttpVersion?: HttpVersion;
  readonly IsIPV6Enabled?: boolean;
  readonly ContinuousDeploymentPolicyId?: string;
  readonly Staging?: boolean;
  readonly AnycastIpListId?: string;
  readonly TenantConfig?: TenantConfig;
  readonly ConnectionMode?: ConnectionMode;
  readonly ViewerMtlsConfig?: ViewerMtlsConfig;
  readonly ConnectionFunctionAssociation?: ConnectionFunctionAssociation;
  readonly CacheTagConfig?: CacheTagConfig;
};

export const DistributionConfig = Schema.Struct({
  CallerReference: Schema.String,
  Aliases: Schema.optionalKey(Aliases),
  DefaultRootObject: Schema.optionalKey(Schema.String),
  Origins: Origins,
  OriginGroups: Schema.optionalKey(OriginGroups),
  DefaultCacheBehavior: DefaultCacheBehavior,
  CacheBehaviors: Schema.optionalKey(CacheBehaviors),
  CustomErrorResponses: Schema.optionalKey(CustomErrorResponses),
  Comment: Schema.String.annotate({ format: "password" }),
  Logging: Schema.optionalKey(LoggingConfig),
  PriceClass: Schema.optionalKey(PriceClass),
  Enabled: Schema.Boolean,
  ViewerCertificate: Schema.optionalKey(ViewerCertificate),
  Restrictions: Schema.optionalKey(Restrictions),
  WebACLId: Schema.optionalKey(Schema.String),
  HttpVersion: Schema.optionalKey(HttpVersion),
  IsIPV6Enabled: Schema.optionalKey(Schema.Boolean),
  ContinuousDeploymentPolicyId: Schema.optionalKey(Schema.String),
  Staging: Schema.optionalKey(Schema.Boolean),
  AnycastIpListId: Schema.optionalKey(Schema.String),
  TenantConfig: Schema.optionalKey(TenantConfig),
  ConnectionMode: Schema.optionalKey(ConnectionMode),
  ViewerMtlsConfig: Schema.optionalKey(ViewerMtlsConfig),
  ConnectionFunctionAssociation: Schema.optionalKey(
    ConnectionFunctionAssociation,
  ),
  CacheTagConfig: Schema.optionalKey(CacheTagConfig),
}).annotate({ identifier: "DistributionConfig" });

export type ICPRecordalStatus = "APPROVED" | "SUSPENDED" | "PENDING";

export const ICPRecordalStatus = Schema.Literals([
  "APPROVED",
  "SUSPENDED",
  "PENDING",
]).annotate({ identifier: "ICPRecordalStatus" });

export type AliasICPRecordal = {
  readonly CNAME?: string;
  readonly ICPRecordalStatus?: ICPRecordalStatus;
};

export const AliasICPRecordal = awsXmlStruct(
  Schema.Struct({
    CNAME: Schema.optionalKey(Schema.String),
    ICPRecordalStatus: Schema.optionalKey(ICPRecordalStatus),
  }).annotate({ identifier: "AliasICPRecordal" }),
);

export type Distribution = {
  readonly Id: string;
  readonly ARN: string;
  readonly Status: string;
  readonly LastModifiedTime: string;
  readonly InProgressInvalidationBatches: number;
  readonly DomainName: string;
  readonly ActiveTrustedSigners?: ActiveTrustedSigners;
  readonly ActiveTrustedKeyGroups?: ActiveTrustedKeyGroups;
  readonly DistributionConfig: DistributionConfig;
  readonly AliasICPRecordals?: globalThis.ReadonlyArray<AliasICPRecordal>;
};

export const Distribution = Schema.Struct({
  Id: Schema.String,
  ARN: Schema.String,
  Status: Schema.String,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  InProgressInvalidationBatches: Schema.Finite,
  DomainName: Schema.String,
  ActiveTrustedSigners: Schema.optionalKey(ActiveTrustedSigners),
  ActiveTrustedKeyGroups: Schema.optionalKey(ActiveTrustedKeyGroups),
  DistributionConfig: DistributionConfig,
  AliasICPRecordals: Schema.optionalKey(
    awsXmlList(Schema.Array(AliasICPRecordal), "AliasICPRecordal"),
  ),
}).annotate({ identifier: "Distribution" });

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

export type Tags = { readonly Items?: globalThis.ReadonlyArray<Tag> };

export const Tags = awsXmlStruct(
  Schema.Struct({
    Items: Schema.optionalKey(awsXmlList(Schema.Array(Tag), "Tag")),
  }).annotate({ identifier: "Tags" }),
);

export type IpamCidrStatus =
  | "provisioned"
  | "failed-provision"
  | "provisioning"
  | "deprovisioned"
  | "failed-deprovision"
  | "deprovisioning"
  | "advertised"
  | "failed-advertise"
  | "advertising"
  | "withdrawn"
  | "failed-withdraw"
  | "withdrawing";

export const IpamCidrStatus = Schema.Literals([
  "provisioned",
  "failed-provision",
  "provisioning",
  "deprovisioned",
  "failed-deprovision",
  "deprovisioning",
  "advertised",
  "failed-advertise",
  "advertising",
  "withdrawn",
  "failed-withdraw",
  "withdrawing",
]).annotate({ identifier: "IpamCidrStatus" });

export type IpamCidrConfig = {
  readonly Cidr: string;
  readonly IpamPoolArn: string;
  readonly AnycastIp?: string;
  readonly Status?: IpamCidrStatus;
};

export const IpamCidrConfig = Schema.Struct({
  Cidr: Schema.String,
  IpamPoolArn: Schema.String,
  AnycastIp: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(IpamCidrStatus),
}).annotate({ identifier: "IpamCidrConfig" });

export type IpamConfig = {
  readonly Quantity: number;
  readonly IpamCidrConfigs: globalThis.ReadonlyArray<IpamCidrConfig>;
};

export const IpamConfig = Schema.Struct({
  Quantity: Schema.Finite,
  IpamCidrConfigs: awsXmlList(Schema.Array(IpamCidrConfig), "IpamCidrConfig"),
}).annotate({ identifier: "IpamConfig" });

export type AnycastIpList = {
  readonly Id: string;
  readonly Name: string;
  readonly Status: string;
  readonly Arn: string;
  readonly IpAddressType?: IpAddressType;
  readonly IpamConfig?: IpamConfig;
  readonly AnycastIps: globalThis.ReadonlyArray<string>;
  readonly IpCount: number;
  readonly LastModifiedTime: string;
};

export const AnycastIpList = Schema.Struct({
  Id: Schema.String,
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
        new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
      }),
    ),
  Status: Schema.String,
  Arn: Schema.String,
  IpAddressType: Schema.optionalKey(IpAddressType),
  IpamConfig: Schema.optionalKey(IpamConfig),
  AnycastIps: awsXmlList(Schema.Array(Schema.String), "AnycastIp"),
  IpCount: Schema.Finite,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
}).annotate({ identifier: "AnycastIpList" });

export type CachePolicyHeaderBehavior = "none" | "whitelist";

export const CachePolicyHeaderBehavior = Schema.Literals([
  "none",
  "whitelist",
]).annotate({ identifier: "CachePolicyHeaderBehavior" });

export type CachePolicyHeadersConfig = {
  readonly HeaderBehavior: CachePolicyHeaderBehavior;
  readonly Headers?: Headers;
};

export const CachePolicyHeadersConfig = Schema.Struct({
  HeaderBehavior: CachePolicyHeaderBehavior,
  Headers: Schema.optionalKey(Headers),
}).annotate({ identifier: "CachePolicyHeadersConfig" });

export type CachePolicyCookieBehavior =
  | "none"
  | "whitelist"
  | "allExcept"
  | "all";

export const CachePolicyCookieBehavior = Schema.Literals([
  "none",
  "whitelist",
  "allExcept",
  "all",
]).annotate({ identifier: "CachePolicyCookieBehavior" });

export type CachePolicyCookiesConfig = {
  readonly CookieBehavior: CachePolicyCookieBehavior;
  readonly Cookies?: CookieNames;
};

export const CachePolicyCookiesConfig = Schema.Struct({
  CookieBehavior: CachePolicyCookieBehavior,
  Cookies: Schema.optionalKey(CookieNames),
}).annotate({ identifier: "CachePolicyCookiesConfig" });

export type CachePolicyQueryStringBehavior =
  | "none"
  | "whitelist"
  | "allExcept"
  | "all";

export const CachePolicyQueryStringBehavior = Schema.Literals([
  "none",
  "whitelist",
  "allExcept",
  "all",
]).annotate({ identifier: "CachePolicyQueryStringBehavior" });

export type QueryStringNames = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<string>;
};

export const QueryStringNames = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(awsXmlList(Schema.Array(Schema.String), "Name")),
}).annotate({ identifier: "QueryStringNames" });

export type CachePolicyQueryStringsConfig = {
  readonly QueryStringBehavior: CachePolicyQueryStringBehavior;
  readonly QueryStrings?: QueryStringNames;
};

export const CachePolicyQueryStringsConfig = Schema.Struct({
  QueryStringBehavior: CachePolicyQueryStringBehavior,
  QueryStrings: Schema.optionalKey(QueryStringNames),
}).annotate({ identifier: "CachePolicyQueryStringsConfig" });

export type ParametersInCacheKeyAndForwardedToOrigin = {
  readonly EnableAcceptEncodingGzip: boolean;
  readonly EnableAcceptEncodingBrotli?: boolean;
  readonly HeadersConfig: CachePolicyHeadersConfig;
  readonly CookiesConfig: CachePolicyCookiesConfig;
  readonly QueryStringsConfig: CachePolicyQueryStringsConfig;
};

export const ParametersInCacheKeyAndForwardedToOrigin = Schema.Struct({
  EnableAcceptEncodingGzip: Schema.Boolean,
  EnableAcceptEncodingBrotli: Schema.optionalKey(Schema.Boolean),
  HeadersConfig: CachePolicyHeadersConfig,
  CookiesConfig: CachePolicyCookiesConfig,
  QueryStringsConfig: CachePolicyQueryStringsConfig,
}).annotate({ identifier: "ParametersInCacheKeyAndForwardedToOrigin" });

export type CachePolicyConfig = {
  readonly Comment?: string;
  readonly Name: string;
  readonly DefaultTTL?: number;
  readonly MaxTTL?: number;
  readonly MinTTL: number;
  readonly ParametersInCacheKeyAndForwardedToOrigin?: ParametersInCacheKeyAndForwardedToOrigin;
};

export const CachePolicyConfig = Schema.Struct({
  Comment: Schema.optionalKey(Schema.String),
  Name: Schema.String,
  DefaultTTL: Schema.optionalKey(Schema.Finite),
  MaxTTL: Schema.optionalKey(Schema.Finite),
  MinTTL: Schema.Finite,
  ParametersInCacheKeyAndForwardedToOrigin: Schema.optionalKey(
    ParametersInCacheKeyAndForwardedToOrigin,
  ),
}).annotate({ identifier: "CachePolicyConfig" });

export type CachePolicy = {
  readonly Id: string;
  readonly LastModifiedTime: string;
  readonly CachePolicyConfig: CachePolicyConfig;
};

export const CachePolicy = Schema.Struct({
  Id: Schema.String,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  CachePolicyConfig: CachePolicyConfig,
}).annotate({ identifier: "CachePolicy" });

export type CloudFrontOriginAccessIdentityConfig = {
  readonly CallerReference: string;
  readonly Comment: string;
};

export const CloudFrontOriginAccessIdentityConfig = Schema.Struct({
  CallerReference: Schema.String,
  Comment: Schema.String,
}).annotate({ identifier: "CloudFrontOriginAccessIdentityConfig" });

export type CloudFrontOriginAccessIdentity = {
  readonly Id: string;
  readonly S3CanonicalUserId: string;
  readonly CloudFrontOriginAccessIdentityConfig?: CloudFrontOriginAccessIdentityConfig;
};

export const CloudFrontOriginAccessIdentity = Schema.Struct({
  Id: Schema.String,
  S3CanonicalUserId: Schema.String,
  CloudFrontOriginAccessIdentityConfig: Schema.optionalKey(
    CloudFrontOriginAccessIdentityConfig,
  ),
}).annotate({ identifier: "CloudFrontOriginAccessIdentity" });

export type FunctionRuntime = "cloudfront-js-1.0" | "cloudfront-js-2.0";

export const FunctionRuntime = Schema.Literals([
  "cloudfront-js-1.0",
  "cloudfront-js-2.0",
]).annotate({ identifier: "FunctionRuntime" });

export type KeyValueStoreAssociation = { readonly KeyValueStoreARN: string };

export const KeyValueStoreAssociation = Schema.Struct({
  KeyValueStoreARN: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(85).annotate({
        expected: "a string with at most 85 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws:cloudfront::[0-9]{12}:key-value-store\\/[0-9a-fA-F-]{36}$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws:cloudfront::[0-9]{12}:key-value-store\\/[0-9a-fA-F-]{36}$",
      }),
    ),
}).annotate({ identifier: "KeyValueStoreAssociation" });

export type KeyValueStoreAssociations = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<KeyValueStoreAssociation>;
};

export const KeyValueStoreAssociations = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(
      Schema.Array(KeyValueStoreAssociation),
      "KeyValueStoreAssociation",
    ),
  ),
}).annotate({ identifier: "KeyValueStoreAssociations" });

export type FunctionConfig = {
  readonly Comment: string;
  readonly Runtime: FunctionRuntime;
  readonly KeyValueStoreAssociations?: KeyValueStoreAssociations;
};

export const FunctionConfig = Schema.Struct({
  Comment: Schema.String,
  Runtime: FunctionRuntime,
  KeyValueStoreAssociations: Schema.optionalKey(KeyValueStoreAssociations),
}).annotate({ identifier: "FunctionConfig" });

export type FunctionStage = "DEVELOPMENT" | "LIVE";

export const FunctionStage = Schema.Literals(["DEVELOPMENT", "LIVE"]).annotate({
  identifier: "FunctionStage",
});

export type ConnectionFunctionSummary = {
  readonly Name: string;
  readonly Id: string;
  readonly ConnectionFunctionConfig: FunctionConfig;
  readonly ConnectionFunctionArn: string;
  readonly Status: string;
  readonly Stage: FunctionStage;
  readonly CreatedTime: string;
  readonly LastModifiedTime: string;
};

export const ConnectionFunctionSummary = Schema.Struct({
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
        new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
      }),
    ),
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  ConnectionFunctionConfig: FunctionConfig,
  ConnectionFunctionArn: Schema.String,
  Status: Schema.String,
  Stage: FunctionStage,
  CreatedTime: Schema.String.annotate({ format: "date-time" }),
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
}).annotate({ identifier: "ConnectionFunctionSummary" });

export type ConnectionGroup = {
  readonly Id?: string;
  readonly Name?: string;
  readonly Arn?: string;
  readonly CreatedTime?: string;
  readonly LastModifiedTime?: string;
  readonly Tags?: Tags;
  readonly Ipv6Enabled?: boolean;
  readonly RoutingEndpoint?: string;
  readonly AnycastIpListId?: string;
  readonly Status?: string;
  readonly Enabled?: boolean;
  readonly IsDefault?: boolean;
};

export const ConnectionGroup = awsXmlStruct(
  Schema.Struct({
    Id: Schema.optionalKey(Schema.String),
    Name: Schema.optionalKey(Schema.String),
    Arn: Schema.optionalKey(Schema.String),
    CreatedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    LastModifiedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Tags: Schema.optionalKey(Tags),
    Ipv6Enabled: Schema.optionalKey(Schema.Boolean),
    RoutingEndpoint: Schema.optionalKey(Schema.String),
    AnycastIpListId: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(Schema.String),
    Enabled: Schema.optionalKey(Schema.Boolean),
    IsDefault: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "ConnectionGroup" }),
);

export type StagingDistributionDnsNames = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<string>;
};

export const StagingDistributionDnsNames = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(awsXmlList(Schema.Array(Schema.String), "DnsName")),
}).annotate({ identifier: "StagingDistributionDnsNames" });

export type SessionStickinessConfig = {
  readonly IdleTTL: number;
  readonly MaximumTTL: number;
};

export const SessionStickinessConfig = Schema.Struct({
  IdleTTL: Schema.Finite,
  MaximumTTL: Schema.Finite,
}).annotate({ identifier: "SessionStickinessConfig" });

export type ContinuousDeploymentSingleWeightConfig = {
  readonly Weight: number;
  readonly SessionStickinessConfig?: SessionStickinessConfig;
};

export const ContinuousDeploymentSingleWeightConfig = Schema.Struct({
  Weight: Schema.Number.annotate({ format: "float" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  SessionStickinessConfig: Schema.optionalKey(SessionStickinessConfig),
}).annotate({ identifier: "ContinuousDeploymentSingleWeightConfig" });

export type ContinuousDeploymentSingleHeaderConfig = {
  readonly Header: string;
  readonly Value: string;
};

export const ContinuousDeploymentSingleHeaderConfig = Schema.Struct({
  Header: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "ContinuousDeploymentSingleHeaderConfig" });

export type ContinuousDeploymentPolicyType = "SingleWeight" | "SingleHeader";

export const ContinuousDeploymentPolicyType = Schema.Literals([
  "SingleWeight",
  "SingleHeader",
]).annotate({ identifier: "ContinuousDeploymentPolicyType" });

export type TrafficConfig = {
  readonly SingleWeightConfig?: ContinuousDeploymentSingleWeightConfig;
  readonly SingleHeaderConfig?: ContinuousDeploymentSingleHeaderConfig;
  readonly Type: ContinuousDeploymentPolicyType;
};

export const TrafficConfig = Schema.Struct({
  SingleWeightConfig: Schema.optionalKey(
    ContinuousDeploymentSingleWeightConfig,
  ),
  SingleHeaderConfig: Schema.optionalKey(
    ContinuousDeploymentSingleHeaderConfig,
  ),
  Type: ContinuousDeploymentPolicyType,
}).annotate({ identifier: "TrafficConfig" });

export type ContinuousDeploymentPolicyConfig = {
  readonly StagingDistributionDnsNames: StagingDistributionDnsNames;
  readonly Enabled: boolean;
  readonly TrafficConfig?: TrafficConfig;
};

export const ContinuousDeploymentPolicyConfig = Schema.Struct({
  StagingDistributionDnsNames: StagingDistributionDnsNames,
  Enabled: Schema.Boolean,
  TrafficConfig: Schema.optionalKey(TrafficConfig),
}).annotate({ identifier: "ContinuousDeploymentPolicyConfig" });

export type ContinuousDeploymentPolicy = {
  readonly Id: string;
  readonly LastModifiedTime: string;
  readonly ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfig;
};

export const ContinuousDeploymentPolicy = Schema.Struct({
  Id: Schema.String,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfig,
}).annotate({ identifier: "ContinuousDeploymentPolicy" });

export type DomainItem = { readonly Domain: string };

export const DomainItem = Schema.Struct({ Domain: Schema.String }).annotate({
  identifier: "DomainItem",
});

export type CustomizationActionType = "override" | "disable";

export const CustomizationActionType = Schema.Literals([
  "override",
  "disable",
]).annotate({ identifier: "CustomizationActionType" });

export type WebAclCustomization = {
  readonly Action: CustomizationActionType;
  readonly Arn?: string;
};

export const WebAclCustomization = Schema.Struct({
  Action: CustomizationActionType,
  Arn: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "WebAclCustomization" });

export type Certificate = { readonly Arn: string };

export const Certificate = Schema.Struct({ Arn: Schema.String }).annotate({
  identifier: "Certificate",
});

export type GeoRestrictionCustomization = {
  readonly RestrictionType: GeoRestrictionType;
  readonly Locations?: globalThis.ReadonlyArray<string>;
};

export const GeoRestrictionCustomization = Schema.Struct({
  RestrictionType: GeoRestrictionType,
  Locations: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "Location"),
  ),
}).annotate({ identifier: "GeoRestrictionCustomization" });

export type Customizations = {
  readonly WebAcl?: WebAclCustomization;
  readonly Certificate?: Certificate;
  readonly GeoRestrictions?: GeoRestrictionCustomization;
};

export const Customizations = awsXmlStruct(
  Schema.Struct({
    WebAcl: Schema.optionalKey(WebAclCustomization),
    Certificate: Schema.optionalKey(Certificate),
    GeoRestrictions: Schema.optionalKey(GeoRestrictionCustomization),
  }).annotate({ identifier: "Customizations" }),
);

export type Parameter = { readonly Name: string; readonly Value: string };

export const Parameter = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")).annotate(
        { expected: "a string matching the RegExp ^[a-zA-Z0-9-_]+$" },
      ),
    ),
  Value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "Parameter" });

export type ValidationTokenHost = "cloudfront" | "self-hosted";

export const ValidationTokenHost = Schema.Literals([
  "cloudfront",
  "self-hosted",
]).annotate({ identifier: "ValidationTokenHost" });

export type CertificateTransparencyLoggingPreference = "enabled" | "disabled";

export const CertificateTransparencyLoggingPreference = Schema.Literals([
  "enabled",
  "disabled",
]).annotate({ identifier: "CertificateTransparencyLoggingPreference" });

export type ManagedCertificateRequest = {
  readonly ValidationTokenHost: ValidationTokenHost;
  readonly PrimaryDomainName?: string;
  readonly CertificateTransparencyLoggingPreference?: CertificateTransparencyLoggingPreference;
};

export const ManagedCertificateRequest = Schema.Struct({
  ValidationTokenHost: ValidationTokenHost,
  PrimaryDomainName: Schema.optionalKey(Schema.String),
  CertificateTransparencyLoggingPreference: Schema.optionalKey(
    CertificateTransparencyLoggingPreference,
  ),
}).annotate({ identifier: "ManagedCertificateRequest" });

export type DomainStatus = "active" | "inactive";

export const DomainStatus = Schema.Literals(["active", "inactive"]).annotate({
  identifier: "DomainStatus",
});

export type DomainResult = {
  readonly Domain: string;
  readonly Status?: DomainStatus;
};

export const DomainResult = Schema.Struct({
  Domain: Schema.String,
  Status: Schema.optionalKey(DomainStatus),
}).annotate({ identifier: "DomainResult" });

export type DistributionTenant = {
  readonly Id?: string;
  readonly DistributionId?: string;
  readonly Name?: string;
  readonly Arn?: string;
  readonly Domains?: globalThis.ReadonlyArray<DomainResult>;
  readonly Tags?: Tags;
  readonly Customizations?: Customizations;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly ConnectionGroupId?: string;
  readonly CreatedTime?: string;
  readonly LastModifiedTime?: string;
  readonly Enabled?: boolean;
  readonly Status?: string;
};

export const DistributionTenant = awsXmlStruct(
  Schema.Struct({
    Id: Schema.optionalKey(Schema.String),
    DistributionId: Schema.optionalKey(Schema.String),
    Name: Schema.optionalKey(Schema.String),
    Arn: Schema.optionalKey(Schema.String),
    Domains: Schema.optionalKey(
      awsXmlList(Schema.Array(DomainResult), "member"),
    ),
    Tags: Schema.optionalKey(Tags),
    Customizations: Schema.optionalKey(Customizations),
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "member"),
    ),
    ConnectionGroupId: Schema.optionalKey(Schema.String),
    CreatedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    LastModifiedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Enabled: Schema.optionalKey(Schema.Boolean),
    Status: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DistributionTenant" }),
);

export type DistributionConfigWithTags = {
  readonly DistributionConfig: DistributionConfig;
  readonly Tags: Tags;
};

export const DistributionConfigWithTags = Schema.Struct({
  DistributionConfig: DistributionConfig,
  Tags: Tags,
}).annotate({ identifier: "DistributionConfigWithTags" });

export type QueryArgProfile = {
  readonly QueryArg: string;
  readonly ProfileId: string;
};

export const QueryArgProfile = Schema.Struct({
  QueryArg: Schema.String,
  ProfileId: Schema.String,
}).annotate({ identifier: "QueryArgProfile" });

export type QueryArgProfiles = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<QueryArgProfile>;
};

export const QueryArgProfiles = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(QueryArgProfile), "QueryArgProfile"),
  ),
}).annotate({ identifier: "QueryArgProfiles" });

export type QueryArgProfileConfig = {
  readonly ForwardWhenQueryArgProfileIsUnknown: boolean;
  readonly QueryArgProfiles?: QueryArgProfiles;
};

export const QueryArgProfileConfig = Schema.Struct({
  ForwardWhenQueryArgProfileIsUnknown: Schema.Boolean,
  QueryArgProfiles: Schema.optionalKey(QueryArgProfiles),
}).annotate({ identifier: "QueryArgProfileConfig" });

export type Format = "URLEncoded";

export const Format = Schema.Literal("URLEncoded").annotate({
  identifier: "Format",
});

export type ContentTypeProfile = {
  readonly Format: Format;
  readonly ProfileId?: string;
  readonly ContentType: string;
};

export const ContentTypeProfile = Schema.Struct({
  Format: Format,
  ProfileId: Schema.optionalKey(Schema.String),
  ContentType: Schema.String,
}).annotate({ identifier: "ContentTypeProfile" });

export type ContentTypeProfiles = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<ContentTypeProfile>;
};

export const ContentTypeProfiles = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(ContentTypeProfile), "ContentTypeProfile"),
  ),
}).annotate({ identifier: "ContentTypeProfiles" });

export type ContentTypeProfileConfig = {
  readonly ForwardWhenContentTypeIsUnknown: boolean;
  readonly ContentTypeProfiles?: ContentTypeProfiles;
};

export const ContentTypeProfileConfig = Schema.Struct({
  ForwardWhenContentTypeIsUnknown: Schema.Boolean,
  ContentTypeProfiles: Schema.optionalKey(ContentTypeProfiles),
}).annotate({ identifier: "ContentTypeProfileConfig" });

export type FieldLevelEncryptionConfig = {
  readonly CallerReference: string;
  readonly Comment?: string;
  readonly QueryArgProfileConfig?: QueryArgProfileConfig;
  readonly ContentTypeProfileConfig?: ContentTypeProfileConfig;
};

export const FieldLevelEncryptionConfig = Schema.Struct({
  CallerReference: Schema.String,
  Comment: Schema.optionalKey(Schema.String),
  QueryArgProfileConfig: Schema.optionalKey(QueryArgProfileConfig),
  ContentTypeProfileConfig: Schema.optionalKey(ContentTypeProfileConfig),
}).annotate({ identifier: "FieldLevelEncryptionConfig" });

export type FieldLevelEncryption = {
  readonly Id: string;
  readonly LastModifiedTime: string;
  readonly FieldLevelEncryptionConfig: FieldLevelEncryptionConfig;
};

export const FieldLevelEncryption = Schema.Struct({
  Id: Schema.String,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  FieldLevelEncryptionConfig: FieldLevelEncryptionConfig,
}).annotate({ identifier: "FieldLevelEncryption" });

export type FieldPatterns = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<string>;
};

export const FieldPatterns = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "FieldPattern"),
  ),
}).annotate({ identifier: "FieldPatterns" });

export type EncryptionEntity = {
  readonly PublicKeyId: string;
  readonly ProviderId: string;
  readonly FieldPatterns: FieldPatterns;
};

export const EncryptionEntity = Schema.Struct({
  PublicKeyId: Schema.String,
  ProviderId: Schema.String,
  FieldPatterns: FieldPatterns,
}).annotate({ identifier: "EncryptionEntity" });

export type EncryptionEntities = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<EncryptionEntity>;
};

export const EncryptionEntities = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(EncryptionEntity), "EncryptionEntity"),
  ),
}).annotate({ identifier: "EncryptionEntities" });

export type FieldLevelEncryptionProfileConfig = {
  readonly Name: string;
  readonly CallerReference: string;
  readonly Comment?: string;
  readonly EncryptionEntities: EncryptionEntities;
};

export const FieldLevelEncryptionProfileConfig = Schema.Struct({
  Name: Schema.String,
  CallerReference: Schema.String,
  Comment: Schema.optionalKey(Schema.String),
  EncryptionEntities: EncryptionEntities,
}).annotate({ identifier: "FieldLevelEncryptionProfileConfig" });

export type FieldLevelEncryptionProfile = {
  readonly Id: string;
  readonly LastModifiedTime: string;
  readonly FieldLevelEncryptionProfileConfig: FieldLevelEncryptionProfileConfig;
};

export const FieldLevelEncryptionProfile = Schema.Struct({
  Id: Schema.String,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  FieldLevelEncryptionProfileConfig: FieldLevelEncryptionProfileConfig,
}).annotate({ identifier: "FieldLevelEncryptionProfile" });

export type FunctionMetadata = {
  readonly FunctionARN: string;
  readonly Stage?: FunctionStage;
  readonly CreatedTime?: string;
  readonly LastModifiedTime: string;
};

export const FunctionMetadata = Schema.Struct({
  FunctionARN: Schema.String,
  Stage: Schema.optionalKey(FunctionStage),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
}).annotate({ identifier: "FunctionMetadata" });

export type FunctionSummary = {
  readonly Name: string;
  readonly Status?: string;
  readonly FunctionConfig: FunctionConfig;
  readonly FunctionMetadata: FunctionMetadata;
};

export const FunctionSummary = Schema.Struct({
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
        new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
      }),
    ),
  Status: Schema.optionalKey(Schema.String),
  FunctionConfig: FunctionConfig,
  FunctionMetadata: FunctionMetadata,
}).annotate({ identifier: "FunctionSummary" });

export type Paths = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<string>;
};

export const Paths = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(awsXmlList(Schema.Array(Schema.String), "Path")),
}).annotate({ identifier: "Paths" });

export type InvalidationBatch = {
  readonly Paths: Paths;
  readonly CallerReference: string;
};

export const InvalidationBatch = Schema.Struct({
  Paths: Paths,
  CallerReference: Schema.String,
}).annotate({ identifier: "InvalidationBatch" });

export type Invalidation = {
  readonly Id: string;
  readonly Status: string;
  readonly CreateTime: string;
  readonly InvalidationBatch: InvalidationBatch;
};

export const Invalidation = Schema.Struct({
  Id: Schema.String,
  Status: Schema.String,
  CreateTime: Schema.String.annotate({ format: "date-time" }),
  InvalidationBatch: InvalidationBatch,
}).annotate({ identifier: "Invalidation" });

export type KeyGroupConfig = {
  readonly Name: string;
  readonly Items: globalThis.ReadonlyArray<string>;
  readonly Comment?: string;
};

export const KeyGroupConfig = Schema.Struct({
  Name: Schema.String,
  Items: awsXmlList(Schema.Array(Schema.String), "PublicKey"),
  Comment: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "KeyGroupConfig" });

export type KeyGroup = {
  readonly Id: string;
  readonly LastModifiedTime: string;
  readonly KeyGroupConfig: KeyGroupConfig;
};

export const KeyGroup = Schema.Struct({
  Id: Schema.String,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  KeyGroupConfig: KeyGroupConfig,
}).annotate({ identifier: "KeyGroup" });

export type ImportSourceType = "S3";

export const ImportSourceType = Schema.Literal("S3").annotate({
  identifier: "ImportSourceType",
});

export type ImportSource = {
  readonly SourceType: ImportSourceType;
  readonly SourceARN: string;
};

export const ImportSource = Schema.Struct({
  SourceType: ImportSourceType,
  SourceARN: Schema.String,
}).annotate({ identifier: "ImportSource" });

export type KeyValueStore = {
  readonly Name: string;
  readonly Id: string;
  readonly Comment: string;
  readonly ARN: string;
  readonly Status?: string;
  readonly LastModifiedTime: string;
};

export const KeyValueStore = Schema.Struct({
  Name: Schema.String,
  Id: Schema.String,
  Comment: Schema.String,
  ARN: Schema.String,
  Status: Schema.optionalKey(Schema.String),
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
}).annotate({ identifier: "KeyValueStore" });

export type RealtimeMetricsSubscriptionStatus = "Enabled" | "Disabled";

export const RealtimeMetricsSubscriptionStatus = Schema.Literals([
  "Enabled",
  "Disabled",
]).annotate({ identifier: "RealtimeMetricsSubscriptionStatus" });

export type RealtimeMetricsSubscriptionConfig = {
  readonly RealtimeMetricsSubscriptionStatus: RealtimeMetricsSubscriptionStatus;
};

export const RealtimeMetricsSubscriptionConfig = Schema.Struct({
  RealtimeMetricsSubscriptionStatus: RealtimeMetricsSubscriptionStatus,
}).annotate({ identifier: "RealtimeMetricsSubscriptionConfig" });

export type MonitoringSubscription = {
  readonly RealtimeMetricsSubscriptionConfig?: RealtimeMetricsSubscriptionConfig;
};

export const MonitoringSubscription = awsXmlStruct(
  Schema.Struct({
    RealtimeMetricsSubscriptionConfig: Schema.optionalKey(
      RealtimeMetricsSubscriptionConfig,
    ),
  }).annotate({ identifier: "MonitoringSubscription" }),
);

export type OriginAccessControlSigningProtocols = "sigv4" | "sigv4a";

export const OriginAccessControlSigningProtocols = Schema.Literals([
  "sigv4",
  "sigv4a",
]).annotate({ identifier: "OriginAccessControlSigningProtocols" });

export type OriginAccessControlSigningBehaviors =
  | "never"
  | "always"
  | "no-override"
  | "always-amz-auth";

export const OriginAccessControlSigningBehaviors = Schema.Literals([
  "never",
  "always",
  "no-override",
  "always-amz-auth",
]).annotate({ identifier: "OriginAccessControlSigningBehaviors" });

export type OriginAccessControlOriginTypes =
  | "s3"
  | "mediastore"
  | "mediapackagev2"
  | "lambda";

export const OriginAccessControlOriginTypes = Schema.Literals([
  "s3",
  "mediastore",
  "mediapackagev2",
  "lambda",
]).annotate({ identifier: "OriginAccessControlOriginTypes" });

export type OriginAccessControlConfig = {
  readonly Name: string;
  readonly Description?: string;
  readonly SigningProtocol: OriginAccessControlSigningProtocols;
  readonly SigningBehavior: OriginAccessControlSigningBehaviors;
  readonly OriginAccessControlOriginType: OriginAccessControlOriginTypes;
};

export const OriginAccessControlConfig = Schema.Struct({
  Name: Schema.String,
  Description: Schema.optionalKey(Schema.String),
  SigningProtocol: OriginAccessControlSigningProtocols,
  SigningBehavior: OriginAccessControlSigningBehaviors,
  OriginAccessControlOriginType: OriginAccessControlOriginTypes,
}).annotate({ identifier: "OriginAccessControlConfig" });

export type OriginAccessControl = {
  readonly Id: string;
  readonly OriginAccessControlConfig?: OriginAccessControlConfig;
};

export const OriginAccessControl = Schema.Struct({
  Id: Schema.String,
  OriginAccessControlConfig: Schema.optionalKey(OriginAccessControlConfig),
}).annotate({ identifier: "OriginAccessControl" });

export type OriginRequestPolicyHeaderBehavior =
  | "none"
  | "whitelist"
  | "allViewer"
  | "allViewerAndWhitelistCloudFront"
  | "allExcept";

export const OriginRequestPolicyHeaderBehavior = Schema.Literals([
  "none",
  "whitelist",
  "allViewer",
  "allViewerAndWhitelistCloudFront",
  "allExcept",
]).annotate({ identifier: "OriginRequestPolicyHeaderBehavior" });

export type OriginRequestPolicyHeadersConfig = {
  readonly HeaderBehavior: OriginRequestPolicyHeaderBehavior;
  readonly Headers?: Headers;
};

export const OriginRequestPolicyHeadersConfig = Schema.Struct({
  HeaderBehavior: OriginRequestPolicyHeaderBehavior,
  Headers: Schema.optionalKey(Headers),
}).annotate({ identifier: "OriginRequestPolicyHeadersConfig" });

export type OriginRequestPolicyCookieBehavior =
  | "none"
  | "whitelist"
  | "all"
  | "allExcept";

export const OriginRequestPolicyCookieBehavior = Schema.Literals([
  "none",
  "whitelist",
  "all",
  "allExcept",
]).annotate({ identifier: "OriginRequestPolicyCookieBehavior" });

export type OriginRequestPolicyCookiesConfig = {
  readonly CookieBehavior: OriginRequestPolicyCookieBehavior;
  readonly Cookies?: CookieNames;
};

export const OriginRequestPolicyCookiesConfig = Schema.Struct({
  CookieBehavior: OriginRequestPolicyCookieBehavior,
  Cookies: Schema.optionalKey(CookieNames),
}).annotate({ identifier: "OriginRequestPolicyCookiesConfig" });

export type OriginRequestPolicyQueryStringBehavior =
  | "none"
  | "whitelist"
  | "all"
  | "allExcept";

export const OriginRequestPolicyQueryStringBehavior = Schema.Literals([
  "none",
  "whitelist",
  "all",
  "allExcept",
]).annotate({ identifier: "OriginRequestPolicyQueryStringBehavior" });

export type OriginRequestPolicyQueryStringsConfig = {
  readonly QueryStringBehavior: OriginRequestPolicyQueryStringBehavior;
  readonly QueryStrings?: QueryStringNames;
};

export const OriginRequestPolicyQueryStringsConfig = Schema.Struct({
  QueryStringBehavior: OriginRequestPolicyQueryStringBehavior,
  QueryStrings: Schema.optionalKey(QueryStringNames),
}).annotate({ identifier: "OriginRequestPolicyQueryStringsConfig" });

export type OriginRequestPolicyConfig = {
  readonly Comment?: string;
  readonly Name: string;
  readonly HeadersConfig: OriginRequestPolicyHeadersConfig;
  readonly CookiesConfig: OriginRequestPolicyCookiesConfig;
  readonly QueryStringsConfig: OriginRequestPolicyQueryStringsConfig;
};

export const OriginRequestPolicyConfig = Schema.Struct({
  Comment: Schema.optionalKey(Schema.String),
  Name: Schema.String,
  HeadersConfig: OriginRequestPolicyHeadersConfig,
  CookiesConfig: OriginRequestPolicyCookiesConfig,
  QueryStringsConfig: OriginRequestPolicyQueryStringsConfig,
}).annotate({ identifier: "OriginRequestPolicyConfig" });

export type OriginRequestPolicy = {
  readonly Id: string;
  readonly LastModifiedTime: string;
  readonly OriginRequestPolicyConfig: OriginRequestPolicyConfig;
};

export const OriginRequestPolicy = Schema.Struct({
  Id: Schema.String,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  OriginRequestPolicyConfig: OriginRequestPolicyConfig,
}).annotate({ identifier: "OriginRequestPolicy" });

export type PublicKeyConfig = {
  readonly CallerReference: string;
  readonly Name: string;
  readonly EncodedKey: string;
  readonly Comment?: string;
};

export const PublicKeyConfig = Schema.Struct({
  CallerReference: Schema.String,
  Name: Schema.String,
  EncodedKey: Schema.String,
  Comment: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PublicKeyConfig" });

export type PublicKey = {
  readonly Id: string;
  readonly CreatedTime: string;
  readonly PublicKeyConfig: PublicKeyConfig;
};

export const PublicKey = Schema.Struct({
  Id: Schema.String,
  CreatedTime: Schema.String.annotate({ format: "date-time" }),
  PublicKeyConfig: PublicKeyConfig,
}).annotate({ identifier: "PublicKey" });

export type KinesisStreamConfig = {
  readonly RoleARN: string;
  readonly StreamARN: string;
};

export const KinesisStreamConfig = Schema.Struct({
  RoleARN: Schema.String,
  StreamARN: Schema.String,
}).annotate({ identifier: "KinesisStreamConfig" });

export type EndPoint = {
  readonly StreamType: string;
  readonly KinesisStreamConfig?: KinesisStreamConfig;
};

export const EndPoint = Schema.Struct({
  StreamType: Schema.String,
  KinesisStreamConfig: Schema.optionalKey(KinesisStreamConfig),
}).annotate({ identifier: "EndPoint" });

export type RealtimeLogConfig = {
  readonly ARN: string;
  readonly Name: string;
  readonly SamplingRate: number;
  readonly EndPoints: globalThis.ReadonlyArray<EndPoint>;
  readonly Fields: globalThis.ReadonlyArray<string>;
};

export const RealtimeLogConfig = Schema.Struct({
  ARN: Schema.String,
  Name: Schema.String,
  SamplingRate: Schema.Finite,
  EndPoints: awsXmlList(Schema.Array(EndPoint), "member"),
  Fields: awsXmlList(Schema.Array(Schema.String), "Field"),
}).annotate({ identifier: "RealtimeLogConfig" });

export type ResponseHeadersPolicyAccessControlAllowOrigins = {
  readonly Quantity: number;
  readonly Items: globalThis.ReadonlyArray<string>;
};

export const ResponseHeadersPolicyAccessControlAllowOrigins = Schema.Struct({
  Quantity: Schema.Finite,
  Items: awsXmlList(Schema.Array(Schema.String), "Origin"),
}).annotate({ identifier: "ResponseHeadersPolicyAccessControlAllowOrigins" });

export type ResponseHeadersPolicyAccessControlAllowHeaders = {
  readonly Quantity: number;
  readonly Items: globalThis.ReadonlyArray<string>;
};

export const ResponseHeadersPolicyAccessControlAllowHeaders = Schema.Struct({
  Quantity: Schema.Finite,
  Items: awsXmlList(Schema.Array(Schema.String), "Header"),
}).annotate({ identifier: "ResponseHeadersPolicyAccessControlAllowHeaders" });

export type ResponseHeadersPolicyAccessControlAllowMethodsValues =
  | "GET"
  | "POST"
  | "OPTIONS"
  | "PUT"
  | "DELETE"
  | "PATCH"
  | "HEAD"
  | "ALL";

export const ResponseHeadersPolicyAccessControlAllowMethodsValues =
  Schema.Literals([
    "GET",
    "POST",
    "OPTIONS",
    "PUT",
    "DELETE",
    "PATCH",
    "HEAD",
    "ALL",
  ]).annotate({
    identifier: "ResponseHeadersPolicyAccessControlAllowMethodsValues",
  });

export type ResponseHeadersPolicyAccessControlAllowMethods = {
  readonly Quantity: number;
  readonly Items: globalThis.ReadonlyArray<ResponseHeadersPolicyAccessControlAllowMethodsValues>;
};

export const ResponseHeadersPolicyAccessControlAllowMethods = Schema.Struct({
  Quantity: Schema.Finite,
  Items: awsXmlList(
    Schema.Array(ResponseHeadersPolicyAccessControlAllowMethodsValues),
    "Method",
  ),
}).annotate({ identifier: "ResponseHeadersPolicyAccessControlAllowMethods" });

export type ResponseHeadersPolicyAccessControlExposeHeaders = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<string>;
};

export const ResponseHeadersPolicyAccessControlExposeHeaders = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(awsXmlList(Schema.Array(Schema.String), "Header")),
}).annotate({ identifier: "ResponseHeadersPolicyAccessControlExposeHeaders" });

export type ResponseHeadersPolicyCorsConfig = {
  readonly AccessControlAllowOrigins: ResponseHeadersPolicyAccessControlAllowOrigins;
  readonly AccessControlAllowHeaders: ResponseHeadersPolicyAccessControlAllowHeaders;
  readonly AccessControlAllowMethods: ResponseHeadersPolicyAccessControlAllowMethods;
  readonly AccessControlAllowCredentials: boolean;
  readonly AccessControlExposeHeaders?: ResponseHeadersPolicyAccessControlExposeHeaders;
  readonly AccessControlMaxAgeSec?: number;
  readonly OriginOverride: boolean;
};

export const ResponseHeadersPolicyCorsConfig = Schema.Struct({
  AccessControlAllowOrigins: ResponseHeadersPolicyAccessControlAllowOrigins,
  AccessControlAllowHeaders: ResponseHeadersPolicyAccessControlAllowHeaders,
  AccessControlAllowMethods: ResponseHeadersPolicyAccessControlAllowMethods,
  AccessControlAllowCredentials: Schema.Boolean,
  AccessControlExposeHeaders: Schema.optionalKey(
    ResponseHeadersPolicyAccessControlExposeHeaders,
  ),
  AccessControlMaxAgeSec: Schema.optionalKey(Schema.Finite),
  OriginOverride: Schema.Boolean,
}).annotate({ identifier: "ResponseHeadersPolicyCorsConfig" });

export type ResponseHeadersPolicyXSSProtection = {
  readonly Override: boolean;
  readonly Protection: boolean;
  readonly ModeBlock?: boolean;
  readonly ReportUri?: string;
};

export const ResponseHeadersPolicyXSSProtection = Schema.Struct({
  Override: Schema.Boolean,
  Protection: Schema.Boolean,
  ModeBlock: Schema.optionalKey(Schema.Boolean),
  ReportUri: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ResponseHeadersPolicyXSSProtection" });

export type FrameOptionsList = "DENY" | "SAMEORIGIN";

export const FrameOptionsList = Schema.Literals([
  "DENY",
  "SAMEORIGIN",
]).annotate({ identifier: "FrameOptionsList" });

export type ResponseHeadersPolicyFrameOptions = {
  readonly Override: boolean;
  readonly FrameOption: FrameOptionsList;
};

export const ResponseHeadersPolicyFrameOptions = Schema.Struct({
  Override: Schema.Boolean,
  FrameOption: FrameOptionsList,
}).annotate({ identifier: "ResponseHeadersPolicyFrameOptions" });

export type ReferrerPolicyList =
  | "no-referrer"
  | "no-referrer-when-downgrade"
  | "origin"
  | "origin-when-cross-origin"
  | "same-origin"
  | "strict-origin"
  | "strict-origin-when-cross-origin"
  | "unsafe-url";

export const ReferrerPolicyList = Schema.Literals([
  "no-referrer",
  "no-referrer-when-downgrade",
  "origin",
  "origin-when-cross-origin",
  "same-origin",
  "strict-origin",
  "strict-origin-when-cross-origin",
  "unsafe-url",
]).annotate({ identifier: "ReferrerPolicyList" });

export type ResponseHeadersPolicyReferrerPolicy = {
  readonly Override: boolean;
  readonly ReferrerPolicy: ReferrerPolicyList;
};

export const ResponseHeadersPolicyReferrerPolicy = Schema.Struct({
  Override: Schema.Boolean,
  ReferrerPolicy: ReferrerPolicyList,
}).annotate({ identifier: "ResponseHeadersPolicyReferrerPolicy" });

export type ResponseHeadersPolicyContentSecurityPolicy = {
  readonly Override: boolean;
  readonly ContentSecurityPolicy: string;
};

export const ResponseHeadersPolicyContentSecurityPolicy = Schema.Struct({
  Override: Schema.Boolean,
  ContentSecurityPolicy: Schema.String,
}).annotate({ identifier: "ResponseHeadersPolicyContentSecurityPolicy" });

export type ResponseHeadersPolicyContentTypeOptions = {
  readonly Override: boolean;
};

export const ResponseHeadersPolicyContentTypeOptions = Schema.Struct({
  Override: Schema.Boolean,
}).annotate({ identifier: "ResponseHeadersPolicyContentTypeOptions" });

export type ResponseHeadersPolicyStrictTransportSecurity = {
  readonly Override: boolean;
  readonly IncludeSubdomains?: boolean;
  readonly Preload?: boolean;
  readonly AccessControlMaxAgeSec: number;
};

export const ResponseHeadersPolicyStrictTransportSecurity = Schema.Struct({
  Override: Schema.Boolean,
  IncludeSubdomains: Schema.optionalKey(Schema.Boolean),
  Preload: Schema.optionalKey(Schema.Boolean),
  AccessControlMaxAgeSec: Schema.Finite,
}).annotate({ identifier: "ResponseHeadersPolicyStrictTransportSecurity" });

export type ResponseHeadersPolicySecurityHeadersConfig = {
  readonly XSSProtection?: ResponseHeadersPolicyXSSProtection;
  readonly FrameOptions?: ResponseHeadersPolicyFrameOptions;
  readonly ReferrerPolicy?: ResponseHeadersPolicyReferrerPolicy;
  readonly ContentSecurityPolicy?: ResponseHeadersPolicyContentSecurityPolicy;
  readonly ContentTypeOptions?: ResponseHeadersPolicyContentTypeOptions;
  readonly StrictTransportSecurity?: ResponseHeadersPolicyStrictTransportSecurity;
};

export const ResponseHeadersPolicySecurityHeadersConfig = awsXmlStruct(
  Schema.Struct({
    XSSProtection: Schema.optionalKey(ResponseHeadersPolicyXSSProtection),
    FrameOptions: Schema.optionalKey(ResponseHeadersPolicyFrameOptions),
    ReferrerPolicy: Schema.optionalKey(ResponseHeadersPolicyReferrerPolicy),
    ContentSecurityPolicy: Schema.optionalKey(
      ResponseHeadersPolicyContentSecurityPolicy,
    ),
    ContentTypeOptions: Schema.optionalKey(
      ResponseHeadersPolicyContentTypeOptions,
    ),
    StrictTransportSecurity: Schema.optionalKey(
      ResponseHeadersPolicyStrictTransportSecurity,
    ),
  }).annotate({ identifier: "ResponseHeadersPolicySecurityHeadersConfig" }),
);

export type ResponseHeadersPolicyServerTimingHeadersConfig = {
  readonly Enabled: boolean;
  readonly SamplingRate?: number;
};

export const ResponseHeadersPolicyServerTimingHeadersConfig = Schema.Struct({
  Enabled: Schema.Boolean,
  SamplingRate: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" })
      .check(Schema.isFinite().annotate({ expected: "a finite number" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
}).annotate({ identifier: "ResponseHeadersPolicyServerTimingHeadersConfig" });

export type ResponseHeadersPolicyCustomHeader = {
  readonly Header: string;
  readonly Value: string;
  readonly Override: boolean;
};

export const ResponseHeadersPolicyCustomHeader = Schema.Struct({
  Header: Schema.String,
  Value: Schema.String,
  Override: Schema.Boolean,
}).annotate({ identifier: "ResponseHeadersPolicyCustomHeader" });

export type ResponseHeadersPolicyCustomHeadersConfig = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<ResponseHeadersPolicyCustomHeader>;
};

export const ResponseHeadersPolicyCustomHeadersConfig = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(
      Schema.Array(ResponseHeadersPolicyCustomHeader),
      "ResponseHeadersPolicyCustomHeader",
    ),
  ),
}).annotate({ identifier: "ResponseHeadersPolicyCustomHeadersConfig" });

export type ResponseHeadersPolicyRemoveHeader = { readonly Header: string };

export const ResponseHeadersPolicyRemoveHeader = Schema.Struct({
  Header: Schema.String,
}).annotate({ identifier: "ResponseHeadersPolicyRemoveHeader" });

export type ResponseHeadersPolicyRemoveHeadersConfig = {
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<ResponseHeadersPolicyRemoveHeader>;
};

export const ResponseHeadersPolicyRemoveHeadersConfig = Schema.Struct({
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(
      Schema.Array(ResponseHeadersPolicyRemoveHeader),
      "ResponseHeadersPolicyRemoveHeader",
    ),
  ),
}).annotate({ identifier: "ResponseHeadersPolicyRemoveHeadersConfig" });

export type ResponseHeadersPolicyConfig = {
  readonly Comment?: string;
  readonly Name: string;
  readonly CorsConfig?: ResponseHeadersPolicyCorsConfig;
  readonly SecurityHeadersConfig?: ResponseHeadersPolicySecurityHeadersConfig;
  readonly ServerTimingHeadersConfig?: ResponseHeadersPolicyServerTimingHeadersConfig;
  readonly CustomHeadersConfig?: ResponseHeadersPolicyCustomHeadersConfig;
  readonly RemoveHeadersConfig?: ResponseHeadersPolicyRemoveHeadersConfig;
};

export const ResponseHeadersPolicyConfig = Schema.Struct({
  Comment: Schema.optionalKey(Schema.String),
  Name: Schema.String,
  CorsConfig: Schema.optionalKey(ResponseHeadersPolicyCorsConfig),
  SecurityHeadersConfig: Schema.optionalKey(
    ResponseHeadersPolicySecurityHeadersConfig,
  ),
  ServerTimingHeadersConfig: Schema.optionalKey(
    ResponseHeadersPolicyServerTimingHeadersConfig,
  ),
  CustomHeadersConfig: Schema.optionalKey(
    ResponseHeadersPolicyCustomHeadersConfig,
  ),
  RemoveHeadersConfig: Schema.optionalKey(
    ResponseHeadersPolicyRemoveHeadersConfig,
  ),
}).annotate({ identifier: "ResponseHeadersPolicyConfig" });

export type ResponseHeadersPolicy = {
  readonly Id: string;
  readonly LastModifiedTime: string;
  readonly ResponseHeadersPolicyConfig: ResponseHeadersPolicyConfig;
};

export const ResponseHeadersPolicy = Schema.Struct({
  Id: Schema.String,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  ResponseHeadersPolicyConfig: ResponseHeadersPolicyConfig,
}).annotate({ identifier: "ResponseHeadersPolicy" });

export type S3Origin = {
  readonly DomainName: string;
  readonly OriginAccessIdentity: string;
};

export const S3Origin = Schema.Struct({
  DomainName: Schema.String,
  OriginAccessIdentity: Schema.String,
}).annotate({ identifier: "S3Origin" });

export type StreamingLoggingConfig = {
  readonly Enabled: boolean;
  readonly Bucket: string;
  readonly Prefix: string;
};

export const StreamingLoggingConfig = Schema.Struct({
  Enabled: Schema.Boolean,
  Bucket: Schema.String,
  Prefix: Schema.String,
}).annotate({ identifier: "StreamingLoggingConfig" });

export type StreamingDistributionConfig = {
  readonly CallerReference: string;
  readonly S3Origin: S3Origin;
  readonly Aliases?: Aliases;
  readonly Comment: string;
  readonly Logging?: StreamingLoggingConfig;
  readonly TrustedSigners: TrustedSigners;
  readonly PriceClass?: PriceClass;
  readonly Enabled: boolean;
};

export const StreamingDistributionConfig = Schema.Struct({
  CallerReference: Schema.String,
  S3Origin: S3Origin,
  Aliases: Schema.optionalKey(Aliases),
  Comment: Schema.String,
  Logging: Schema.optionalKey(StreamingLoggingConfig),
  TrustedSigners: TrustedSigners,
  PriceClass: Schema.optionalKey(PriceClass),
  Enabled: Schema.Boolean,
}).annotate({ identifier: "StreamingDistributionConfig" });

export type StreamingDistribution = {
  readonly Id: string;
  readonly ARN: string;
  readonly Status: string;
  readonly LastModifiedTime?: string;
  readonly DomainName: string;
  readonly ActiveTrustedSigners: ActiveTrustedSigners;
  readonly StreamingDistributionConfig: StreamingDistributionConfig;
};

export const StreamingDistribution = Schema.Struct({
  Id: Schema.String,
  ARN: Schema.String,
  Status: Schema.String,
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  DomainName: Schema.String,
  ActiveTrustedSigners: ActiveTrustedSigners,
  StreamingDistributionConfig: StreamingDistributionConfig,
}).annotate({ identifier: "StreamingDistribution" });

export type StreamingDistributionConfigWithTags = {
  readonly StreamingDistributionConfig: StreamingDistributionConfig;
  readonly Tags: Tags;
};

export const StreamingDistributionConfigWithTags = Schema.Struct({
  StreamingDistributionConfig: StreamingDistributionConfig,
  Tags: Tags,
}).annotate({ identifier: "StreamingDistributionConfigWithTags" });

export type CaCertificatesBundleS3Location = {
  readonly Bucket: string;
  readonly Key: string;
  readonly Region: string;
  readonly Version?: string;
};

export const CaCertificatesBundleS3Location = Schema.Struct({
  Bucket: Schema.String,
  Key: Schema.String,
  Region: Schema.String.check(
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
        new globalThis.RegExp("^[a-z]{2}-[a-z]+-\\d$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-z]{2}-[a-z]+-\\d$",
      }),
    ),
  Version: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CaCertificatesBundleS3Location" });

export type CaCertificatesBundleSource = {
  readonly CaCertificatesBundleS3Location: CaCertificatesBundleS3Location;
};

export const CaCertificatesBundleSource = Schema.Union(
  [
    Schema.Struct({
      CaCertificatesBundleS3Location: CaCertificatesBundleS3Location,
    }).annotate({ title: "CaCertificatesBundleS3Location" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "CaCertificatesBundleSource" });

export type TrustStoreStatus = "pending" | "active" | "failed";

export const TrustStoreStatus = Schema.Literals([
  "pending",
  "active",
  "failed",
]).annotate({ identifier: "TrustStoreStatus" });

export type TrustStore = {
  readonly Id?: string;
  readonly Arn?: string;
  readonly Name?: string;
  readonly Status?: TrustStoreStatus;
  readonly NumberOfCaCertificates?: number;
  readonly LastModifiedTime?: string;
  readonly Reason?: string;
  readonly UseClientCertificateOCSPEndpoint?: boolean;
};

export const TrustStore = awsXmlStruct(
  Schema.Struct({
    Id: Schema.optionalKey(Schema.String),
    Arn: Schema.optionalKey(Schema.String),
    Name: Schema.optionalKey(Schema.String),
    Status: Schema.optionalKey(TrustStoreStatus),
    NumberOfCaCertificates: Schema.optionalKey(Schema.Finite),
    LastModifiedTime: Schema.optionalKey(
      Schema.String.annotate({ format: "date-time" }),
    ),
    Reason: Schema.optionalKey(Schema.String),
    UseClientCertificateOCSPEndpoint: Schema.optionalKey(Schema.Boolean),
  }).annotate({ identifier: "TrustStore" }),
);

export type VpcIpAddressType = "ipv4" | "dualstack";

export const VpcIpAddressType = Schema.Literals(["ipv4", "dualstack"]).annotate(
  { identifier: "VpcIpAddressType" },
);

export type VpcOriginEndpointConfig = {
  readonly Name: string;
  readonly Arn: string;
  readonly HTTPPort: number;
  readonly HTTPSPort: number;
  readonly OriginProtocolPolicy: OriginProtocolPolicy;
  readonly OriginSslProtocols?: OriginSslProtocols;
  readonly IpAddressType?: VpcIpAddressType;
};

export const VpcOriginEndpointConfig = Schema.Struct({
  Name: Schema.String,
  Arn: Schema.String,
  HTTPPort: Schema.Finite,
  HTTPSPort: Schema.Finite,
  OriginProtocolPolicy: OriginProtocolPolicy,
  OriginSslProtocols: Schema.optionalKey(OriginSslProtocols),
  IpAddressType: Schema.optionalKey(VpcIpAddressType),
}).annotate({ identifier: "VpcOriginEndpointConfig" });

export type VpcOrigin = {
  readonly Id: string;
  readonly Arn: string;
  readonly AccountId?: string;
  readonly Status: string;
  readonly CreatedTime: string;
  readonly LastModifiedTime: string;
  readonly VpcOriginEndpointConfig: VpcOriginEndpointConfig;
};

export const VpcOrigin = Schema.Struct({
  Id: Schema.String,
  Arn: Schema.String,
  AccountId: Schema.optionalKey(Schema.String),
  Status: Schema.String,
  CreatedTime: Schema.String.annotate({ format: "date-time" }),
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  VpcOriginEndpointConfig: VpcOriginEndpointConfig,
}).annotate({ identifier: "VpcOrigin" });

export type ManagedCertificateStatus =
  | "pending-validation"
  | "issued"
  | "inactive"
  | "expired"
  | "validation-timed-out"
  | "revoked"
  | "failed";

export const ManagedCertificateStatus = Schema.Literals([
  "pending-validation",
  "issued",
  "inactive",
  "expired",
  "validation-timed-out",
  "revoked",
  "failed",
]).annotate({ identifier: "ManagedCertificateStatus" });

export type ValidationTokenDetail = {
  readonly Domain: string;
  readonly RedirectTo?: string;
  readonly RedirectFrom?: string;
};

export const ValidationTokenDetail = Schema.Struct({
  Domain: Schema.String,
  RedirectTo: Schema.optionalKey(Schema.String),
  RedirectFrom: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ValidationTokenDetail" });

export type ManagedCertificateDetails = {
  readonly CertificateArn?: string;
  readonly CertificateStatus?: ManagedCertificateStatus;
  readonly ValidationTokenHost?: ValidationTokenHost;
  readonly ValidationTokenDetails?: globalThis.ReadonlyArray<ValidationTokenDetail>;
};

export const ManagedCertificateDetails = awsXmlStruct(
  Schema.Struct({
    CertificateArn: Schema.optionalKey(Schema.String),
    CertificateStatus: Schema.optionalKey(ManagedCertificateStatus),
    ValidationTokenHost: Schema.optionalKey(ValidationTokenHost),
    ValidationTokenDetails: Schema.optionalKey(
      awsXmlList(Schema.Array(ValidationTokenDetail), "member"),
    ),
  }).annotate({ identifier: "ManagedCertificateDetails" }),
);

export type AnycastIpListSummary = {
  readonly Id: string;
  readonly Name: string;
  readonly Status: string;
  readonly Arn: string;
  readonly IpCount: number;
  readonly LastModifiedTime: string;
  readonly IpAddressType?: IpAddressType;
  readonly ETag?: string;
  readonly IpamConfig?: IpamConfig;
};

export const AnycastIpListSummary = Schema.Struct({
  Id: Schema.String,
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
        new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
      }),
    ),
  Status: Schema.String,
  Arn: Schema.String,
  IpCount: Schema.Finite,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  IpAddressType: Schema.optionalKey(IpAddressType),
  ETag: Schema.optionalKey(Schema.String),
  IpamConfig: Schema.optionalKey(IpamConfig),
}).annotate({ identifier: "AnycastIpListSummary" });

export type AnycastIpListCollection = {
  readonly Items?: globalThis.ReadonlyArray<AnycastIpListSummary>;
  readonly Marker: string;
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly IsTruncated: boolean;
  readonly Quantity: number;
};

export const AnycastIpListCollection = Schema.Struct({
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(AnycastIpListSummary), "AnycastIpListSummary"),
  ),
  Marker: Schema.String,
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  IsTruncated: Schema.Boolean,
  Quantity: Schema.Finite,
}).annotate({ identifier: "AnycastIpListCollection" });

export type CachePolicyType = "managed" | "custom";

export const CachePolicyType = Schema.Literals(["managed", "custom"]).annotate({
  identifier: "CachePolicyType",
});

export type CachePolicySummary = {
  readonly Type: CachePolicyType;
  readonly CachePolicy: CachePolicy;
};

export const CachePolicySummary = Schema.Struct({
  Type: CachePolicyType,
  CachePolicy: CachePolicy,
}).annotate({ identifier: "CachePolicySummary" });

export type CachePolicyList = {
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<CachePolicySummary>;
};

export const CachePolicyList = Schema.Struct({
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(CachePolicySummary), "CachePolicySummary"),
  ),
}).annotate({ identifier: "CachePolicyList" });

export type CloudFrontOriginAccessIdentitySummary = {
  readonly Id: string;
  readonly S3CanonicalUserId: string;
  readonly Comment: string;
};

export const CloudFrontOriginAccessIdentitySummary = Schema.Struct({
  Id: Schema.String,
  S3CanonicalUserId: Schema.String,
  Comment: Schema.String,
}).annotate({ identifier: "CloudFrontOriginAccessIdentitySummary" });

export type CloudFrontOriginAccessIdentityList = {
  readonly Marker: string;
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly IsTruncated: boolean;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<CloudFrontOriginAccessIdentitySummary>;
};

export const CloudFrontOriginAccessIdentityList = Schema.Struct({
  Marker: Schema.String,
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  IsTruncated: Schema.Boolean,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(
      Schema.Array(CloudFrontOriginAccessIdentitySummary),
      "CloudFrontOriginAccessIdentitySummary",
    ),
  ),
}).annotate({ identifier: "CloudFrontOriginAccessIdentityList" });

export type ConflictingAlias = {
  readonly Alias?: string;
  readonly DistributionId?: string;
  readonly AccountId?: string;
};

export const ConflictingAlias = awsXmlStruct(
  Schema.Struct({
    Alias: Schema.optionalKey(Schema.String),
    DistributionId: Schema.optionalKey(Schema.String),
    AccountId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ConflictingAlias" }),
);

export type ConflictingAliasesList = {
  readonly NextMarker?: string;
  readonly MaxItems?: number;
  readonly Quantity?: number;
  readonly Items?: globalThis.ReadonlyArray<ConflictingAlias>;
};

export const ConflictingAliasesList = awsXmlStruct(
  Schema.Struct({
    NextMarker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
    Quantity: Schema.optionalKey(Schema.Finite),
    Items: Schema.optionalKey(
      awsXmlList(Schema.Array(ConflictingAlias), "ConflictingAlias"),
    ),
  }).annotate({ identifier: "ConflictingAliasesList" }),
);

export type ConnectionGroupAssociationFilter = {
  readonly AnycastIpListId?: string;
};

export const ConnectionGroupAssociationFilter = awsXmlStruct(
  Schema.Struct({
    AnycastIpListId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "ConnectionGroupAssociationFilter" }),
);

export type ConnectionGroupSummary = {
  readonly Id: string;
  readonly Name: string;
  readonly Arn: string;
  readonly RoutingEndpoint: string;
  readonly CreatedTime: string;
  readonly LastModifiedTime: string;
  readonly ETag: string;
  readonly AnycastIpListId?: string;
  readonly Enabled?: boolean;
  readonly Status?: string;
  readonly IsDefault?: boolean;
};

export const ConnectionGroupSummary = Schema.Struct({
  Id: Schema.String,
  Name: Schema.String,
  Arn: Schema.String,
  RoutingEndpoint: Schema.String,
  CreatedTime: Schema.String.annotate({ format: "date-time" }),
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  ETag: Schema.String,
  AnycastIpListId: Schema.optionalKey(Schema.String),
  Enabled: Schema.optionalKey(Schema.Boolean),
  Status: Schema.optionalKey(Schema.String),
  IsDefault: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "ConnectionGroupSummary" });

export type ContinuousDeploymentPolicySummary = {
  readonly ContinuousDeploymentPolicy: ContinuousDeploymentPolicy;
};

export const ContinuousDeploymentPolicySummary = Schema.Struct({
  ContinuousDeploymentPolicy: ContinuousDeploymentPolicy,
}).annotate({ identifier: "ContinuousDeploymentPolicySummary" });

export type ContinuousDeploymentPolicyList = {
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<ContinuousDeploymentPolicySummary>;
};

export const ContinuousDeploymentPolicyList = Schema.Struct({
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(
      Schema.Array(ContinuousDeploymentPolicySummary),
      "ContinuousDeploymentPolicySummary",
    ),
  ),
}).annotate({ identifier: "ContinuousDeploymentPolicyList" });

export type DistributionTenantAssociationFilter = {
  readonly DistributionId?: string;
  readonly ConnectionGroupId?: string;
};

export const DistributionTenantAssociationFilter = awsXmlStruct(
  Schema.Struct({
    DistributionId: Schema.optionalKey(Schema.String),
    ConnectionGroupId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DistributionTenantAssociationFilter" }),
);

export type DistributionTenantSummary = {
  readonly Id: string;
  readonly DistributionId: string;
  readonly Name: string;
  readonly Arn: string;
  readonly Domains: globalThis.ReadonlyArray<DomainResult>;
  readonly ConnectionGroupId?: string;
  readonly Customizations?: Customizations;
  readonly CreatedTime: string;
  readonly LastModifiedTime: string;
  readonly ETag: string;
  readonly Enabled?: boolean;
  readonly Status?: string;
};

export const DistributionTenantSummary = Schema.Struct({
  Id: Schema.String,
  DistributionId: Schema.String,
  Name: Schema.String,
  Arn: Schema.String,
  Domains: awsXmlList(Schema.Array(DomainResult), "member"),
  ConnectionGroupId: Schema.optionalKey(Schema.String),
  Customizations: Schema.optionalKey(Customizations),
  CreatedTime: Schema.String.annotate({ format: "date-time" }),
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  ETag: Schema.String,
  Enabled: Schema.optionalKey(Schema.Boolean),
  Status: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DistributionTenantSummary" });

export type DistributionSummary = {
  readonly Id: string;
  readonly ARN: string;
  readonly ETag?: string;
  readonly Status: string;
  readonly LastModifiedTime: string;
  readonly DomainName: string;
  readonly Aliases: Aliases;
  readonly Origins: Origins;
  readonly OriginGroups?: OriginGroups;
  readonly DefaultCacheBehavior: DefaultCacheBehavior;
  readonly CacheBehaviors: CacheBehaviors;
  readonly CustomErrorResponses: CustomErrorResponses;
  readonly Comment: string;
  readonly PriceClass: PriceClass;
  readonly Enabled: boolean;
  readonly ViewerCertificate: ViewerCertificate;
  readonly Restrictions: Restrictions;
  readonly WebACLId: string;
  readonly HttpVersion: HttpVersion;
  readonly IsIPV6Enabled: boolean;
  readonly AliasICPRecordals?: globalThis.ReadonlyArray<AliasICPRecordal>;
  readonly Staging: boolean;
  readonly ConnectionMode?: ConnectionMode;
  readonly AnycastIpListId?: string;
  readonly ViewerMtlsConfig?: ViewerMtlsConfig;
  readonly ConnectionFunctionAssociation?: ConnectionFunctionAssociation;
};

export const DistributionSummary = Schema.Struct({
  Id: Schema.String,
  ARN: Schema.String,
  ETag: Schema.optionalKey(Schema.String),
  Status: Schema.String,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  DomainName: Schema.String,
  Aliases: Aliases,
  Origins: Origins,
  OriginGroups: Schema.optionalKey(OriginGroups),
  DefaultCacheBehavior: DefaultCacheBehavior,
  CacheBehaviors: CacheBehaviors,
  CustomErrorResponses: CustomErrorResponses,
  Comment: Schema.String.annotate({ format: "password" }),
  PriceClass: PriceClass,
  Enabled: Schema.Boolean,
  ViewerCertificate: ViewerCertificate,
  Restrictions: Restrictions,
  WebACLId: Schema.String,
  HttpVersion: HttpVersion,
  IsIPV6Enabled: Schema.Boolean,
  AliasICPRecordals: Schema.optionalKey(
    awsXmlList(Schema.Array(AliasICPRecordal), "AliasICPRecordal"),
  ),
  Staging: Schema.Boolean,
  ConnectionMode: Schema.optionalKey(ConnectionMode),
  AnycastIpListId: Schema.optionalKey(Schema.String),
  ViewerMtlsConfig: Schema.optionalKey(ViewerMtlsConfig),
  ConnectionFunctionAssociation: Schema.optionalKey(
    ConnectionFunctionAssociation,
  ),
}).annotate({ identifier: "DistributionSummary" });

export type DistributionList = {
  readonly Marker: string;
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly IsTruncated: boolean;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<DistributionSummary>;
};

export const DistributionList = Schema.Struct({
  Marker: Schema.String,
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  IsTruncated: Schema.Boolean,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(DistributionSummary), "DistributionSummary"),
  ),
}).annotate({ identifier: "DistributionList" });

export type DistributionIdList = {
  readonly Marker: string;
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly IsTruncated: boolean;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<string>;
};

export const DistributionIdList = Schema.Struct({
  Marker: Schema.String,
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  IsTruncated: Schema.Boolean,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(Schema.String), "DistributionId"),
  ),
}).annotate({ identifier: "DistributionIdList" });

export type DistributionIdOwner = {
  readonly DistributionId: string;
  readonly OwnerAccountId: string;
};

export const DistributionIdOwner = Schema.Struct({
  DistributionId: Schema.String,
  OwnerAccountId: Schema.String,
}).annotate({ identifier: "DistributionIdOwner" });

export type DistributionIdOwnerList = {
  readonly Marker: string;
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly IsTruncated: boolean;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<DistributionIdOwner>;
};

export const DistributionIdOwnerList = Schema.Struct({
  Marker: Schema.String,
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  IsTruncated: Schema.Boolean,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(DistributionIdOwner), "DistributionIdOwner"),
  ),
}).annotate({ identifier: "DistributionIdOwnerList" });

export type DistributionResourceId = {
  readonly DistributionId?: string;
  readonly DistributionTenantId?: string;
};

export const DistributionResourceId = awsXmlStruct(
  Schema.Struct({
    DistributionId: Schema.optionalKey(Schema.String),
    DistributionTenantId: Schema.optionalKey(Schema.String),
  }).annotate({ identifier: "DistributionResourceId" }),
);

export type DistributionResourceType = "distribution" | "distribution-tenant";

export const DistributionResourceType = Schema.Literals([
  "distribution",
  "distribution-tenant",
]).annotate({ identifier: "DistributionResourceType" });

export type DomainConflict = {
  readonly Domain: string;
  readonly ResourceType: DistributionResourceType;
  readonly ResourceId: string;
  readonly AccountId: string;
};

export const DomainConflict = Schema.Struct({
  Domain: Schema.String,
  ResourceType: DistributionResourceType,
  ResourceId: Schema.String,
  AccountId: Schema.String,
}).annotate({ identifier: "DomainConflict" });

export type FieldLevelEncryptionSummary = {
  readonly Id: string;
  readonly LastModifiedTime: string;
  readonly Comment?: string;
  readonly QueryArgProfileConfig?: QueryArgProfileConfig;
  readonly ContentTypeProfileConfig?: ContentTypeProfileConfig;
};

export const FieldLevelEncryptionSummary = Schema.Struct({
  Id: Schema.String,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  Comment: Schema.optionalKey(Schema.String),
  QueryArgProfileConfig: Schema.optionalKey(QueryArgProfileConfig),
  ContentTypeProfileConfig: Schema.optionalKey(ContentTypeProfileConfig),
}).annotate({ identifier: "FieldLevelEncryptionSummary" });

export type FieldLevelEncryptionList = {
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<FieldLevelEncryptionSummary>;
};

export const FieldLevelEncryptionList = Schema.Struct({
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(
      Schema.Array(FieldLevelEncryptionSummary),
      "FieldLevelEncryptionSummary",
    ),
  ),
}).annotate({ identifier: "FieldLevelEncryptionList" });

export type FieldLevelEncryptionProfileSummary = {
  readonly Id: string;
  readonly LastModifiedTime: string;
  readonly Name: string;
  readonly EncryptionEntities: EncryptionEntities;
  readonly Comment?: string;
};

export const FieldLevelEncryptionProfileSummary = Schema.Struct({
  Id: Schema.String,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  Name: Schema.String,
  EncryptionEntities: EncryptionEntities,
  Comment: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FieldLevelEncryptionProfileSummary" });

export type FieldLevelEncryptionProfileList = {
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<FieldLevelEncryptionProfileSummary>;
};

export const FieldLevelEncryptionProfileList = Schema.Struct({
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(
      Schema.Array(FieldLevelEncryptionProfileSummary),
      "FieldLevelEncryptionProfileSummary",
    ),
  ),
}).annotate({ identifier: "FieldLevelEncryptionProfileList" });

export type FunctionList = {
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<FunctionSummary>;
};

export const FunctionList = Schema.Struct({
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(FunctionSummary), "FunctionSummary"),
  ),
}).annotate({ identifier: "FunctionList" });

export type InvalidationSummary = {
  readonly Id: string;
  readonly CreateTime: string;
  readonly Status: string;
};

export const InvalidationSummary = Schema.Struct({
  Id: Schema.String,
  CreateTime: Schema.String.annotate({ format: "date-time" }),
  Status: Schema.String,
}).annotate({ identifier: "InvalidationSummary" });

export type InvalidationList = {
  readonly Marker: string;
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly IsTruncated: boolean;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<InvalidationSummary>;
};

export const InvalidationList = Schema.Struct({
  Marker: Schema.String,
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  IsTruncated: Schema.Boolean,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(InvalidationSummary), "InvalidationSummary"),
  ),
}).annotate({ identifier: "InvalidationList" });

export type KeyGroupSummary = { readonly KeyGroup: KeyGroup };

export const KeyGroupSummary = Schema.Struct({ KeyGroup: KeyGroup }).annotate({
  identifier: "KeyGroupSummary",
});

export type KeyGroupList = {
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<KeyGroupSummary>;
};

export const KeyGroupList = Schema.Struct({
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(KeyGroupSummary), "KeyGroupSummary"),
  ),
}).annotate({ identifier: "KeyGroupList" });

export type KeyValueStoreList = {
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<KeyValueStore>;
};

export const KeyValueStoreList = Schema.Struct({
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(KeyValueStore), "KeyValueStore"),
  ),
}).annotate({ identifier: "KeyValueStoreList" });

export type OriginAccessControlSummary = {
  readonly Id: string;
  readonly Description: string;
  readonly Name: string;
  readonly SigningProtocol: OriginAccessControlSigningProtocols;
  readonly SigningBehavior: OriginAccessControlSigningBehaviors;
  readonly OriginAccessControlOriginType: OriginAccessControlOriginTypes;
};

export const OriginAccessControlSummary = Schema.Struct({
  Id: Schema.String,
  Description: Schema.String,
  Name: Schema.String,
  SigningProtocol: OriginAccessControlSigningProtocols,
  SigningBehavior: OriginAccessControlSigningBehaviors,
  OriginAccessControlOriginType: OriginAccessControlOriginTypes,
}).annotate({ identifier: "OriginAccessControlSummary" });

export type OriginAccessControlList = {
  readonly Marker: string;
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly IsTruncated: boolean;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<OriginAccessControlSummary>;
};

export const OriginAccessControlList = Schema.Struct({
  Marker: Schema.String,
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  IsTruncated: Schema.Boolean,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(
      Schema.Array(OriginAccessControlSummary),
      "OriginAccessControlSummary",
    ),
  ),
}).annotate({ identifier: "OriginAccessControlList" });

export type OriginRequestPolicyType = "managed" | "custom";

export const OriginRequestPolicyType = Schema.Literals([
  "managed",
  "custom",
]).annotate({ identifier: "OriginRequestPolicyType" });

export type OriginRequestPolicySummary = {
  readonly Type: OriginRequestPolicyType;
  readonly OriginRequestPolicy: OriginRequestPolicy;
};

export const OriginRequestPolicySummary = Schema.Struct({
  Type: OriginRequestPolicyType,
  OriginRequestPolicy: OriginRequestPolicy,
}).annotate({ identifier: "OriginRequestPolicySummary" });

export type OriginRequestPolicyList = {
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<OriginRequestPolicySummary>;
};

export const OriginRequestPolicyList = Schema.Struct({
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(
      Schema.Array(OriginRequestPolicySummary),
      "OriginRequestPolicySummary",
    ),
  ),
}).annotate({ identifier: "OriginRequestPolicyList" });

export type PublicKeySummary = {
  readonly Id: string;
  readonly Name: string;
  readonly CreatedTime: string;
  readonly EncodedKey: string;
  readonly Comment?: string;
};

export const PublicKeySummary = Schema.Struct({
  Id: Schema.String,
  Name: Schema.String,
  CreatedTime: Schema.String.annotate({ format: "date-time" }),
  EncodedKey: Schema.String,
  Comment: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "PublicKeySummary" });

export type PublicKeyList = {
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<PublicKeySummary>;
};

export const PublicKeyList = Schema.Struct({
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(PublicKeySummary), "PublicKeySummary"),
  ),
}).annotate({ identifier: "PublicKeyList" });

export type RealtimeLogConfigs = {
  readonly MaxItems: number;
  readonly Items?: globalThis.ReadonlyArray<RealtimeLogConfig>;
  readonly IsTruncated: boolean;
  readonly Marker: string;
  readonly NextMarker?: string;
};

export const RealtimeLogConfigs = Schema.Struct({
  MaxItems: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(RealtimeLogConfig), "member"),
  ),
  IsTruncated: Schema.Boolean,
  Marker: Schema.String,
  NextMarker: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "RealtimeLogConfigs" });

export type ResponseHeadersPolicyType = "managed" | "custom";

export const ResponseHeadersPolicyType = Schema.Literals([
  "managed",
  "custom",
]).annotate({ identifier: "ResponseHeadersPolicyType" });

export type ResponseHeadersPolicySummary = {
  readonly Type: ResponseHeadersPolicyType;
  readonly ResponseHeadersPolicy: ResponseHeadersPolicy;
};

export const ResponseHeadersPolicySummary = Schema.Struct({
  Type: ResponseHeadersPolicyType,
  ResponseHeadersPolicy: ResponseHeadersPolicy,
}).annotate({ identifier: "ResponseHeadersPolicySummary" });

export type ResponseHeadersPolicyList = {
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<ResponseHeadersPolicySummary>;
};

export const ResponseHeadersPolicyList = Schema.Struct({
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(
      Schema.Array(ResponseHeadersPolicySummary),
      "ResponseHeadersPolicySummary",
    ),
  ),
}).annotate({ identifier: "ResponseHeadersPolicyList" });

export type StreamingDistributionSummary = {
  readonly Id: string;
  readonly ARN: string;
  readonly Status: string;
  readonly LastModifiedTime: string;
  readonly DomainName: string;
  readonly S3Origin: S3Origin;
  readonly Aliases: Aliases;
  readonly TrustedSigners: TrustedSigners;
  readonly Comment: string;
  readonly PriceClass: PriceClass;
  readonly Enabled: boolean;
};

export const StreamingDistributionSummary = Schema.Struct({
  Id: Schema.String,
  ARN: Schema.String,
  Status: Schema.String,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  DomainName: Schema.String,
  S3Origin: S3Origin,
  Aliases: Aliases,
  TrustedSigners: TrustedSigners,
  Comment: Schema.String,
  PriceClass: PriceClass,
  Enabled: Schema.Boolean,
}).annotate({ identifier: "StreamingDistributionSummary" });

export type StreamingDistributionList = {
  readonly Marker: string;
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly IsTruncated: boolean;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<StreamingDistributionSummary>;
};

export const StreamingDistributionList = Schema.Struct({
  Marker: Schema.String,
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  IsTruncated: Schema.Boolean,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(
      Schema.Array(StreamingDistributionSummary),
      "StreamingDistributionSummary",
    ),
  ),
}).annotate({ identifier: "StreamingDistributionList" });

export type TrustStoreSummary = {
  readonly Id: string;
  readonly Arn: string;
  readonly Name: string;
  readonly Status: TrustStoreStatus;
  readonly NumberOfCaCertificates: number;
  readonly LastModifiedTime: string;
  readonly Reason?: string;
  readonly ETag: string;
};

export const TrustStoreSummary = Schema.Struct({
  Id: Schema.String,
  Arn: Schema.String,
  Name: Schema.String,
  Status: TrustStoreStatus,
  NumberOfCaCertificates: Schema.Finite,
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  Reason: Schema.optionalKey(Schema.String),
  ETag: Schema.String,
}).annotate({ identifier: "TrustStoreSummary" });

export type VpcOriginSummary = {
  readonly Id: string;
  readonly Name: string;
  readonly Status: string;
  readonly CreatedTime: string;
  readonly LastModifiedTime: string;
  readonly Arn: string;
  readonly AccountId?: string;
  readonly OriginEndpointArn: string;
  readonly IpAddressType?: VpcIpAddressType;
};

export const VpcOriginSummary = Schema.Struct({
  Id: Schema.String,
  Name: Schema.String,
  Status: Schema.String,
  CreatedTime: Schema.String.annotate({ format: "date-time" }),
  LastModifiedTime: Schema.String.annotate({ format: "date-time" }),
  Arn: Schema.String,
  AccountId: Schema.optionalKey(Schema.String),
  OriginEndpointArn: Schema.String,
  IpAddressType: Schema.optionalKey(VpcIpAddressType),
}).annotate({ identifier: "VpcOriginSummary" });

export type VpcOriginList = {
  readonly Marker: string;
  readonly NextMarker?: string;
  readonly MaxItems: number;
  readonly IsTruncated: boolean;
  readonly Quantity: number;
  readonly Items?: globalThis.ReadonlyArray<VpcOriginSummary>;
};

export const VpcOriginList = Schema.Struct({
  Marker: Schema.String,
  NextMarker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.Finite,
  IsTruncated: Schema.Boolean,
  Quantity: Schema.Finite,
  Items: Schema.optionalKey(
    awsXmlList(Schema.Array(VpcOriginSummary), "VpcOriginSummary"),
  ),
}).annotate({ identifier: "VpcOriginList" });

export type ConnectionFunctionTestResult = {
  readonly ConnectionFunctionSummary?: ConnectionFunctionSummary;
  readonly ComputeUtilization?: string;
  readonly ConnectionFunctionExecutionLogs?: globalThis.ReadonlyArray<string>;
  readonly ConnectionFunctionErrorMessage?: string;
  readonly ConnectionFunctionOutput?: string;
};

export const ConnectionFunctionTestResult = awsXmlStruct(
  Schema.Struct({
    ConnectionFunctionSummary: Schema.optionalKey(ConnectionFunctionSummary),
    ComputeUtilization: Schema.optionalKey(Schema.String),
    ConnectionFunctionExecutionLogs: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Schema.String).annotate({ format: "password" }),
        "member",
      ),
    ),
    ConnectionFunctionErrorMessage: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    ConnectionFunctionOutput: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
  }).annotate({ identifier: "ConnectionFunctionTestResult" }),
);

export type TestResult = {
  readonly FunctionSummary?: FunctionSummary;
  readonly ComputeUtilization?: string;
  readonly FunctionExecutionLogs?: globalThis.ReadonlyArray<string>;
  readonly FunctionErrorMessage?: string;
  readonly FunctionOutput?: string;
};

export const TestResult = awsXmlStruct(
  Schema.Struct({
    FunctionSummary: Schema.optionalKey(FunctionSummary),
    ComputeUtilization: Schema.optionalKey(Schema.String),
    FunctionExecutionLogs: Schema.optionalKey(
      awsXmlList(
        Schema.Array(Schema.String).annotate({ format: "password" }),
        "member",
      ),
    ),
    FunctionErrorMessage: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
    FunctionOutput: Schema.optionalKey(
      Schema.String.annotate({ format: "password" }),
    ),
  }).annotate({ identifier: "TestResult" }),
);

export type TagKeys = { readonly Items?: globalThis.ReadonlyArray<string> };

export const TagKeys = awsXmlStruct(
  Schema.Struct({
    Items: Schema.optionalKey(
      awsXmlList(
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
                new globalThis.RegExp(
                  "^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
                  "u",
                ),
              ).annotate({
                expected:
                  "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
              }),
            ),
        ),
        "Key",
      ),
    ),
  }).annotate({ identifier: "TagKeys" }),
);

export type DnsConfigurationStatus =
  | "valid-configuration"
  | "invalid-configuration"
  | "unknown-configuration";

export const DnsConfigurationStatus = Schema.Literals([
  "valid-configuration",
  "invalid-configuration",
  "unknown-configuration",
]).annotate({ identifier: "DnsConfigurationStatus" });

export type DnsConfiguration = {
  readonly Domain: string;
  readonly Status: DnsConfigurationStatus;
  readonly Reason?: string;
};

export const DnsConfiguration = Schema.Struct({
  Domain: Schema.String,
  Status: DnsConfigurationStatus,
  Reason: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DnsConfiguration" });

export type AssociateAliasRequest = {
  readonly TargetDistributionId: string;
  readonly Alias: string;
};

export const AssociateAliasRequest = Schema.Struct({
  TargetDistributionId: Schema.String,
  Alias: Schema.String,
});

export type AccessDenied = { readonly Message?: string };

export const AccessDenied = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type IllegalUpdate = { readonly Message?: string };

export const IllegalUpdate = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidArgument = { readonly Message?: string };

export const InvalidArgument = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type NoSuchDistribution = { readonly Message?: string };

export const NoSuchDistribution = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyDistributionCNAMEs = { readonly Message?: string };

export const TooManyDistributionCNAMEs = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type AssociateDistributionTenantWebACLRequest = {
  readonly Id: string;
  readonly WebACLArn: string;
  readonly IfMatch?: string;
};

export const AssociateDistributionTenantWebACLRequest = awsXmlStruct(
  Schema.Struct({
    Id: Schema.String,
    WebACLArn: Schema.String,
    IfMatch: Schema.optionalKey(Schema.String),
  }),
);

export type AssociateDistributionTenantWebACLResult = {
  readonly Id?: string;
  readonly WebACLArn?: string;
  readonly ETag?: string;
};

export const AssociateDistributionTenantWebACLResult = awsXmlStruct(
  Schema.Struct({
    Id: Schema.optionalKey(Schema.String),
    WebACLArn: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type EntityLimitExceeded = { readonly Message?: string };

export const EntityLimitExceeded = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type EntityNotFound = { readonly Message?: string };

export const EntityNotFound = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidIfMatchVersion = { readonly Message?: string };

export const InvalidIfMatchVersion = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type PreconditionFailed = { readonly Message?: string };

export const PreconditionFailed = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type AssociateDistributionWebACLRequest = {
  readonly Id: string;
  readonly WebACLArn: string;
  readonly IfMatch?: string;
};

export const AssociateDistributionWebACLRequest = awsXmlStruct(
  Schema.Struct({
    Id: Schema.String,
    WebACLArn: Schema.String,
    IfMatch: Schema.optionalKey(Schema.String),
  }),
);

export type AssociateDistributionWebACLResult = {
  readonly Id?: string;
  readonly WebACLArn?: string;
  readonly ETag?: string;
};

export const AssociateDistributionWebACLResult = awsXmlStruct(
  Schema.Struct({
    Id: Schema.optionalKey(Schema.String),
    WebACLArn: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type CopyDistributionRequest = {
  readonly PrimaryDistributionId: string;
  readonly Staging?: boolean;
  readonly IfMatch?: string;
  readonly CallerReference: string;
  readonly Enabled?: boolean;
};

export const CopyDistributionRequest = awsXmlStruct(
  Schema.Struct({
    PrimaryDistributionId: Schema.String,
    Staging: Schema.optionalKey(Schema.Boolean),
    IfMatch: Schema.optionalKey(Schema.String),
    CallerReference: Schema.String,
    Enabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CopyDistributionResult = {
  readonly Distribution?: Distribution;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CopyDistributionResult = awsXmlStruct(
  Schema.Struct({
    Distribution: Schema.optionalKey(Distribution),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type CNAMEAlreadyExists = { readonly Message?: string };

export const CNAMEAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DistributionAlreadyExists = { readonly Message?: string };

export const DistributionAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior = {
  readonly Message?: string;
};

export const IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior =
  awsXmlStruct(Schema.Struct({ Message: Schema.optionalKey(Schema.String) }));

export type InconsistentQuantities = { readonly Message?: string };

export const InconsistentQuantities = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidDefaultRootObject = { readonly Message?: string };

export const InvalidDefaultRootObject = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidErrorCode = { readonly Message?: string };

export const InvalidErrorCode = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidForwardCookies = { readonly Message?: string };

export const InvalidForwardCookies = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidFunctionAssociation = { readonly Message?: string };

export const InvalidFunctionAssociation = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidGeoRestrictionParameter = { readonly Message?: string };

export const InvalidGeoRestrictionParameter = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidHeadersForS3Origin = { readonly Message?: string };

export const InvalidHeadersForS3Origin = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidLambdaFunctionAssociation = { readonly Message?: string };

export const InvalidLambdaFunctionAssociation = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidLocationCode = { readonly Message?: string };

export const InvalidLocationCode = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidMinimumProtocolVersion = { readonly Message?: string };

export const InvalidMinimumProtocolVersion = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidOrigin = { readonly Message?: string };

export const InvalidOrigin = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidOriginAccessControl = { readonly Message?: string };

export const InvalidOriginAccessControl = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidOriginAccessIdentity = { readonly Message?: string };

export const InvalidOriginAccessIdentity = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidOriginKeepaliveTimeout = { readonly Message?: string };

export const InvalidOriginKeepaliveTimeout = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidOriginReadTimeout = { readonly Message?: string };

export const InvalidOriginReadTimeout = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidProtocolSettings = { readonly Message?: string };

export const InvalidProtocolSettings = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidQueryStringParameters = { readonly Message?: string };

export const InvalidQueryStringParameters = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidRelativePath = { readonly Message?: string };

export const InvalidRelativePath = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidRequiredProtocol = { readonly Message?: string };

export const InvalidRequiredProtocol = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidResponseCode = { readonly Message?: string };

export const InvalidResponseCode = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidTTLOrder = { readonly Message?: string };

export const InvalidTTLOrder = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidViewerCertificate = { readonly Message?: string };

export const InvalidViewerCertificate = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidWebACLId = { readonly Message?: string };

export const InvalidWebACLId = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type MissingBody = { readonly Message?: string };

export const MissingBody = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type NoSuchCachePolicy = { readonly Message?: string };

export const NoSuchCachePolicy = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type NoSuchFieldLevelEncryptionConfig = { readonly Message?: string };

export const NoSuchFieldLevelEncryptionConfig = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type NoSuchOrigin = { readonly Message?: string };

export const NoSuchOrigin = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type NoSuchOriginRequestPolicy = { readonly Message?: string };

export const NoSuchOriginRequestPolicy = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type NoSuchRealtimeLogConfig = { readonly Message?: string };

export const NoSuchRealtimeLogConfig = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type NoSuchResponseHeadersPolicy = { readonly Message?: string };

export const NoSuchResponseHeadersPolicy = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type RealtimeLogConfigOwnerMismatch = { readonly Message?: string };

export const RealtimeLogConfigOwnerMismatch = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyCacheBehaviors = { readonly Message?: string };

export const TooManyCacheBehaviors = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyCertificates = { readonly Message?: string };

export const TooManyCertificates = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyCookieNamesInWhiteList = { readonly Message?: string };

export const TooManyCookieNamesInWhiteList = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyDistributions = { readonly Message?: string };

export const TooManyDistributions = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyDistributionsAssociatedToCachePolicy = {
  readonly Message?: string;
};

export const TooManyDistributionsAssociatedToCachePolicy = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyDistributionsAssociatedToFieldLevelEncryptionConfig = {
  readonly Message?: string;
};

export const TooManyDistributionsAssociatedToFieldLevelEncryptionConfig =
  awsXmlStruct(Schema.Struct({ Message: Schema.optionalKey(Schema.String) }));

export type TooManyDistributionsAssociatedToKeyGroup = {
  readonly Message?: string;
};

export const TooManyDistributionsAssociatedToKeyGroup = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyDistributionsAssociatedToOriginAccessControl = {
  readonly Message?: string;
};

export const TooManyDistributionsAssociatedToOriginAccessControl = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyDistributionsAssociatedToOriginRequestPolicy = {
  readonly Message?: string;
};

export const TooManyDistributionsAssociatedToOriginRequestPolicy = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyDistributionsAssociatedToResponseHeadersPolicy = {
  readonly Message?: string;
};

export const TooManyDistributionsAssociatedToResponseHeadersPolicy =
  awsXmlStruct(Schema.Struct({ Message: Schema.optionalKey(Schema.String) }));

export type TooManyDistributionsWithFunctionAssociations = {
  readonly Message?: string;
};

export const TooManyDistributionsWithFunctionAssociations = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyDistributionsWithLambdaAssociations = {
  readonly Message?: string;
};

export const TooManyDistributionsWithLambdaAssociations = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyDistributionsWithSingleFunctionARN = {
  readonly Message?: string;
};

export const TooManyDistributionsWithSingleFunctionARN = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyFunctionAssociations = { readonly Message?: string };

export const TooManyFunctionAssociations = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyHeadersInForwardedValues = { readonly Message?: string };

export const TooManyHeadersInForwardedValues = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyKeyGroupsAssociatedToDistribution = {
  readonly Message?: string;
};

export const TooManyKeyGroupsAssociatedToDistribution = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyLambdaFunctionAssociations = { readonly Message?: string };

export const TooManyLambdaFunctionAssociations = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyOriginCustomHeaders = { readonly Message?: string };

export const TooManyOriginCustomHeaders = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyOriginGroupsPerDistribution = { readonly Message?: string };

export const TooManyOriginGroupsPerDistribution = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyOrigins = { readonly Message?: string };

export const TooManyOrigins = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyQueryStringParameters = { readonly Message?: string };

export const TooManyQueryStringParameters = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyTrustedSigners = { readonly Message?: string };

export const TooManyTrustedSigners = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TrustedKeyGroupDoesNotExist = { readonly Message?: string };

export const TrustedKeyGroupDoesNotExist = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TrustedSignerDoesNotExist = { readonly Message?: string };

export const TrustedSignerDoesNotExist = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateAnycastIpListRequest = {
  readonly Name: string;
  readonly IpCount: number;
  readonly Tags?: Tags;
  readonly IpAddressType?: IpAddressType;
  readonly IpamCidrConfigs?: globalThis.ReadonlyArray<IpamCidrConfig>;
};

export const CreateAnycastIpListRequest = awsXmlStruct(
  Schema.Struct({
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
          new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
        }),
      ),
    IpCount: Schema.Finite,
    Tags: Schema.optionalKey(Tags),
    IpAddressType: Schema.optionalKey(IpAddressType),
    IpamCidrConfigs: Schema.optionalKey(
      awsXmlList(Schema.Array(IpamCidrConfig), "IpamCidrConfig"),
    ),
  }),
);

export type CreateAnycastIpListResult = {
  readonly AnycastIpList?: AnycastIpList;
  readonly ETag?: string;
};

export const CreateAnycastIpListResult = awsXmlStruct(
  Schema.Struct({
    AnycastIpList: Schema.optionalKey(AnycastIpList),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type EntityAlreadyExists = { readonly Message?: string };

export const EntityAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidTagging = { readonly Message?: string };

export const InvalidTagging = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type UnsupportedOperation = { readonly Message?: string };

export const UnsupportedOperation = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateCachePolicyRequest = {
  readonly CachePolicyConfig: CachePolicyConfig;
};

export const CreateCachePolicyRequest = Schema.Struct({
  CachePolicyConfig: CachePolicyConfig,
});

export type CreateCachePolicyResult = {
  readonly CachePolicy?: CachePolicy;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreateCachePolicyResult = awsXmlStruct(
  Schema.Struct({
    CachePolicy: Schema.optionalKey(CachePolicy),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type CachePolicyAlreadyExists = { readonly Message?: string };

export const CachePolicyAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyCachePolicies = { readonly Message?: string };

export const TooManyCachePolicies = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyCookiesInCachePolicy = { readonly Message?: string };

export const TooManyCookiesInCachePolicy = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyHeadersInCachePolicy = { readonly Message?: string };

export const TooManyHeadersInCachePolicy = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyQueryStringsInCachePolicy = { readonly Message?: string };

export const TooManyQueryStringsInCachePolicy = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateCloudFrontOriginAccessIdentityRequest = {
  readonly CloudFrontOriginAccessIdentityConfig: CloudFrontOriginAccessIdentityConfig;
};

export const CreateCloudFrontOriginAccessIdentityRequest = Schema.Struct({
  CloudFrontOriginAccessIdentityConfig: CloudFrontOriginAccessIdentityConfig,
});

export type CreateCloudFrontOriginAccessIdentityResult = {
  readonly CloudFrontOriginAccessIdentity?: CloudFrontOriginAccessIdentity;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreateCloudFrontOriginAccessIdentityResult = awsXmlStruct(
  Schema.Struct({
    CloudFrontOriginAccessIdentity: Schema.optionalKey(
      CloudFrontOriginAccessIdentity,
    ),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type CloudFrontOriginAccessIdentityAlreadyExists = {
  readonly Message?: string;
};

export const CloudFrontOriginAccessIdentityAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyCloudFrontOriginAccessIdentities = {
  readonly Message?: string;
};

export const TooManyCloudFrontOriginAccessIdentities = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateConnectionFunctionRequest = {
  readonly Name: string;
  readonly ConnectionFunctionConfig: FunctionConfig;
  readonly ConnectionFunctionCode: string;
  readonly Tags?: Tags;
};

export const CreateConnectionFunctionRequest = awsXmlStruct(
  Schema.Struct({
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
          new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
        }),
      ),
    ConnectionFunctionConfig: FunctionConfig,
    ConnectionFunctionCode: Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(40960).annotate({
          expected: "a string with at most 40960 code points",
        }),
      ),
    Tags: Schema.optionalKey(Tags),
  }),
);

export type CreateConnectionFunctionResult = {
  readonly ConnectionFunctionSummary?: ConnectionFunctionSummary;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreateConnectionFunctionResult = awsXmlStruct(
  Schema.Struct({
    ConnectionFunctionSummary: Schema.optionalKey(ConnectionFunctionSummary),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type EntitySizeLimitExceeded = { readonly Message?: string };

export const EntitySizeLimitExceeded = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateConnectionGroupRequest = {
  readonly Name: string;
  readonly Ipv6Enabled?: boolean;
  readonly Tags?: Tags;
  readonly AnycastIpListId?: string;
  readonly Enabled?: boolean;
};

export const CreateConnectionGroupRequest = awsXmlStruct(
  Schema.Struct({
    Name: Schema.String,
    Ipv6Enabled: Schema.optionalKey(Schema.Boolean),
    Tags: Schema.optionalKey(Tags),
    AnycastIpListId: Schema.optionalKey(Schema.String),
    Enabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CreateConnectionGroupResult = {
  readonly ConnectionGroup?: ConnectionGroup;
  readonly ETag?: string;
};

export const CreateConnectionGroupResult = awsXmlStruct(
  Schema.Struct({
    ConnectionGroup: Schema.optionalKey(ConnectionGroup),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type CreateContinuousDeploymentPolicyRequest = {
  readonly ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfig;
};

export const CreateContinuousDeploymentPolicyRequest = Schema.Struct({
  ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfig,
});

export type CreateContinuousDeploymentPolicyResult = {
  readonly ContinuousDeploymentPolicy?: ContinuousDeploymentPolicy;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreateContinuousDeploymentPolicyResult = awsXmlStruct(
  Schema.Struct({
    ContinuousDeploymentPolicy: Schema.optionalKey(ContinuousDeploymentPolicy),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type ContinuousDeploymentPolicyAlreadyExists = {
  readonly Message?: string;
};

export const ContinuousDeploymentPolicyAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type StagingDistributionInUse = { readonly Message?: string };

export const StagingDistributionInUse = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyContinuousDeploymentPolicies = { readonly Message?: string };

export const TooManyContinuousDeploymentPolicies = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateDistributionRequest = {
  readonly DistributionConfig: DistributionConfig;
};

export const CreateDistributionRequest = Schema.Struct({
  DistributionConfig: DistributionConfig,
});

export type CreateDistributionResult = {
  readonly Distribution?: Distribution;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreateDistributionResult = awsXmlStruct(
  Schema.Struct({
    Distribution: Schema.optionalKey(Distribution),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type ContinuousDeploymentPolicyInUse = { readonly Message?: string };

export const ContinuousDeploymentPolicyInUse = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type IllegalOriginAccessConfiguration = { readonly Message?: string };

export const IllegalOriginAccessConfiguration = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type InvalidDomainNameForOriginAccessControl = {
  readonly Message?: string;
};

export const InvalidDomainNameForOriginAccessControl = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type NoSuchContinuousDeploymentPolicy = { readonly Message?: string };

export const NoSuchContinuousDeploymentPolicy = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateDistributionTenantRequest = {
  readonly DistributionId: string;
  readonly Name: string;
  readonly Domains: globalThis.ReadonlyArray<DomainItem>;
  readonly Tags?: Tags;
  readonly Customizations?: Customizations;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly ConnectionGroupId?: string;
  readonly ManagedCertificateRequest?: ManagedCertificateRequest;
  readonly Enabled?: boolean;
};

export const CreateDistributionTenantRequest = awsXmlStruct(
  Schema.Struct({
    DistributionId: Schema.String,
    Name: Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-zA-Z0-9][a-zA-Z0-9-.]{1,126}[a-zA-Z0-9]$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z0-9][a-zA-Z0-9-.]{1,126}[a-zA-Z0-9]$",
      }),
    ),
    Domains: awsXmlList(Schema.Array(DomainItem), "member"),
    Tags: Schema.optionalKey(Tags),
    Customizations: Schema.optionalKey(Customizations),
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "member"),
    ),
    ConnectionGroupId: Schema.optionalKey(Schema.String),
    ManagedCertificateRequest: Schema.optionalKey(ManagedCertificateRequest),
    Enabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type CreateDistributionTenantResult = {
  readonly DistributionTenant?: DistributionTenant;
  readonly ETag?: string;
};

export const CreateDistributionTenantResult = awsXmlStruct(
  Schema.Struct({
    DistributionTenant: Schema.optionalKey(DistributionTenant),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type InvalidAssociation = { readonly Message?: string };

export const InvalidAssociation = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateDistributionWithTagsRequest = {
  readonly DistributionConfigWithTags: DistributionConfigWithTags;
};

export const CreateDistributionWithTagsRequest = Schema.Struct({
  DistributionConfigWithTags: DistributionConfigWithTags,
});

export type CreateDistributionWithTagsResult = {
  readonly Distribution?: Distribution;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreateDistributionWithTagsResult = awsXmlStruct(
  Schema.Struct({
    Distribution: Schema.optionalKey(Distribution),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type CreateFieldLevelEncryptionConfigRequest = {
  readonly FieldLevelEncryptionConfig: FieldLevelEncryptionConfig;
};

export const CreateFieldLevelEncryptionConfigRequest = Schema.Struct({
  FieldLevelEncryptionConfig: FieldLevelEncryptionConfig,
});

export type CreateFieldLevelEncryptionConfigResult = {
  readonly FieldLevelEncryption?: FieldLevelEncryption;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreateFieldLevelEncryptionConfigResult = awsXmlStruct(
  Schema.Struct({
    FieldLevelEncryption: Schema.optionalKey(FieldLevelEncryption),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type FieldLevelEncryptionConfigAlreadyExists = {
  readonly Message?: string;
};

export const FieldLevelEncryptionConfigAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type NoSuchFieldLevelEncryptionProfile = { readonly Message?: string };

export const NoSuchFieldLevelEncryptionProfile = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type QueryArgProfileEmpty = { readonly Message?: string };

export const QueryArgProfileEmpty = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyFieldLevelEncryptionConfigs = { readonly Message?: string };

export const TooManyFieldLevelEncryptionConfigs = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyFieldLevelEncryptionContentTypeProfiles = {
  readonly Message?: string;
};

export const TooManyFieldLevelEncryptionContentTypeProfiles = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyFieldLevelEncryptionQueryArgProfiles = {
  readonly Message?: string;
};

export const TooManyFieldLevelEncryptionQueryArgProfiles = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateFieldLevelEncryptionProfileRequest = {
  readonly FieldLevelEncryptionProfileConfig: FieldLevelEncryptionProfileConfig;
};

export const CreateFieldLevelEncryptionProfileRequest = Schema.Struct({
  FieldLevelEncryptionProfileConfig: FieldLevelEncryptionProfileConfig,
});

export type CreateFieldLevelEncryptionProfileResult = {
  readonly FieldLevelEncryptionProfile?: FieldLevelEncryptionProfile;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreateFieldLevelEncryptionProfileResult = awsXmlStruct(
  Schema.Struct({
    FieldLevelEncryptionProfile: Schema.optionalKey(
      FieldLevelEncryptionProfile,
    ),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type FieldLevelEncryptionProfileAlreadyExists = {
  readonly Message?: string;
};

export const FieldLevelEncryptionProfileAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type FieldLevelEncryptionProfileSizeExceeded = {
  readonly Message?: string;
};

export const FieldLevelEncryptionProfileSizeExceeded = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type NoSuchPublicKey = { readonly Message?: string };

export const NoSuchPublicKey = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyFieldLevelEncryptionEncryptionEntities = {
  readonly Message?: string;
};

export const TooManyFieldLevelEncryptionEncryptionEntities = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyFieldLevelEncryptionFieldPatterns = {
  readonly Message?: string;
};

export const TooManyFieldLevelEncryptionFieldPatterns = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyFieldLevelEncryptionProfiles = { readonly Message?: string };

export const TooManyFieldLevelEncryptionProfiles = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateFunctionRequest = {
  readonly Name: string;
  readonly FunctionConfig: FunctionConfig;
  readonly FunctionCode: string;
  readonly Tags?: Tags;
};

export const CreateFunctionRequest = awsXmlStruct(
  Schema.Struct({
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
          new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
        }),
      ),
    FunctionConfig: FunctionConfig,
    FunctionCode: Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(40960).annotate({
          expected: "a string with at most 40960 code points",
        }),
      ),
    Tags: Schema.optionalKey(Tags),
  }),
);

export type CreateFunctionResult = {
  readonly FunctionSummary?: FunctionSummary;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreateFunctionResult = awsXmlStruct(
  Schema.Struct({
    FunctionSummary: Schema.optionalKey(FunctionSummary),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type FunctionAlreadyExists = { readonly Message?: string };

export const FunctionAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type FunctionSizeLimitExceeded = { readonly Message?: string };

export const FunctionSizeLimitExceeded = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyFunctions = { readonly Message?: string };

export const TooManyFunctions = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateInvalidationRequest = {
  readonly DistributionId: string;
  readonly InvalidationBatch: InvalidationBatch;
};

export const CreateInvalidationRequest = Schema.Struct({
  DistributionId: Schema.String,
  InvalidationBatch: InvalidationBatch,
});

export type CreateInvalidationResult = {
  readonly Location?: string;
  readonly Invalidation?: Invalidation;
};

export const CreateInvalidationResult = awsXmlStruct(
  Schema.Struct({
    Location: Schema.optionalKey(Schema.String),
    Invalidation: Schema.optionalKey(Invalidation),
  }),
);

export type BatchTooLarge = { readonly Message?: string };

export const BatchTooLarge = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyInvalidationsInProgress = { readonly Message?: string };

export const TooManyInvalidationsInProgress = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateInvalidationForDistributionTenantRequest = {
  readonly Id: string;
  readonly InvalidationBatch: InvalidationBatch;
};

export const CreateInvalidationForDistributionTenantRequest = Schema.Struct({
  Id: Schema.String,
  InvalidationBatch: InvalidationBatch,
});

export type CreateInvalidationForDistributionTenantResult = {
  readonly Location?: string;
  readonly Invalidation?: Invalidation;
};

export const CreateInvalidationForDistributionTenantResult = awsXmlStruct(
  Schema.Struct({
    Location: Schema.optionalKey(Schema.String),
    Invalidation: Schema.optionalKey(Invalidation),
  }),
);

export type CreateKeyGroupRequest = { readonly KeyGroupConfig: KeyGroupConfig };

export const CreateKeyGroupRequest = Schema.Struct({
  KeyGroupConfig: KeyGroupConfig,
});

export type CreateKeyGroupResult = {
  readonly KeyGroup?: KeyGroup;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreateKeyGroupResult = awsXmlStruct(
  Schema.Struct({
    KeyGroup: Schema.optionalKey(KeyGroup),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type KeyGroupAlreadyExists = { readonly Message?: string };

export const KeyGroupAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyKeyGroups = { readonly Message?: string };

export const TooManyKeyGroups = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyPublicKeysInKeyGroup = { readonly Message?: string };

export const TooManyPublicKeysInKeyGroup = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateKeyValueStoreRequest = {
  readonly Name: string;
  readonly Comment?: string;
  readonly ImportSource?: ImportSource;
  readonly Tags?: Tags;
};

export const CreateKeyValueStoreRequest = awsXmlStruct(
  Schema.Struct({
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
          new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
        }),
      ),
    Comment: Schema.optionalKey(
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
    ImportSource: Schema.optionalKey(ImportSource),
    Tags: Schema.optionalKey(Tags),
  }),
);

export type CreateKeyValueStoreResult = {
  readonly KeyValueStore?: KeyValueStore;
  readonly ETag?: string;
  readonly Location?: string;
};

export const CreateKeyValueStoreResult = awsXmlStruct(
  Schema.Struct({
    KeyValueStore: Schema.optionalKey(KeyValueStore),
    ETag: Schema.optionalKey(Schema.String),
    Location: Schema.optionalKey(Schema.String),
  }),
);

export type CreateMonitoringSubscriptionRequest = {
  readonly DistributionId: string;
  readonly MonitoringSubscription: MonitoringSubscription;
};

export const CreateMonitoringSubscriptionRequest = Schema.Struct({
  DistributionId: Schema.String,
  MonitoringSubscription: MonitoringSubscription,
});

export type CreateMonitoringSubscriptionResult = {
  readonly MonitoringSubscription?: MonitoringSubscription;
};

export const CreateMonitoringSubscriptionResult = awsXmlStruct(
  Schema.Struct({
    MonitoringSubscription: Schema.optionalKey(MonitoringSubscription),
  }),
);

export type MonitoringSubscriptionAlreadyExists = { readonly Message?: string };

export const MonitoringSubscriptionAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateOriginAccessControlRequest = {
  readonly OriginAccessControlConfig: OriginAccessControlConfig;
};

export const CreateOriginAccessControlRequest = Schema.Struct({
  OriginAccessControlConfig: OriginAccessControlConfig,
});

export type CreateOriginAccessControlResult = {
  readonly OriginAccessControl?: OriginAccessControl;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreateOriginAccessControlResult = awsXmlStruct(
  Schema.Struct({
    OriginAccessControl: Schema.optionalKey(OriginAccessControl),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type OriginAccessControlAlreadyExists = { readonly Message?: string };

export const OriginAccessControlAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyOriginAccessControls = { readonly Message?: string };

export const TooManyOriginAccessControls = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateOriginRequestPolicyRequest = {
  readonly OriginRequestPolicyConfig: OriginRequestPolicyConfig;
};

export const CreateOriginRequestPolicyRequest = Schema.Struct({
  OriginRequestPolicyConfig: OriginRequestPolicyConfig,
});

export type CreateOriginRequestPolicyResult = {
  readonly OriginRequestPolicy?: OriginRequestPolicy;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreateOriginRequestPolicyResult = awsXmlStruct(
  Schema.Struct({
    OriginRequestPolicy: Schema.optionalKey(OriginRequestPolicy),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type OriginRequestPolicyAlreadyExists = { readonly Message?: string };

export const OriginRequestPolicyAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyCookiesInOriginRequestPolicy = { readonly Message?: string };

export const TooManyCookiesInOriginRequestPolicy = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyHeadersInOriginRequestPolicy = { readonly Message?: string };

export const TooManyHeadersInOriginRequestPolicy = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyOriginRequestPolicies = { readonly Message?: string };

export const TooManyOriginRequestPolicies = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyQueryStringsInOriginRequestPolicy = {
  readonly Message?: string;
};

export const TooManyQueryStringsInOriginRequestPolicy = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreatePublicKeyRequest = {
  readonly PublicKeyConfig: PublicKeyConfig;
};

export const CreatePublicKeyRequest = Schema.Struct({
  PublicKeyConfig: PublicKeyConfig,
});

export type CreatePublicKeyResult = {
  readonly PublicKey?: PublicKey;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreatePublicKeyResult = awsXmlStruct(
  Schema.Struct({
    PublicKey: Schema.optionalKey(PublicKey),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type PublicKeyAlreadyExists = { readonly Message?: string };

export const PublicKeyAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyPublicKeys = { readonly Message?: string };

export const TooManyPublicKeys = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateRealtimeLogConfigRequest = {
  readonly EndPoints: globalThis.ReadonlyArray<EndPoint>;
  readonly Fields: globalThis.ReadonlyArray<string>;
  readonly Name: string;
  readonly SamplingRate: number;
};

export const CreateRealtimeLogConfigRequest = awsXmlStruct(
  Schema.Struct({
    EndPoints: awsXmlList(Schema.Array(EndPoint), "member"),
    Fields: awsXmlList(Schema.Array(Schema.String), "Field"),
    Name: Schema.String,
    SamplingRate: Schema.Finite,
  }),
);

export type CreateRealtimeLogConfigResult = {
  readonly RealtimeLogConfig?: RealtimeLogConfig;
};

export const CreateRealtimeLogConfigResult = awsXmlStruct(
  Schema.Struct({ RealtimeLogConfig: Schema.optionalKey(RealtimeLogConfig) }),
);

export type RealtimeLogConfigAlreadyExists = { readonly Message?: string };

export const RealtimeLogConfigAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyRealtimeLogConfigs = { readonly Message?: string };

export const TooManyRealtimeLogConfigs = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateResponseHeadersPolicyRequest = {
  readonly ResponseHeadersPolicyConfig: ResponseHeadersPolicyConfig;
};

export const CreateResponseHeadersPolicyRequest = Schema.Struct({
  ResponseHeadersPolicyConfig: ResponseHeadersPolicyConfig,
});

export type CreateResponseHeadersPolicyResult = {
  readonly ResponseHeadersPolicy?: ResponseHeadersPolicy;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreateResponseHeadersPolicyResult = awsXmlStruct(
  Schema.Struct({
    ResponseHeadersPolicy: Schema.optionalKey(ResponseHeadersPolicy),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type ResponseHeadersPolicyAlreadyExists = { readonly Message?: string };

export const ResponseHeadersPolicyAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooLongCSPInResponseHeadersPolicy = { readonly Message?: string };

export const TooLongCSPInResponseHeadersPolicy = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyCustomHeadersInResponseHeadersPolicy = {
  readonly Message?: string;
};

export const TooManyCustomHeadersInResponseHeadersPolicy = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyRemoveHeadersInResponseHeadersPolicy = {
  readonly Message?: string;
};

export const TooManyRemoveHeadersInResponseHeadersPolicy = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyResponseHeadersPolicies = { readonly Message?: string };

export const TooManyResponseHeadersPolicies = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateStreamingDistributionRequest = {
  readonly StreamingDistributionConfig: StreamingDistributionConfig;
};

export const CreateStreamingDistributionRequest = Schema.Struct({
  StreamingDistributionConfig: StreamingDistributionConfig,
});

export type CreateStreamingDistributionResult = {
  readonly StreamingDistribution?: StreamingDistribution;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreateStreamingDistributionResult = awsXmlStruct(
  Schema.Struct({
    StreamingDistribution: Schema.optionalKey(StreamingDistribution),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type StreamingDistributionAlreadyExists = { readonly Message?: string };

export const StreamingDistributionAlreadyExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyStreamingDistributionCNAMEs = { readonly Message?: string };

export const TooManyStreamingDistributionCNAMEs = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TooManyStreamingDistributions = { readonly Message?: string };

export const TooManyStreamingDistributions = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type CreateStreamingDistributionWithTagsRequest = {
  readonly StreamingDistributionConfigWithTags: StreamingDistributionConfigWithTags;
};

export const CreateStreamingDistributionWithTagsRequest = Schema.Struct({
  StreamingDistributionConfigWithTags: StreamingDistributionConfigWithTags,
});

export type CreateStreamingDistributionWithTagsResult = {
  readonly StreamingDistribution?: StreamingDistribution;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreateStreamingDistributionWithTagsResult = awsXmlStruct(
  Schema.Struct({
    StreamingDistribution: Schema.optionalKey(StreamingDistribution),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type CreateTrustStoreRequest = {
  readonly Name: string;
  readonly CaCertificatesBundleSource: CaCertificatesBundleSource;
  readonly UseClientCertificateOCSPEndpoint?: boolean;
  readonly Tags?: Tags;
};

export const CreateTrustStoreRequest = awsXmlStruct(
  Schema.Struct({
    Name: Schema.String,
    CaCertificatesBundleSource: CaCertificatesBundleSource,
    UseClientCertificateOCSPEndpoint: Schema.optionalKey(Schema.Boolean),
    Tags: Schema.optionalKey(Tags),
  }),
);

export type CreateTrustStoreResult = {
  readonly TrustStore?: TrustStore;
  readonly ETag?: string;
};

export const CreateTrustStoreResult = awsXmlStruct(
  Schema.Struct({
    TrustStore: Schema.optionalKey(TrustStore),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type CreateVpcOriginRequest = {
  readonly VpcOriginEndpointConfig: VpcOriginEndpointConfig;
  readonly Tags?: Tags;
};

export const CreateVpcOriginRequest = awsXmlStruct(
  Schema.Struct({
    VpcOriginEndpointConfig: VpcOriginEndpointConfig,
    Tags: Schema.optionalKey(Tags),
  }),
);

export type CreateVpcOriginResult = {
  readonly VpcOrigin?: VpcOrigin;
  readonly Location?: string;
  readonly ETag?: string;
};

export const CreateVpcOriginResult = awsXmlStruct(
  Schema.Struct({
    VpcOrigin: Schema.optionalKey(VpcOrigin),
    Location: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type DeleteAnycastIpListRequest = {
  readonly Id: string;
  readonly IfMatch: string;
};

export const DeleteAnycastIpListRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.String,
});

export type CannotDeleteEntityWhileInUse = { readonly Message?: string };

export const CannotDeleteEntityWhileInUse = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type IllegalDelete = { readonly Message?: string };

export const IllegalDelete = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteCachePolicyRequest = {
  readonly Id: string;
  readonly IfMatch?: string;
};

export const DeleteCachePolicyRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type CachePolicyInUse = { readonly Message?: string };

export const CachePolicyInUse = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteCloudFrontOriginAccessIdentityRequest = {
  readonly Id: string;
  readonly IfMatch?: string;
};

export const DeleteCloudFrontOriginAccessIdentityRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type CloudFrontOriginAccessIdentityInUse = { readonly Message?: string };

export const CloudFrontOriginAccessIdentityInUse = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type NoSuchCloudFrontOriginAccessIdentity = {
  readonly Message?: string;
};

export const NoSuchCloudFrontOriginAccessIdentity = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteConnectionFunctionRequest = {
  readonly Id: string;
  readonly IfMatch: string;
};

export const DeleteConnectionFunctionRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  IfMatch: Schema.String,
});

export type DeleteConnectionGroupRequest = {
  readonly Id: string;
  readonly IfMatch: string;
};

export const DeleteConnectionGroupRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.String,
});

export type ResourceNotDisabled = { readonly Message?: string };

export const ResourceNotDisabled = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteContinuousDeploymentPolicyRequest = {
  readonly Id: string;
  readonly IfMatch?: string;
};

export const DeleteContinuousDeploymentPolicyRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type DeleteDistributionRequest = {
  readonly Id: string;
  readonly IfMatch?: string;
};

export const DeleteDistributionRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type DistributionNotDisabled = { readonly Message?: string };

export const DistributionNotDisabled = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type ResourceInUse = { readonly Message?: string };

export const ResourceInUse = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteDistributionTenantRequest = {
  readonly Id: string;
  readonly IfMatch: string;
};

export const DeleteDistributionTenantRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.String,
});

export type DeleteFieldLevelEncryptionConfigRequest = {
  readonly Id: string;
  readonly IfMatch?: string;
};

export const DeleteFieldLevelEncryptionConfigRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type FieldLevelEncryptionConfigInUse = { readonly Message?: string };

export const FieldLevelEncryptionConfigInUse = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteFieldLevelEncryptionProfileRequest = {
  readonly Id: string;
  readonly IfMatch?: string;
};

export const DeleteFieldLevelEncryptionProfileRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type FieldLevelEncryptionProfileInUse = { readonly Message?: string };

export const FieldLevelEncryptionProfileInUse = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteFunctionRequest = {
  readonly Name: string;
  readonly IfMatch: string;
};

export const DeleteFunctionRequest = Schema.Struct({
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
        new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
      }),
    ),
  IfMatch: Schema.String,
});

export type FunctionInUse = { readonly Message?: string };

export const FunctionInUse = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type NoSuchFunctionExists = { readonly Message?: string };

export const NoSuchFunctionExists = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteKeyGroupRequest = {
  readonly Id: string;
  readonly IfMatch?: string;
};

export const DeleteKeyGroupRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type NoSuchResource = { readonly Message?: string };

export const NoSuchResource = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteKeyValueStoreRequest = {
  readonly Name: string;
  readonly IfMatch: string;
};

export const DeleteKeyValueStoreRequest = Schema.Struct({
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
        new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
      }),
    ),
  IfMatch: Schema.String,
});

export type DeleteMonitoringSubscriptionRequest = {
  readonly DistributionId: string;
};

export const DeleteMonitoringSubscriptionRequest = Schema.Struct({
  DistributionId: Schema.String,
});

export type DeleteMonitoringSubscriptionResult = {
  readonly [x: string]: Schema.Json;
};

export const DeleteMonitoringSubscriptionResult = Schema.Record(
  Schema.String,
  Schema.Json.annotate({ expected: "JSON value" }),
);

export type NoSuchMonitoringSubscription = { readonly Message?: string };

export const NoSuchMonitoringSubscription = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteOriginAccessControlRequest = {
  readonly Id: string;
  readonly IfMatch?: string;
};

export const DeleteOriginAccessControlRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type NoSuchOriginAccessControl = { readonly Message?: string };

export const NoSuchOriginAccessControl = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type OriginAccessControlInUse = { readonly Message?: string };

export const OriginAccessControlInUse = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteOriginRequestPolicyRequest = {
  readonly Id: string;
  readonly IfMatch?: string;
};

export const DeleteOriginRequestPolicyRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type OriginRequestPolicyInUse = { readonly Message?: string };

export const OriginRequestPolicyInUse = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeletePublicKeyRequest = {
  readonly Id: string;
  readonly IfMatch?: string;
};

export const DeletePublicKeyRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type PublicKeyInUse = { readonly Message?: string };

export const PublicKeyInUse = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteRealtimeLogConfigRequest = {
  readonly Name?: string;
  readonly ARN?: string;
};

export const DeleteRealtimeLogConfigRequest = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    ARN: Schema.optionalKey(Schema.String),
  }),
);

export type RealtimeLogConfigInUse = { readonly Message?: string };

export const RealtimeLogConfigInUse = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteResourcePolicyRequest = { readonly ResourceArn: string };

export const DeleteResourcePolicyRequest = awsXmlStruct(
  Schema.Struct({ ResourceArn: Schema.String }),
);

export type DeleteResponseHeadersPolicyRequest = {
  readonly Id: string;
  readonly IfMatch?: string;
};

export const DeleteResponseHeadersPolicyRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type ResponseHeadersPolicyInUse = { readonly Message?: string };

export const ResponseHeadersPolicyInUse = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteStreamingDistributionRequest = {
  readonly Id: string;
  readonly IfMatch?: string;
};

export const DeleteStreamingDistributionRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type NoSuchStreamingDistribution = { readonly Message?: string };

export const NoSuchStreamingDistribution = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type StreamingDistributionNotDisabled = { readonly Message?: string };

export const StreamingDistributionNotDisabled = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type DeleteTrustStoreRequest = {
  readonly Id: string;
  readonly IfMatch: string;
};

export const DeleteTrustStoreRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  IfMatch: Schema.String,
});

export type DeleteVpcOriginRequest = {
  readonly Id: string;
  readonly IfMatch: string;
};

export const DeleteVpcOriginRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.String,
});

export type DeleteVpcOriginResult = {
  readonly VpcOrigin?: VpcOrigin;
  readonly ETag?: string;
};

export const DeleteVpcOriginResult = awsXmlStruct(
  Schema.Struct({
    VpcOrigin: Schema.optionalKey(VpcOrigin),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeConnectionFunctionRequest = {
  readonly Identifier: string;
  readonly Stage?: FunctionStage;
};

export const DescribeConnectionFunctionRequest = Schema.Struct({
  Identifier: Schema.String,
  Stage: Schema.optionalKey(FunctionStage),
});

export type DescribeConnectionFunctionResult = {
  readonly ConnectionFunctionSummary?: ConnectionFunctionSummary;
  readonly ETag?: string;
};

export const DescribeConnectionFunctionResult = awsXmlStruct(
  Schema.Struct({
    ConnectionFunctionSummary: Schema.optionalKey(ConnectionFunctionSummary),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeFunctionRequest = {
  readonly Name: string;
  readonly Stage?: FunctionStage;
};

export const DescribeFunctionRequest = Schema.Struct({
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
        new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
      }),
    ),
  Stage: Schema.optionalKey(FunctionStage),
});

export type DescribeFunctionResult = {
  readonly FunctionSummary?: FunctionSummary;
  readonly ETag?: string;
};

export const DescribeFunctionResult = awsXmlStruct(
  Schema.Struct({
    FunctionSummary: Schema.optionalKey(FunctionSummary),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type DescribeKeyValueStoreRequest = { readonly Name: string };

export const DescribeKeyValueStoreRequest = Schema.Struct({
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
        new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
      }),
    ),
});

export type DescribeKeyValueStoreResult = {
  readonly KeyValueStore?: KeyValueStore;
  readonly ETag?: string;
};

export const DescribeKeyValueStoreResult = awsXmlStruct(
  Schema.Struct({
    KeyValueStore: Schema.optionalKey(KeyValueStore),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type DisassociateDistributionTenantWebACLRequest = {
  readonly Id: string;
  readonly IfMatch?: string;
};

export const DisassociateDistributionTenantWebACLRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type DisassociateDistributionTenantWebACLResult = {
  readonly Id?: string;
  readonly ETag?: string;
};

export const DisassociateDistributionTenantWebACLResult = awsXmlStruct(
  Schema.Struct({
    Id: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type DisassociateDistributionWebACLRequest = {
  readonly Id: string;
  readonly IfMatch?: string;
};

export const DisassociateDistributionWebACLRequest = Schema.Struct({
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type DisassociateDistributionWebACLResult = {
  readonly Id?: string;
  readonly ETag?: string;
};

export const DisassociateDistributionWebACLResult = awsXmlStruct(
  Schema.Struct({
    Id: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetAnycastIpListRequest = { readonly Id: string };

export const GetAnycastIpListRequest = Schema.Struct({ Id: Schema.String });

export type GetAnycastIpListResult = {
  readonly AnycastIpList?: AnycastIpList;
  readonly ETag?: string;
};

export const GetAnycastIpListResult = awsXmlStruct(
  Schema.Struct({
    AnycastIpList: Schema.optionalKey(AnycastIpList),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetCachePolicyRequest = { readonly Id: string };

export const GetCachePolicyRequest = Schema.Struct({ Id: Schema.String });

export type GetCachePolicyResult = {
  readonly CachePolicy?: CachePolicy;
  readonly ETag?: string;
};

export const GetCachePolicyResult = awsXmlStruct(
  Schema.Struct({
    CachePolicy: Schema.optionalKey(CachePolicy),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetCachePolicyConfigRequest = { readonly Id: string };

export const GetCachePolicyConfigRequest = Schema.Struct({ Id: Schema.String });

export type GetCachePolicyConfigResult = {
  readonly CachePolicyConfig?: CachePolicyConfig;
  readonly ETag?: string;
};

export const GetCachePolicyConfigResult = awsXmlStruct(
  Schema.Struct({
    CachePolicyConfig: Schema.optionalKey(CachePolicyConfig),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetCloudFrontOriginAccessIdentityRequest = { readonly Id: string };

export const GetCloudFrontOriginAccessIdentityRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetCloudFrontOriginAccessIdentityResult = {
  readonly CloudFrontOriginAccessIdentity?: CloudFrontOriginAccessIdentity;
  readonly ETag?: string;
};

export const GetCloudFrontOriginAccessIdentityResult = awsXmlStruct(
  Schema.Struct({
    CloudFrontOriginAccessIdentity: Schema.optionalKey(
      CloudFrontOriginAccessIdentity,
    ),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetCloudFrontOriginAccessIdentityConfigRequest = {
  readonly Id: string;
};

export const GetCloudFrontOriginAccessIdentityConfigRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetCloudFrontOriginAccessIdentityConfigResult = {
  readonly CloudFrontOriginAccessIdentityConfig?: CloudFrontOriginAccessIdentityConfig;
  readonly ETag?: string;
};

export const GetCloudFrontOriginAccessIdentityConfigResult = awsXmlStruct(
  Schema.Struct({
    CloudFrontOriginAccessIdentityConfig: Schema.optionalKey(
      CloudFrontOriginAccessIdentityConfig,
    ),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetConnectionFunctionRequest = {
  readonly Identifier: string;
  readonly Stage?: FunctionStage;
};

export const GetConnectionFunctionRequest = Schema.Struct({
  Identifier: Schema.String,
  Stage: Schema.optionalKey(FunctionStage),
});

export type GetConnectionFunctionResult = {
  readonly ConnectionFunctionCode?: globalThis.Uint8Array;
  readonly ETag?: string;
  readonly ContentType?: string;
};

export const GetConnectionFunctionResult = awsXmlStruct(
  Schema.Struct({
    ConnectionFunctionCode: Schema.optionalKey(
      Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    ETag: Schema.optionalKey(Schema.String),
    ContentType: Schema.optionalKey(Schema.String),
  }),
);

export type GetConnectionGroupRequest = { readonly Identifier: string };

export const GetConnectionGroupRequest = Schema.Struct({
  Identifier: Schema.String,
});

export type GetConnectionGroupResult = {
  readonly ConnectionGroup?: ConnectionGroup;
  readonly ETag?: string;
};

export const GetConnectionGroupResult = awsXmlStruct(
  Schema.Struct({
    ConnectionGroup: Schema.optionalKey(ConnectionGroup),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetConnectionGroupByRoutingEndpointRequest = {
  readonly RoutingEndpoint: string;
};

export const GetConnectionGroupByRoutingEndpointRequest = Schema.Struct({
  RoutingEndpoint: Schema.String,
});

export type GetConnectionGroupByRoutingEndpointResult = {
  readonly ConnectionGroup?: ConnectionGroup;
  readonly ETag?: string;
};

export const GetConnectionGroupByRoutingEndpointResult = awsXmlStruct(
  Schema.Struct({
    ConnectionGroup: Schema.optionalKey(ConnectionGroup),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetContinuousDeploymentPolicyRequest = { readonly Id: string };

export const GetContinuousDeploymentPolicyRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetContinuousDeploymentPolicyResult = {
  readonly ContinuousDeploymentPolicy?: ContinuousDeploymentPolicy;
  readonly ETag?: string;
};

export const GetContinuousDeploymentPolicyResult = awsXmlStruct(
  Schema.Struct({
    ContinuousDeploymentPolicy: Schema.optionalKey(ContinuousDeploymentPolicy),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetContinuousDeploymentPolicyConfigRequest = {
  readonly Id: string;
};

export const GetContinuousDeploymentPolicyConfigRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetContinuousDeploymentPolicyConfigResult = {
  readonly ContinuousDeploymentPolicyConfig?: ContinuousDeploymentPolicyConfig;
  readonly ETag?: string;
};

export const GetContinuousDeploymentPolicyConfigResult = awsXmlStruct(
  Schema.Struct({
    ContinuousDeploymentPolicyConfig: Schema.optionalKey(
      ContinuousDeploymentPolicyConfig,
    ),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetDistributionRequest = { readonly Id: string };

export const GetDistributionRequest = Schema.Struct({ Id: Schema.String });

export type GetDistributionResult = {
  readonly Distribution?: Distribution;
  readonly ETag?: string;
};

export const GetDistributionResult = awsXmlStruct(
  Schema.Struct({
    Distribution: Schema.optionalKey(Distribution),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetDistributionConfigRequest = { readonly Id: string };

export const GetDistributionConfigRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetDistributionConfigResult = {
  readonly DistributionConfig?: DistributionConfig;
  readonly ETag?: string;
};

export const GetDistributionConfigResult = awsXmlStruct(
  Schema.Struct({
    DistributionConfig: Schema.optionalKey(DistributionConfig),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetDistributionTenantRequest = { readonly Identifier: string };

export const GetDistributionTenantRequest = Schema.Struct({
  Identifier: Schema.String,
});

export type GetDistributionTenantResult = {
  readonly DistributionTenant?: DistributionTenant;
  readonly ETag?: string;
};

export const GetDistributionTenantResult = awsXmlStruct(
  Schema.Struct({
    DistributionTenant: Schema.optionalKey(DistributionTenant),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetDistributionTenantByDomainRequest = { readonly Domain: string };

export const GetDistributionTenantByDomainRequest = Schema.Struct({
  Domain: Schema.String,
});

export type GetDistributionTenantByDomainResult = {
  readonly DistributionTenant?: DistributionTenant;
  readonly ETag?: string;
};

export const GetDistributionTenantByDomainResult = awsXmlStruct(
  Schema.Struct({
    DistributionTenant: Schema.optionalKey(DistributionTenant),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetFieldLevelEncryptionRequest = { readonly Id: string };

export const GetFieldLevelEncryptionRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetFieldLevelEncryptionResult = {
  readonly FieldLevelEncryption?: FieldLevelEncryption;
  readonly ETag?: string;
};

export const GetFieldLevelEncryptionResult = awsXmlStruct(
  Schema.Struct({
    FieldLevelEncryption: Schema.optionalKey(FieldLevelEncryption),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetFieldLevelEncryptionConfigRequest = { readonly Id: string };

export const GetFieldLevelEncryptionConfigRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetFieldLevelEncryptionConfigResult = {
  readonly FieldLevelEncryptionConfig?: FieldLevelEncryptionConfig;
  readonly ETag?: string;
};

export const GetFieldLevelEncryptionConfigResult = awsXmlStruct(
  Schema.Struct({
    FieldLevelEncryptionConfig: Schema.optionalKey(FieldLevelEncryptionConfig),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetFieldLevelEncryptionProfileRequest = { readonly Id: string };

export const GetFieldLevelEncryptionProfileRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetFieldLevelEncryptionProfileResult = {
  readonly FieldLevelEncryptionProfile?: FieldLevelEncryptionProfile;
  readonly ETag?: string;
};

export const GetFieldLevelEncryptionProfileResult = awsXmlStruct(
  Schema.Struct({
    FieldLevelEncryptionProfile: Schema.optionalKey(
      FieldLevelEncryptionProfile,
    ),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetFieldLevelEncryptionProfileConfigRequest = {
  readonly Id: string;
};

export const GetFieldLevelEncryptionProfileConfigRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetFieldLevelEncryptionProfileConfigResult = {
  readonly FieldLevelEncryptionProfileConfig?: FieldLevelEncryptionProfileConfig;
  readonly ETag?: string;
};

export const GetFieldLevelEncryptionProfileConfigResult = awsXmlStruct(
  Schema.Struct({
    FieldLevelEncryptionProfileConfig: Schema.optionalKey(
      FieldLevelEncryptionProfileConfig,
    ),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetFunctionRequest = {
  readonly Name: string;
  readonly Stage?: FunctionStage;
};

export const GetFunctionRequest = Schema.Struct({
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
        new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
      }),
    ),
  Stage: Schema.optionalKey(FunctionStage),
});

export type GetFunctionResult = {
  readonly FunctionCode?: globalThis.Uint8Array;
  readonly ETag?: string;
  readonly ContentType?: string;
};

export const GetFunctionResult = awsXmlStruct(
  Schema.Struct({
    FunctionCode: Schema.optionalKey(
      Schema.Uint8Array.annotate({ expected: "Uint8Array" }),
    ),
    ETag: Schema.optionalKey(Schema.String),
    ContentType: Schema.optionalKey(Schema.String),
  }),
);

export type GetInvalidationRequest = {
  readonly DistributionId: string;
  readonly Id: string;
};

export const GetInvalidationRequest = Schema.Struct({
  DistributionId: Schema.String,
  Id: Schema.String,
});

export type GetInvalidationResult = { readonly Invalidation?: Invalidation };

export const GetInvalidationResult = awsXmlStruct(
  Schema.Struct({ Invalidation: Schema.optionalKey(Invalidation) }),
);

export type NoSuchInvalidation = { readonly Message?: string };

export const NoSuchInvalidation = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type GetInvalidationForDistributionTenantRequest = {
  readonly DistributionTenantId: string;
  readonly Id: string;
};

export const GetInvalidationForDistributionTenantRequest = Schema.Struct({
  DistributionTenantId: Schema.String,
  Id: Schema.String,
});

export type GetInvalidationForDistributionTenantResult = {
  readonly Invalidation?: Invalidation;
};

export const GetInvalidationForDistributionTenantResult = awsXmlStruct(
  Schema.Struct({ Invalidation: Schema.optionalKey(Invalidation) }),
);

export type GetKeyGroupRequest = { readonly Id: string };

export const GetKeyGroupRequest = Schema.Struct({ Id: Schema.String });

export type GetKeyGroupResult = {
  readonly KeyGroup?: KeyGroup;
  readonly ETag?: string;
};

export const GetKeyGroupResult = awsXmlStruct(
  Schema.Struct({
    KeyGroup: Schema.optionalKey(KeyGroup),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetKeyGroupConfigRequest = { readonly Id: string };

export const GetKeyGroupConfigRequest = Schema.Struct({ Id: Schema.String });

export type GetKeyGroupConfigResult = {
  readonly KeyGroupConfig?: KeyGroupConfig;
  readonly ETag?: string;
};

export const GetKeyGroupConfigResult = awsXmlStruct(
  Schema.Struct({
    KeyGroupConfig: Schema.optionalKey(KeyGroupConfig),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetManagedCertificateDetailsRequest = {
  readonly Identifier: string;
};

export const GetManagedCertificateDetailsRequest = Schema.Struct({
  Identifier: Schema.String,
});

export type GetManagedCertificateDetailsResult = {
  readonly ManagedCertificateDetails?: ManagedCertificateDetails;
};

export const GetManagedCertificateDetailsResult = awsXmlStruct(
  Schema.Struct({
    ManagedCertificateDetails: Schema.optionalKey(ManagedCertificateDetails),
  }),
);

export type GetMonitoringSubscriptionRequest = {
  readonly DistributionId: string;
};

export const GetMonitoringSubscriptionRequest = Schema.Struct({
  DistributionId: Schema.String,
});

export type GetMonitoringSubscriptionResult = {
  readonly MonitoringSubscription?: MonitoringSubscription;
};

export const GetMonitoringSubscriptionResult = awsXmlStruct(
  Schema.Struct({
    MonitoringSubscription: Schema.optionalKey(MonitoringSubscription),
  }),
);

export type GetOriginAccessControlRequest = { readonly Id: string };

export const GetOriginAccessControlRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetOriginAccessControlResult = {
  readonly OriginAccessControl?: OriginAccessControl;
  readonly ETag?: string;
};

export const GetOriginAccessControlResult = awsXmlStruct(
  Schema.Struct({
    OriginAccessControl: Schema.optionalKey(OriginAccessControl),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetOriginAccessControlConfigRequest = { readonly Id: string };

export const GetOriginAccessControlConfigRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetOriginAccessControlConfigResult = {
  readonly OriginAccessControlConfig?: OriginAccessControlConfig;
  readonly ETag?: string;
};

export const GetOriginAccessControlConfigResult = awsXmlStruct(
  Schema.Struct({
    OriginAccessControlConfig: Schema.optionalKey(OriginAccessControlConfig),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetOriginRequestPolicyRequest = { readonly Id: string };

export const GetOriginRequestPolicyRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetOriginRequestPolicyResult = {
  readonly OriginRequestPolicy?: OriginRequestPolicy;
  readonly ETag?: string;
};

export const GetOriginRequestPolicyResult = awsXmlStruct(
  Schema.Struct({
    OriginRequestPolicy: Schema.optionalKey(OriginRequestPolicy),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetOriginRequestPolicyConfigRequest = { readonly Id: string };

export const GetOriginRequestPolicyConfigRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetOriginRequestPolicyConfigResult = {
  readonly OriginRequestPolicyConfig?: OriginRequestPolicyConfig;
  readonly ETag?: string;
};

export const GetOriginRequestPolicyConfigResult = awsXmlStruct(
  Schema.Struct({
    OriginRequestPolicyConfig: Schema.optionalKey(OriginRequestPolicyConfig),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetPublicKeyRequest = { readonly Id: string };

export const GetPublicKeyRequest = Schema.Struct({ Id: Schema.String });

export type GetPublicKeyResult = {
  readonly PublicKey?: PublicKey;
  readonly ETag?: string;
};

export const GetPublicKeyResult = awsXmlStruct(
  Schema.Struct({
    PublicKey: Schema.optionalKey(PublicKey),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetPublicKeyConfigRequest = { readonly Id: string };

export const GetPublicKeyConfigRequest = Schema.Struct({ Id: Schema.String });

export type GetPublicKeyConfigResult = {
  readonly PublicKeyConfig?: PublicKeyConfig;
  readonly ETag?: string;
};

export const GetPublicKeyConfigResult = awsXmlStruct(
  Schema.Struct({
    PublicKeyConfig: Schema.optionalKey(PublicKeyConfig),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetRealtimeLogConfigRequest = {
  readonly Name?: string;
  readonly ARN?: string;
};

export const GetRealtimeLogConfigRequest = awsXmlStruct(
  Schema.Struct({
    Name: Schema.optionalKey(Schema.String),
    ARN: Schema.optionalKey(Schema.String),
  }),
);

export type GetRealtimeLogConfigResult = {
  readonly RealtimeLogConfig?: RealtimeLogConfig;
};

export const GetRealtimeLogConfigResult = awsXmlStruct(
  Schema.Struct({ RealtimeLogConfig: Schema.optionalKey(RealtimeLogConfig) }),
);

export type GetResourcePolicyRequest = { readonly ResourceArn: string };

export const GetResourcePolicyRequest = awsXmlStruct(
  Schema.Struct({ ResourceArn: Schema.String }),
);

export type GetResourcePolicyResult = {
  readonly ResourceArn?: string;
  readonly PolicyDocument?: string;
};

export const GetResourcePolicyResult = awsXmlStruct(
  Schema.Struct({
    ResourceArn: Schema.optionalKey(Schema.String),
    PolicyDocument: Schema.optionalKey(Schema.String),
  }),
);

export type GetResponseHeadersPolicyRequest = { readonly Id: string };

export const GetResponseHeadersPolicyRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetResponseHeadersPolicyResult = {
  readonly ResponseHeadersPolicy?: ResponseHeadersPolicy;
  readonly ETag?: string;
};

export const GetResponseHeadersPolicyResult = awsXmlStruct(
  Schema.Struct({
    ResponseHeadersPolicy: Schema.optionalKey(ResponseHeadersPolicy),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetResponseHeadersPolicyConfigRequest = { readonly Id: string };

export const GetResponseHeadersPolicyConfigRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetResponseHeadersPolicyConfigResult = {
  readonly ResponseHeadersPolicyConfig?: ResponseHeadersPolicyConfig;
  readonly ETag?: string;
};

export const GetResponseHeadersPolicyConfigResult = awsXmlStruct(
  Schema.Struct({
    ResponseHeadersPolicyConfig: Schema.optionalKey(
      ResponseHeadersPolicyConfig,
    ),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetStreamingDistributionRequest = { readonly Id: string };

export const GetStreamingDistributionRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetStreamingDistributionResult = {
  readonly StreamingDistribution?: StreamingDistribution;
  readonly ETag?: string;
};

export const GetStreamingDistributionResult = awsXmlStruct(
  Schema.Struct({
    StreamingDistribution: Schema.optionalKey(StreamingDistribution),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetStreamingDistributionConfigRequest = { readonly Id: string };

export const GetStreamingDistributionConfigRequest = Schema.Struct({
  Id: Schema.String,
});

export type GetStreamingDistributionConfigResult = {
  readonly StreamingDistributionConfig?: StreamingDistributionConfig;
  readonly ETag?: string;
};

export const GetStreamingDistributionConfigResult = awsXmlStruct(
  Schema.Struct({
    StreamingDistributionConfig: Schema.optionalKey(
      StreamingDistributionConfig,
    ),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetTrustStoreRequest = { readonly Identifier: string };

export const GetTrustStoreRequest = Schema.Struct({
  Identifier: Schema.String,
});

export type GetTrustStoreResult = {
  readonly TrustStore?: TrustStore;
  readonly ETag?: string;
};

export const GetTrustStoreResult = awsXmlStruct(
  Schema.Struct({
    TrustStore: Schema.optionalKey(TrustStore),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type GetVpcOriginRequest = { readonly Id: string };

export const GetVpcOriginRequest = Schema.Struct({ Id: Schema.String });

export type GetVpcOriginResult = {
  readonly VpcOrigin?: VpcOrigin;
  readonly ETag?: string;
};

export const GetVpcOriginResult = awsXmlStruct(
  Schema.Struct({
    VpcOrigin: Schema.optionalKey(VpcOrigin),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type ListAnycastIpListsRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListAnycastIpListsRequest = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListAnycastIpListsResult = {
  readonly AnycastIpLists?: AnycastIpListCollection;
};

export const ListAnycastIpListsResult = awsXmlStruct(
  Schema.Struct({
    AnycastIpLists: Schema.optionalKey(AnycastIpListCollection),
  }),
  {
    AnycastIpLists: "AnycastIpListCollection",
  },
);

export type ListCachePoliciesRequest = {
  readonly Type?: CachePolicyType;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListCachePoliciesRequest = awsXmlStruct(
  Schema.Struct({
    Type: Schema.optionalKey(CachePolicyType),
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListCachePoliciesResult = {
  readonly CachePolicyList?: CachePolicyList;
};

export const ListCachePoliciesResult = awsXmlStruct(
  Schema.Struct({ CachePolicyList: Schema.optionalKey(CachePolicyList) }),
);

export type ListCloudFrontOriginAccessIdentitiesRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListCloudFrontOriginAccessIdentitiesRequest = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListCloudFrontOriginAccessIdentitiesResult = {
  readonly CloudFrontOriginAccessIdentityList?: CloudFrontOriginAccessIdentityList;
};

export const ListCloudFrontOriginAccessIdentitiesResult = awsXmlStruct(
  Schema.Struct({
    CloudFrontOriginAccessIdentityList: Schema.optionalKey(
      CloudFrontOriginAccessIdentityList,
    ),
  }),
);

export type ListConflictingAliasesRequest = {
  readonly DistributionId: string;
  readonly Alias: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListConflictingAliasesRequest = Schema.Struct({
  DistributionId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(25).annotate({
      expected: "a string with at most 25 code points",
    }),
  ),
  Alias: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(253).annotate({
      expected: "a string with at most 253 code points",
    }),
  ),
  Marker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.optionalKey(
    Schema.Finite.check(
      Schema.isLessThanOrEqualTo(100).annotate({
        expected: "a value less than or equal to 100",
      }),
    ),
  ),
});

export type ListConflictingAliasesResult = {
  readonly ConflictingAliasesList?: ConflictingAliasesList;
};

export const ListConflictingAliasesResult = awsXmlStruct(
  Schema.Struct({
    ConflictingAliasesList: Schema.optionalKey(ConflictingAliasesList),
  }),
);

export type ListConnectionFunctionsRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
  readonly Stage?: FunctionStage;
};

export const ListConnectionFunctionsRequest = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
    Stage: Schema.optionalKey(FunctionStage),
  }),
);

export type ListConnectionFunctionsResult = {
  readonly NextMarker?: string;
  readonly ConnectionFunctions?: globalThis.ReadonlyArray<ConnectionFunctionSummary>;
};

export const ListConnectionFunctionsResult = awsXmlStruct(
  Schema.Struct({
    NextMarker: Schema.optionalKey(Schema.String),
    ConnectionFunctions: Schema.optionalKey(
      awsXmlList(
        Schema.Array(ConnectionFunctionSummary),
        "ConnectionFunctionSummary",
      ),
    ),
  }),
);

export type ListConnectionGroupsRequest = {
  readonly AssociationFilter?: ConnectionGroupAssociationFilter;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListConnectionGroupsRequest = awsXmlStruct(
  Schema.Struct({
    AssociationFilter: Schema.optionalKey(ConnectionGroupAssociationFilter),
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListConnectionGroupsResult = {
  readonly NextMarker?: string;
  readonly ConnectionGroups?: globalThis.ReadonlyArray<ConnectionGroupSummary>;
};

export const ListConnectionGroupsResult = awsXmlStruct(
  Schema.Struct({
    NextMarker: Schema.optionalKey(Schema.String),
    ConnectionGroups: Schema.optionalKey(
      awsXmlList(
        Schema.Array(ConnectionGroupSummary),
        "ConnectionGroupSummary",
      ),
    ),
  }),
);

export type ListContinuousDeploymentPoliciesRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListContinuousDeploymentPoliciesRequest = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListContinuousDeploymentPoliciesResult = {
  readonly ContinuousDeploymentPolicyList?: ContinuousDeploymentPolicyList;
};

export const ListContinuousDeploymentPoliciesResult = awsXmlStruct(
  Schema.Struct({
    ContinuousDeploymentPolicyList: Schema.optionalKey(
      ContinuousDeploymentPolicyList,
    ),
  }),
);

export type ListDistributionTenantsRequest = {
  readonly AssociationFilter?: DistributionTenantAssociationFilter;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListDistributionTenantsRequest = awsXmlStruct(
  Schema.Struct({
    AssociationFilter: Schema.optionalKey(DistributionTenantAssociationFilter),
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListDistributionTenantsResult = {
  readonly NextMarker?: string;
  readonly DistributionTenantList?: globalThis.ReadonlyArray<DistributionTenantSummary>;
};

export const ListDistributionTenantsResult = awsXmlStruct(
  Schema.Struct({
    NextMarker: Schema.optionalKey(Schema.String),
    DistributionTenantList: Schema.optionalKey(
      awsXmlList(
        Schema.Array(DistributionTenantSummary),
        "DistributionTenantSummary",
      ),
    ),
  }),
);

export type ListDistributionTenantsByCustomizationRequest = {
  readonly WebACLArn?: string;
  readonly CertificateArn?: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListDistributionTenantsByCustomizationRequest = awsXmlStruct(
  Schema.Struct({
    WebACLArn: Schema.optionalKey(Schema.String),
    CertificateArn: Schema.optionalKey(Schema.String),
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListDistributionTenantsByCustomizationResult = {
  readonly NextMarker?: string;
  readonly DistributionTenantList?: globalThis.ReadonlyArray<DistributionTenantSummary>;
};

export const ListDistributionTenantsByCustomizationResult = awsXmlStruct(
  Schema.Struct({
    NextMarker: Schema.optionalKey(Schema.String),
    DistributionTenantList: Schema.optionalKey(
      awsXmlList(
        Schema.Array(DistributionTenantSummary),
        "DistributionTenantSummary",
      ),
    ),
  }),
);

export type ListDistributionsRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListDistributionsRequest = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListDistributionsResult = {
  readonly DistributionList?: DistributionList;
};

export const ListDistributionsResult = awsXmlStruct(
  Schema.Struct({ DistributionList: Schema.optionalKey(DistributionList) }),
);

export type ListDistributionsByAnycastIpListIdRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
  readonly AnycastIpListId: string;
};

export const ListDistributionsByAnycastIpListIdRequest = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.optionalKey(Schema.Finite),
  AnycastIpListId: Schema.String,
});

export type ListDistributionsByAnycastIpListIdResult = {
  readonly DistributionList?: DistributionList;
};

export const ListDistributionsByAnycastIpListIdResult = awsXmlStruct(
  Schema.Struct({ DistributionList: Schema.optionalKey(DistributionList) }),
);

export type ListDistributionsByCachePolicyIdRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
  readonly CachePolicyId: string;
};

export const ListDistributionsByCachePolicyIdRequest = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.optionalKey(Schema.Finite),
  CachePolicyId: Schema.String,
});

export type ListDistributionsByCachePolicyIdResult = {
  readonly DistributionIdList?: DistributionIdList;
};

export const ListDistributionsByCachePolicyIdResult = awsXmlStruct(
  Schema.Struct({ DistributionIdList: Schema.optionalKey(DistributionIdList) }),
);

export type ListDistributionsByConnectionFunctionRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
  readonly ConnectionFunctionIdentifier: string;
};

export const ListDistributionsByConnectionFunctionRequest = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.optionalKey(Schema.Finite),
  ConnectionFunctionIdentifier: Schema.String,
});

export type ListDistributionsByConnectionFunctionResult = {
  readonly DistributionList?: DistributionList;
};

export const ListDistributionsByConnectionFunctionResult = awsXmlStruct(
  Schema.Struct({ DistributionList: Schema.optionalKey(DistributionList) }),
);

export type ListDistributionsByConnectionModeRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
  readonly ConnectionMode: ConnectionMode;
};

export const ListDistributionsByConnectionModeRequest = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.optionalKey(Schema.Finite),
  ConnectionMode: ConnectionMode,
});

export type ListDistributionsByConnectionModeResult = {
  readonly DistributionList?: DistributionList;
};

export const ListDistributionsByConnectionModeResult = awsXmlStruct(
  Schema.Struct({ DistributionList: Schema.optionalKey(DistributionList) }),
);

export type ListDistributionsByKeyGroupRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
  readonly KeyGroupId: string;
};

export const ListDistributionsByKeyGroupRequest = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.optionalKey(Schema.Finite),
  KeyGroupId: Schema.String,
});

export type ListDistributionsByKeyGroupResult = {
  readonly DistributionIdList?: DistributionIdList;
};

export const ListDistributionsByKeyGroupResult = awsXmlStruct(
  Schema.Struct({ DistributionIdList: Schema.optionalKey(DistributionIdList) }),
);

export type ListDistributionsByOriginRequestPolicyIdRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
  readonly OriginRequestPolicyId: string;
};

export const ListDistributionsByOriginRequestPolicyIdRequest = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.optionalKey(Schema.Finite),
  OriginRequestPolicyId: Schema.String,
});

export type ListDistributionsByOriginRequestPolicyIdResult = {
  readonly DistributionIdList?: DistributionIdList;
};

export const ListDistributionsByOriginRequestPolicyIdResult = awsXmlStruct(
  Schema.Struct({ DistributionIdList: Schema.optionalKey(DistributionIdList) }),
);

export type ListDistributionsByOwnedResourceRequest = {
  readonly ResourceArn: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListDistributionsByOwnedResourceRequest = Schema.Struct({
  ResourceArn: Schema.String,
  Marker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.optionalKey(Schema.Finite),
});

export type ListDistributionsByOwnedResourceResult = {
  readonly DistributionList?: DistributionIdOwnerList;
};

export const ListDistributionsByOwnedResourceResult = awsXmlStruct(
  Schema.Struct({
    DistributionList: Schema.optionalKey(DistributionIdOwnerList),
  }),
);

export type ListDistributionsByRealtimeLogConfigRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
  readonly RealtimeLogConfigName?: string;
  readonly RealtimeLogConfigArn?: string;
};

export const ListDistributionsByRealtimeLogConfigRequest = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
    RealtimeLogConfigName: Schema.optionalKey(Schema.String),
    RealtimeLogConfigArn: Schema.optionalKey(Schema.String),
  }),
);

export type ListDistributionsByRealtimeLogConfigResult = {
  readonly DistributionList?: DistributionList;
};

export const ListDistributionsByRealtimeLogConfigResult = awsXmlStruct(
  Schema.Struct({ DistributionList: Schema.optionalKey(DistributionList) }),
);

export type ListDistributionsByResponseHeadersPolicyIdRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
  readonly ResponseHeadersPolicyId: string;
};

export const ListDistributionsByResponseHeadersPolicyIdRequest = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.optionalKey(Schema.Finite),
  ResponseHeadersPolicyId: Schema.String,
});

export type ListDistributionsByResponseHeadersPolicyIdResult = {
  readonly DistributionIdList?: DistributionIdList;
};

export const ListDistributionsByResponseHeadersPolicyIdResult = awsXmlStruct(
  Schema.Struct({ DistributionIdList: Schema.optionalKey(DistributionIdList) }),
);

export type ListDistributionsByTrustStoreRequest = {
  readonly TrustStoreIdentifier: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListDistributionsByTrustStoreRequest = Schema.Struct({
  TrustStoreIdentifier: Schema.String,
  Marker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.optionalKey(Schema.Finite),
});

export type ListDistributionsByTrustStoreResult = {
  readonly DistributionList?: DistributionList;
};

export const ListDistributionsByTrustStoreResult = awsXmlStruct(
  Schema.Struct({ DistributionList: Schema.optionalKey(DistributionList) }),
);

export type ListDistributionsByVpcOriginIdRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
  readonly VpcOriginId: string;
};

export const ListDistributionsByVpcOriginIdRequest = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.optionalKey(Schema.Finite),
  VpcOriginId: Schema.String,
});

export type ListDistributionsByVpcOriginIdResult = {
  readonly DistributionIdList?: DistributionIdList;
};

export const ListDistributionsByVpcOriginIdResult = awsXmlStruct(
  Schema.Struct({ DistributionIdList: Schema.optionalKey(DistributionIdList) }),
);

export type ListDistributionsByWebACLIdRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
  readonly WebACLId: string;
};

export const ListDistributionsByWebACLIdRequest = Schema.Struct({
  Marker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.optionalKey(Schema.Finite),
  WebACLId: Schema.String,
});

export type ListDistributionsByWebACLIdResult = {
  readonly DistributionList?: DistributionList;
};

export const ListDistributionsByWebACLIdResult = awsXmlStruct(
  Schema.Struct({ DistributionList: Schema.optionalKey(DistributionList) }),
);

export type ListDomainConflictsRequest = {
  readonly Domain: string;
  readonly DomainControlValidationResource: DistributionResourceId;
  readonly MaxItems?: number;
  readonly Marker?: string;
};

export const ListDomainConflictsRequest = awsXmlStruct(
  Schema.Struct({
    Domain: Schema.String,
    DomainControlValidationResource: DistributionResourceId,
    MaxItems: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type ListDomainConflictsResult = {
  readonly DomainConflicts?: globalThis.ReadonlyArray<DomainConflict>;
  readonly NextMarker?: string;
};

export const ListDomainConflictsResult = awsXmlStruct(
  Schema.Struct({
    DomainConflicts: Schema.optionalKey(
      awsXmlList(Schema.Array(DomainConflict), "DomainConflicts"),
    ),
    NextMarker: Schema.optionalKey(Schema.String),
  }),
);

export type ListFieldLevelEncryptionConfigsRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListFieldLevelEncryptionConfigsRequest = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListFieldLevelEncryptionConfigsResult = {
  readonly FieldLevelEncryptionList?: FieldLevelEncryptionList;
};

export const ListFieldLevelEncryptionConfigsResult = awsXmlStruct(
  Schema.Struct({
    FieldLevelEncryptionList: Schema.optionalKey(FieldLevelEncryptionList),
  }),
);

export type ListFieldLevelEncryptionProfilesRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListFieldLevelEncryptionProfilesRequest = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListFieldLevelEncryptionProfilesResult = {
  readonly FieldLevelEncryptionProfileList?: FieldLevelEncryptionProfileList;
};

export const ListFieldLevelEncryptionProfilesResult = awsXmlStruct(
  Schema.Struct({
    FieldLevelEncryptionProfileList: Schema.optionalKey(
      FieldLevelEncryptionProfileList,
    ),
  }),
);

export type ListFunctionsRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
  readonly Stage?: FunctionStage;
};

export const ListFunctionsRequest = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
    Stage: Schema.optionalKey(FunctionStage),
  }),
);

export type ListFunctionsResult = { readonly FunctionList?: FunctionList };

export const ListFunctionsResult = awsXmlStruct(
  Schema.Struct({ FunctionList: Schema.optionalKey(FunctionList) }),
);

export type ListInvalidationsRequest = {
  readonly DistributionId: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListInvalidationsRequest = Schema.Struct({
  DistributionId: Schema.String,
  Marker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.optionalKey(Schema.Finite),
});

export type ListInvalidationsResult = {
  readonly InvalidationList?: InvalidationList;
};

export const ListInvalidationsResult = awsXmlStruct(
  Schema.Struct({ InvalidationList: Schema.optionalKey(InvalidationList) }),
);

export type ListInvalidationsForDistributionTenantRequest = {
  readonly Id: string;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListInvalidationsForDistributionTenantRequest = Schema.Struct({
  Id: Schema.String,
  Marker: Schema.optionalKey(Schema.String),
  MaxItems: Schema.optionalKey(Schema.Finite),
});

export type ListInvalidationsForDistributionTenantResult = {
  readonly InvalidationList?: InvalidationList;
};

export const ListInvalidationsForDistributionTenantResult = awsXmlStruct(
  Schema.Struct({ InvalidationList: Schema.optionalKey(InvalidationList) }),
);

export type ListKeyGroupsRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListKeyGroupsRequest = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListKeyGroupsResult = { readonly KeyGroupList?: KeyGroupList };

export const ListKeyGroupsResult = awsXmlStruct(
  Schema.Struct({ KeyGroupList: Schema.optionalKey(KeyGroupList) }),
);

export type ListKeyValueStoresRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
  readonly Status?: string;
};

export const ListKeyValueStoresRequest = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
    Status: Schema.optionalKey(Schema.String),
  }),
);

export type ListKeyValueStoresResult = {
  readonly KeyValueStoreList?: KeyValueStoreList;
};

export const ListKeyValueStoresResult = awsXmlStruct(
  Schema.Struct({ KeyValueStoreList: Schema.optionalKey(KeyValueStoreList) }),
);

export type ListOriginAccessControlsRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListOriginAccessControlsRequest = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListOriginAccessControlsResult = {
  readonly OriginAccessControlList?: OriginAccessControlList;
};

export const ListOriginAccessControlsResult = awsXmlStruct(
  Schema.Struct({
    OriginAccessControlList: Schema.optionalKey(OriginAccessControlList),
  }),
);

export type ListOriginRequestPoliciesRequest = {
  readonly Type?: OriginRequestPolicyType;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListOriginRequestPoliciesRequest = awsXmlStruct(
  Schema.Struct({
    Type: Schema.optionalKey(OriginRequestPolicyType),
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListOriginRequestPoliciesResult = {
  readonly OriginRequestPolicyList?: OriginRequestPolicyList;
};

export const ListOriginRequestPoliciesResult = awsXmlStruct(
  Schema.Struct({
    OriginRequestPolicyList: Schema.optionalKey(OriginRequestPolicyList),
  }),
);

export type ListPublicKeysRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListPublicKeysRequest = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListPublicKeysResult = { readonly PublicKeyList?: PublicKeyList };

export const ListPublicKeysResult = awsXmlStruct(
  Schema.Struct({ PublicKeyList: Schema.optionalKey(PublicKeyList) }),
);

export type ListRealtimeLogConfigsRequest = {
  readonly MaxItems?: number;
  readonly Marker?: string;
};

export const ListRealtimeLogConfigsRequest = awsXmlStruct(
  Schema.Struct({
    MaxItems: Schema.optionalKey(Schema.Finite),
    Marker: Schema.optionalKey(Schema.String),
  }),
);

export type ListRealtimeLogConfigsResult = {
  readonly RealtimeLogConfigs?: RealtimeLogConfigs;
};

export const ListRealtimeLogConfigsResult = awsXmlStruct(
  Schema.Struct({ RealtimeLogConfigs: Schema.optionalKey(RealtimeLogConfigs) }),
);

export type ListResponseHeadersPoliciesRequest = {
  readonly Type?: ResponseHeadersPolicyType;
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListResponseHeadersPoliciesRequest = awsXmlStruct(
  Schema.Struct({
    Type: Schema.optionalKey(ResponseHeadersPolicyType),
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListResponseHeadersPoliciesResult = {
  readonly ResponseHeadersPolicyList?: ResponseHeadersPolicyList;
};

export const ListResponseHeadersPoliciesResult = awsXmlStruct(
  Schema.Struct({
    ResponseHeadersPolicyList: Schema.optionalKey(ResponseHeadersPolicyList),
  }),
);

export type ListStreamingDistributionsRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListStreamingDistributionsRequest = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListStreamingDistributionsResult = {
  readonly StreamingDistributionList?: StreamingDistributionList;
};

export const ListStreamingDistributionsResult = awsXmlStruct(
  Schema.Struct({
    StreamingDistributionList: Schema.optionalKey(StreamingDistributionList),
  }),
);

export type ListTagsForResourceRequest = { readonly Resource: string };

export const ListTagsForResourceRequest = Schema.Struct({
  Resource: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^arn:aws(-cn)?:cloudfront::[0-9]+:", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws(-cn)?:cloudfront::[0-9]+:",
    }),
  ),
});

export type ListTagsForResourceResult = { readonly Tags: Tags };

export const ListTagsForResourceResult = Schema.Struct({ Tags: Tags });

export type ListTrustStoresRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListTrustStoresRequest = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListTrustStoresResult = {
  readonly NextMarker?: string;
  readonly TrustStoreList?: globalThis.ReadonlyArray<TrustStoreSummary>;
};

export const ListTrustStoresResult = awsXmlStruct(
  Schema.Struct({
    NextMarker: Schema.optionalKey(Schema.String),
    TrustStoreList: Schema.optionalKey(
      awsXmlList(Schema.Array(TrustStoreSummary), "TrustStoreSummary"),
    ),
  }),
);

export type ListVpcOriginsRequest = {
  readonly Marker?: string;
  readonly MaxItems?: number;
};

export const ListVpcOriginsRequest = awsXmlStruct(
  Schema.Struct({
    Marker: Schema.optionalKey(Schema.String),
    MaxItems: Schema.optionalKey(Schema.Finite),
  }),
);

export type ListVpcOriginsResult = { readonly VpcOriginList?: VpcOriginList };

export const ListVpcOriginsResult = awsXmlStruct(
  Schema.Struct({ VpcOriginList: Schema.optionalKey(VpcOriginList) }),
);

export type PublishConnectionFunctionRequest = {
  readonly Id: string;
  readonly IfMatch: string;
};

export const PublishConnectionFunctionRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  IfMatch: Schema.String,
});

export type PublishConnectionFunctionResult = {
  readonly ConnectionFunctionSummary?: ConnectionFunctionSummary;
};

export const PublishConnectionFunctionResult = awsXmlStruct(
  Schema.Struct({
    ConnectionFunctionSummary: Schema.optionalKey(ConnectionFunctionSummary),
  }),
);

export type PublishFunctionRequest = {
  readonly Name: string;
  readonly IfMatch: string;
};

export const PublishFunctionRequest = Schema.Struct({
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
        new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
      }),
    ),
  IfMatch: Schema.String,
});

export type PublishFunctionResult = {
  readonly FunctionSummary?: FunctionSummary;
};

export const PublishFunctionResult = awsXmlStruct(
  Schema.Struct({ FunctionSummary: Schema.optionalKey(FunctionSummary) }),
);

export type PutResourcePolicyRequest = {
  readonly ResourceArn: string;
  readonly PolicyDocument: string;
};

export const PutResourcePolicyRequest = awsXmlStruct(
  Schema.Struct({ ResourceArn: Schema.String, PolicyDocument: Schema.String }),
);

export type PutResourcePolicyResult = { readonly ResourceArn?: string };

export const PutResourcePolicyResult = awsXmlStruct(
  Schema.Struct({ ResourceArn: Schema.optionalKey(Schema.String) }),
);

export type TagResourceRequest = {
  readonly Resource: string;
  readonly Tags: Tags;
};

export const TagResourceRequest = Schema.Struct({
  Resource: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^arn:aws(-cn)?:cloudfront::[0-9]+:", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws(-cn)?:cloudfront::[0-9]+:",
    }),
  ),
  Tags: Tags,
});

export type TestConnectionFunctionRequest = {
  readonly Id: string;
  readonly IfMatch: string;
  readonly Stage?: FunctionStage;
  readonly ConnectionObject: string;
};

export const TestConnectionFunctionRequest = awsXmlStruct(
  Schema.Struct({
    Id: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
    IfMatch: Schema.String,
    Stage: Schema.optionalKey(FunctionStage),
    ConnectionObject: Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(40960).annotate({
          expected: "a string with at most 40960 code points",
        }),
      ),
  }),
);

export type TestConnectionFunctionResult = {
  readonly ConnectionFunctionTestResult?: ConnectionFunctionTestResult;
};

export const TestConnectionFunctionResult = awsXmlStruct(
  Schema.Struct({
    ConnectionFunctionTestResult: Schema.optionalKey(
      ConnectionFunctionTestResult,
    ),
  }),
);

export type TestFunctionFailed = { readonly Message?: string };

export const TestFunctionFailed = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type TestFunctionRequest = {
  readonly Name: string;
  readonly IfMatch: string;
  readonly Stage?: FunctionStage;
  readonly EventObject: string;
};

export const TestFunctionRequest = awsXmlStruct(
  Schema.Struct({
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
          new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
        }),
      ),
    IfMatch: Schema.String,
    Stage: Schema.optionalKey(FunctionStage),
    EventObject: Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(40960).annotate({
          expected: "a string with at most 40960 code points",
        }),
      ),
  }),
);

export type TestFunctionResult = { readonly TestResult?: TestResult };

export const TestFunctionResult = awsXmlStruct(
  Schema.Struct({ TestResult: Schema.optionalKey(TestResult) }),
);

export type UntagResourceRequest = {
  readonly Resource: string;
  readonly TagKeys: TagKeys;
};

export const UntagResourceRequest = Schema.Struct({
  Resource: Schema.String.check(
    Schema.isPattern(
      new globalThis.RegExp("^arn:aws(-cn)?:cloudfront::[0-9]+:", "u"),
    ).annotate({
      expected:
        "a string matching the RegExp ^arn:aws(-cn)?:cloudfront::[0-9]+:",
    }),
  ),
  TagKeys: TagKeys,
});

export type UpdateAnycastIpListRequest = {
  readonly Id: string;
  readonly IpAddressType?: IpAddressType;
  readonly IpamCidrConfigs?: globalThis.ReadonlyArray<IpamCidrConfig>;
  readonly IfMatch: string;
};

export const UpdateAnycastIpListRequest = awsXmlStruct(
  Schema.Struct({
    Id: Schema.String,
    IpAddressType: Schema.optionalKey(IpAddressType),
    IpamCidrConfigs: Schema.optionalKey(
      awsXmlList(Schema.Array(IpamCidrConfig), "IpamCidrConfig"),
    ),
    IfMatch: Schema.String,
  }),
);

export type UpdateAnycastIpListResult = {
  readonly AnycastIpList?: AnycastIpList;
  readonly ETag?: string;
};

export const UpdateAnycastIpListResult = awsXmlStruct(
  Schema.Struct({
    AnycastIpList: Schema.optionalKey(AnycastIpList),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateCachePolicyRequest = {
  readonly CachePolicyConfig: CachePolicyConfig;
  readonly Id: string;
  readonly IfMatch?: string;
};

export const UpdateCachePolicyRequest = Schema.Struct({
  CachePolicyConfig: CachePolicyConfig,
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type UpdateCachePolicyResult = {
  readonly CachePolicy?: CachePolicy;
  readonly ETag?: string;
};

export const UpdateCachePolicyResult = awsXmlStruct(
  Schema.Struct({
    CachePolicy: Schema.optionalKey(CachePolicy),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateCloudFrontOriginAccessIdentityRequest = {
  readonly CloudFrontOriginAccessIdentityConfig: CloudFrontOriginAccessIdentityConfig;
  readonly Id: string;
  readonly IfMatch?: string;
};

export const UpdateCloudFrontOriginAccessIdentityRequest = Schema.Struct({
  CloudFrontOriginAccessIdentityConfig: CloudFrontOriginAccessIdentityConfig,
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type UpdateCloudFrontOriginAccessIdentityResult = {
  readonly CloudFrontOriginAccessIdentity?: CloudFrontOriginAccessIdentity;
  readonly ETag?: string;
};

export const UpdateCloudFrontOriginAccessIdentityResult = awsXmlStruct(
  Schema.Struct({
    CloudFrontOriginAccessIdentity: Schema.optionalKey(
      CloudFrontOriginAccessIdentity,
    ),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateConnectionFunctionRequest = {
  readonly Id: string;
  readonly IfMatch: string;
  readonly ConnectionFunctionConfig: FunctionConfig;
  readonly ConnectionFunctionCode: string;
};

export const UpdateConnectionFunctionRequest = awsXmlStruct(
  Schema.Struct({
    Id: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
    IfMatch: Schema.String,
    ConnectionFunctionConfig: FunctionConfig,
    ConnectionFunctionCode: Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(40960).annotate({
          expected: "a string with at most 40960 code points",
        }),
      ),
  }),
);

export type UpdateConnectionFunctionResult = {
  readonly ConnectionFunctionSummary?: ConnectionFunctionSummary;
  readonly ETag?: string;
};

export const UpdateConnectionFunctionResult = awsXmlStruct(
  Schema.Struct({
    ConnectionFunctionSummary: Schema.optionalKey(ConnectionFunctionSummary),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateConnectionGroupRequest = {
  readonly Id: string;
  readonly Ipv6Enabled?: boolean;
  readonly IfMatch: string;
  readonly AnycastIpListId?: string;
  readonly Enabled?: boolean;
};

export const UpdateConnectionGroupRequest = awsXmlStruct(
  Schema.Struct({
    Id: Schema.String,
    Ipv6Enabled: Schema.optionalKey(Schema.Boolean),
    IfMatch: Schema.String,
    AnycastIpListId: Schema.optionalKey(Schema.String),
    Enabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type UpdateConnectionGroupResult = {
  readonly ConnectionGroup?: ConnectionGroup;
  readonly ETag?: string;
};

export const UpdateConnectionGroupResult = awsXmlStruct(
  Schema.Struct({
    ConnectionGroup: Schema.optionalKey(ConnectionGroup),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateContinuousDeploymentPolicyRequest = {
  readonly ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfig;
  readonly Id: string;
  readonly IfMatch?: string;
};

export const UpdateContinuousDeploymentPolicyRequest = Schema.Struct({
  ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfig,
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type UpdateContinuousDeploymentPolicyResult = {
  readonly ContinuousDeploymentPolicy?: ContinuousDeploymentPolicy;
  readonly ETag?: string;
};

export const UpdateContinuousDeploymentPolicyResult = awsXmlStruct(
  Schema.Struct({
    ContinuousDeploymentPolicy: Schema.optionalKey(ContinuousDeploymentPolicy),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateDistributionRequest = {
  readonly DistributionConfig: DistributionConfig;
  readonly Id: string;
  readonly IfMatch?: string;
};

export const UpdateDistributionRequest = Schema.Struct({
  DistributionConfig: DistributionConfig,
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type UpdateDistributionResult = {
  readonly Distribution?: Distribution;
  readonly ETag?: string;
};

export const UpdateDistributionResult = awsXmlStruct(
  Schema.Struct({
    Distribution: Schema.optionalKey(Distribution),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateDistributionTenantRequest = {
  readonly Id: string;
  readonly DistributionId?: string;
  readonly Domains?: globalThis.ReadonlyArray<DomainItem>;
  readonly Customizations?: Customizations;
  readonly Parameters?: globalThis.ReadonlyArray<Parameter>;
  readonly ConnectionGroupId?: string;
  readonly IfMatch: string;
  readonly ManagedCertificateRequest?: ManagedCertificateRequest;
  readonly Enabled?: boolean;
};

export const UpdateDistributionTenantRequest = awsXmlStruct(
  Schema.Struct({
    Id: Schema.String,
    DistributionId: Schema.optionalKey(Schema.String),
    Domains: Schema.optionalKey(awsXmlList(Schema.Array(DomainItem), "member")),
    Customizations: Schema.optionalKey(Customizations),
    Parameters: Schema.optionalKey(
      awsXmlList(Schema.Array(Parameter), "member"),
    ),
    ConnectionGroupId: Schema.optionalKey(Schema.String),
    IfMatch: Schema.String,
    ManagedCertificateRequest: Schema.optionalKey(ManagedCertificateRequest),
    Enabled: Schema.optionalKey(Schema.Boolean),
  }),
);

export type UpdateDistributionTenantResult = {
  readonly DistributionTenant?: DistributionTenant;
  readonly ETag?: string;
};

export const UpdateDistributionTenantResult = awsXmlStruct(
  Schema.Struct({
    DistributionTenant: Schema.optionalKey(DistributionTenant),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateDistributionWithStagingConfigRequest = {
  readonly Id: string;
  readonly StagingDistributionId?: string;
  readonly IfMatch?: string;
};

export const UpdateDistributionWithStagingConfigRequest = Schema.Struct({
  Id: Schema.String,
  StagingDistributionId: Schema.optionalKey(Schema.String),
  IfMatch: Schema.optionalKey(Schema.String),
});

export type UpdateDistributionWithStagingConfigResult = {
  readonly Distribution?: Distribution;
  readonly ETag?: string;
};

export const UpdateDistributionWithStagingConfigResult = awsXmlStruct(
  Schema.Struct({
    Distribution: Schema.optionalKey(Distribution),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateDomainAssociationRequest = {
  readonly Domain: string;
  readonly TargetResource: DistributionResourceId;
  readonly IfMatch?: string;
};

export const UpdateDomainAssociationRequest = awsXmlStruct(
  Schema.Struct({
    Domain: Schema.String,
    TargetResource: DistributionResourceId,
    IfMatch: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateDomainAssociationResult = {
  readonly Domain?: string;
  readonly ResourceId?: string;
  readonly ETag?: string;
};

export const UpdateDomainAssociationResult = awsXmlStruct(
  Schema.Struct({
    Domain: Schema.optionalKey(Schema.String),
    ResourceId: Schema.optionalKey(Schema.String),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateFieldLevelEncryptionConfigRequest = {
  readonly FieldLevelEncryptionConfig: FieldLevelEncryptionConfig;
  readonly Id: string;
  readonly IfMatch?: string;
};

export const UpdateFieldLevelEncryptionConfigRequest = Schema.Struct({
  FieldLevelEncryptionConfig: FieldLevelEncryptionConfig,
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type UpdateFieldLevelEncryptionConfigResult = {
  readonly FieldLevelEncryption?: FieldLevelEncryption;
  readonly ETag?: string;
};

export const UpdateFieldLevelEncryptionConfigResult = awsXmlStruct(
  Schema.Struct({
    FieldLevelEncryption: Schema.optionalKey(FieldLevelEncryption),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateFieldLevelEncryptionProfileRequest = {
  readonly FieldLevelEncryptionProfileConfig: FieldLevelEncryptionProfileConfig;
  readonly Id: string;
  readonly IfMatch?: string;
};

export const UpdateFieldLevelEncryptionProfileRequest = Schema.Struct({
  FieldLevelEncryptionProfileConfig: FieldLevelEncryptionProfileConfig,
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type UpdateFieldLevelEncryptionProfileResult = {
  readonly FieldLevelEncryptionProfile?: FieldLevelEncryptionProfile;
  readonly ETag?: string;
};

export const UpdateFieldLevelEncryptionProfileResult = awsXmlStruct(
  Schema.Struct({
    FieldLevelEncryptionProfile: Schema.optionalKey(
      FieldLevelEncryptionProfile,
    ),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateFunctionRequest = {
  readonly Name: string;
  readonly IfMatch: string;
  readonly FunctionConfig: FunctionConfig;
  readonly FunctionCode: string;
};

export const UpdateFunctionRequest = awsXmlStruct(
  Schema.Struct({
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
          new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
        }),
      ),
    IfMatch: Schema.String,
    FunctionConfig: FunctionConfig,
    FunctionCode: Schema.String.annotate({ contentEncoding: "byte" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(40960).annotate({
          expected: "a string with at most 40960 code points",
        }),
      ),
  }),
);

export type UpdateFunctionResult = {
  readonly FunctionSummary?: FunctionSummary;
  readonly ETag?: string;
};

export const UpdateFunctionResult = awsXmlStruct(
  Schema.Struct({
    FunctionSummary: Schema.optionalKey(FunctionSummary),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateKeyGroupRequest = {
  readonly KeyGroupConfig: KeyGroupConfig;
  readonly Id: string;
  readonly IfMatch?: string;
};

export const UpdateKeyGroupRequest = Schema.Struct({
  KeyGroupConfig: KeyGroupConfig,
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type UpdateKeyGroupResult = {
  readonly KeyGroup?: KeyGroup;
  readonly ETag?: string;
};

export const UpdateKeyGroupResult = awsXmlStruct(
  Schema.Struct({
    KeyGroup: Schema.optionalKey(KeyGroup),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateKeyValueStoreRequest = {
  readonly Name: string;
  readonly Comment: string;
  readonly IfMatch: string;
};

export const UpdateKeyValueStoreRequest = awsXmlStruct(
  Schema.Struct({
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
          new globalThis.RegExp("^[a-zA-Z0-9-_]{1,64}$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-_]{1,64}$",
        }),
      ),
    Comment: Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
    IfMatch: Schema.String,
  }),
);

export type UpdateKeyValueStoreResult = {
  readonly KeyValueStore?: KeyValueStore;
  readonly ETag?: string;
};

export const UpdateKeyValueStoreResult = awsXmlStruct(
  Schema.Struct({
    KeyValueStore: Schema.optionalKey(KeyValueStore),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateOriginAccessControlRequest = {
  readonly OriginAccessControlConfig: OriginAccessControlConfig;
  readonly Id: string;
  readonly IfMatch?: string;
};

export const UpdateOriginAccessControlRequest = Schema.Struct({
  OriginAccessControlConfig: OriginAccessControlConfig,
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type UpdateOriginAccessControlResult = {
  readonly OriginAccessControl?: OriginAccessControl;
  readonly ETag?: string;
};

export const UpdateOriginAccessControlResult = awsXmlStruct(
  Schema.Struct({
    OriginAccessControl: Schema.optionalKey(OriginAccessControl),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateOriginRequestPolicyRequest = {
  readonly OriginRequestPolicyConfig: OriginRequestPolicyConfig;
  readonly Id: string;
  readonly IfMatch?: string;
};

export const UpdateOriginRequestPolicyRequest = Schema.Struct({
  OriginRequestPolicyConfig: OriginRequestPolicyConfig,
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type UpdateOriginRequestPolicyResult = {
  readonly OriginRequestPolicy?: OriginRequestPolicy;
  readonly ETag?: string;
};

export const UpdateOriginRequestPolicyResult = awsXmlStruct(
  Schema.Struct({
    OriginRequestPolicy: Schema.optionalKey(OriginRequestPolicy),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdatePublicKeyRequest = {
  readonly PublicKeyConfig: PublicKeyConfig;
  readonly Id: string;
  readonly IfMatch?: string;
};

export const UpdatePublicKeyRequest = Schema.Struct({
  PublicKeyConfig: PublicKeyConfig,
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type UpdatePublicKeyResult = {
  readonly PublicKey?: PublicKey;
  readonly ETag?: string;
};

export const UpdatePublicKeyResult = awsXmlStruct(
  Schema.Struct({
    PublicKey: Schema.optionalKey(PublicKey),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type CannotChangeImmutablePublicKeyFields = {
  readonly Message?: string;
};

export const CannotChangeImmutablePublicKeyFields = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type UpdateRealtimeLogConfigRequest = {
  readonly EndPoints?: globalThis.ReadonlyArray<EndPoint>;
  readonly Fields?: globalThis.ReadonlyArray<string>;
  readonly Name?: string;
  readonly ARN?: string;
  readonly SamplingRate?: number;
};

export const UpdateRealtimeLogConfigRequest = awsXmlStruct(
  Schema.Struct({
    EndPoints: Schema.optionalKey(awsXmlList(Schema.Array(EndPoint), "member")),
    Fields: Schema.optionalKey(
      awsXmlList(Schema.Array(Schema.String), "Field"),
    ),
    Name: Schema.optionalKey(Schema.String),
    ARN: Schema.optionalKey(Schema.String),
    SamplingRate: Schema.optionalKey(Schema.Finite),
  }),
);

export type UpdateRealtimeLogConfigResult = {
  readonly RealtimeLogConfig?: RealtimeLogConfig;
};

export const UpdateRealtimeLogConfigResult = awsXmlStruct(
  Schema.Struct({ RealtimeLogConfig: Schema.optionalKey(RealtimeLogConfig) }),
);

export type UpdateResponseHeadersPolicyRequest = {
  readonly ResponseHeadersPolicyConfig: ResponseHeadersPolicyConfig;
  readonly Id: string;
  readonly IfMatch?: string;
};

export const UpdateResponseHeadersPolicyRequest = Schema.Struct({
  ResponseHeadersPolicyConfig: ResponseHeadersPolicyConfig,
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type UpdateResponseHeadersPolicyResult = {
  readonly ResponseHeadersPolicy?: ResponseHeadersPolicy;
  readonly ETag?: string;
};

export const UpdateResponseHeadersPolicyResult = awsXmlStruct(
  Schema.Struct({
    ResponseHeadersPolicy: Schema.optionalKey(ResponseHeadersPolicy),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateStreamingDistributionRequest = {
  readonly StreamingDistributionConfig: StreamingDistributionConfig;
  readonly Id: string;
  readonly IfMatch?: string;
};

export const UpdateStreamingDistributionRequest = Schema.Struct({
  StreamingDistributionConfig: StreamingDistributionConfig,
  Id: Schema.String,
  IfMatch: Schema.optionalKey(Schema.String),
});

export type UpdateStreamingDistributionResult = {
  readonly StreamingDistribution?: StreamingDistribution;
  readonly ETag?: string;
};

export const UpdateStreamingDistributionResult = awsXmlStruct(
  Schema.Struct({
    StreamingDistribution: Schema.optionalKey(StreamingDistribution),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateTrustStoreRequest = {
  readonly Id: string;
  readonly CaCertificatesBundleSource?: CaCertificatesBundleSource;
  readonly UseClientCertificateOCSPEndpoint?: boolean;
  readonly IfMatch: string;
};

export const UpdateTrustStoreRequest = Schema.Struct({
  Id: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(64).annotate({
      expected: "a string with at most 64 code points",
    }),
  ),
  CaCertificatesBundleSource: Schema.optionalKey(CaCertificatesBundleSource),
  UseClientCertificateOCSPEndpoint: Schema.optionalKey(Schema.Boolean),
  IfMatch: Schema.String,
});

export type UpdateTrustStoreResult = {
  readonly TrustStore?: TrustStore;
  readonly ETag?: string;
};

export const UpdateTrustStoreResult = awsXmlStruct(
  Schema.Struct({
    TrustStore: Schema.optionalKey(TrustStore),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type UpdateVpcOriginRequest = {
  readonly VpcOriginEndpointConfig: VpcOriginEndpointConfig;
  readonly Id: string;
  readonly IfMatch: string;
};

export const UpdateVpcOriginRequest = Schema.Struct({
  VpcOriginEndpointConfig: VpcOriginEndpointConfig,
  Id: Schema.String,
  IfMatch: Schema.String,
});

export type UpdateVpcOriginResult = {
  readonly VpcOrigin?: VpcOrigin;
  readonly ETag?: string;
};

export const UpdateVpcOriginResult = awsXmlStruct(
  Schema.Struct({
    VpcOrigin: Schema.optionalKey(VpcOrigin),
    ETag: Schema.optionalKey(Schema.String),
  }),
);

export type CannotUpdateEntityWhileInUse = { readonly Message?: string };

export const CannotUpdateEntityWhileInUse = awsXmlStruct(
  Schema.Struct({ Message: Schema.optionalKey(Schema.String) }),
);

export type VerifyDnsConfigurationRequest = {
  readonly Domain?: string;
  readonly Identifier: string;
};

export const VerifyDnsConfigurationRequest = awsXmlStruct(
  Schema.Struct({
    Domain: Schema.optionalKey(Schema.String),
    Identifier: Schema.String,
  }),
);

export type VerifyDnsConfigurationResult = {
  readonly DnsConfigurationList?: globalThis.ReadonlyArray<DnsConfiguration>;
};

export const VerifyDnsConfigurationResult = awsXmlStruct(
  Schema.Struct({
    DnsConfigurationList: Schema.optionalKey(
      awsXmlList(Schema.Array(DnsConfiguration), "DnsConfiguration"),
    ),
  }),
);
