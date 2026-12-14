import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Order,
  Schema,
  Struct,
} from "effect";
import {
  type ResourceCommand,
  ResourceCommandUnsupported,
} from "nomoss/core/resource/lifecycle";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSCachePolicyRequestSchema } from "../../generated/resources/cloudfront/cachepolicy.js";
import {
  type AWSOriginRequestPolicyRequest,
  AWSOriginRequestPolicyRequestSchema,
} from "../../generated/resources/cloudfront/originrequestpolicy.js";
import {
  type AWSResponseHeadersPolicyRequest,
  AWSResponseHeadersPolicyRequestSchema,
} from "../../generated/resources/cloudfront/responseheaderspolicy.js";

const identity = Schema.Struct({
  Id: CloudFront.GetCachePolicyRequest.fields.Id.check(
    Schema.isNonEmpty(),
  ).pipe(Schema.brand("CloudFrontCachePolicyId")),
});
const revision = Schema.NonEmptyString.pipe(
  Schema.brand("CloudFrontPolicyETag"),
);
const observation = identity.pipe(
  Schema.fieldsAssign({
    LastModifiedTime: CloudFront.CachePolicy.fields.LastModifiedTime,
    ETag: Schema.optionalKey(revision),
    Config: Schema.optionalKey(Schema.JsonObject),
  }),
);

const decodeObservation = Schema.decodeUnknownEffect(observation);
const decodeRevision = Schema.decodeUnknownEffect(revision);
type PolicyRevision = Required<CloudFront.DeleteCachePolicyRequest>;

type ViewerRequestSelection = Pick<
  AWSOriginRequestPolicyRequest["OriginRequestPolicyConfig"],
  "HeadersConfig" | "CookiesConfig" | "QueryStringsConfig"
>;

const count = <Item>(values: ReadonlyArray<Item> | undefined) =>
  Option.fromUndefinedOr(values).pipe(
    Option.filter(Arr.isReadonlyArrayNonEmpty),
    Option.match({
      onNone: () => ({ Quantity: 0 }),
      onSome: (Items) => ({ Quantity: Items.length, Items }),
    }),
  );

/**
 * The requestSelection function converts the lists on a policy declaration
 * to the quantities CloudFront checks on each write. A zero quantity clears
 * a list when an update no longer forwards those values.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (Headers, CookieNames and QueryStringNames)
 */
const requestSelection = (selection: ViewerRequestSelection) => ({
  HeadersConfig: Struct.assign(selection.HeadersConfig, {
    Headers: count(selection.HeadersConfig.Headers),
  }),
  CookiesConfig: Struct.assign(selection.CookiesConfig, {
    Cookies: count(selection.CookiesConfig.Cookies),
  }),
  QueryStringsConfig: Struct.assign(selection.QueryStringsConfig, {
    QueryStrings: count(selection.QueryStringsConfig.QueryStrings),
  }),
});

type RequestSelection =
  | Pick<
      CloudFront.OriginRequestPolicyConfig,
      "HeadersConfig" | "CookiesConfig" | "QueryStringsConfig"
    >
  | CloudFront.ParametersInCacheKeyAndForwardedToOrigin;

const sorted = (items: readonly string[] | undefined) =>
  Arr.sort(items ?? [], Order.String);

const selected = (selection: RequestSelection) => ({
  HeadersConfig: Struct.assign(selection.HeadersConfig, {
    Headers: sorted(selection.HeadersConfig.Headers?.Items),
  }),
  CookiesConfig: Struct.assign(selection.CookiesConfig, {
    Cookies: sorted(selection.CookiesConfig.Cookies?.Items),
  }),
  QueryStringsConfig: Struct.assign(selection.QueryStringsConfig, {
    QueryStrings: sorted(selection.QueryStringsConfig.QueryStrings?.Items),
  }),
});

const normalizeOriginRequest = (config: CloudFront.OriginRequestPolicyConfig) =>
  Struct.assign(
    config,
    Struct.assign(selected(config), { Comment: config.Comment ?? "" }),
  );

const normalizeCacheKey = (
  selection: CloudFront.ParametersInCacheKeyAndForwardedToOrigin,
) =>
  Struct.assign(
    selection,
    Struct.assign(selected(selection), {
      EnableAcceptEncodingBrotli: selection.EnableAcceptEncodingBrotli ?? false,
    }),
  );

const normalizeCache = (config: CloudFront.CachePolicyConfig) =>
  Struct.assign(config, {
    Comment: config.Comment ?? "",
    ParametersInCacheKeyAndForwardedToOrigin: Option.map(
      Option.fromUndefinedOr(config.ParametersInCacheKeyAndForwardedToOrigin),
      normalizeCacheKey,
    ).pipe(Option.getOrUndefined),
  });

const countItems = <Item>(
  value: { readonly Items?: readonly Item[] | undefined } | undefined,
) =>
  Option.fromUndefinedOr(value).pipe(
    Option.map(({ Items }) => count(Items)),
    Option.getOrUndefined,
  );

