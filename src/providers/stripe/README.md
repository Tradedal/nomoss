# @nomoss/stripe-provider

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

The Stripe provider deploys products, prices and billing portal configurations from a TypeScript stack. To read an existing catalog directly, use the [Stripe SDK](https://www.npmjs.com/package/@nomoss/stripe-sdk).

A membership costs $10 a month or $100 a year. To let subscribers switch plans, the portal needs both price IDs. The portal declaration refers to both price resources. Nomoss supplies their IDs once Stripe creates the prices.

<a id="first-project"></a>

## Define a Stripe billing stack in TypeScript

Start in an empty directory with Node.js 24 or later. Install the provider and the compatible version of Nomoss together. The program uses Effect to run the declaration and Node services to read local state.

```sh
npm init -y
npm install nomoss@0.0.13 @nomoss/stripe-provider@0.0.13 effect@4.2.1 @effect/platform-node@4.2.1
```

Save the following program as `stack.mts`. Stripe expects amounts in US cents, so `1000` is the monthly price and `10000` is the annual price.

```ts
import { NodeServices } from "@effect/platform-node";
import { providers, StripeResources } from "@nomoss/stripe-provider";
import { Effect, Layer } from "effect";
import { stackCommandRuntimeLayer } from "nomoss/cli";
import { localState, ResourceStackOperations } from "nomoss/core";

const resources = Effect.gen(function* () {
  const stripe = yield* StripeResources;
  const membership = yield* stripe.Product({
    logicalId: "Membership",
    props: { name: "Nomoss example membership" },
  });

  const monthly = yield* stripe.Price({
    logicalId: "Monthly",
    props: {
      product: membership,
      currency: "usd",
      unit_amount: 1000,
      recurring: { interval: "month" },
    },
  });
  const annual = yield* stripe.Price({
    logicalId: "Annual",
    props: {
      product: membership,
      currency: "usd",
      unit_amount: 10000,
      recurring: { interval: "year" },
    },
  });

  const portal = yield* stripe.BillingPortalConfiguration({
    logicalId: "MembershipPortal",
    props: {
      business_profile: { headline: "Manage your membership" },
      features: {
        subscription_update: {
          enabled: true,
          default_allowed_updates: ["price"],
          proration_behavior: "none",
          products: [{ product: membership, prices: [monthly, annual] }],
        },
      },
    },
  });

  return () => ({
    monthlyPriceId: monthly.PriceId,
    annualPriceId: annual.PriceId,
    portalId: portal.BillingPortalConfigurationId,
  });
});

const program = Effect.gen(function* () {
  const stacks = yield* ResourceStackOperations;
  const stack = yield* stacks.Stack("stripe-billing", resources);
  yield* stacks.renderDiff(stack, true);
});

const runtime = stackCommandRuntimeLayer.pipe(
  Layer.provideMerge(providers()),
  Layer.provide(localState()),
  Layer.provideMerge(NodeServices.layer),
);

await Effect.runPromise(program.pipe(Effect.provide(runtime)));
```

## Adopt existing billing resources

Import `adoptStripeResource` from `@nomoss/stripe-provider`. Call it inside the declaration with an existing Product, Price, billing portal configuration or webhook ID. For example, after declaring `membership`, use `yield* adoptStripeResource(membership, productId)`. The monthly price still refers to `membership`.

Review the first diff for an adoption action on each existing object. On apply the provider reads Stripe using the selected account and mode. Nomoss checks the returned ID and records ownership. Keep the same selection on later deployments. Reconciliation uses the same reader to refresh the saved identity.

Stripe supplies a webhook signing secret only when it creates the webhook. An adopted webhook continues using the secret held by its receiver.

## Review the Stripe deployment plan

Run the program with a placeholder key to review the plan before you connect to your sandbox. The provider reads `STRIPE_API_KEY` at startup, but `renderDiff` only reads your declaration and local state.

```sh
STRIPE_API_KEY=sk_test_preview node stack.mts
```

In a new project the plan should list four resources to create. Look at the product field on either price. The text `<available after apply: Membership>` means Nomoss will use the ID Stripe returns when it creates the product. The portal has two similar references to `Monthly` and `Annual`. After deployment, the program can read both price IDs and the portal configuration ID.

## Deployment and cleanup

For a live exercise, supply a Stripe sandbox key through `STRIPE_API_KEY` with permission to manage products, prices and billing portal configurations. Run `node stack.mts` from the project directory with that key for every live step. Keep `.nomoss/state` so later runs can find the same objects.

Replace `yield* stacks.renderDiff(stack, true);` with `console.log((yield* stacks.apply(stack)).outputs);` and run the program. Open the configuration identified by `portalId` in the sandbox. Its plan choices should match `monthlyPriceId` and `annualPriceId`.

To remove the membership from sale, replace the `apply` call with `yield* stacks.destroy(stack);` and run the program. Confirm in the sandbox that Stripe retained the product, prices and portal configuration as inactive records. Restore the `renderDiff` call. The next plan should show `create` for all four resources.

The [repository exercise](https://github.com/Tradedal/nomoss/tree/dev/examples/stripe-billing) shows how to update the portal and verify that both price IDs stay the same.

## License

[MIT](LICENSE)
