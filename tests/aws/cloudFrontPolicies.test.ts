import { assert, it } from "@effect/vitest";
import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Boolean as Bool, Effect, Struct } from "effect";
import { AWSCachePolicy } from "../../providers/aws/generated/resources/cloudfront/cachepolicy.js";
import { AWSOriginRequestPolicy } from "../../providers/aws/generated/resources/cloudfront/originrequestpolicy.js";
import { AWSResponseHeadersPolicy } from "../../providers/aws/generated/resources/cloudfront/responseheaderspolicy.js";
import { ResourceStackOperations } from "../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../src/core/state/stateStore.js";
import {
  advanceAwsFixtureClock,
  awsResourceTestLayer,
} from "../support/awsResourceTestLayer.js";

const sitePolicies = Effect.fnUntraced(function* (localized: boolean) {
  const { HeadersConfig, vary } = Bool.match(localized, {
    onTrue: () => ({
      HeadersConfig: {
        HeaderBehavior: "whitelist",
        Headers: ["Accept-Language"],
      },
      vary: "Accept-Language",
    }),
    onFalse: () => ({
      HeadersConfig: { HeaderBehavior: "none" },
      vary: "Accept-Encoding",
    }),
  });

  const selection = {
    HeadersConfig,
    CookiesConfig: { CookieBehavior: "none" },
    QueryStringsConfig: { QueryStringBehavior: "none" },
  };
  const cache = yield* AWSCachePolicy({
    logicalId: "Pages",
    props: {
      CachePolicyConfig: {
        Name: "pages",
        MinTTL: 0,
        DefaultTTL: 60,
        MaxTTL: 600,
        ParametersInCacheKeyAndForwardedToOrigin: Struct.assign(selection, {
          EnableAcceptEncodingGzip: true,
        }),
      },
    },
  });
  const origin = yield* AWSOriginRequestPolicy({
    logicalId: "Origin",
    props: {
      OriginRequestPolicyConfig: Struct.assign(selection, { Name: "origin" }),
    },
  });
  const headers = yield* AWSResponseHeadersPolicy({
    logicalId: "Viewer",
    props: {
      ResponseHeadersPolicyConfig: {
        Name: "viewer",
        CustomHeadersConfig: {
          Items: [
            {
              Header: "Vary",
              Value: vary,
              Override: true,
            },
          ],
        },
      },
    },
  });

  return () => ({ cache: cache.Id, origin: origin.Id, headers: headers.Id });
});

it.effect(
  "A site can stop varying by language and keep its CloudFront policy IDs",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const cloudFront = yield* makeCloudFrontClient;
      const name = "site-policies";
      const initial = yield* stacks.Stack(name, sitePolicies(true));
      const { outputs } = yield* stacks.apply(initial);
      const cache = cloudFront.getCachePolicy({ Id: outputs.cache });
      const origin = cloudFront.getOriginRequestPolicy({ Id: outputs.origin });
      const headers = cloudFront.getResponseHeadersPolicy({
        Id: outputs.headers,
      });

      assert.deepEqual(
        (yield* cache).CachePolicy?.CachePolicyConfig
          .ParametersInCacheKeyAndForwardedToOrigin?.HeadersConfig.Headers
          ?.Items,
        ["Accept-Language"],
      );

      const revised = yield* stacks.Stack(name, sitePolicies(false));
      const applied = yield* stacks.apply(revised);

      assert.deepEqual(applied.outputs, outputs);
      assert.strictEqual(
        (yield* cache).CachePolicy?.CachePolicyConfig
          .ParametersInCacheKeyAndForwardedToOrigin?.HeadersConfig
          .HeaderBehavior,
        "none",
      );
      assert.strictEqual(
        (yield* origin).OriginRequestPolicy?.OriginRequestPolicyConfig
          .HeadersConfig.HeaderBehavior,
        "none",
      );
      assert.strictEqual(
        (yield* headers).ResponseHeadersPolicy?.ResponseHeadersPolicyConfig
          .CustomHeadersConfig?.Items?.[0]?.Value,
        "Accept-Encoding",
      );

      yield* stacks.destroy(revised);

      assert.isTrue(
        AwsServiceError.hasCode("NoSuchCachePolicy")(yield* Effect.flip(cache)),
      );
      assert.isTrue(
        AwsServiceError.hasCode("NoSuchOriginRequestPolicy")(
          yield* Effect.flip(origin),
        ),
      );
      assert.isTrue(
        AwsServiceError.hasCode("NoSuchResponseHeadersPolicy")(
          yield* Effect.flip(headers),
        ),
      );
      assert.isEmpty(yield* state.readSavedStates(name));
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsResourceTestLayer),
    ),
);