type ResponseHeadersConfig =
  | AWSResponseHeadersPolicyRequest["ResponseHeadersPolicyConfig"]
  | CloudFront.ResponseHeadersPolicyConfig;
const countCors = (value: ResponseHeadersConfig["CorsConfig"]) =>
  Option.fromUndefinedOr(value).pipe(
    Option.map((cors) =>
      Struct.evolve(cors, {
        AccessControlAllowHeaders: countItems,
        AccessControlAllowMethods: countItems,
        AccessControlAllowOrigins: countItems,
        AccessControlExposeHeaders: countItems,
      }),
    ),
    Option.getOrUndefined,
  );

/**
 * The responseHeaders function adds the item counts CloudFront requires for
 * CORS and custom headers. It leaves the registry's other settings in place
 * so the SDK can validate them as part of the complete configuration.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (ResponseHeadersPolicyConfig)
 * @see ../../../../refs/effect/packages/effect/src/Struct.ts (evolve)
 */
const responseHeaders = (config: ResponseHeadersConfig) =>
  Struct.assign(
    Struct.evolve(config, {
      CorsConfig: countCors,
      CustomHeadersConfig: countItems,
      RemoveHeadersConfig: countItems,
    }),
    { Comment: config.Comment ?? "" },
  );

/**
 * The CloudFrontCachePolicies service keeps an attached policy at the same
 * ID when its configuration changes. A write uses the revision CloudFront
 * returned with the current configuration. If another writer changes that
 * policy first, CloudFront rejects the stale revision.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (UpdateCachePolicy and UpdateOriginRequestPolicy)
 */
