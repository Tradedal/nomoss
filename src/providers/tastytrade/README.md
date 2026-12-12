# @nomoss/tastytrade-sdk

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

**Status:** Experimental

`@nomoss/tastytrade-sdk` is the client for the [Tastytrade HTTP API](https://developer.tastytrade.com/). It gives TypeScript applications typed requests and results for brokerage operations.

## Support

The SDK can list accounts and read balances and positions. The instruments API includes option chains for equities and futures. The SDK also calls the HTTP APIs for market data, orders, transactions, and backtesting. It can retrieve a quote token. Use a separate client to open a [market data or account WebSocket connection](https://developer.tastytrade.com/docs/concepts/streaming/).

## Install

Use Node.js 24 or later. The example uses the Node platform package to read the configuration file and send HTTP requests.

```sh
npm install @nomoss/tastytrade-sdk@dev effect@4.2.1 @effect/platform-node@4.2.1
```

## Configure OAuth

Set `TASTYTRADE_ENVIRONMENT` to `sandbox` or `production`. Set `TASTYTRADE_CLIENT_SECRET` and `TASTYTRADE_REFRESH_TOKEN` to credentials for that environment. Use your shell or an ignored `.env` in the directory where you run the program. Shell values take precedence for each variable.

## Examples

Both examples count the accounts in the OAuth session. The request uses `me` to select the Tastytrade user who authorized that session. It only reads account data.

### Use with Effect

Provide the OAuth configuration, file system, and HTTP client in one Layer. TypeScript checks that these services are available, and each API group can use the same OAuth session. Save this as `accounts.mts` and use `yield* countAccounts` inside an Effect program.

```ts
import { NodeFileSystem, NodeHttpClient } from "@effect/platform-node";
import { Effect, Layer } from "effect";
import {
  TastytradeClient,
  tastytradeClientConfigFromEnv,
} from "@nomoss/tastytrade-sdk";

const clientLayer = TastytradeClient.layer.pipe(
  Layer.provide([
    tastytradeClientConfigFromEnv.pipe(Layer.provide(NodeFileSystem.layer)),
    NodeHttpClient.layerUndici,
  ]),
);

export const countAccounts = Effect.gen(function* () {
  const client = yield* TastytradeClient;
  const result = yield* client.accounts.customers.getCustomersCustomerIdAccounts({
    params: { customer_id: "me" },
  });

  return result.data.items.length;
}).pipe(Effect.provide(clientLayer));
```

### Use from TypeScript

Save this as `run-accounts.mts` next to `accounts.mts` and run `node run-accounts.mts`. It prints the count or reports the failure from the request.

```ts
import { Effect } from "effect";
import { countAccounts } from "./accounts.mts";

try {
  console.log(await Effect.runPromise(countAccounts));
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
```

## Additional features

When the access token expires, the SDK renews it on the next request. From a Nomoss checkout, run `yarn nomoss tastytrade accounts` to print the account numbers and authority levels available to the session.

## Documentation

The [CLI example and generation guide](../../../examples/tastytrade/README.md) shows how to list accounts from a checkout and regenerate the clients from the provider specifications.

## License

[MIT](LICENSE)
