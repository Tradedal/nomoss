# nomoss

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

**Status:** Experimental

`nomoss` manages infrastructure declared in TypeScript. It generates resource declarations and API clients from provider specifications so your application uses the provider's types and validation rules. A stack compares its declarations with saved state, then calls the provider to apply the plan.

## Support

Install the provider packages your application uses. [`@nomoss/aws`](https://github.com/Tradedal/nomoss/blob/dev/providers/aws/README.md) provides the AWS SDK and manages resources such as VPC networks, IAM roles, S3 buckets, and Lambda functions. Check the [AWS coverage guide](docs/application/aws-resource-coverage.md) before you deploy a generated declaration. [`@nomoss/stripe`](https://github.com/Tradedal/nomoss/blob/dev/src/providers/stripe/README.md) manages products, prices, and billing portals. [`@nomoss/tastytrade`](https://github.com/Tradedal/nomoss/blob/dev/src/providers/tastytrade/README.md) calls the brokerage API for accounts, positions, option chains, and orders.

## Install

Use Node.js 24 or later. The example below uses the Stripe provider. If your project runs the TypeScript compiler, include the Node.js types.

```sh
npm install nomoss@dev @nomoss/stripe@dev effect@4.1.7 @effect/platform-node@4.1.7
```

If you used the earlier provider imports, follow the [package migration guide](docs/application/provider-packages.md).

## Configure

Set `STRIPE_API_KEY` to a secret key from a Stripe sandbox. The preview reads local stack state and prints a plan without creating a Stripe product.

## Examples

These examples preview one Stripe product. With no saved state for the stack, the plan proposes to create the product.

### Use with Effect

`ResourceStackOperations` needs the provider and state services. TypeScript checks that you supply those services before you run the Effect. Save this as `preview.mts` and use `yield* preview` inside an Effect program.

```ts
import { NodeServices } from "@effect/platform-node";
import { Effect, Layer } from "effect";
import { stackCommandRuntimeLayer } from "nomoss/cli";
import { localState, ResourceStackOperations } from "nomoss/core";
import { providers, StripeResources } from "@nomoss/stripe";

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
  Layer.provide(NodeServices.layer),
);

export const preview = Effect.gen(function* () {
  const operations = yield* ResourceStackOperations;
  const stack = yield* operations.Stack("membership-preview", resources);
  yield* operations.renderDiff(stack);
}).pipe(Effect.provide(runtime));
```

### Use from TypeScript

An async application can run the same preview with `Effect.runPromise` and report a rejected promise. Save this as `run-preview.mts` beside `preview.mts` and run `node run-preview.mts`.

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

## CLI

From a Nomoss checkout, run `yarn nomoss --help` to list the examples. Pass the stack name before the command. This command prints the proposed changes to the example queue:

```sh
yarn nomoss queue diff
```

The [example guide](examples/README.md) lists the commands each stack supports. The [CLI guide](docs/application/cli-workflow.md) shows how to review and apply changes and inspect saved state.

## How it works

Each resource definition selects provider operations and maps resource properties to their inputs. If a provider requires a specific sequence or decision, the definition can use a typed [Effect](https://effect.website/) operation. When a provider specification changes, contributors can regenerate the corresponding types and validators together.

![Nomoss generates TypeScript resource definitions and API clients from provider specifications. You write a stack using those definitions, and Nomoss deploys it through the clients.](media/nomoss-stack-flow.png)

## Demo

![Nomoss HTTP terminal demo](media/nomoss-http-demo.gif)

## Documentation

- [Run an AWS, Stripe, or Tastytrade example](examples/README.md)
- [Use one resource in another declaration](docs/application/resource-graph.md)
- [Read resource outputs after deployment](docs/application/resource-outputs.md)
- [How Nomoss generates clients and resources](docs/application/generation-architecture.md)
- [Documentation index](docs/README.md)

## Roadmap

[Planned features](ROADMAP.md)

## License

[MIT](LICENSE)
