# Tastytrade SDK example

Run `yarn nomoss tastytrade accounts` to list the account numbers and authority levels available to your Tastytrade OAuth session. The command uses the generated accounts client and only reads account data.

Set `TASTYTRADE_ENVIRONMENT` to `sandbox` or `production`. Supply `TASTYTRADE_CLIENT_SECRET` and `TASTYTRADE_REFRESH_TOKEN` through your shell or an ignored `.env` in the current directory. Shell values take precedence per variable. The SDK keeps the credentials redacted and reuses the OAuth access token until it expires.

Effect applications can import `TastytradeClient` from `nomoss/providers/tastytrade`. The client provides 98 HTTP operations across 17 API groups, including accounts, instruments, market data, orders, transactions, and backtesting. Supply `TastytradeClient.layer` with `tastytradeClientConfigFromEnv`, an Effect HTTP client Layer, and the platform file system. HTTP operations include quote token retrieval. The [market data and account WebSocket protocols](https://developer.tastytrade.com/docs/concepts/streaming/) use separate clients.

## Regenerate the clients

Run `yarn generate:tastytrade-client` from the repository root. The [source manifest](../../tools/tastytrade/openapi-source.json) pins the [tastytrade OpenAPI downloads](https://developer.tastytrade.com/reference/) and the local specification for the documented [public margin configuration](https://developer.tastytrade.com/reference/risk-parameters/getMarginRequirementsPublicConfiguration/). Update the [snapshot](../../tools/tastytrade/specs), document version and SHA-256 digest together. The generator verifies the digest and applies [reviewed corrections](../../tools/tastytrade/corrections.json) before generating and checking the SDK modules.
