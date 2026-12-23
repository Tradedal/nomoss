# @nomoss/stripe-sdk

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

The Stripe SDK exposes [Stripe API](https://docs.stripe.com/api) operations as Effects. An application can read products from an existing catalog through `@nomoss/stripe-sdk/products`. To deploy products and prices together, install the [Stripe provider](../README.md).

## Installation

Use Node.js 24 or later.

```sh
npm install @nomoss/stripe-sdk effect@4.2.1
```

Set `STRIPE_API_KEY` to a secret key from the sandbox you want to inspect. The products returned by the request belong to that sandbox.

## List products in a Stripe sandbox

`GetProducts` returns one page of the catalog. The request below reads up to ten products and extracts their names. Larger catalogs require additional requests.

Save this as `products.mts`. Use `yield* listProducts` in an Effect program to get the names. If Stripe rejects the request, `Effect.tapErrorTag` logs the HTTP status and request ID from `StripeApiError`. The caller still receives the failure.

```ts
import { Console, Effect, Layer } from "effect";
import { FetchHttpClient } from "effect/http";
import { stripeClientConfigLayer, stripeClientLayer } from "@nomoss/stripe-sdk";
import { makeProductsClient } from "@nomoss/stripe-sdk/products";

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

### Print product names from Node.js

Save this as `run-products.mts` beside `products.mts`. Run `node run-products.mts` to print the product names or an empty array if the sandbox has no products. If the request fails, `Effect.runPromise` rejects the promise and the script reports the error.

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

## License

[MIT](LICENSE)
