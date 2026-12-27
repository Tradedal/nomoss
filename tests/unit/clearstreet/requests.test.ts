import { expect, it } from "@effect/vitest";
import {
  streamExecutions,
  streamSearchScreener,
} from "@nomoss/clearstreet-sdk";
import { Effect, Stream } from "effect";
import { recordedMarketData } from "../../support/clearStreetMarketData.js";

it.effect(
  "keeps both execution filters in comma form and reports denied access after an empty page",
  () =>
    Effect.gen(function* () {
      const requests: Request[] = [];
      const executions = streamExecutions({
        params: { account_id: 19816 },
        query: { instrument_ids: ["AAPL", "MSFT"], order_ids: ["one", "two"] },
      });

      const failure = yield* executions.pipe(
        Stream.runDrain,
        Effect.flip,
        Effect.provide(recordedMarketData(requests)),
      );

      expect(failure).toMatchObject({ error: { code: 403 } });

      const queries = requests.map(
        (request) => new URL(request.url).searchParams,
      );

      expect(queries.map((query) => query.getAll("page_token"))).toEqual([
        [],
        ["AAAAAAAAAAoAAAAAAAAAAg"],
      ]);

      expect(queries.map((query) => query.getAll("instrument_ids"))).toEqual([
        ["AAPL,MSFT"],
        ["AAPL,MSFT"],
      ]);
      expect(queries.map((query) => query.getAll("order_ids"))).toEqual([
        ["one,two"],
        ["one,two"],
      ]);
    }),
);

it.effect(
  "resumes a sorted screener search with its original filters and token in the POST body",
  () =>
    Effect.gen(function* () {
      const requests: Request[] = [];
      const payload = {
        columns: [{ name: "symbol" }],
        filters: [{ left: { name: "symbol" }, op: { name: "IS_NOT_NULL" } }],
        sorts: [{ field: { name: "symbol" }, direction: "ASC" }],
        page_size: 1,
      } as const;

      yield* streamSearchScreener({ payload }).pipe(
        Stream.take(2),
        Stream.runDrain,
        Effect.provide(recordedMarketData(requests)),
      );

      const bodies = yield* Effect.forEach(requests, (request) =>
        Effect.promise(() => request.json()),
      );

      expect(requests.map((request) => new URL(request.url).search)).toEqual([
        "",
        "",
      ]);
      expect(bodies).toEqual([
        payload,
        { ...payload, page_token: "AAAAAAAAAAoAAAAAAAAAAg" },
      ]);
    }),
);
