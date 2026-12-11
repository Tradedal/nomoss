# Code documentation

Write ordinary, factual English in complete declarative sentences. Name the actual subjects and say what they do. State each relationship explicitly in the sentence that introduces it.

## Write grounded English

A comment explains the documented entity's behavior and purpose in its domain. Every claim must follow from requirements, contracts, or code behavior. Compression, noun chains, gerund phrases, contextless introductions, and slogans are prohibited.

The first sentence must identify the entity's name and kind, such as a function, helper, class, service or service method. For example, write "the Indexer property helper" or "the compileSchemas service method."

An inline comment must identify the domain entity or operation that its block implements. Name the schema module, client constructor, or other entity that the block concerns, then explain the behavior or constraint its consumer relies on. Every large body within a method needs this explanation beside that body.

A comment must add a supported contract, condition, failure, or consequence that the declaration and adjacent statements do not explain. Narrating code content and implementation stages is prohibited.

Write relationships in complete sentences with articles, verbs, and prepositions. Unpack phrases such as "provider field access" into ordinary English that says which field a helper reads and why its name needs quotes.

## Schemas

Schema documentation explains why the application needs the value and what decision depends on it. The declaration already shows fields and types.

For an output reference, another resource may need a provider value before that value exists. The documentation explains how the reference expresses that dependency and why the eventual value needs validation. Its representation remains visible in the schema.

## Public methods

Every public method gets documentation that explains what a caller can accomplish and how to interpret its result. Exported functions and helpers have the same requirement. Generated APIs must receive documentation through their generator so their consumers get the same explanation.

Input requirements and failures describe conditions that affect the call. Lifecycle constraints explain cancellation, refreshed credentials, or recovery after interruption when those affect the caller.

Comments must follow both the humanizer skill and the [writing guidance](unslop.md). Check noun chains, gerund phrases, repeated facts, unsupported claims, and paragraph structure.

## Comment format

Use JSDoc for comments attached to declarations. Put `/**` and `*/` on separate lines in a multiline comment. Use a blank `*` line between paragraphs and before `@see` tags. For library behavior, cite the checked-in guide or the documented API beside the operation that relies on it.

## Comment remediation

Read each comment with its declaration, complete operation, and consumers. Replace comments that open with a validation scenario, a contextless statement, a bare identifier or narration and then expand parameter details. Write the replacement from the entity's domain purpose and supported behavior.

In this example, "Stripe requests can..." makes the validation scenario the subject while the invocation method remains implicit. Even when factually correct, this comment violated specs:

```ts
/**
 * Stripe requests can pass input validation with values that
 * violate a parameter's constraints when a body field has the
 * same name. A caller cannot supply different values for those
 * two request locations through the current invocation contract.
 */
```

Replace the entire comment with an explanation of the documented method.

The replacement identifies the method and explains the capability:

```ts
/**
 * The invoke service method binds a Stripe operation to its request and response
 * schemas so generated clients can validate caller input and decode Stripe
 * responses.
 */
```

## Reject descriptive slogans

Claims such as "must remain usable" and "ensures seamless synchronization" are prohibited. They assert a goal or a benefit while leaving the action unspecified. State what the subject does, as in "The stack uses the saved resource identity to send a delete request." Explain a reason through the particular action and its consequence.

A catalogue of facts presented as prose is prohibited. Connect the facts through explicit relationships between the documented entity, its consumers and the results they require.
