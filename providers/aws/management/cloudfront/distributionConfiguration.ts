import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import {
  Array as Arr,
  Data,
  Effect,
  Equal,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
} from "effect";
import type { AWSDistributionRequest } from "../../generated/resources/cloudfront/distribution.js";

type Configuration = AWSDistributionRequest["DistributionConfig"];
type Behavior = Configuration["DefaultCacheBehavior"];
type Origin = NonNullable<Configuration["Origins"]>[number];

const defined = Record.filter(Predicate.isNotUndefined);
const noItems = { Quantity: 0 };
const safeMethods = ["HEAD", "GET"] as const;
const withItems = <A>(Items: ReadonlyArray<A>) => ({
  Quantity: Items.length,
  Items,
});
const items = <A>(values: ReadonlyArray<A> | undefined) =>
  Option.map(Option.fromUndefinedOr(values), (entries) =>
    Option.match(Option.liftPredicate(entries, Arr.isReadonlyArrayNonEmpty), {
      onNone: () => noItems,
      onSome: withItems,
    }),
  ).pipe(Option.getOrUndefined);
const trusted = (values: ReadonlyArray<string> | undefined) =>
  Option.map(Option.fromUndefinedOr(values), (entries) => ({
    Items: entries,
    Quantity: entries.length,
    Enabled: Arr.isReadonlyArrayNonEmpty(entries),
  })).pipe(Option.getOrUndefined);

class InvalidDistributionConfiguration extends Data.TaggedError(
  "InvalidDistributionConfiguration",
)<{
  readonly message: string;
}> {}

/**
 * A distribution declaration supplies lists of methods, signers and function
 * associations. The API requires a count beside each of those lists. Cache
 * behaviors use the same representation as the default behavior and retain
 * their order because CloudFront selects the first matching path.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (DefaultCacheBehavior, CacheBehavior and AllowedMethods)
 */
const behavior = <A extends Behavior>(value: A, standard: boolean) => {
  const {
    AllowedMethods,
    CachedMethods,
    ForwardedValues,
    FunctionAssociations,
    LambdaFunctionAssociations,
    TrustedKeyGroups,
    TrustedSigners,
    ...rest
  } = value;
  const forward = Option.map(
    Option.fromUndefinedOr(ForwardedValues),
    (forwarded) => {
      const cookies = forwarded.Cookies ?? { Forward: "none" };

      return defined({
        QueryString: forwarded.QueryString,
        Cookies: defined({
          Forward: cookies.Forward,
          WhitelistedNames: items(cookies.WhitelistedNames),
        }),
        Headers: items(forwarded.Headers) ?? noItems,
        QueryStringCacheKeys: items(forwarded.QueryStringCacheKeys) ?? noItems,
      });
    },
  ).pipe(Option.getOrUndefined);
  const allowed = AllowedMethods ?? safeMethods;
  const methods = {
    Items: allowed,
    Quantity: allowed.length,
    CachedMethods: items(CachedMethods ?? safeMethods),
  };
  const legacyTtls = Option.liftPredicate(
    {
      MinTTL: rest.MinTTL ?? 0,
      DefaultTTL: rest.DefaultTTL ?? 86400,
      MaxTTL: rest.MaxTTL ?? 31536000,
    },
    () => standard && rest.CachePolicyId === undefined,
  ).pipe(Option.getOrUndefined);
  const smoothStreaming =
    rest.SmoothStreaming ??
    Option.liftPredicate(false, () => standard).pipe(Option.getOrUndefined);
  const trustedSigners =
    trusted(TrustedSigners) ??
    Option.liftPredicate({ Enabled: false, Quantity: 0 }, () => standard).pipe(
      Option.getOrUndefined,
    );

  return defined({
    ...legacyTtls,
    ...rest,
    AllowedMethods: methods,
    Compress: rest.Compress ?? false,
    SmoothStreaming: smoothStreaming,
    GrpcConfig: rest.GrpcConfig ?? { Enabled: false },
    FieldLevelEncryptionId: rest.FieldLevelEncryptionId ?? "",
    ForwardedValues: forward,
    FunctionAssociations: items(FunctionAssociations) ?? noItems,
    LambdaFunctionAssociations: items(LambdaFunctionAssociations) ?? noItems,
    TrustedKeyGroups: trusted(TrustedKeyGroups) ?? {
      Enabled: false,
      Quantity: 0,
    },
    TrustedSigners: trustedSigners,
  });
};

const customOrigin = ({
  OriginSSLProtocols,
  HTTPPort = 80,
  HTTPSPort = 443,
  ...configuration
}: NonNullable<Origin["CustomOriginConfig"]>) =>
  defined({
    ...configuration,
    HTTPPort,
    HTTPSPort,
    OriginSslProtocols: items(OriginSSLProtocols),
  });

const origin = ({
  OriginCustomHeaders,
  CustomOriginConfig,
  S3OriginConfig,
  ...configuration
}: Origin) =>
  defined({
    ...configuration,
    CustomHeaders: items(OriginCustomHeaders) ?? noItems,
    OriginPath: configuration.OriginPath ?? "",
    ConnectionAttempts: configuration.ConnectionAttempts ?? 3,
    ConnectionTimeout: configuration.ConnectionTimeout ?? 10,
    OriginShield: configuration.OriginShield ?? { Enabled: false },
    OriginAccessControlId: configuration.OriginAccessControlId ?? "",
    CustomOriginConfig: Option.map(
      Option.fromUndefinedOr(CustomOriginConfig),
      customOrigin,
    ).pipe(Option.getOrUndefined),
    S3OriginConfig: Option.map(
      Option.fromUndefinedOr(S3OriginConfig),
      (origin) => ({
        ...origin,
        OriginAccessIdentity: origin.OriginAccessIdentity ?? "",
      }),
    ).pipe(Option.getOrUndefined),
  });

