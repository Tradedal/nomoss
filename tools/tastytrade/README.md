# Tastytrade SDK generation

When the Tastytrade API changes, check the specification the SDK uses before you edit a client. The [source manifest](./openapi-source.json) pins the [Tastytrade OpenAPI downloads](https://developer.tastytrade.com/reference/) and the local specification for the documented [public margin configuration](https://developer.tastytrade.com/reference/risk-parameters/getMarginRequirementsPublicConfiguration/).

## Update the specification

If you need a newer API version, update the [snapshot](./specs), document version and SHA-256 digest together. The generator checks the digest before it applies the [reviewed corrections](./corrections.json). A mismatched digest means the file differs from the revision the manifest describes.

## Regenerate the client

From the repository root, run `yarn generate:tastytrade-client`. The generator checks the candidate modules before it publishes them in [the SDK](../../src/providers/tastytrade/generated). Compare the changed operation with the pinned specification. Check that its request accepts the documented parameters and its result exposes the fields the application needs.
