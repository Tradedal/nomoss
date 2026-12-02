# Tastytrade SDK example

Run `yarn nomoss tastytrade accounts` to list the account numbers and authority levels available to your Tastytrade OAuth session. The command uses the generated accounts client and only reads account data.

Follow the [Tastytrade SDK setup](../../src/providers/tastytrade/README.md#configure-oauth) before running the command from the repository root.

## Regenerate the clients

Run `yarn generate:tastytrade-client` from the repository root. The [source manifest](../../tools/tastytrade/openapi-source.json) pins the [tastytrade OpenAPI downloads](https://developer.tastytrade.com/reference/) and the local specification for the documented [public margin configuration](https://developer.tastytrade.com/reference/risk-parameters/getMarginRequirementsPublicConfiguration/). Update the [snapshot](../../tools/tastytrade/specs), document version and SHA-256 digest together. The generator verifies the digest and applies [reviewed corrections](../../tools/tastytrade/corrections.json) before generating and checking the SDK modules.
