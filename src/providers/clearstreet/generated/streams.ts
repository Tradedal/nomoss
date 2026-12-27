import { Effect, Stream } from "effect";
import { ClearStreetClient } from "../client.js";
import { pageItems } from "../pagination.js";
import type * as Api from "./api.js";

/**
 * Read results from getAccounts in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_accounts)
 */
export const streamAccounts = (request: {
  query: Api.GetAccountsQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(request.query, (query: Api.GetAccountsQuery) =>
    ClearStreetClient.pipe(
      Effect.flatMap((api) => api.Accounts.getAccounts({ ...request, query })),
      Effect.flatMap((page) => pageItems(query, page)),
    ),
  );

/**
 * Read results from getExecutions in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_executions)
 */
export const streamExecutions = (request: {
  params: Api.GetExecutionsPathParams;
  query: Api.GetExecutionsQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(request.query, (query: Api.GetExecutionsQuery) =>
    ClearStreetClient.pipe(
      Effect.flatMap((api) => api.Orders.getExecutions({ ...request, query })),
      Effect.flatMap((page) => pageItems(query, page)),
    ),
  );

/**
 * Read results from getNonTradeActivities in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_non_trade_activities)
 */
export const streamNonTradeActivities = (request: {
  params: Api.GetNonTradeActivitiesPathParams;
  query: Api.GetNonTradeActivitiesQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(request.query, (query: Api.GetNonTradeActivitiesQuery) =>
    ClearStreetClient.pipe(
      Effect.flatMap((api) =>
        api.Accounts.getNonTradeActivities({ ...request, query }),
      ),
      Effect.flatMap((page) => pageItems(query, page)),
    ),
  );

/**
 * Read results from getOrders in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_orders)
 */
export const streamOrders = (request: {
  params: Api.GetOrdersPathParams;
  query: Api.GetOrdersQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(request.query, (query: Api.GetOrdersQuery) =>
    ClearStreetClient.pipe(
      Effect.flatMap((api) => api.Orders.getOrders({ ...request, query })),
      Effect.flatMap((page) => pageItems(query, page)),
    ),
  );

/**
 * Read results from getPositions in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_positions)
 */
export const streamPositions = (request: {
  params: Api.GetPositionsPathParams;
  query: Api.GetPositionsQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(request.query, (query: Api.GetPositionsQuery) =>
    ClearStreetClient.pipe(
      Effect.flatMap((api) =>
        api.Positions.getPositions({ ...request, query }),
      ),
      Effect.flatMap((page) => pageItems(query, page)),
    ),
  );

/**
 * Read results from getEconomicEventsCalendar in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_economic_events_calendar)
 */
export const streamEconomicEventsCalendar = (request: {
  query: Api.GetEconomicEventsCalendarQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(request.query, (query: Api.GetEconomicEventsCalendarQuery) =>
    ClearStreetClient.pipe(
      Effect.flatMap((api) =>
        api.Calendar.getEconomicEventsCalendar({ ...request, query }),
      ),
      Effect.flatMap((page) => pageItems(query, page)),
    ),
  );

/**
 * Read results from getInstruments in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_instruments)
 */
export const streamInstruments = (request: {
  query: Api.GetInstrumentsQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(request.query, (query: Api.GetInstrumentsQuery) =>
    ClearStreetClient.pipe(
      Effect.flatMap((api) =>
        api.Instruments.getInstruments({ ...request, query }),
      ),
      Effect.flatMap((page) => pageItems(query, page)),
    ),
  );

/**
 * Read results from getAllInstrumentEvents in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_all_instrument_events)
 */
export const streamAllInstrumentEvents = (request: {
  query: Api.GetAllInstrumentEventsQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(request.query, (query: Api.GetAllInstrumentEventsQuery) =>
    ClearStreetClient.pipe(
      Effect.flatMap((api) =>
        api["Instrument Data"].getAllInstrumentEvents({ ...request, query }),
      ),
      Effect.flatMap((page) => pageItems(query, page)),
    ),
  );

/**
 * Read results from getOptionContracts in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_option_contracts)
 */
export const streamOptionContracts = (request: {
  query: Api.GetOptionContractsQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(request.query, (query: Api.GetOptionContractsQuery) =>
    ClearStreetClient.pipe(
      Effect.flatMap((api) =>
        api.Instruments.getOptionContracts({ ...request, query }),
      ),
      Effect.flatMap((page) => pageItems(query, page)),
    ),
  );

/**
 * Read results from searchInstruments in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (search_instruments)
 */
export const streamSearchInstruments = (request: {
  query: Api.SearchInstrumentsQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(request.query, (query: Api.SearchInstrumentsQuery) =>
    ClearStreetClient.pipe(
      Effect.flatMap((api) =>
        api.Instruments.searchInstruments({ ...request, query }),
      ),
      Effect.flatMap((page) => pageItems(query, page)),
    ),
  );

/**
 * Read results from getInstrumentBalanceSheetStatements in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_instrument_balance_sheet_statements)
 */
export const streamInstrumentBalanceSheetStatements = (request: {
  params: Api.GetInstrumentBalanceSheetStatementsPathParams;
  query: Api.GetInstrumentBalanceSheetStatementsQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(
    request.query,
    (query: Api.GetInstrumentBalanceSheetStatementsQuery) =>
      ClearStreetClient.pipe(
        Effect.flatMap((api) =>
          api["Instrument Data"].getInstrumentBalanceSheetStatements({
            ...request,
            query,
          }),
        ),
        Effect.flatMap((page) => pageItems(query, page)),
      ),
  );

/**
 * Read results from getInstrumentCashFlowStatements in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_instrument_cash_flow_statements)
 */
export const streamInstrumentCashFlowStatements = (request: {
  params: Api.GetInstrumentCashFlowStatementsPathParams;
  query: Api.GetInstrumentCashFlowStatementsQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(
    request.query,
    (query: Api.GetInstrumentCashFlowStatementsQuery) =>
      ClearStreetClient.pipe(
        Effect.flatMap((api) =>
          api["Instrument Data"].getInstrumentCashFlowStatements({
            ...request,
            query,
          }),
        ),
        Effect.flatMap((page) => pageItems(query, page)),
      ),
  );

/**
 * Read results from getInstrumentEarningsTranscripts in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_instrument_earnings_transcripts)
 */
export const streamInstrumentEarningsTranscripts = (request: {
  params: Api.GetInstrumentEarningsTranscriptsPathParams;
  query: Api.GetInstrumentEarningsTranscriptsQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(
    request.query,
    (query: Api.GetInstrumentEarningsTranscriptsQuery) =>
      ClearStreetClient.pipe(
        Effect.flatMap((api) =>
          api["Instrument Data"].getInstrumentEarningsTranscripts({
            ...request,
            query,
          }),
        ),
        Effect.flatMap((page) => pageItems(query, page)),
      ),
  );

/**
 * Read results from getInstrumentIncomeStatements in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_instrument_income_statements)
 */
export const streamInstrumentIncomeStatements = (request: {
  params: Api.GetInstrumentIncomeStatementsPathParams;
  query: Api.GetInstrumentIncomeStatementsQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(
    request.query,
    (query: Api.GetInstrumentIncomeStatementsQuery) =>
      ClearStreetClient.pipe(
        Effect.flatMap((api) =>
          api["Instrument Data"].getInstrumentIncomeStatements({
            ...request,
            query,
          }),
        ),
        Effect.flatMap((page) => pageItems(query, page)),
      ),
  );

/**
 * Read results from getNews in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_news)
 */
export const streamNews = (request: {
  query: Api.GetNewsQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(request.query, (query: Api.GetNewsQuery) =>
    ClearStreetClient.pipe(
      Effect.flatMap((api) =>
        api["Instrument Data"].getNews({ ...request, query }),
      ),
      Effect.flatMap((page) => pageItems(query, page)),
    ),
  );

/**
 * Read results from getThreads in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_threads)
 */
export const streamThreads = (request: {
  query: Api.GetThreadsQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(request.query, (query: Api.GetThreadsQuery) =>
    ClearStreetClient.pipe(
      Effect.flatMap((api) => api["Omni AI"].getThreads({ ...request, query })),
      Effect.flatMap((page) => pageItems(query, page)),
    ),
  );

/**
 * Read results from getMessages in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_messages)
 */
export const streamMessages = (request: {
  params: Api.GetMessagesPathParams;
  query: Api.GetMessagesQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(request.query, (query: Api.GetMessagesQuery) =>
    ClearStreetClient.pipe(
      Effect.flatMap((api) =>
        api["Omni AI"].getMessages({ ...request, query }),
      ),
      Effect.flatMap((page) => pageItems(query, page)),
    ),
  );

/**
 * Read results from searchScreener in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (search_screener)
 */
export const streamSearchScreener = (request: {
  payload: Api.SearchScreenerRequestJson & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(request.payload, (payload: Api.SearchScreenerRequestJson) =>
    ClearStreetClient.pipe(
      Effect.flatMap((api) =>
        api.Screener.searchScreener({ ...request, payload }),
      ),
      Effect.flatMap((page) => pageItems(payload, page)),
    ),
  );

/**
 * Read results from getWatchlists in server order. The stream requests pages on demand.
 *
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
 * @see https://docs.clearstreet.com/openapi.yaml (get_watchlists)
 */
export const streamWatchlists = (request: {
  query: Api.GetWatchlistsQuery & {
    readonly page_token?: never;
  };
}) =>
  Stream.paginate(request.query, (query: Api.GetWatchlistsQuery) =>
    ClearStreetClient.pipe(
      Effect.flatMap((api) =>
        api.Watchlist.getWatchlists({ ...request, query }),
      ),
      Effect.flatMap((page) => pageItems(query, page)),
    ),
  );