export class CloudFrontCachePolicies extends Context.Service<CloudFrontCachePolicies>()(
  "@nomoss/aws-provider/management/cloudfront/cachePolicies/CloudFrontCachePolicies",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const model = yield* ResourceModel;
      const resourceLifecycle = yield* ResourceLifecycle;

      const cacheResult = ({
        CachePolicy,
        ETag,
      }: CloudFront.GetCachePolicyResult) =>
        Effect.fromNullishOr(CachePolicy).pipe(
          Effect.flatMap(({ Id, LastModifiedTime, CachePolicyConfig }) =>
            decodeObservation({
              Id,
              LastModifiedTime,
              ETag,
              Config: normalizeCache(CachePolicyConfig),
            }),
          ),
        );

      const originResult = ({
        OriginRequestPolicy,
        ETag,
      }: CloudFront.GetOriginRequestPolicyResult) =>
        Effect.fromNullishOr(OriginRequestPolicy).pipe(
          Effect.flatMap(
            ({ Id, LastModifiedTime, OriginRequestPolicyConfig }) =>
              decodeObservation({
                Id,
                LastModifiedTime,
                ETag,
                Config: normalizeOriginRequest(OriginRequestPolicyConfig),
              }),
          ),
        );

      const headersResult = ({
        ResponseHeadersPolicy,
        ETag,
      }: CloudFront.GetResponseHeadersPolicyResult) =>
        Effect.fromNullishOr(ResponseHeadersPolicy).pipe(
          Effect.flatMap(
            ({ Id, LastModifiedTime, ResponseHeadersPolicyConfig }) =>
              decodeObservation({
                Id,
                LastModifiedTime,
                ETag,
                Config: responseHeaders(ResponseHeadersPolicyConfig),
              }),
          ),
        );

      const cache = {
        absent: AwsServiceError.hasCode("NoSuchCachePolicy"),
        read: (key: typeof identity.Type) =>
          cloudFront.getCachePolicy(key).pipe(Effect.flatMap(cacheResult)),
        remove: cloudFront.deleteCachePolicy,
        prepare: Effect.fn("CloudFrontCachePolicies.cache")(function* (
          node: ResourceNode,
        ) {
          const { CachePolicyConfig: config } = yield* model.decodeProps(
            node,
            AWSCachePolicyRequestSchema,
          );
          const selection = config.ParametersInCacheKeyAndForwardedToOrigin;

          const CachePolicyConfig = yield* Schema.decodeUnknownEffect(
            CloudFront.CachePolicyConfig,
          )(
            Struct.assign(config, {
              ParametersInCacheKeyAndForwardedToOrigin: Struct.assign(
                selection,
                requestSelection(selection),
              ),
            }),
          );

          return {
            config: normalizeCache(CachePolicyConfig),
            create: cloudFront
              .createCachePolicy({ CachePolicyConfig })
              .pipe(Effect.flatMap(cacheResult)),
            update: (key: PolicyRevision) =>
              cloudFront.updateCachePolicy(
                Struct.assign(key, { CachePolicyConfig }),
              ),
          };
        }),
      };

      const origin = {
        absent: AwsServiceError.hasCode("NoSuchOriginRequestPolicy"),
        read: (key: typeof identity.Type) =>
          cloudFront
            .getOriginRequestPolicy(key)
            .pipe(Effect.flatMap(originResult)),
        remove: cloudFront.deleteOriginRequestPolicy,
        prepare: Effect.fn("CloudFrontCachePolicies.origin")(function* (
          node: ResourceNode,
        ) {
          const { OriginRequestPolicyConfig: config } =
            yield* model.decodeProps(node, AWSOriginRequestPolicyRequestSchema);
          const OriginRequestPolicyConfig = yield* Schema.decodeUnknownEffect(
            CloudFront.OriginRequestPolicyConfig,
          )(Struct.assign(config, requestSelection(config)));

          return {
            config: normalizeOriginRequest(OriginRequestPolicyConfig),
            create: cloudFront
              .createOriginRequestPolicy({ OriginRequestPolicyConfig })
              .pipe(Effect.flatMap(originResult)),
            update: (key: PolicyRevision) =>
              cloudFront.updateOriginRequestPolicy(
                Struct.assign(key, { OriginRequestPolicyConfig }),
              ),
          };
        }),
      };

      const headers = {
        absent: AwsServiceError.hasCode("NoSuchResponseHeadersPolicy"),
        read: (key: typeof identity.Type) =>
          cloudFront
            .getResponseHeadersPolicy(key)
            .pipe(Effect.flatMap(headersResult)),
        remove: cloudFront.deleteResponseHeadersPolicy,
        prepare: Effect.fn("CloudFrontCachePolicies.headers")(function* (
          node: ResourceNode,
        ) {
          const { ResponseHeadersPolicyConfig: config } =
            yield* model.decodeProps(
              node,
              AWSResponseHeadersPolicyRequestSchema,
            );
          const ResponseHeadersPolicyConfig = yield* Schema.decodeUnknownEffect(
            CloudFront.ResponseHeadersPolicyConfig,
          )(responseHeaders(config));

          return {
            config: ResponseHeadersPolicyConfig,
            create: cloudFront
              .createResponseHeadersPolicy({ ResponseHeadersPolicyConfig })
              .pipe(Effect.flatMap(headersResult)),
            update: (key: PolicyRevision) =>
              cloudFront.updateResponseHeadersPolicy(
                Struct.assign(key, { ResponseHeadersPolicyConfig }),
              ),
          };
        }),
      };

      type Policy = typeof cache | typeof origin | typeof headers;
      type Desired = Effect.Success<ReturnType<Policy["prepare"]>>;

      const matches = (desired: Desired, observed: typeof observation.Type) =>
        Equal.equals(desired.config, observed.Config);

      const manage = (policy: Policy) => {
        const lifecycle = resourceLifecycle.forResource(
          {
            identity,
            lookup: (key) =>
              policy.read(key).pipe(
                Effect.asSome,
                Effect.catchIf(policy.absent, () => Effect.succeedNone),
              ),
            ownership: {
              matches: (saved, observed) => saved.Id === observed.Id,
              onMismatch: ({ Id }) =>
                new ResourceIdentityMismatch({
                  property: "Id",
                  expected: Id,
                  actual: null,
                }),
            },
            projectOutputs: Struct.pick(["Id", "LastModifiedTime"]),
          },
          "2 minutes",
        );

        return lifecycle.direct<Desired>({
          checkpoint: observation,
          prepare: policy.prepare,
          create: (desired) => desired.create,
          update: (desired, observed) =>
            decodeRevision(observed.ETag).pipe(
              Effect.flatMap((IfMatch) =>
                desired.update({ Id: observed.Id, IfMatch }),
              ),
              Effect.when(Effect.succeed(!matches(desired, observed))),
            ),
          matches,
          destroy: (key, observed) =>
            decodeRevision(observed.ETag).pipe(
              Effect.flatMap((IfMatch) =>
                policy.remove(Struct.assign(key, { IfMatch })),
              ),
              Effect.catchIf(policy.absent, () => Effect.void),
            ),
        });
      };

      const policies = {
        cachepolicy: manage(cache),
        originrequestpolicy: manage(origin),
        responseheaderspolicy: manage(headers),
      };

      const execute = Effect.fn("CloudFrontCachePolicies.execute")(
        (command: ResourceCommand) => {
          const resource = Match.value(command).pipe(
            Match.tag("Apply", ({ decision }) => decision.node.schema.resource),
            Match.orElse(({ node }) => node.schema.resource),
          );

          return Match.value(resource).pipe(
            Match.when("originrequestpolicy", () =>
              policies.originrequestpolicy.execute(command),
            ),
            Match.when("cachepolicy", () =>
              policies.cachepolicy.execute(command),
            ),
            Match.when("responseheaderspolicy", () =>
              policies.responseheaderspolicy.execute(command),
            ),
            Match.orElse(() =>
              Effect.fail(new ResourceCommandUnsupported({ command })),
            ),
          );
        },
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudFrontCachePolicies,
    CloudFrontCachePolicies.make,
  );
}
