# Choose a provider package

`nomoss` is the infrastructure as code engine. It plans and applies changes to stacks and tracks resource state. Each stack provider supplies the declarations and lifecycle policies for one API. For example, a Stripe billing application can call the price API directly, while the Stripe provider compares the price declaration with saved state and decides when the stack needs a replacement.

| What the application needs | Package |
| --- | --- |
| Call AWS APIs through Effect with supplied or environment credentials. | [`@nomoss/aws-sdk`](../../providers/aws/sdk/README.md). Import a service such as `@nomoss/aws-sdk/sqs`. The same package contains the full service catalog. |
| Read local AWS profiles or discover and renew credentials for a workload. | [`@nomoss/aws-credentials`](../../providers/aws/sdk/credentials/README.md). Supply an Effect HTTP client for token exchanges and metadata requests. |
| Use native Node HTTP or stream Kinesis records through HTTP/2. | [`@nomoss/aws-http-node`](../../providers/aws/sdk/http-node/README.md). Supply the credentials separately. |
| Manage infrastructure in a Nomoss stack. | [`@nomoss/aws-provider`](../../providers/aws/README.md) and `nomoss`. Check [AWS resource coverage](aws-resource-coverage.md) for the available lifecycle policies. |
| Call Stripe payments and billing APIs. | [`@nomoss/stripe-sdk`](../../src/providers/stripe/client/README.md). Import an API group such as `@nomoss/stripe-sdk/products`. |
| Manage Stripe billing resources in a Nomoss stack. | [`@nomoss/stripe-provider`](../../src/providers/stripe/README.md) and `nomoss`. |
| Call the tastytrade brokerage and market data APIs. | [`@nomoss/tastytrade-sdk`](../../src/providers/tastytrade/README.md). |

Use the same version when installing multiple Nomoss packages. All packages use the Effect version declared in their peer dependencies.
