# Document code for its consumers

Write a comment when a caller or maintainer needs a fact the declaration and nearby code leave implicit. Start with that fact and explain what it means for the reader. Leave the code without a comment when the name, type, and implementation already give the reader what they need.

## Put the explanation where the reader needs it

For a public method or exported function, explain how a caller can use the operation and interpret its result. Include input requirements or failure cases that change what the caller should do. If an operation can be interrupted after a provider accepts a write, explain what a retry does when callers need that guarantee.

Above a class or service, explain the rules that apply across its operations. Describe what consumers can rely on and what they must supply. Keep a restriction that applies to a particular method beside that method. Explain a dependency's behavior beside the call that relies on it.

For a schema, name the decision the application makes with the validated value. Explain what would go wrong if it accepted the wrong value. Give a regular expression a named declaration beside its use. Explain the distinction the pattern makes and show examples it accepts and rejects. For a search or replacement, show the effect on the example text.

Use an inline comment where a local decision depends on a rule or assumption the reader would otherwise have to look up. Separate distinct steps with blank lines. When a comment explains a library integration, cite the relevant checked-in guide or API section and say how the operation uses it to meet the application's requirement. Apply the same standard to generated code by writing its documentation in the generator.

## Explain what changes for the caller

During [resource removal](../application/resource-operations.md#remove-a-resource), the stack treats confirmed absence and a failed read differently. A policy author implementing the lookup callback needs to know when an empty result is valid:

```ts
/**
 * Return an empty result only when the provider confirms the saved object
 * is gone. Report a failed read as an error so the stack keeps the saved
 * record for a retry.
 */
readonly lookup: (
  identity: Identity,
  node: ResourceNode,
) => Effect.Effect<Option.Option<Outputs>, Failure, Services>;
```

## Review the comment with its code

Read the declaration, the complete operation, and its consumers before making or judging a claim. Verify each guarantee against the code or the requirement that governs it. Ask what the reader would lose if a sentence were removed. Delete sentences that repeat a name, type, or visible step. Keep the remaining sentences together when they explain the same decision.

Use JSDoc for documentation attached to a declaration. Put the opening and closing delimiters on separate lines for a multiline comment, and use blank lines to separate paragraphs. Review the finished prose against the [writing guidance](unslop.md).
