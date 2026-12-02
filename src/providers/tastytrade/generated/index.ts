import { Effect } from "effect";
import { TastytradeSession } from "../tastytradeSession.js";
import { TastytradeAccountStatusApi } from "./accountStatus.js";
import { TastytradeAccountsApi } from "./accounts.js";
import { TastytradeBacktestingApi } from "./backtesting.js";
import { TastytradeBalancesAndPositionsApi } from "./balancesAndPositions.js";
import { TastytradeInstrumentsApi } from "./instruments.js";
import { TastytradeMarginConfigurationApi } from "./marginConfiguration.js";
import { TastytradeMarginRequirementsApi } from "./marginRequirements.js";
import { TastytradeMarketDataApi } from "./marketData.js";
import { TastytradeMarketMetricsApi } from "./marketMetrics.js";
import { TastytradeMarketSessionsApi } from "./marketSessions.js";
import { TastytradeNetLiquidatingValueHistoryApi } from "./netLiquidatingValueHistory.js";
import { TastytradeOrdersApi } from "./orders.js";
import { TastytradeQuoteAlertsApi } from "./quoteAlerts.js";
import { TastytradeRiskParametersApi } from "./riskParameters.js";
import { TastytradeSymbolSearchApi } from "./symbolSearch.js";
import { TastytradeTransactionsApi } from "./transactions.js";
import { TastytradeWatchlistsApi } from "./watchlists.js";

export const makeTastytradeApiClients = Effect.gen(function* () {
  const session = yield* TastytradeSession;
  return yield* Effect.all({
    accountStatus: session.makeClient(TastytradeAccountStatusApi),
    accounts: session.makeClient(TastytradeAccountsApi),
    backtesting: session.makeClient(TastytradeBacktestingApi),
    balancesAndPositions: session.makeClient(TastytradeBalancesAndPositionsApi),
    instruments: session.makeClient(TastytradeInstrumentsApi),
    marginConfiguration: session.makeClient(TastytradeMarginConfigurationApi),
    marginRequirements: session.makeClient(TastytradeMarginRequirementsApi),
    marketData: session.makeClient(TastytradeMarketDataApi),
    marketMetrics: session.makeClient(TastytradeMarketMetricsApi),
    marketSessions: session.makeClient(TastytradeMarketSessionsApi),
    netLiquidatingValueHistory: session.makeClient(
      TastytradeNetLiquidatingValueHistoryApi,
    ),
    orders: session.makeClient(TastytradeOrdersApi),
    quoteAlerts: session.makeClient(TastytradeQuoteAlertsApi),
    riskParameters: session.makeClient(TastytradeRiskParametersApi),
    symbolSearch: session.makeClient(TastytradeSymbolSearchApi),
    transactions: session.makeClient(TastytradeTransactionsApi),
    watchlists: session.makeClient(TastytradeWatchlistsApi),
  });
});
