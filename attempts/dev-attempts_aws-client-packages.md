# AWS SDK package

## Tracker maintenance

Keep this section at the top of the tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as work progresses.

## Scope statement

`@nomoss/aws@0.0.1-dev` ships TypeScript source for all nine generated clients. A plain Node.js 24 process fails to import `@nomoss/aws/sts` with `ERR_UNSUPPORTED_NODE_MODULES_TYPE_STRIPPING`; the README uses `tsx` to run the example. Prepare the npm package for direct use in Node.js as part of the next AWS resource support batch.

## Direction

Use the existing Effect client, credential providers, and Signature Version 4 signer. Keep the Smithy operation contracts and the stack resource declarations in their existing roles.

Keep one SDK with per-service imports for Nomoss and standalone Effect applications. Keep server-side ESM as the package format and use the Nomoss release version for coordinated releases.

## Completed work

- [x] The existing client runs AWS operations through shared Effect services for configuration, credentials, signing, requests, and response decoding.
- [x] The `@nomoss/aws` package contains the generated service clients and shared runtime. Its README shows a direct STS call and explains how the SDK selects credentials and signs requests.
- [x] Yarn packs compiled ESM and declarations under the existing import paths. The release job installs the archive in a standalone app and checks Node.js and TypeScript before staging it. The archive includes the Effect 4.1.4 peer requirement, Roman Naumenko's contributor credit, and links for documentation and issues.
- [x] Core AWS configuration receives its profile reader through Effect. The public Node.js Layers share the profile reader and still supply filesystem services for IAM Identity Center token caching. The SDK guide identifies the imports intended for applications.

## Tasks

- [ ] Measure a deployment that only uses environment credentials before deciding whether to distribute Node profile support separately. Effect itself accounts for 62.4 MiB of the measured 70 MiB install. The Node platform package and its WebSocket and type dependencies account for about 4.4 MiB. Keep XML decoding for AWS Query services such as IAM and STS.
- [ ] Verify the trusted publisher connection on the first release run. Approve the staged SDK in npm before approving the Nomoss release that depends on it.

## References

[SDK manifest](../providers/aws/sdk/package.json) · [SDK README](../providers/aws/sdk/README.md) · [AWS client configuration](../providers/aws/sdk/client-core/awsClientConfig.ts) · [Effect Node dependencies](../refs/effect/packages/platform/node-shared/package.json) · [AWS Query protocol](../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst) · [Distilled AWS package exports](../refs/distilled/packages/aws/package.json) · [Release procedure](../docs/operations/releasing.md)
