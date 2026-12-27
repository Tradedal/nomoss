import {
  BigDecimal,
  Data,
  Effect,
  Option,
  Record,
  Schema,
  Stream,
} from "effect";
import { ClearStreetClient } from "./client.js";
import { ContractType, InstrumentIdOrSymbol } from "./generated/api.js";
import { streamOptionContracts } from "./generated/streams.js";

const zero = BigDecimal.fromBigInt(0n);
const positive = Schema.BigDecimalFromString.check(
  Schema.isGreaterThanBigDecimal(zero),
);
const price = Schema.BigDecimalFromString.check(
  Schema.isGreaterThanOrEqualToBigDecimal(zero),
);

/**
 * The OptionQuoteQuery schema accepts decimal strike prices so equivalent
 * amounts such as "350" and "350.00" select the same contract.
 *
 * @see ../../../refs/effect/packages/effect/src/Schema.ts (BigDecimalFromString)
 */
const OptionQuoteQuery = Schema.Struct({
  symbol: InstrumentIdOrSymbol,
  expiry: Schema.NonEmptyString,
  contract_type: ContractType,
  strike_price: Schema.optionalKey(positive),
});

const decodePrice = Schema.decodeUnknownEffect(
  Schema.Struct({ bid: price, ask: price, multiplier: positive }),
);

/**
 * The OptionQuoteUnavailable error distinguishes a missing contract from a
 * quote that cannot supply a bid and ask for a valid spread.
 *
 * @see ../../../refs/effect/packages/effect/src/Data.ts (TaggedError)
 */
export class OptionQuoteUnavailable extends Data.TaggedError(
  "OptionQuoteUnavailable",
)<{
  readonly query: typeof OptionQuoteQuery.Encoded;
  readonly reason: "NoMatchingContract" | "IncompleteQuote" | "CrossedQuote";
}> {}

/**
 * The streamOptionQuotes function emits one quote per matching contract.
 * Bid and ask are per share. The contract prices and spread include the
 * multiplier Clear Street reports. A missing or crossed quote fails the
 * stream before the consumer receives an unusable price.
 *
 * @see https://docs.clearstreet.com/openapi.yaml (get_option_contracts and get_snapshots)
 * @see ../../../refs/effect/packages/effect/src/Stream.ts (unwrap, filterEffect and orElseIfEmpty)
 * @see ../../../refs/effect/packages/effect/src/Record.ts (fromIterableBy)
 */
export const streamOptionQuotes = (query: typeof OptionQuoteQuery.Encoded) =>
  Stream.unwrap(
    Effect.gen(function* () {
      const api = yield* ClearStreetClient;

      const { symbol, expiry, contract_type, strike_price } =
        yield* Schema.decodeEffect(OptionQuoteQuery)(query);

      const target = { underlying_instrument_id: symbol, expiry };
      const snapshots = yield* api["Instrument Data"]
        .getSnapshots({ query: target })
        .pipe(
          Effect.flatMap(({ data, metadata, error }) =>
            Option.match(Option.fromNullishOr(error), {
              onSome: (error) => Effect.fail({ error, metadata }),
              onNone: () =>
                Effect.succeed(
                  Record.fromIterableBy(data, (row) => row.instrument_id),
                ),
            }),
          ),
        );

      const contracts = streamOptionContracts({
        query: { ...target, contract_type },
      });

      const selected = Option.match(Option.fromUndefinedOr(strike_price), {
        onNone: () => contracts,
        onSome: (strike) =>
          contracts.pipe(
            Stream.filterEffect((contract) =>
              Schema.decodeEffect(positive)(contract.strike_price).pipe(
                Effect.map(BigDecimal.equals(strike)),
              ),
            ),
          ),
      });

      return selected.pipe(
        Stream.orElseIfEmpty(() =>
          Stream.fail(
            new OptionQuoteUnavailable({ query, reason: "NoMatchingContract" }),
          ),
        ),
        Stream.mapEffect(
          Effect.fnUntraced(function* (contract) {
            const quote = snapshots[contract.id]?.last_quote;

            const { bid, ask, multiplier } = yield* decodePrice({
              bid: quote?.bid,
              ask: quote?.ask,
              multiplier: contract.multiplier,
            }).pipe(
              Effect.mapError(
                () =>
                  new OptionQuoteUnavailable({
                    query,
                    reason: "IncompleteQuote",
                  }),
              ),
              Effect.filterOrFail(
                ({ bid, ask }) => BigDecimal.isGreaterThanOrEqualTo(ask, bid),
                () =>
                  new OptionQuoteUnavailable({ query, reason: "CrossedQuote" }),
              ),
            );

            const contractBid = BigDecimal.multiply(bid, multiplier);
            const contractAsk = BigDecimal.multiply(ask, multiplier);

            return {
              contract,
              bid,
              ask,
              contractBid,
              contractAsk,
              contractSpread: BigDecimal.subtract(contractAsk, contractBid),
            };
          }),
        ),
      );
    }),
  );
