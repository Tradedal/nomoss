# AWS client validation

## Tracker maintenance

Record evidence beside the task it verifies. Distinguish a rendered client, a published client that compiles, and an operation verified against AWS. Record the service, operation, observed result and trace ID for each live check. A verified operation establishes coverage for that operation only.

Extend the validation service in the same change that adds a client capability. Before accepting a change to generation, a protocol, or the shared runtime, run the affected public operations and the existing checks that use the changed behavior. Record the first failing check and leave the task open until it passes through the application Layer.

## Scope statement

Generated JSON operations and the REST XML inspection clients run through the shared AWS client. Query definitions carry validated shape metadata, and the client rejects Query calls before HTTP. The next Query implementation must use codecs produced by generation. Work on shared client execution and generation before resource lifecycles or API Gateway.

## Direction

Smithy defines the operation and its protocol. Generate the typed inputs, outputs, modeled errors and operation-specific traits once. Share protocol behavior across services that use it. Resource policies decide what an AWS result means for a managed resource.

Use the application's existing Effect runtime for both resource calls and validation. Use the [tracing procedure](../docs/operations/observability-sop.md) to observe public client calls. Do not add a diagnostic runner, payload dumps, or code that inspects service internals.

## Completed work

- [x] The [shared client](../providers/aws/sdk/client-core/awsClient.ts) uses the application's credentials and HTTP transport. A local Cloud Control response with HTTP 503 caused a retry that kept the original client token and obtained current credentials before signing again.
- [x] Smithy's RuleEvaluator selects the URLs and signing regions used by the generated clients. The [converter](../tools/awsCloudControl/AwsJsonOpenApiExtension.java) publishes a common route for a partition when all its catalogued regions agree. Individual regions retain their own route otherwise.
- [x] The live SQS case created a queue, verified its ARN, observed its changed visibility timeout, deleted it and confirmed its absence. Run the [client checks](../docs/development/testing.md) after changing generation, signing, protocol handling or credential resolution.
- [x] The [API Gateway V2 comparison](../providers/aws/sdk/generated/clients/apigatewayv2/effect-reference.ts) and [IAM GetRole comparison](../providers/aws/sdk/generated/clients/iam/effect-get-role-reference.ts) preserve the formatted Effect 4.1.7 output. A local Query check also verified the numbered collection fields for IAM TagRole.
- [x] The [REST XML converter](../tools/awsCloudControl/AwsRestXmlOpenApiProtocol.java) produced OpenAPI documents for all 112 pinned S3 operations. Checks on five documents verified ordinary HTTP parameters, response headers, binary object transfers, the text policy body and XML tagging bodies. Effect 4.1.7 generated HTTP parameters for those calls and both byte and stream reads for GetObject.
- [x] The [AWS OpenAPI extension](../tools/awsCloudControl/AwsJsonOpenApiExtension.java) separates regional route compilation, AWS JSON operation projection, and Smithy metadata. Java 17 compilation and Javadoc validation passed. The converter produced identical documents for 308 Cloud Control, Lambda, S3, and IAM operations before and after the rewrite.
- [x] The generated S3 inspection clients sent the expected bytes for PutObject, text for PutBucketPolicy, and escaped XML for PutBucketTagging. Fixed query values reached the transport once per request. The [response decoder](../providers/aws/sdk/client-core/awsResponseDecoder.ts) recognized NoSuchUpload in both modeled REST XML error layouts and preserved the request ID.
- [x] The [scoped AWS client call](../providers/aws/sdk/client-core/awsClient.ts) lets the inventory preview decide from the modeled response headers whether to read the object. The [shared client test](../tests/aws/awsClient.test.ts) read the first line of a CSV and skipped a non-CSV body. Both requests closed when their scopes ended.
- [x] The [Amazon Event Stream service](../providers/aws/sdk/client-core/awsEventStream.ts) reads messages across HTTP chunks. Earlier records remain available when the operation receives an `AwsServiceError` with the request ID and the rejection code. [Service tests](../tests/aws/awsEventStream.test.ts) verify that a modeled rejection retains the bytes its schema needs and that damaged responses fail without returning a partial record. The preview test runs the client binding and verifies that taking one record closes the unfinished HTTP request.

