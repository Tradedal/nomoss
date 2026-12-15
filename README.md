# nomoss

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

**Status:** Experimental

`nomoss` is the infrastructure as code engine for TypeScript and Effect. It plans and applies changes to infrastructure stacks and tracks resource state. A stack provider supplies resource declarations and decides how to carry out the plan through its API.

## Support

Install the stack providers your application uses. [AWS Provider](providers/aws/README.md) manages resources such as SQS queues and S3 buckets. [Stripe Provider](src/providers/stripe/README.md) manages billing resources such as products, prices, and billing portals. Use the [package guide](https://github.com/Tradedal/nomoss/blob/v0.0.12/docs/application/provider-packages.md) to choose an SDK for direct API calls.

See the [AWS SDK performance results](providers/aws/sdk/README.md#bundle-size-and-startup) for Node.js bundle sizes and live request timings compared with AWS SDK for JavaScript v3.

## Install

Use Node.js 24 or later. The example below uses the Stripe provider. If your project runs the TypeScript compiler, include the Node.js types.

```sh
npm install nomoss @nomoss/stripe-provider effect@4.2.1 @effect/platform-node@4.2.1
```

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

![Nomoss generates TypeScript resource definitions and API clients from provider specifications. You write a stack using those definitions, and Nomoss deploys it through the clients.](https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.12/media/nomoss-stack-flow.png)

## Demo

![Deploy a Lambda function on a custom HTTPS domain, call it with curl and remove the stack](https://raw.githubusercontent.com/Tradedal/nomoss/fe49149bafdfa3636455fb16cf38160ef8b503f7/media/nomoss-http-demo.gif)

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
