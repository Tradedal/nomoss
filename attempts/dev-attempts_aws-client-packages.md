# AWS SDK package

## Tracker maintenance

Consolidate completed tasks into delivered outcomes. Give each open task an acceptance condition and check it against the public behavior before closing it. Record the reviewed commit, target branch, and validation at handoff using [Worktree handoffs](../docs/development/worktree-handoffs.md).

## Scope statement

`@nomoss/aws` ships compiled ESM and TypeScript declarations for Nomoss and standalone Effect applications. Restore the handwritten client to the [code review](../docs/development/review-code.md) and [source documentation](../docs/development/code-documentation.md) standards. Keep the published imports, automatic credential discovery, model validation, typed failures, and browser Fetch support. The performance target remains AWS SDK v3 startup size, deployment size, and warm request latency for S3, Lambda, and STS on Node.

## Direction

- The [shared transport](../providers/aws/sdk/client-core/awsHttpTransport.ts) prepares requests, decodes AWS rejections, and retries eligible failures with current signing credentials. Each protocol client decodes successful replies. A caller reading a response stream keeps its scope open until it finishes consuming the stream.
- The standard Node Layer selects and loads the [credential provider](../providers/aws/sdk/credentials/awsDefaultCredentialChain.ts) in the caller's Effect scope and memo map. A deployment that needs discovery ships the providers it can select. An application with environment credentials can use the [environment Layer](../providers/aws/sdk/credentials/awsClientNodeHttp.ts).
- The [shared schema emitter](../tools/codegen/schemaEmitter.ts) uses Effect's public `SchemaRepresentation` for generated clients. Preserve schema names and field diagnostics. Use the [schema emission procedure](../docs/development/sdk-schema-emission.md) to check encoding, response validation, and modeled failures after a generator change.

## Completed work

- [x] The package exports native Node HTTP/1, a separate HTTP/2 entry for Kinesis subscriptions, and Fetch Layers for applications that supply credentials or read them from the environment. The [release procedure](../docs/operations/releasing.md) checks the packaged imports in a standalone Node.js and TypeScript application.
- [x] Named operations and full clients share generated bindings. S3 preserves directory bucket session renewal for both forms of `GetObject`. STS and EC2 use the direct [Query binding](../providers/aws/sdk/client-core/awsQueryRequest.ts) for signed form requests and XML responses. The shared emitter generates AWS service and credential clients and also supports full Stripe client generation.
- [x] The [published comparison](../providers/aws/README.md#sdk-size-and-latency) reports paired Node builds and live reads. Nomoss used more bytes at startup and deployment, and had higher median and p95 request times, for all three operations.

## Tasks

- [ ] Integrate the SDK repair from `fix/aws-client-runtime` after the release checks pass. [Node composition](../providers/aws/sdk/credentials/awsClientNode.ts), [shared profile loading](../providers/aws/sdk/credentials/awsClientConfig.ts), and [Query binding](../providers/aws/sdk/client-core/awsQueryCodec.ts) each have one implementation. Full Query clients expose the modeled inputs to TypeScript. The 75 AWS tests, standalone package checks, and paired bundle and live latency tests passed.
- [ ] Use [the paired benchmark](../docs/development/testing.md#compare-sdk-speed-on-aws) to identify what accounts for the remaining Node bundle and latency differences. Start with STS, which has the largest published startup size difference. Compare startup bytes, deployment bytes, and warm median and p95 with the same build settings and credential session. Use the current direct Query implementation as the baseline. Attribute any proposed change to a measured dependency or request cost and preserve the credential and protocol behavior above.

## References

The [SDK guide](../providers/aws/sdk/README.md) explains how applications choose transports and credentials. The [package manifest](../providers/aws/package.json) defines the published imports. The [Smithy AWS Query specification](../refs/smithy/docs/source-2.0/aws/protocols/aws-query-protocol.rst) defines the form and XML contracts.
