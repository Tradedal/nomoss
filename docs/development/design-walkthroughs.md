# Prepare an SDK design walkthrough

Before you propose a generator change, show the application call that needs to change and the result the caller needs. Choose one operation from the pinned service model. Write the proposed declarations and the application call in one standalone TypeScript file so a reviewer can trace each argument to the request and each result back to the caller.

## Walkthrough scope

Identify the model rule behind each generated declaration. For an operation with modeled errors, show how the caller distinguishes failures that share an HTTP status. For a stream, show what the application can recover if an error arrives after the first event.

Treat signing, generic response classification, protocol parsing, and stream framing as dependencies when the generated method does not own those operations. Show the types and calls that connect the method to those dependencies, and explain how the local example supplies them. Keep the local transport and its fixtures separate from the proposed generator output. If a dependency lacks a required capability, describe the missing operation and the effect on the application. Design shared protocol code separately.

## Request construction from the service model

Trace each input through its model annotation and schema to its place in the HTTP request. Show which values the operation supplies even when the caller omits optional arguments. Compare two requests that differ by one argument and check the exact change to the path, query, headers or body. For collections, include two entries to expose mistakes in field names or order.

## Response decoding

Read the service model and the checked-in documentation for the parser. Parse a representative response with the proposed settings. Compare the parser’s result with the value the application needs. Check whether the parser preserves text, collection cardinality and optional fields.

Cite the public library operation that performs each conversion and confirm that the installed version supports it. If the model and library leave a choice open, show how each alternative affects the caller and leave the decision for review. Do not consult existing shared client implementations when you write or review the proposal.

## TypeScript example

Apply the same Effect conventions to walkthroughs as to production code. Use schemas to validate wire values and documented library operations to read responses, select results, and consume streams. Keep the call and its decoding in one Effect expression and let TypeScript infer the success and failure types. The Biome rules for Effect apply inside `Effect.gen` too, including the rules for `if`, `switch`, manual data guards, and mutable state.

Mark where the generated declarations end and the application begins. Supply the HTTP transport through the client constructor. Show which call sends the request, how the caller reads the result and how it handles each modeled failure. If a shared operation is missing, cite the contract that establishes the gap and describe the capability the method needs.

## Walkthrough review

Prepare the draft in a temporary directory under `.nomoss/review-tmp` in the current checkout. Check its comments against [Document code for its consumers](code-documentation.md).

Put the draft at `tools/design-walkthrough.ts` inside the temporary directory so Biome includes it. Copy the repository's `biome.jsonc` there unchanged, link its `node_modules`, and run `git init` in the temporary directory so Biome can find a Git root. Run `./node_modules/.bin/biome check --write tools/design-walkthrough.ts` to format the draft, then run the same check without `--write`. For the type check, set the temporary package to ESM and extend the repository's `tsconfig.json`. Set `rootDir` to the temporary directory, turn off incremental builds, and include the draft explicitly. Run `./node_modules/.bin/effect-tsgo tsc -p tsconfig.json` there.

Run the formatted example against a local transport. Inspect the outgoing HTTP message and return the proposed service responses. Compare each observed result or failure with the promise to the application. For a stream, verify that the request closes both after the last byte and when the caller stops early.

Trace every value back to a declared input, the model or a call whose behavior the walkthrough establishes. Keep proposals with the task that requested them. When a reviewer asks for actual generator output, run the normal [operation inspection](sdk-schema-emission.md#inspect-the-schemas-for-one-operation) and present that output separately from the proposal.
