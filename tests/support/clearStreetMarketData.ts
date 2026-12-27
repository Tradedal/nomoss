import {
  ClearStreetClient,
  ClearStreetClientConfig,
} from "@nomoss/clearstreet-sdk";
import { Layer, Match, Redacted } from "effect";
import { FetchHttpClient } from "effect/http";

const request_id = "c2d0429d-c629-4ee1-b719-df007157f3bb";
const next = "AAAAAAAAAAoAAAAAAAAAAg";

const call = {
  contract_type: "CALL",
  currency: "USD",
  exchange: "BATO",
  exercise_style: "AMERICAN",
  expiry: "2026-03-20",
  is_liquidation_only: false,
  is_marginable: false,
  is_tradable: true,
  listing_type: "STANDARD",
  multiplier: "100",
};

const lower = {
  ...call,
  id: "b6f4b5e2-94a8-4fe4-9a85-2b4a81d30cc5",
  strike_price: "180",
  symbol: "AAPL  260320C00180000",
};

const higher = {
  ...call,
  listing_type: "FLEX",
  multiplier: "25",
  id: "c7e5c6f3-a5b9-5bf5-0b96-3c5b92e41dd6",
  strike_price: "185",
  symbol: "AAPL  260320C00185000",
};

const oneSided = {
  ...call,
  id: "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  strike_price: "190",
  symbol: "AAPL  260320C00190000",
};

const snapshot = (contract: typeof lower, bid: string | null, ask: string) => ({
  instrument_id: contract.id,
  symbol: contract.symbol,
  last_quote: { bid, ask },
  session: { ohlv_applicable: true },
  short_sale_restricted: false,
});

const screenerPage = (symbol: string, next_page_token: string | null) =>
  Response.json({
    data: [
      [
        {
          field: { name: "symbol", value_type: "STRING" },
          name: "Symbol",
          value: symbol,
        },
      ],
    ],
    metadata: { request_id, next_page_token },
  });

/**
 * The chain lists the higher strike first, so matching snapshots by position
 * would assign the crossed quote to the wrong contract.
 *
 * @see https://docs.clearstreet.com/openapi.yaml (OptionsContracts and Snapshots)
 * @see ../../refs/effect/packages/effect/src/http/FetchHttpClient.ts (Fetch)
 */
const marketData: typeof globalThis.fetch = async (input, init) => {
  const request = new Request(input, init);
  const { origin, pathname, searchParams } = new URL(request.url);

  const development = "https://api-dev.clearstreet.com";
  const target = {
    method: "GET",
    origin: development,
    symbol: "AAPL",
    expiry: call.expiry,
  };

  const contracts = {
    ...target,
    pathname: "/v1/instruments/options/contracts",
    type: "CALL",
  };

  const noOptionFilters = { symbol: null, expiry: null, type: null };

  const executions = {
    ...noOptionFilters,
    method: "GET",
    origin: development,
    pathname: "/v1/accounts/19816/executions",
  };

  const screener = {
    ...noOptionFilters,
    method: "POST",
    origin: development,
    pathname: "/v1/screener",
    token: null,
  };

  return Match.value({
    method: request.method,
    origin,
    pathname,
    symbol: searchParams.get("underlying_instrument_id"),
    expiry: searchParams.get("expiry"),
    type: searchParams.get("contract_type"),
    token: searchParams.get("page_token"),
  }).pipe(
    Match.when({ ...target, pathname: "/v1/market-data/snapshot" }, () =>
      Response.json({
        data: [
          snapshot(higher, "0.27", "0.30"),
          snapshot(oneSided, null, "0.08"),
          snapshot(lower, "1.90", "1.79"),
        ],
        metadata: { request_id },
      }),
    ),
    Match.when({ ...contracts, token: null }, () =>
      Response.json({
        data: [lower],
        metadata: { request_id, next_page_token: next },
      }),
    ),
    Match.when({ ...contracts, token: next }, () =>
      Response.json({ data: [higher, oneSided], metadata: { request_id } }),
    ),
    Match.when({ ...executions, token: null }, () =>
      Response.json({
        data: [],
        metadata: { request_id, next_page_token: next },
      }),
    ),
    Match.when({ ...executions, token: next }, () =>
      Response.json(
        {
          error: {
            code: 403,
            message:
              "The caller does not have permission to execute the specified operation",
          },
          metadata: { request_id },
        },
        { status: 403 },
      ),
    ),
    Match.when(screener, async () => {
      const body: unknown = await request.json();

      return Match.value(body).pipe(
        Match.when({ page_token: next }, () => screenerPage("MSFT", null)),
        Match.orElse(() => screenerPage("AAPL", next)),
      );
    }),
    Match.orElse(
      () => new Response("Unexpected market data query", { status: 400 }),
    ),
  );
};

export const recordedMarketData = (requests?: Request[]) =>
  ClearStreetClient.layer.pipe(
    Layer.provide(
      Layer.succeed(ClearStreetClientConfig, {
        environment: "development",
        token: Redacted.make("fixture"),
      }),
    ),
    Layer.provide(FetchHttpClient.layer),
    Layer.provideMerge(
      Layer.succeed(FetchHttpClient.Fetch, (input, init) => {
        const request = new Request(input, init);

        requests?.push(request.clone());

        return marketData(request);
      }),
    ),
  );

export const marketDataLayer = recordedMarketData();
