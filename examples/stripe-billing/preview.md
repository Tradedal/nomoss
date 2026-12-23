# Preview a Stripe membership product

Stripe displays the product name to subscribers. Nomoss tracks the product in the stack by its logical ID. Preview the membership product twice with different display names to see which parts of the plan change before the first deployment.

## Define the product in TypeScript

In an empty directory with Node.js 24 or later, install Nomoss and the Stripe provider:

```sh
npm init -y
npm install nomoss@0.0.13 @nomoss/stripe-provider@0.0.13 effect@4.2.1 @effect/platform-node@4.2.1
```

Save the following code as `preview.mts`. The stack uses `Membership` to identify the product across deployments. The `name` property supplies the text Stripe will display. The second argument to `renderDiff` tells Nomoss to include the product properties in the plan.

```ts
import { NodeServices } from "@effect/platform-node";
import { Effect, Layer } from "effect";
import { stackCommandRuntimeLayer } from "nomoss/cli";
import { localState, ResourceStackOperations } from "nomoss/core";
import { providers, StripeResources } from "@nomoss/stripe-provider";

const resources = Effect.gen(function* () {
  const stripe = yield* StripeResources;
  const product = yield* stripe.Product({
    logicalId: "Membership",
    props: { name: "Nomoss example membership" },
  });
  return () => product.ProductId;
});

const runtime = stackCommandRuntimeLayer.pipe(
  Layer.provideMerge(providers()),
  Layer.provide(localState()),
  Layer.provideMerge(NodeServices.layer),
);

export const preview = Effect.gen(function* () {
  const operations = yield* ResourceStackOperations;
  const stack = yield* operations.Stack("membership-preview", resources);
  yield* operations.renderDiff(stack, true);
}).pipe(Effect.provide(runtime));
```

## Review the proposed change

In an Effect program, import `preview` and run it with `yield* preview`. To run it from Node.js, save this script as `run-preview.mts` beside `preview.mts`:

```ts
import { Effect } from "effect";
import { preview } from "./preview.mts";

try {
  await Effect.runPromise(preview);
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
```

The Stripe provider reads `STRIPE_API_KEY` at startup. A placeholder works here because the preview compares the stack with its local deployment record and makes no request to Stripe.

```sh
STRIPE_API_KEY=sk_test_preview node run-preview.mts
```

```text
Stack "membership-preview"
  stripe:billing:product/Membership  create
    properties:
      name: Nomoss example membership
```

The stack has no previous deployment, so Nomoss proposes `create`. To review a different display name, edit `props.name` in `preview.mts` and run the script again. The plan should show the new name under the same `Membership` identifier. The action remains `create` until the product is deployed.

The [Stripe billing stack](../../src/providers/stripe/README.md#first-project) declares both prices alongside the product. Its plan shows where Nomoss will supply the product ID once Stripe returns it.
