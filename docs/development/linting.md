# Check code style and TypeScript types

A lint fix can change how an operation handles missing input or reports a failure. Before you edit, read the operation and its callers to see which results they rely on. For example, when a provider cannot read a resource, the caller must be able to distinguish a failed request from confirmation that the resource is gone.

Follow the [Effect development guide](effect-native-development.md) when you change service code. Choose [tests](testing.md) that exercise the affected behavior and use the [code review checklist](review-code.md) to verify the correction.

## Scope of lint corrections

Keep validation, decisions, dependency calls, and the final result together. Extract a public service method when other operations need the same domain capability. Keep each parse operation and temporary decision where it is used.

Do not introduce a helper solely to silence a lint diagnostic. Do not collect unrelated inputs into an artificial object, nest sequential operations so deeply that their flow is obscured, or add combinators to evade the diagnostic. Run work concurrently only when those operations are independent.

Use `Match` for tagged decisions, `Option` for absence and `Result` for explicit outcomes. Validate data through the schema its domain contract assigns. Add a guard or fallback default only when a supported requirement calls for it. Fix the assigned operation; nearby diagnostics do not extend its scope.

## Formatting and compiler checks

Run `yarn format` to organize imports and apply formatting and lint fixes to handwritten code. Use `yarn format:staged` for staged files. The `yarn check` command runs the AWS generator guard, formats handwritten code once, compiles the project, and runs the default behavior suite. Pull request builds and releases use `yarn check:ci` to report Biome violations and leave the checkout intact.

After you change a generator, run `yarn lint:generated` to print and lint up to five randomly selected TypeScript files from the generated provider directories. Each run draws a fresh sample. Fix violations in the generator and regenerate the affected files.

The project compiler follows imports into generated AWS clients. Run `yarn check:aws-sdk` to check the entire AWS catalog in groups of up to 64 clients. GitHub runs this check for changes to the SDK or its package configuration. The archive contains compiled JavaScript for execution and generated TypeScript for request and response types.

Define tooling versions and scripts in Projen and keep the generated dependency records, package manifest, and lockfile consistent with those definitions. After dependencies are installed, postinstall must run tsgo:patch so the workspace TypeScript SDK includes Effect's language service for the editor.

Compiler and editor diagnostics must use the [Effect TypeScript 7 integration](https://github.com/Effect-TS/tsgo#readme). VS Code must select node_modules/typescript/lib and prompt for the workspace TypeScript version. Configuration must use supported diagnostic names, show suggestions, and make warnings and errors fail compilation.

The project uses Effect's CLI, Graph, HTTP, and persistence APIs, which Effect classifies as unstable. The unstableApiUsage diagnostic is disabled so those required APIs do not produce diagnostics. Composition, schema, runtime, and TypeScript diagnostics remain enforced.

Effect tsgo recognizes annotated integer and finite checks, so `schemaNumber` applies to handwritten and generated schemas. Projen suppresses `preferTypedSchemaDecoder` only in generated Stripe resource bindings. Those bindings still validate declaration properties against their provider request schemas before execution. [Effect tsgo fix](https://github.com/Effect-TS/tsgo/pull/986)

## Validation scope

Use `yarn exec biome lint` with the touched file paths during implementation. Run the project typecheck once the affected operation is clean.

For [routine, low-level resource management changes](testing.md#resource-management-coverage), stop after review, scoped lint and the project type check. You **must not** run Vitest for these changes. For other resource management changes, run Vitest only when the coverage criteria identify an unresolved risk.

For code outside resource management, run the smallest relevant Vitest file. Run `yarn lint` for a repository summary, or the full check command, only during an authorized repository review or release check.

The `yarn typecheck:tsgo` command first runs `yarn format:staged`, which can rewrite staged files. It then runs `effect-tsgo tsc --build . --checkers 1` with the project configuration. It checks Effect service requirements and public types together with TypeScript errors. Run the project check to establish whether the application's service graph is valid. A check of one file lacks the dependencies and configuration needed to answer that question.

The integration configuration runs tests that need operating-system services. Report existing failures outside the batch and do not treat them as authorization for more implementation.

## Public API types

When TypeScript reports TS4023 or TS4020, an export exposes an unnamed implementation type. Expose a smaller, stable service or domain value with a public type that its consumer can name. Use explicit domain types for completed data values.

When Effect or Layer reports a missing dependency, supply that dependency in the graph that produces the operation. Do not hide the mismatch through manual channel aliases, casts, or wrappers.

For documentation-only changes, check the evidence for each claim and review the prose under the [documentation checklist](review-docs.md).
