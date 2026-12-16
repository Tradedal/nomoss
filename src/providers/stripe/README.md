# @nomoss/stripe-provider

A Nomoss stack can manage Stripe products, prices, and billing portal configurations through this provider. Applying a change compares each declaration with saved state and confirms the result in Stripe. Removing one of these declarations deactivates its Stripe resource.

## Install

Use Node.js 24 or later. Run `npm view @nomoss/stripe-provider peerDependencies` to check which versions of Nomoss and Effect this provider accepts.

```sh
npm install nomoss @nomoss/stripe-provider effect@4.2.1
```

Set `STRIPE_API_KEY` to a secret key from the Stripe sandbox before running the billing example.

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


Use [Stripe SDK](https://github.com/Tradedal/nomoss/tree/v0.0.12/src/providers/stripe/client#readme) when an application calls the Stripe API directly.
