# Code documentation

Read the declaration and the code that uses it before you write a comment. Identify what the caller needs to know to use it correctly. For example, a return type can tell the caller that a queue URL is a string. The caller also needs to know when AWS assigns that URL and when it can be read.

Use complete declarative sentences. Name the component that performs the operation and explain why the result matters to the caller.

## Technical prose

A comment explains the documented entity's behavior and purpose in its domain. Every claim must follow from requirements, contracts, or code behavior. Compression, noun chains, gerund phrases, contextless introductions, and slogans are prohibited.

Identify the declaration in the first sentence through the contract its consumer needs. Omit introductions that repeat the name and type visible in the signature.

An inline comment must identify the domain entity or operation that its block implements. Name the schema module, client constructor, or other entity that the block concerns, then explain the behavior or constraint its consumer relies on. Every large body within a method needs this explanation beside that body.

A comment must add a supported contract, condition, failure, or consequence that the declaration and adjacent statements do not explain. Omit descriptions of individual statements and implementation steps.

Write relationships in complete sentences with articles, verbs, and prepositions. Unpack phrases such as "provider field access" into ordinary English that says which field a helper reads and why its name needs quotes.

## Schemas

Schema documentation explains why the application needs the value and what decision depends on it. The declaration already shows fields and types.

For an output reference, another resource may need a provider value before that value exists. The documentation explains how the reference expresses that dependency and why the eventual value needs validation. Its representation remains visible in the schema.

## Public methods

Every public method gets documentation that explains what a caller can accomplish and how to interpret its result. Exported functions and helpers have the same requirement. Generated APIs must receive documentation through their generator so their consumers get the same explanation.

Input requirements and failures describe conditions that affect the call. Lifecycle constraints explain cancellation, refreshed credentials, or recovery after interruption when those affect the caller.

Comments must follow both the humanizer skill and the [writing guidance](spec-writing.md#prose-conventions). Check noun chains, gerund phrases, repeated facts, unsupported claims, and paragraph structure.

## Comment format

Use JSDoc for comments attached to declarations. Put `/**` and `*/` on separate lines in a multiline comment. Use a blank `*` line between paragraphs and before `@see` tags. For library behavior, cite the checked-in guide or the documented API beside the operation that relies on it.

## Comment revisions

Read each comment with the declaration, the complete operation and its callers. Check that the opening explains a decision the caller must make. A class comment describes the contract shared by its consumers. Put a restriction specific to one method beside that method.

The [Stripe invocation method](../../src/providers/stripe/client/stripeClient.ts) accepts one value per input name. The caller needs to know where that value goes when a path parameter shares its name with a body field.

```ts
/**
 * The invoke method uses each path parameter to construct the Stripe URL.
 * A field with the same name cannot also supply a value in the request body.
 */
```

## Redundant comments

Claims such as "must remain usable" and "ensures seamless synchronization" are prohibited. They assert a goal or a benefit but omit the action. State what the subject does, as in "The stack uses the saved resource identity to send a delete request." Explain a reason through the particular action and its consequence.

A catalogue of facts presented as prose is prohibited. Connect the facts through explicit relationships between the documented entity, its consumers and the results they require.
