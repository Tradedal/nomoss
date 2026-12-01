# Designing a generated SDK operation

Before a contributor changes the SDK generator, the walkthrough must show the TypeScript that an application author would receive from the proposed change. Suppose an inventory application reads a tag on an S3 bucket to find the team responsible for its reports. In this example the bucket is named `reports`, the tag is named `team`, and the team's identifier is the string `"001"`. The application author wants to call `getBucketTagging({ Bucket: "reports" })` and read that identifier from the result. S3 sends the tags as XML. The design must explain how the generated method can offer that call and return a list of tags with the identifier intact.

## What belongs in the walkthrough

Start with an application decision and the generated method that makes it possible. Include the schemas and declarations the generator must emit for that method. Tie each declaration to the model or to a decision about what the application sends, receives, or handles. For a design about modeled errors, show which failures the operation declares and how the application handles each one. For a design about event streams, show what the method returns when the request opens and what the application learns as it consumes the stream.

Treat signing, generic response classification, protocol parsing, and stream framing as dependencies when the generated method does not own those operations. Show the types and calls that connect the method to those dependencies, and explain how the local example supplies them. Keep the local transport and its fixtures separate from the proposed generator output. If a dependency lacks a required capability, describe the missing operation and the effect on the application. Design shared protocol code separately.

## How the service model determines the generated request

Start with the upstream operation that the application needs. For the inventory application, the S3 model declares `GetBucketTagging` as an HTTP GET with the URI `/{Bucket}?tagging`. The declaration explains where two parts of the request come from: the application supplies the bucket name, and S3 defines the query parameter as part of the operation. The model also lets the caller supply `ExpectedBucketOwner`. Its header annotation names the HTTP header that carries the account identifier. An example that calls the method with only a bucket name will never exercise that header, so the method call alone cannot tell an implementer how to handle the full input.

Place those declarations beside the proposed generated request code. Identify the schema that validates the annotations and explain which facts the generator takes from the validated values. For this operation, the implementation notes should direct the contributor to select `Bucket` for the path parameters, take `tagging` from the modeled URI, and use the header name `x-amz-expected-bucket-owner` for `ExpectedBucketOwner`. Show what the transport receives when the caller omits the account identifier: the query still identifies the tagging operation and the expected-owner header is absent. For an operation that accepts a body, carry its value through the payload encoder in the same request. The reader must be able to account for every field the proposed method accepts.

## How to design the conversion from the service response to the application result

Read the service model alongside the checked-in documentation for the library that reads the response. The S3 model says that `TagSet` is a list and that each XML entry is named `Tag`. It does not describe the JavaScript value an XML parser returns for a single entry. To establish what the decoder will receive, parse the example response with the settings proposed for the generated client. Show the parser's result beside the result the application expects. For the inventory example, the relevant difference is visible in these two values:

```text
// Parsed XML for the reports bucket, with tag text preserved as strings.
{ Tagging: { TagSet: { Tag: { Key: "team", Value: "001" } } } }

// Result of the proposed SDK method.
{ TagSet: [{ Key: "team", Value: "001" }] }
```

The generated decoder needs the XML names from Smithy to find the tag. Effect already supplies the conversion from a single value or an array of values to an array: `Schema.ArrayEnsure(Tag)` applies the tag schema to each entry. Show how the generated code composes those operations, cite the checked-in guide or source for the public API it uses, and confirm that the installed version supports that use. When the service model and the library leave a decision to the SDK author, describe the choice in terms of what the application would send or receive. Keep it open for review until the design settles it. Do not inspect the project's existing shared client implementations when writing or reviewing the walkthrough.

## How to write the proposed TypeScript

Apply the same Effect conventions to walkthroughs as to production code. Use schemas to validate wire values and documented library operations to read responses, select results, and consume streams. Keep the call and its decoding in one Effect expression and let TypeScript infer the success and failure types. The Biome rules for Effect apply inside `Effect.gen` too, including the rules for `if`, `switch`, manual data guards, and mutable state.

When two modeled errors share a status, the status identifies a failed response and the protocol supplies the error code. Show the declared errors that the generated operation supplies to the decoder and how those errors reach the application, for example through `Effect.catchTags`. A handwritten status check followed by a switch over service error codes puts the same protocol decisions in each generated method. If the library has no public API that supports a required distinction, cite the checked-in contract that establishes the gap and document the small operation the generated method needs to call.

## What the application author runs

Write the proposed SDK code and its application example in one standalone TypeScript file under `docs/application/designs/`. Mark where the generated declarations end and the application code begins. A reader should be able to follow the same bucket name from the application call into the request and the same team identifier from the XML into the returned tag. When the example requires an HTTP transport, declare it as an input and explain who supplies it. Show how the application gives the transport to the client constructor and then invokes the generated method through that client. Explain which call performs I/O and what the application can read after it completes. Include a second input or response when it demonstrates behavior the first example leaves untested.

## What to verify before saving the walkthrough

Prepare the complete example in a temporary directory before writing it to `docs/application/designs/`. Review its comments against [Document code for its consumers](code-documentation.md). The repository's Biome and TypeScript settings omit the walkthrough directory, so check the draft explicitly before saving it.

Put the draft at `tools/design-walkthrough.ts` inside the temporary directory so Biome includes it. Copy the repository's `biome.jsonc` there unchanged, link its `node_modules`, and run `git init` in the temporary directory so Biome can find a Git root. Run `./node_modules/.bin/biome check --write tools/design-walkthrough.ts` to format the draft, then run the same check without `--write`. For the type check, set the temporary package to ESM and extend the repository's `tsconfig.json`. Set `rootDir` to the temporary directory, turn off incremental builds, and include the draft explicitly. Run `./node_modules/.bin/effect-tsgo tsc -p tsconfig.json` there.

Run the formatted application example against a local transport. Check the HTTP message it sends and give the transport the example service responses. Compare the observed success or failure with what the application is promised. For the inventory application, verify that the result contains an array with the string `"001"` as the tag value. For a stream, exercise both full consumption and early termination, and verify that the request closes in both cases.

Read the explanation from the application author's perspective. It must explain why the application makes the call, which code the generator must supply, and how that code produces the result. Then trace the TypeScript independently: every value used in the operation must come from a declared input, the model, or a call whose behavior the walkthrough establishes. Resolve missing steps before handing the design to the contributor who will implement it. When the user asks to see actual generated output, run the normal generator for the selected operation and emit its output separately in the repository's inspection layout. The reviewer can then compare what the generator produced with the TypeScript the design proposed.