- [x] The [AWS client generator](../tools/awsCloudControl/clientGenerator.ts) produced inspection clients for S3 GetBucketTagging, PutBucketTagging, and AbortMultipartUpload and for Lambda GetPolicy from the pinned Smithy models. Each client passed TypeScript and Biome checks before publication. The operations without modeled errors declare an empty error list and share no catalog.
- [x] The generated PutObject and HeadObject methods implement the [S3 object metadata walkthrough](../docs/application/designs/s3ObjectMetadata.ts). Their factories acquire [AwsClient](../providers/aws/sdk/client-core/awsClient.ts) before building the codec that selects the modeled metadata headers. Effect handles the ordinary headers. See [verification](#s3-object-metadata-verification).

## Tasks

- [x] Define the client files before rendering. The [module definition service](../tools/awsCloudControl/clientModuleDefinition.ts) requires the schema bindings that Effect registered and reuses each modeled error decoder across the methods that return that error. The [renderer](../tools/awsCloudControl/clientModuleRenderer.ts) receives those file definitions and emits TypeScript for publication. See [the measurements](#aws-client-emitter-measurements).

- [ ] Generate the full S3 client and call both methods through the public S3 import. Smithy conversion finished, then the [REST XML reader](../tools/awsCloudControl/restXmlModelReader.ts) rejected the flattened request list at `CompleteMultipartUpload.MultipartUpload.Parts`. Support that list before retrying full publication. Verify that AbortMultipartUpload accepts HTTP 204 with and without the optional x-amz-request-charged header, exposes RequestCharged when present, and never reads the body. Verify that GetBucketTagging still decodes its HTTP 200 XML body to the tag array. The [XML response design](../docs/application/designs/getBucketTaggingResponseDecoding.ts) defines how the generator selects each contract.

- [ ] Emit Query request and response codecs from [AwsQueryWire](../providers/aws/sdk/client-core/awsClientModel.ts). Use the generated form, XML success and modeled error codecs in the shared client. The [STS renewal fixture](../tests/aws/awsClient.test.ts) currently fails during AssumeRole, because the shared client rejects Query before HTTP. Reproduce the earlier [STS identity check](http://localhost:16686/trace/6095df4a0ee64b1521d5489fc5035bd4) and [IAM role and modeled error check](http://localhost:16686/trace/8c9ef5c8a9ba0732466aa2c6304b5fbf), then verify credential renewal through the application Layer.
- [ ] Verify the published PutObject, PutBucketPolicy and PutBucketTagging methods send the same binary bytes, policy text, and escaped XML as the inspection clients. Check that fixed query values such as `x-id=PutObject` appear once in the signed request.
- [ ] Preserve slash separators in Smithy greedy path labels. With the current generated PutObject method, the key `folder/object` reaches the transport as `/sample/folder%2Fobject`. Effect's HttpApiClient applies `encodeURIComponent` to each ordinary path parameter. Keep the change confined to modeled greedy labels and verify that the signer receives the same path the transport sends.
- [ ] Emit the [GetObject download contract](../docs/application/designs/s3GetObjectDownload.ts) with Effect `HttpApiSchema.WithHeaders` and `StreamUint8Array`. Bind the generated method with `AwsClient.bindStreamingOperation`. Verify that the public call returns modeled headers before reading and releases the response when the caller leaves its scope, even if it skips the stream.
- [ ] Generate the [SelectObjectContent event contract](../docs/application/designs/selectObjectContentEvents.ts) with `AwsClient.bindEventStreamOperation`. Apply the modeled event union and preserve each Records payload as bytes. Verify that the public call releases the response on early stop and fails after delivering earlier records when the service sends an error. The consumer decides how to handle Stats, Progress, and a clean close without End.
- [ ] Change the [production emitter](../tools/awsCloudControl/clientModuleDefinition.ts) and [shared client](../providers/aws/sdk/client-core/awsClient.ts) together. Regenerate the S3 client with Effect handling the ordinary HTTP bindings. Remove the generated table of all REST XML bindings and the protocol-wide request builder that reads it. Run the repository TypeScript and Biome checks with the generated client using the application's existing credentials, signing, retry and HTTP services.
- [ ] Resolve operation authentication during Smithy conversion. Use `ServiceIndex.getEffectiveAuthSchemes` to distinguish unsigned operations from operations that allow both signing and anonymous access. Read that decision from the operation document and remove the raw shape scan in [operation generation](../tools/awsServiceResources/operationGeneration.ts). Verify that the sign-in operation skips credential resolution and that a signed operation still requests credentials.
- [ ] Verify XML request encoding, success response decoding and modeled XML errors through the generated public client. Run the S3 validation service against its temporary bucket: compare uploaded bytes and streams with the downloaded bytes, read the object key from the XML listing, verify the missing-key error after deletion, and confirm bucket cleanup.
- [ ] Complete publication for every registered service. Fix unsupported modeled bindings in the converter and runtime before updating the affected client. Check the [generation tracker](dev-attempts_aws-s3.md) for the Lambda payload, Step Functions host prefix and API Gateway V2 export requirements.
- [ ] Exercise FIPS, dual-stack and custom address settings against the pinned Smithy cases. Extend address selection to operation context where the service uses inputs such as an S3 bucket or an account ID. The regional checks above cover the default settings for the named operations.

## S3 object metadata verification

Generate the two inspection clients from the repository root. The command checks each client with TypeScript and Biome before publishing it below `providers/aws/sdk/generated/clients/s3/operations/`.

```sh
TSX_DISABLE_CACHE=1 node --import tsx tools/compileAwsServiceResources.ts tools/awsServiceResources/sources/s3.json --operation PutObject
TSX_DISABLE_CACHE=1 node --import tsx tools/compileAwsServiceResources.ts tools/awsServiceResources/sources/s3.json --operation HeadObject
```

Both clients published. A local transport accepted the signed PutObject request for `reports/inventory.csv` and stored its `content-type` and `x-amz-meta-*` headers. The generated HeadObject method read that object without downloading its body. It returned `ContentType: "text/csv"` and `Metadata: { source: "inventory", "content-type": "internal", comment: "" }`. The response also carried a request ID, which stayed outside the metadata map. A second upload omitted `Metadata` and its HeadObject result contained an empty map. This covers the present, absent and empty value cases in the [Smithy REST XML protocol tests](../refs/smithy/smithy-aws-protocol-tests/model/restXml/http-prefix-headers.smithy).

The earlier download preview test covered when the reader opens the body. The [metadata regression test](../tests/aws/awsClient.test.ts) checks whether the reader can identify the producer before downloading. It writes the report through generated PutObject and reads its headers through generated HeadObject. The reader identifies the inventory system and recognizes the file as CSV even when a metadata key is also named `content-type`.

## AWS client emitter measurements

The baseline measures the working tree before this reduction. It includes `tools/awsCloudControl/{AwsCloudControlClientGenerator,httpRequestTypeScript,operationTypeScript,restXmlResponse,typeScript,typeScriptExpressions}.ts` and `tools/codegen/schemaCompilation.ts`, so moving code between those files cannot reduce the total. `wc -l` counts physical lines. Biome 2.6.9 measures functions over 50 lines with `biome lint --only=complexity/noExcessiveLinesPerFunction --reporter=json --max-diagnostics=none`. Its `complexity/noExcessiveCognitiveComplexity` rule reported zero findings, so it does not distinguish the searches marked `CLEANUP_Q [aws-emitter-traversals]`.

| Measure | Before | After |
| --- | ---: | ---: |
| Lines in `typeScript.ts` | 1,190 | 1,071 |
| Lines across the seven files | 3,501 | 3,469 |
| Functions over 50 lines across the seven files | 32 | 33 |
| Lines Biome counted in `emitOperations` and its extracted `operationStatements` method | 501 | 346 |
| Original marked passes on the AWS path | 7 | 0 |

The declaration plan rewrite removes a further 318 lines, from 3,239 to 2,921 across the six AWS generator files listed above. `typeScript.ts` went from 1,075 to 915 lines, and `typeScriptExpressions.ts` went from 223 to 87. These measurements use the working tree immediately before and after the rewrite, including comments.

The complete TypeScript and Java source under `tools/awsCloudControl` measured 4,847 lines before the split at `8eef9cb`, 5,249 at the split checkpoint `67b30f5`, and 4,933 after this cleanup. The cleanup removed 316 lines from the checkpoint. The current total is 86 lines above the source before the split.

In-memory checks loaded modules for REST JSON, REST XML, AWS Query, and AWS JSON RPC. They verified shared error arrays, REST JSON optional members, XML request serialization, and the single-call and pages binders. The repository type check still reports missing imports in the [AWS runtime](../providers/aws/runtime.ts). Full S3 client publication and verification through the public client remain open under Tasks.
