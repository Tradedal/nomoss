# Regenerate the Clear Street SDK

The [source manifest](./openapi-source.json) pins the [Clear Street Trading API specification](https://docs.clearstreet.com/openapi-spec/) by version and SHA-256 digest. The original YAML stays in the checkout's ignored generation directory. From the repository root, run:

```sh
mkdir -p .nomoss/codegen
curl -fL https://docs.clearstreet.com/openapi.yaml -o .nomoss/codegen/openapi.yaml
yarn generate:clearstreet-client
```

If the digest differs, the generator stops before it replaces the SDK. Compare the download with the reviewed version before you update the manifest. Clear Street can change the document without changing its version date.

Review the [JSON Patch](./patch.json) with each revision. The account list operation declares a direct `ApiError` for HTTP 403 but shows an `ApiErrorResponse` in its example. The patch accepts both forms and keeps nested error details separate. It moves the optional order ID into both preview outcomes so Effect can compile the union. It also removes an example of a partial order modification that lacks the account and order IDs required by the full Omni AI action.

The patch omits the `NewsItem` example because the public article URL matches the [release archive check](../../.github/workflows/release.yml#L49) for local home directories. The schema still requires a string in the `url` field.

After generation, compare the [generated API](../../src/providers/clearstreet/generated/api.ts) and [streams](../../src/providers/clearstreet/generated/streams.ts) with the downloaded specification. Check that [the client](../../src/providers/clearstreet/client.ts) still uses the documented bearer token and server URLs. Follow the [SDK validation guide](../../docs/development/sdk-schema-emission.md#generated-client-checks) before you commit.
