# @nomoss/tastytrade-sdk

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

The Tastytrade SDK exposes the [Tastytrade HTTP API](https://developer.tastytrade.com/) through Effect. An application can request balances and positions for the brokerage accounts available to its OAuth session.

## Support

The instruments API includes option chains for equities and futures. The SDK also calls the HTTP APIs for market data, orders, transactions, and backtesting. It can retrieve a quote token. Use a separate client to open a [market data or account WebSocket connection](https://developer.tastytrade.com/docs/concepts/streaming/).

## Installation

Use Node.js 24 or later. The example uses the Node platform package to read the configuration file and send HTTP requests.

```sh
npm install @nomoss/tastytrade-sdk effect@4.2.1 @effect/platform-node@4.2.1
```

## OAuth configuration

Set `TASTYTRADE_ENVIRONMENT` to `sandbox` or `production`. Set `TASTYTRADE_CLIENT_SECRET` and `TASTYTRADE_REFRESH_TOKEN` to credentials for that environment. Use your shell or an ignored `.env` in the directory where you run the program. Shell values take precedence for each variable.

## Count accounts available to the OAuth session

Pass `me` as `customer_id` to request the accounts of the user who authorized the session. A successful response with an empty `items` array means the session has no accounts to display.

Save this as `accounts.mts`. In an Effect program, `yield* countAccounts` returns the number of entries in the response. Authentication failures propagate to the caller, so a rejected request remains distinct from a count of zero.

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

### Print the account count from Node.js

Save this as `run-accounts.mts` beside `accounts.mts`. Run `node run-accounts.mts` to print the number of accounts available to the session. If the request fails, `Effect.runPromise` rejects the promise and the script reports the error.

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

The SDK renews expired access tokens on the next request.

## License

[MIT](LICENSE)
