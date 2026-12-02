# @nomoss/stripe

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

**Status:** Experimental

`@nomoss/stripe` lets a Nomoss stack manage resources through the [Stripe API](https://docs.stripe.com/api). Use `@nomoss/stripe/client` and the service imports under `@nomoss/stripe/client/` for direct API calls.

## Support

Nomoss can create and update products, prices, and billing portal configurations. It deactivates those resources in Stripe when you remove them from the stack. The generated clients cover more Stripe operations than the stack can manage. Use a client directly when you need an operation outside the supported lifecycle.

## Install

Use Node.js 24 or later. Add the matching `nomoss` preview if you use this package in a stack.

```sh
npm install @nomoss/stripe@dev effect@4.1.7
```

## Configure

Set `STRIPE_API_KEY` to a secret key from a Stripe sandbox.

## Examples

Both examples read the first page of sandbox products. They return the product names and leave the catalog unchanged.

### Use with Effect

`Effect.tapErrorTag` gives the handler a typed `StripeApiError`. The handler can log Stripe's HTTP status and request ID to help you trace a rejected call. The original failure still reaches the caller. Save this as `products.mts` and use `yield* listProducts` inside an Effect program.

```ts
import { Console, Effect, Layer } from "effect";
import { FetchHttpClient } from "effect/http";
import { stripeClientConfigLayer, stripeClientLayer } from "@nomoss/stripe/client";
import { makeProductsClient } from "@nomoss/stripe/client/products";

const clientLayer = stripeClientLayer.pipe(
  Layer.provide([stripeClientConfigLayer, FetchHttpClient.layer]),
);

export const listProducts = Effect.gen(function* () {
  const products = yield* makeProductsClient;
  const page = yield* products.GetProducts({ limit: 10 });
  return page.data.map((product) => product.name);
}).pipe(
  Effect.provide(clientLayer),
  Effect.tapErrorTag("StripeApiError", (error) =>
    Console.error("Stripe rejected the request", error.statusCode, error.requestId),
  ),
);
```

### Use from TypeScript

Save this as `run-products.mts` beside `products.mts` and run `node run-products.mts`. The application prints the product names or reports the rejected request.

```ts
import { Effect } from "effect";
import { listProducts } from "./products.mts";

try {
  console.log(await Effect.runPromise(listProducts));
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
```

## Billing stack

The [billing example](../../../examples/stripe-billing/application.ts) declares monthly and annual prices for one product and lets subscribers switch between them in the portal. Nomoss creates the product and prices before it passes their Stripe IDs to the portal. From a Nomoss checkout, preview the example stack:

```sh
yarn nomoss stripe-billing diff
```

Use `create` to deploy the stack to the sandbox or `delete` to deactivate its managed resources in Stripe.

## Documentation

The [CLI guide](../../../docs/application/cli-workflow.md) explains how to review a plan and where Nomoss stores stack state.

## License

[MIT](LICENSE)
