import { expect, it } from "@effect/vitest";
import { streamOptionQuotes } from "@nomoss/clearstreet-sdk";
import { BigDecimal, Effect, Stream } from "effect";
import { marketDataLayer } from "../../support/clearStreetMarketData.js";

it.effect(
  "prices a call beyond the first page using its own quote and contract multiplier",
  () =>
    Effect.gen(function* () {
      const quote = yield* streamOptionQuotes({
        symbol: "AAPL",
        expiry: "2026-03-20",
        contract_type: "CALL",
        strike_price: "185.00",
      }).pipe(Stream.runHead, Effect.flatMap(Effect.fromOption));

      expect(BigDecimal.format(quote.contractBid)).toBe("6.75");
      expect(BigDecimal.format(quote.contractAsk)).toBe("7.5");
      expect(BigDecimal.format(quote.contractSpread)).toBe("0.75");
    }).pipe(Effect.provide(marketDataLayer)),
);

it.effect(
  "identifies the requested strike when neither page has a matching call",
  () =>
    Effect.gen(function* () {
      const failure = yield* streamOptionQuotes({
        symbol: "AAPL",
        expiry: "2026-03-20",
        contract_type: "CALL",
        strike_price: "195",
      }).pipe(Stream.runHead, Effect.flip);

      expect(failure).toMatchObject({
        _tag: "OptionQuoteUnavailable",
        reason: "NoMatchingContract",
        query: { strike_price: "195" },
      });
    }).pipe(Effect.provide(marketDataLayer)),
);

it.effect("refuses to report a negative spread for a crossed call quote", () =>
  Effect.gen(function* () {
    const failure = yield* streamOptionQuotes({
      symbol: "AAPL",
      expiry: "2026-03-20",
      contract_type: "CALL",
      strike_price: "180",
    }).pipe(Stream.runHead, Effect.flip);

    expect(failure).toMatchObject({
      _tag: "OptionQuoteUnavailable",
      reason: "CrossedQuote",
    });
  }).pipe(Effect.provide(marketDataLayer)),
);

it.effect(
  "rejects a one-sided call quote instead of treating the absent bid as zero",
  () =>
    Effect.gen(function* () {
      const failure = yield* streamOptionQuotes({
        symbol: "AAPL",
        expiry: "2026-03-20",
        contract_type: "CALL",
        strike_price: "190",
      }).pipe(Stream.runHead, Effect.flip);

      expect(failure).toMatchObject({
        _tag: "OptionQuoteUnavailable",
        reason: "IncompleteQuote",
      });
    }).pipe(Effect.provide(marketDataLayer)),
);
