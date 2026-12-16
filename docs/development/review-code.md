# Code remediation checklist

## Prepare or commit the review batch

Start with the active task and one result the caller can verify. The [provider generator workflow](effect-native-development.md#change-a-provider-generator) traces that result to its source before the first code edit. The checks below apply to the first operation. Fix any defects there before the change reaches another resource.

Organize the batch around changes that must work together. Keep a changed interface with the callers migrated to it, because reviewing either part requires the other. Keep changed tests with the implementation they exercise.

Make batches easy to review and size them so review can advance without breaking related work into disconnected files or producing one large dump.

When the user has staged selected work, compare the index with HEAD and the working tree with the index. Inspect both versions of a partially staged file and check whether its imports require untracked files. Preserve the user's staging choices. When preparing a batch for integration, validate the proposed staged contents independently so that local files cannot conceal a missing dependency.

Keep the batch in the working tree until the user requests staging or a commit.

## Check for clamped code

Clamping means statements from different logical steps are stacked together without a blank line between them. Keep the statements for one step together. Insert a blank line where the next step begins. For example, keep the statements that recover a queue name from its URL together, then leave a blank line before collecting tags.

- [ ] Read every changed function and test for missing logical breaks after formatting. Apply the same check to generated code and fix missing breaks in the generator. When spacing is the issue, inserting the blank line completes the fix.

## Required behavior and public APIs

- [ ] Compare the completed implementation with the accepted requirements through the public API the application is supposed to use. Follow the call to the result its consumer receives. Restore missing behavior within the assignment. Report a conflict that needs a user decision before changing the required API or narrowing what counts as complete.

- [ ] Read the resource test beside the application declaration. Exercise the declaration form the application uses, since a property on a parent and a separate resource can have different lifecycles. Verify which provider values change and which state the stack preserves.

- [ ] Trace successful returns to the work they claim to complete. Replace placeholder results, unexecuted Effects, or successful defaults that skip required work with calls to the responsible production services. Verify the actual result and saved state; a method name or return type does not establish that the operation happened.

- [ ] Check whether callers must perform engine procedures after a cleanup or type repair. Keep registration, declaration isolation, preparation, and output resolution inside the engine where the accepted design assigns them. Fix the service composition if a caller must invoke an internal procedure to use the public API.

- [ ] Compare resource-specific branches with the general capability required by the assignment. Move behavior implemented only for an example into the responsible core service or generator. Verify that other supported resources use the same implementation. Keep examples as consumers of that capability.

- [ ] Resolve changed imports to their existing declarations. Stop the affected implementation when a declaration is missing and report the missing reference. Keep deleted symbols absent until the user supplies a reference or authorizes their implementation.

## Review what a resource policy adds

The [resource management development guide](effect-native-development.md#combine-generation-declarations-and-code) requires a resource that follows an existing lifecycle to use that lifecycle through its definition and generator inputs alone. If a contributor still has to assemble the lifecycle by hand, treat that as a design defect and fix it before extending the pattern to another resource.

- [ ] Read the generated SDK operation and its input and response schemas beside the resource declaration and policy. Trace a nested or optional field through a write and the next read. Check the full contract for fields that a handwritten list silently drops. Remove duplicate schemas and validators. When only the names differ, declare the mapping once where the generator reads it.

- [ ] For a resource described only by the SDK, check how the declaration is derived from the selected operations. Record choices the SDK leaves open in declarative configuration. For example, a job request can identify an earlier run to retry. The stack must save the ID returned for the new run. Trace both IDs through the generated declaration and the retry path.

- [ ] Compare two policies that use the same lifecycle. Follow their callbacks into the shared service. Check who decides when a write is confirmed and what a retry can recover from saved state. If both callers coordinate the same steps, move that sequence into the service. Check that the generator emits definitions that select the shared operation.

- [ ] Inspect the work inside each Effect callback. Reject a policy that rebuilds an SDK request field by field inside `Effect.gen` or uses nested `Option` callbacks to reproduce a schema default. Use the canonical schema for conversion. Keep the decision to reset a previously managed setting in the resource definition, since an omitted field alone cannot establish what the stack owned.

- [ ] For each handwritten operation, identify the provider rule the [shared lifecycle](../application/generation-architecture.md#generate-lifecycle-operations) cannot express and the consequence of omitting it. For example, a running job may require cancellation before deletion. Keep that decision at the deletion step. When several resources follow the rule, implement it once and check that each definition can select it.

- [ ] Trace how the runtime finds each resource's management definition. A new type that uses an existing lifecycle must leave provider Layer composition unchanged. Check that the stack loads definitions by type and can manage a resource it knows only from saved state.

- [ ] Before accepting a claim that policy development is simpler, show what the next resource author can omit. Point to the definitions that use the same implementation and explain which provider decisions each author still has to make. If the author must reproduce the same procedure inside callbacks or configuration, reopen the shared design.

## Effect types and service composition

- [ ] Inspect changed Effect and Layer types for manual success, error, or dependency declarations, casts, and caller annotations that hide missing services. Remove those declarations and supply the dependency in the operation or Layer that needs it. Construct dependencies before their consumers and check that the producing operation infers its public types without any or unknown.

- [ ] Check unnamed exported types at the export that produces them. Expose a smaller service or domain value whose public contract the consumer can name, while preserving its required operation and inferred types. Remove handwritten reconstructions of Layer requirements or repeated type parameters used only to transport the service graph.

- [ ] Follow state written by an operation to the service its consumer reads. Ensure both use the same instance in the shared Layer graph. Replace consumer-local graphs, copied state, and captured contexts used to bypass dependency composition with the established service connections.

- [ ] Follow subscriptions, watchers, and other persistent streams through replacement and shutdown. Keep their fibers scoped, or retain and interrupt the active fiber before replacement. Correct work that survives its owning scope or continues under an old identity; remove daemon forks used for that work.

## Operations and generated contracts

- [ ] Read each changed service method with its callbacks and callers. Keep validation, decisions, dependency calls, and the completed result together. Put reusable domain work in public service methods. Ensure the constructor returns its public API explicitly and each method returns a named final value with an explicit domain type.

- [ ] Inspect lint fixes for deeply nested callbacks, unrelated inputs collected into an object, or helpers added only to silence a diagnostic. Rewrite the affected operation through readable native Effect composition. Preserve execution order and keep local parsing and decisions beside the work that uses them.

- [ ] Read each changed operation and its generated result from top to bottom. Give a condition a name that states the resource rule, then keep the value or failure it selects beside it. Use a local name when a nested expression makes the reader reconstruct a schema or request before they can see what it does.

- [ ] Check conditions that combine several independent tests. Give each reusable rule a named predicate and use Effect's `Predicate.Struct`, `Predicate.and`, or `Predicate.or` to compose the rules. The branch should read as a decision, such as accepting an IMDS token request, and reuse any predicate that another branch needs.

- [ ] Read each rejection condition as a rule a caller must satisfy. For example, a configured value prefix requires a string property with a relationship at that exact path. Express the conditions in those terms and keep the typed failure beside the decision. Check that a reader can identify invalid input without reversing several nested tests.

- [ ] Read the generator beside one emitted module. Check the source comment where the generator makes a domain decision and the emitted documentation where the application author uses the result. For a generated import, follow the imported symbol to the expression that needs it and document the reason for that dependency beside the owning block. Cite the checked-in library guide or API that supports the operation. Apply the [code documentation requirements](code-documentation.md) to both files.

- [ ] Check validation against the canonical schema for the domain. Replace copied contracts and local validators that make a business decision with that schema and the responsible service operation. Preserve the typed failures promised to callers instead of hiding them through fallback values.

- [ ] Review generator changes with the contracts their consumers import. Make corrections in the generator and reproduce its output through TypeScript AST operations and Effect schema compilation. Remove hand-edited generated contracts and source templates. For AWS operations, verify the generated Smithy contract is executed by the internal client under the [AWS resource contract](../application/aws-resource-lifecycle-management.md).

## Evidence and completion

- [ ] Use [What each test proves](testing.md#what-each-test-proves) to classify evidence by the public operation and the result asserted. In the review, identify the automated cases that ran and record one-off provider checks separately.

- [ ] Reject new or expanded unit and integration tests for [routine, low-level resource management changes](testing.md#choose-resource-management-coverage). Reviewers **must not** request or perform test reruns for these changes. For other resource management changes, check which specific regression the test can detect.

- [ ] Check each test title against the action and the asserted result. For a [stack workflow](testing.md#structure-resource-management-tests), name the change the caller makes and the outcome the stack must preserve or produce. Remove assertions that only confirm fixture inputs or describe how the provider works.

- [ ] Follow each behavior test through the production operation. Use the shared fixture and real consumer so the test exercises that operation. Keep the provider responses the fixture needs. Verify the results the consumer receives after a write or a retry when the requirement covers those outcomes.

- [ ] Compare changed assertions, snapshots, and examples with the accepted behavior before accepting them. Correct evidence that merely follows the new implementation or uses an available internal API in place of the required public API. Add coverage only for a specific behavior gap under the [testing contract](testing.md).

- [ ] Run scoped Biome lint and the project Effect and TypeScript check. Follow the [linting workflow](linting.md) to determine whether a behavior test is needed. Confirm that the checks processed the completed changes. Retain valid results for unchanged work, repeat checks after relevant repairs, and report failures outside the batch without expanding the assignment.

- [ ] Review changed comments and documentation through the writing checks in [review-docs.md](review-docs.md#meaning-and-requirements).
