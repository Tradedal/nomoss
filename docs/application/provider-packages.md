# Provider packages

`nomoss` supplies the stack engine. Install the packages for the providers your application uses. Use the same preview version of `nomoss` with the AWS or Stripe stack provider so they share the same resource and state contracts.

| Previous import | Import from the preview |
| --- | --- |
| `nomoss/providers/aws` | `@nomoss/aws/provider` |
| `nomoss/providers/aws/sqs/queue` | `@nomoss/aws/resources/sqs/queue` |
| `nomoss/providers/aws/management/configuration` | `@nomoss/aws/provider/configuration` |
| `nomoss/providers/stripe` | `@nomoss/stripe` |
| `nomoss/providers/tastytrade` | `@nomoss/tastytrade` |

For other AWS declarations, keep the service and resource names and use the `@nomoss/aws/resources/` prefix. Existing AWS SDK imports such as `@nomoss/aws/sts` stay the same. To call Stripe directly without the stack engine, import the transport configuration from `@nomoss/stripe/client` and an API group from a path such as `@nomoss/stripe/client/products`. Tastytrade has no stack dependency.

If you used `NomossProviders.StripeProvider`, import those exports from `@nomoss/stripe`. Replace the combined `nomoss/providers/runtime` Layer with the provider Layers your application uses. The [Stripe billing example](../../examples/stripe-billing/application.ts) and [AWS queue example](../../examples/queue/application.ts) show how to compose them. The package changes leave saved state and resource identities intact.
