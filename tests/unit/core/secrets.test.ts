import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { readSecretString } from "@nomoss/aws-provider";
import { providers } from "@nomoss/stripe-provider";
import { makeProductsClient } from "@nomoss/stripe-sdk/products";
import { ConfigProvider, Effect, Layer } from "effect";
import {
  macOSKeychainLayer,
  readKeychainSecret,
  secretConfigLayer,
} from "nomoss/core";
import {
  AwsResponseFixture,
  awsServiceTestLayer,
} from "../../support/awsResourceTestLayer.js";
import { keychainFixture } from "../../support/keychainFixture.js";
import { makeStripeBillingHttpClient } from "../../support/stripeBillingHttpFixture.js";

const billing = (acceptedKey: string) =>
  Layer.unwrap(
    makeStripeBillingHttpClient(
      "https://example.test/webhook",
      "checkout.session.completed",
      acceptedKey,
    ).pipe(Effect.map((httpClient) => providers({ httpClient }))),
  );

const createProduct = Effect.fnUntraced(function* () {
  const client = yield* makeProductsClient;
  return yield* client.PostProducts({ name: "Reports" });
});

it.effect(
  "Stripe requires access to the Nomoss keychain even when the login keychain or shell has a working key",
  () =>
    Effect.gen(function* () {
      const items = {
        "login/billing/absent": "synthetic-key\n",
        "login/billing/stripe": "stale-key\n",
        "nomoss/billing/stripe": "synthetic-key\n",
      };
      const localBilling = (
        account: string,
        shellKey: string,
        grantAccess = true,
      ) =>
        billing("synthetic-key").pipe(
          Layer.provide(
            secretConfigLayer({
              STRIPE_API_KEY: readKeychainSecret({
                service: "billing",
                account,
              }),
            }),
          ),
          Layer.provide(macOSKeychainLayer),
          Layer.provide([
            Layer.unwrap(keychainFixture(items, grantAccess)),
            ConfigProvider.layer(
              ConfigProvider.fromUnknown({ STRIPE_API_KEY: shellKey }),
            ),
          ]),
        );

      const denied = yield* createProduct().pipe(
        Effect.provide(localBilling("stripe", "synthetic-key", false)),
        Effect.flip,
      );
      assert.equal(denied._tag, "KeychainUnavailable");

      const missing = yield* createProduct().pipe(
        Effect.provide(localBilling("absent", "synthetic-key")),
        Effect.flip,
      );
      assert.equal(missing._tag, "KeychainSecretUnavailable");

      const product = yield* createProduct().pipe(
        Effect.provide(localBilling("stripe", "stale-key")),
      );
      assert.equal(product.name, "Reports");
    }).pipe(Effect.provide(NodeServices.layer)),
);

it.effect(
  "a new deployment authenticates with the rotated Secrets Manager value",
  () =>
    Effect.gen(function* () {
      const store = yield* AwsResponseFixture;
      const arn =
        "arn:aws:secretsmanager:us-east-1:111122223333:secret:billing-AbCdEf";
      const credentials = secretConfigLayer({
        STRIPE_API_KEY: readSecretString(arn),
      });
      const deployment = (acceptedKey: string) =>
        billing(acceptedKey).pipe(Layer.provide(credentials));

      const missing = yield* createProduct().pipe(
        Effect.provide(deployment("first-key")),
        Effect.flip,
      );
      assert.equal(missing._tag, "SecretStringUnavailable");

      yield* store.putSecret(arn, "first-key");
      yield* createProduct().pipe(Effect.provide(deployment("first-key")));

      yield* store.putSecret(arn, "replacement-key");
      yield* createProduct().pipe(
        Effect.provide(deployment("first-key")),
        Effect.flip,
      );
      const product = yield* createProduct().pipe(
        Effect.provide(deployment("replacement-key")),
      );
      assert.equal(product.name, "Reports");
    }).pipe(Effect.provide(awsServiceTestLayer)),
);
