# Provider packages

A provider manages resources across stack deployments. An SDK lets application code call a service directly. For example, a stack can create an SQS queue and change its settings through the AWS provider. The application sends messages to that queue through the SQS client in the AWS SDK.

## Stack providers

Install `nomoss` with [`@nomoss/aws-provider`](../../providers/aws/README.md) to deploy an SQS queue, or with [`@nomoss/stripe-provider`](../../src/providers/stripe/README.md) to deploy a membership, its recurring prices and a billing portal. Each linked project starts in an empty directory and ends with cleanup.

## Direct API calls

For AWS, install [`@nomoss/aws-sdk`](../../providers/aws/sdk/README.md) and import the service you call, such as `@nomoss/aws-sdk/sqs`. The SDK installs [client core](../../providers/aws/sdk/client-core/README.md) for shared model types and configuration. You can supply credentials directly or through the environment.

Add [`@nomoss/aws-credentials`](../../providers/aws/sdk/credentials/README.md) to read profiles or discover and renew workload credentials. It needs an Effect HTTP client for token exchanges and metadata requests. [`@nomoss/aws-http-node`](../../providers/aws/sdk/http-node/README.md) provides native HTTP transport, including HTTP/2 for Kinesis streams. Supply credentials separately.

The [Stripe SDK](../../src/providers/stripe/client/README.md) exposes API groups such as `@nomoss/stripe-sdk/products`. The [Tastytrade SDK](../../src/providers/tastytrade/README.md) uses OAuth to access brokerage accounts and market data.

Use [`@nomoss/dxfeed-sdk`](../../src/providers/dxfeed/README.md) to stream market data over dxLink. The [public demo examples](../../examples/dxfeed/README.md) show how to monitor a spread, chart historical candles with live updates, request a watchlist snapshot and compare implied volatility across options. You can run them without credentials.

## Version compatibility

Each package has its own version. Check the provider's peer dependencies before you upgrade the engine. For example, `npm view @nomoss/aws-provider peerDependencies` shows which versions of `nomoss` and `effect` the current AWS provider accepts. The standalone Stripe, Tastytrade and dxFeed SDKs require Effect and can be upgraded independently of the engine.
