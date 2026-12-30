# Manage Stripe subscription prices and a billing portal

The [billing stack](application.ts) offers one membership at $10 a month or $100 a year. Subscribers can switch between those prices in the Stripe billing portal.

A change to the portal headline should leave both subscription options intact. Compare the price IDs before and after the update to verify that the portal still offers the original prices.

## Review the deployment plan and resource dependencies

Complete the [repository setup](../../docs/cli/stack-commands.md#repository-setup). Set `STRIPE_API_KEY` to a sandbox key with permission to manage products, prices and portal configurations. Run these commands from the repository root:

```sh
yarn examples stripe-billing dependencies
yarn examples stripe-billing diff --detailed
```

On a first deployment, expect four resources. Stripe needs the product ID before it can create either price. Both prices therefore depend on `Membership`, but neither depends on the other. Check that `Monthly` and `Annual` specify `1000` and `10000` US cents respectively. The portal configuration, `MembershipPortal`, needs both price IDs.

## Create the product, prices and billing portal

Save the `monthlyPriceId`, `annualPriceId` and `portalId` values that `create` prints. Use `state read` to inspect the configuration Nomoss saved for the portal.

```sh
yarn examples stripe-billing create
yarn examples stripe-billing state read MembershipPortal
```

In the Stripe sandbox, open the portal configuration with that `portalId`. The two prices available for a subscription change should match `monthlyPriceId` and `annualPriceId`.

## Change the billing portal headline

In [application.ts](application.ts), change the portal headline from `"Manage your membership"` to `"Choose your plan"`. Check which resources the change affects:

```sh
yarn examples stripe-billing diff --detailed
```

Expect an update to the portal. The product and both prices should stay unchanged. Run `yarn examples stripe-billing update` and compare all three returned IDs with the ones you saved. The portal should display the new headline at the original ID.

## Delete the stack and verify deactivation

Stripe retains the records when the stack is deleted. Run `yarn examples stripe-billing delete`, then check the sandbox to confirm that the product, prices and portal configuration are inactive. Run `yarn examples stripe-billing state list` to verify that Nomoss has cleared its records. Restore the original headline before you repeat the exercise.
