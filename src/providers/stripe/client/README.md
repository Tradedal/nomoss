# @nomoss/stripe-sdk

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

**Status:** Experimental

`@nomoss/stripe-sdk` calls the [Stripe API](https://docs.stripe.com/api). Import a client for the API group you use, such as `@nomoss/stripe-sdk/products`.

## Support

The SDK validates requests and decodes responses for generated Stripe operations. For stack management of billing resources, use [Stripe Provider](https://github.com/Tradedal/nomoss/tree/v0.0.12/src/providers/stripe#readme).

## Install

Use Node.js 24 or later.

```sh
npm install @nomoss/stripe-sdk effect@4.2.1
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
