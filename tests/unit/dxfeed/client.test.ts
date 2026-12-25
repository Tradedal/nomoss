import { assert, it } from "@effect/vitest";
import { connect } from "@nomoss/dxfeed-sdk";
import { Effect, HashMap, Redacted, Stream } from "effect";
import { dxFeedServer } from "../../support/dxFeedServer.js";

it.effect(
  "after login retries with a new token, the trade snapshot returns the latest price for both symbols",
  () => {
    const server = dxFeedServer({
      requiresToken: true,
      onSubscribe: (_, publish) => {
        publish({ Trade: ["eventSymbol", "price", "extendedTradingHours"] }, [
          "Trade",
          ["AAPL", 123.45, false, "AAPL", 123.46, true],
        ]);

        publish({ Trade: ["eventSymbol", "price"] }, ["Trade", ["MSFT", 321]]);
      },
    });

    return Effect.gen(function* () {
      const session = yield* connect({
        url: server.url,
        token: Redacted.make("expired-example"),
        replaceRejectedToken: Effect.succeed({
          url: server.url,
          token: Redacted.make("demo"),
        }),
      });

      const trades = yield* session.snapshot("Trade", ["AAPL", "MSFT"]);

      const apple = HashMap.getUnsafe(trades, "AAPL");
      const microsoft = HashMap.getUnsafe(trades, "MSFT");

      assert.strictEqual(apple.price, 123.46);
      assert.strictEqual(apple.extendedTradingHours, true);
      assert.strictEqual(microsoft.price, 321);
      assert.isUndefined(microsoft.extendedTradingHours);
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "a protected feed asks for credentials when the application has none",
  () => {
    const server = dxFeedServer({ requiresToken: true });

    return Effect.gen(function* () {
      const error = yield* Effect.flip(connect(server));
      assert.strictEqual(error._tag, "AuthorizationRequired");
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "a rejected replacement ends the login without exposing either credential",
  () => {
    const server = dxFeedServer({ requiresToken: true });

    return Effect.gen(function* () {
      const error = yield* Effect.flip(
        connect({
          url: server.url,
          token: Redacted.make("expired-example"),
          replaceRejectedToken: Effect.succeed({
            url: server.url,
            token: Redacted.make("denied-example"),
          }),
        }),
      );

      assert.strictEqual(error._tag, "AuthorizationRejected");
      assert.notInclude(String(error), "expired-example");
      assert.notInclude(String(error), "denied-example");
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "a disconnection during login reports a socket failure without replacing credentials",
  () => {
    const server = dxFeedServer({
      requiresToken: true,
      disconnectOnLogin: true,
    });

    return Effect.gen(function* () {
      const error = yield* Effect.flip(
        connect({
          url: server.url,
          token: Redacted.make("demo"),
          replaceRejectedToken: Effect.die(
            "The server did not reject the credential",
          ),
        }),
      );

      assert.strictEqual(error._tag, "SocketError");
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);

it.effect(
  "revoked access stops both live readers and marks the session unavailable",
  () => {
    const server = dxFeedServer({ requiresToken: true });

    return Effect.gen(function* () {
      const session = yield* connect({
        url: server.url,
        token: Redacted.make("demo"),
      });

      const prices = yield* session.subscribe("Quote", ["AAPL"]);
      const trades = yield* session.subscribe("Trade", ["MSFT"]);

      server.revoke();

      const priceError = yield* Effect.flip(Stream.runHead(prices.events));
      const tradeError = yield* Effect.flip(Stream.runHead(trades.events));

      assert.strictEqual(priceError._tag, "AuthorizationRejected");
      assert.strictEqual(tradeError._tag, "AuthorizationRejected");
      assert.strictEqual(yield* session.status, "Failed");
    }).pipe(Effect.scoped, Effect.provide(server.layer));
  },
);
