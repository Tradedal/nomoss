# @nomoss/clearstreet-sdk

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

Use the [Clear Street Trading API](https://docs.clearstreet.com/api) from TypeScript with Effect. The SDK validates each request and decodes the response before your program uses it.

## What does a later expiry cost?

Compare the price of one AAPL $350 call at two expiries. The example shows how much more or less you would pay at the later ask and how far apart the bid and ask are for each contract.

Install the SDK with Node.js 24 or later:

```sh
npm install @nomoss/clearstreet-sdk effect@4.2.1
```

Set `CLEARSTREET_ENVIRONMENT` to `development` or `production`. Set `CLEARSTREET_TOKEN` to an access token for that environment without the `Bearer` prefix. The token needs access to options market data.

Save this as `compare.mts`. Set `symbol` and `strike` to a call listed for both dates. When the example dates expire, replace `earlier` and `later` with two current expiries in chronological order.

To find listed dates through the SDK, call `api.Instruments.getInstrumentById({ params: { instrument_id: symbol }, query: { include_options_expiry_dates: true } })` on a `ClearStreetClient`. Each entry in `data.options_contract_expiry_dates` has a `date` you can use.

```ts
import {
  ClearStreetClient,
  clearStreetClientConfigFromEnv,
  streamOptionQuotes,
} from "@nomoss/clearstreet-sdk";
import { BigDecimal as Decimal, Console, Effect, Layer, Stream } from "effect";
import { FetchHttpClient } from "effect/http";

const symbol = "AAPL";
const strike = "350";
const earlier = "2026-12-28";
const later = "2026-12-30";

const client = ClearStreetClient.layer.pipe(
  Layer.provide(clearStreetClientConfigFromEnv),
  Layer.provide(FetchHttpClient.layer),
);

const usd = Decimal.format;

const call = (expiry: string) =>
  streamOptionQuotes({
    symbol,
    contract_type: "CALL",
    strike_price: strike,
    expiry,
  }).pipe(
    Stream.take(1),
    Stream.map(({ bid, ask, contractAsk, contractSpread }) => ({
      premium: contractAsk,
      line:
        `${expiry}: bid ${usd(bid)}, ask ${usd(ask)} per share; ` +
        `ask ${usd(contractAsk)}, spread ${usd(contractSpread)} per contract`,
    })),
  );

const comparison = Stream.zipWith(
  call(earlier),
  call(later),
  (near, far) => {
    const extra = Decimal.subtract(far.premium, near.premium);

    return `${symbol} ${strike} call, USD
${near.line}
${far.line}
Later ask minus earlier ask: ${usd(extra)} USD`;
  },
);

await Effect.runPromise(
  comparison.pipe(
    Stream.runForEach((report) => Console.log(report)),
    Effect.provide(client),
  ),
);
```

Run `node compare.mts`. This run used Clear Street's production market data on December 27, 2026:

```text
AAPL 350 call, USD
2026-12-28: bid 0.27, ask 0.3 per share; ask 30, spread 3 per contract
2026-12-30: bid 0.91, ask 1 per share; ask 100, spread 9 per contract
Later ask minus earlier ask: 70 USD
```

For each expiry, `streamOptionQuotes` asks Clear Street for calls and the full chain of snapshots. It follows pages until it finds the requested strike. `Stream.take(1)` stops the search after the first match. The SDK applies each contract's multiplier to its bid and ask and calculates the spread with decimal arithmetic.

`Stream.zipWith` combines the two quotes into a single comparison. If Clear Street returns no matching contract, an incomplete quote or a bid above the ask, the stream fails with `OptionQuoteUnavailable`. Its `reason` and `query` identify the problem and the affected contract. The program prints a comparison only when both quotes are usable.

## License

[MIT](./LICENSE)