const legacyOrigins = (config: Configuration): ReadonlyArray<Origin> =>
  Arr.getSomes([
    Option.map(
      Option.fromUndefinedOr(config.CustomOrigin),
      ({ DNSName, ...custom }) => ({
        Id: config.DefaultCacheBehavior.TargetOriginId,
        DomainName: DNSName,
        CustomOriginConfig: custom,
      }),
    ),
    Option.map(
      Option.fromUndefinedOr(config.S3Origin),
      ({ DNSName, ...s3 }) => ({
        Id: config.DefaultCacheBehavior.TargetOriginId,
        DomainName: DNSName,
        S3OriginConfig: s3,
      }),
    ),
  ]);

/**
 * The caller reference remains fixed for the life of the distribution. Copy
 * the saved reference on update. A replacement receives a new reference.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (DistributionConfig.CallerReference and UpdateDistribution)
 */
export const distributionConfiguration = Effect.fn(
  "CloudFront.distributionConfiguration",
)(function* (config: Configuration, CallerReference: string) {
  const {
    Aliases,
    CNAMEs,
    Comment,
    Origins,
    CustomOrigin,
    S3Origin,
    CacheBehaviors,
    CustomErrorResponses,
    DefaultCacheBehavior,
    IPV6Enabled,
    Logging,
    ViewerCertificate,
    Restrictions,
    ...rest
  } = config;

  yield* Effect.fail(
    new InvalidDistributionConfiguration({
      message:
        "Choose Aliases or CNAMEs and use either Origins or one legacy origin.",
    }),
  ).pipe(
    Effect.when(
      Effect.succeed(
        (Aliases !== undefined && CNAMEs !== undefined) ||
          (CustomOrigin !== undefined && S3Origin !== undefined) ||
          (Origins !== undefined &&
            (CustomOrigin !== undefined || S3Origin !== undefined)),
      ),
    ),
  );

  const logging = Option.map(Option.fromUndefinedOr(Logging), (value) => ({
    Enabled: true,
    Bucket: value.Bucket ?? "",
    Prefix: value.Prefix ?? "",
    IncludeCookies: value.IncludeCookies ?? false,
  })).pipe(Option.getOrUndefined);
  const certificate = Option.map(
    Option.fromUndefinedOr(ViewerCertificate),
    ({
      AcmCertificateArn,
      IamCertificateId,
      SslSupportMethod,
      ...certificate
    }) =>
      defined({
        ...certificate,
        ACMCertificateArn: AcmCertificateArn,
        IAMCertificateId: IamCertificateId,
        SSLSupportMethod: SslSupportMethod,
      }),
  ).pipe(Option.getOrUndefined);
  const restrictions = Option.map(
    Option.fromUndefinedOr(Restrictions?.GeoRestriction),
    ({ Locations, RestrictionType }) => ({
      GeoRestriction: {
        Items: Locations ?? [],
        Quantity: Locations?.length ?? 0,
        RestrictionType,
      },
    }),
  ).pipe(Option.getOrUndefined);
  const standard = rest.ConnectionMode !== "tenant-only";
  const secondaryBehaviors = Option.map(
    Option.fromUndefinedOr(CacheBehaviors),
    Arr.map((entry) => behavior(entry, standard)),
  ).pipe(Option.getOrUndefined);
  const standardPriceClass =
    rest.PriceClass ??
    Option.liftPredicate("PriceClass_All", () => standard).pipe(
      Option.getOrUndefined,
    );

  return yield* Schema.decodeUnknownEffect(CloudFront.DistributionConfig)(
    defined({
      ...rest,
      CallerReference,
      Comment: Comment ?? "",
      Aliases: items(Aliases ?? CNAMEs),
      Origins: withItems(Arr.map(Origins ?? legacyOrigins(config), origin)),
      CacheBehaviors: items(secondaryBehaviors),
      CustomErrorResponses: items(CustomErrorResponses),
      DefaultCacheBehavior: behavior(DefaultCacheBehavior, standard),
      IsIPV6Enabled: IPV6Enabled,
      Logging: logging,
      ViewerCertificate: certificate,
      Restrictions: restrictions,
      PriceClass: standardPriceClass,
    }),
  );
});

const isObject = Schema.is(Schema.JsonObject);
const isArray = Schema.is(Schema.Array(Schema.Json));

/**
 * CloudFront returns default values for omitted fields such as origin
 * timeouts and viewer settings. Require each declared value in the provider
 * observation and keep the length and order of declared lists.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (DistributionConfig and GetDistributionConfig)
 */
export const distributionConfigurationMatches = (
  expected: Schema.Json,
  actual: Schema.Json,
): boolean =>
  Match.value(expected).pipe(
    Match.when(
      isArray,
      (wanted) =>
        isArray(actual) &&
        wanted.length === actual.length &&
        Arr.every(wanted, (entry, index) =>
          distributionConfigurationMatches(entry, actual[index]),
        ),
    ),
    Match.when(
      isObject,
      (wanted) =>
        isObject(actual) &&
        isObject(wanted) &&
        Record.every<string, Schema.Json>(wanted, (entry, key) =>
          Record.get<string, Schema.Json>(actual, key).pipe(
            Option.exists((value) =>
              distributionConfigurationMatches(entry, value),
            ),
          ),
        ),
    ),
    Match.orElse((wanted) => Equal.equals(wanted, actual)),
  );
