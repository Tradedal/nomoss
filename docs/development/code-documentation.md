# Code documentation

Write ordinary, factual English in complete declarative sentences. Name the actual subjects and say what they do. State each relationship explicitly in the sentence that introduces it.

## Write grounded English

A comment explains the documented entity's behavior and purpose in its domain. Every claim must follow from requirements, contracts, or code behavior. Compression, noun chains, gerund phrases, contextless introductions, and slogans are prohibited.

The first sentence must identify the entity by its declared name and kind, such as a function, helper, class, service or service method. For example, write "the Transport class" or "the compileSchemas service method." Use that sentence to explain the behavior its consumers rely on.

Use the established term for each concept throughout the comment. Keep identifiers exactly as declared. Verify unfamiliar terms against the relevant library, protocol or repository documentation.

An inline comment must identify the domain entity or operation that its block implements. Name the schema module, client constructor, or other entity that the block concerns, then explain the behavior or constraint its consumer relies on. Every large body within a method needs this explanation beside that body.

A comment must add a supported contract, condition, failure, or consequence that the declaration and adjacent statements do not explain. Omit descriptions of individual statements and implementation steps.

Write relationships in complete sentences with articles, verbs, and prepositions. Unpack phrases such as "provider field access" into ordinary English that says which field a helper reads and why its name needs quotes.

## Schemas

Schema documentation explains why the application needs the value and what decision depends on it. The declaration already shows fields and types.

For an output reference, another resource may need a provider value before that value exists. The documentation explains how the reference expresses that dependency and why the eventual value needs validation. Its representation remains visible in the schema.

## Public methods

Every public method gets documentation that explains what a caller can accomplish and how to interpret its result. Exported functions and helpers have the same requirement. Generated APIs must receive documentation through their generator so their consumers get the same explanation.

Input requirements and failures describe conditions that affect the call. Lifecycle constraints explain cancellation, refreshed credentials, or recovery after interruption when those affect the caller.

Comments must follow both the humanizer skill and the [prose guide](unslop.md). Check noun chains, gerund phrases, repeated facts, unsupported claims, and paragraph structure.

## Comment format

Use JSDoc for comments attached to declarations. Put `/**` and `*/` on separate lines in a multiline comment. Use a blank `*` line between paragraphs and before `@see` tags. For library behavior, cite the checked-in guide or the documented API beside the operation that relies on it.

<a id="comment-revisions"></a>

## Comment remediation

Read each comment with its declaration, complete operation and consumers. Replace comments that open with a validation scenario, a statement without context, a bare identifier or a description of implementation steps. Rewrite the whole comment around the entity's purpose in its domain and the behavior its consumers rely on.

A class comment describes the contract shared by its consumers. Put a restriction specific to one method beside that method. Explain a library operation beside the code that depends on it.

In this example, the comment opens with a conflict between two request fields. It leaves the reader to infer which method handles the request and what the caller receives.

```ts
/**
 * Stripe requests can have a path parameter and a body field with the
 * same name. A caller cannot supply different values for those two
 * request locations through the current invocation contract.
 */
```

The replacement identifies the [invoke service method](../../src/providers/stripe/client/stripeClient.ts) and preserves the restriction that a caller needs to understand.

```ts
/**
 * The invoke service method uses the input value for a path parameter
 * to construct the Stripe URL. If a request body field shares that name,
 * the caller cannot supply a separate value for it.
 */
```

## Reject descriptive slogans

Claims such as "must remain usable" and "ensures seamless synchronization" are prohibited. They assert a goal or a benefit but omit the action. State what the subject does, as in "The stack uses the saved resource identity to send a delete request." Explain a reason through the particular action and its consequence.

A catalogue of facts presented as prose is prohibited. Connect the facts through explicit relationships between the documented entity, its consumers and the results they require.
