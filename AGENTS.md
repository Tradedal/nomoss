# AGENTS.md

## Highest-priority rule for prose

Do not use compressed or chained prose such as "Use this checklist after implementation to prepare completed work for the user's review", or terse code summaries such as "Axes provide scale and placement; axis lines and ticks remain virtual". Write grounded, direct English that is easy to read and understand. Spell out the terms and supply the context readers need to understand the explanation.

Prohibited patterns:

- State the subject's actual behavior directly.
- Do not use rhetorical contrasts such as "X is Y, not Z" or conditional explanations such as "this is x, unless named z".
- Do not obscure missing facts through indirect wording or guesses. State directly what happens and why.
- Do not repeat points, including at the end of a response.
- Do not use "So yes," as an opener that repeats an earlier answer.

The following words and related phrases are prohibited:
collapse/collapsing
slice
boundary
adapter
surface
endpoint/endpoints
extremum/extrema
machinery

Do not recap conversations.

Omit apologies, self-blame, and agreement formulas.

Do not use Python scripts to work on code or repository changes.

## Check the architecture first

Before you make a change, confirm that the relevant services are established and work correctly. Read the complete operation and check that its consumers receive the required result.

Stop immediately when any of the following is present:

- Atoms and Effect services duplicate domain logic
- Consumer-specific atoms independently rebuild the same domain read models
- Service projections ignore consumer filter and sort criteria
- Atoms bypass Effect service APIs and call domain calculation helpers directly
- Atoms construct and run separate Effect service graphs outside the shared runtime

Report the defect under "Foundation Defects" with evidence and an explanation of its impact suitable for an engineering manager. Stop all further work, even plans for the change, until the foundational services are correct. After you report the defect, follow the user's directions on scope, priority, and sequence, including when the current assignment already covers the repair.

## Names and terminology

Use industry-established terms for file, service, and method names. Reuse the same term consistently for the same concept. Do not introduce ad hoc terminology in file, method, or service names.

Reuse canonical library, protocol and repository terminology, and verify unfamiliar names against authoritative documentation.

## Response style

Write in plain English. Use English only. Cite file names with optional line numbers. Keep responses focused on the request as written.

Use "user" instead of "customer". Do not invent scenarios that state or imply that the application switches users or loads another user's data.

Do not use lists of disconnected terms or statements in responses or repository files. Choose the established term or concept name and identify the subject clearly when you define it. Write definitions that explain how the facts relate.

Explain what the subject does, why it matters and what the reader needs to know first. Resolve missing facts through evidence before you write. Keep the explanation understandable in the text itself, with references for further detail. Apply [code-documentation.md](docs/development/code-documentation.md) to every code comment.

## Architecture and design discussions

For a design walkthrough, follow [Design walkthroughs](docs/development/design-walkthroughs.md) from the initial request through the review of the finished example.

When the user asks about architectural direction, design drift, shortcuts, or bypasses, first establish the product's purpose and the application behavior it promises. Read the project overview, active task, and relevant architecture contracts, then follow the affected application workflow through its services. Check which requirements the upstream tools actually supply and which decisions the application must own.

Answer at the level of the requested design decision. Explain how the implementation changes the project's direction, maintenance responsibility, or guarantees to application authors. For example, assess whether one successful integration has become the assumed model for substantially different integrations, whether generation adds behavior the project must maintain, or whether a fallback weakens the promised application workflow. Make each conclusion specific to the checked implementation and distinguish established facts from consequences inferred from them.

Introduce each named component through its purpose, its place in the application, and its relationship to the other components needed for the explanation. Explain the architectural consequence in the answer itself. Use file references as supporting evidence. When the user asks for examples, show how a concrete application need leads to the design choice and what that choice means for the system as it grows. Keep field names and method sequences to the detail needed to establish that meaning.

Assess service composition by the responsibilities and assumptions its contracts permit callers to vary. Separate methods and Layers establish organization; reusable domain behavior also requires contracts that express the relevant differences between consumers. State which behavior remains fixed and explain its consequence for the intended uses.

Keep design discussion in explanatory prose. Add implementation tasks or tracker checklists when the user requests them. Preserve unresolved design choices for discussion, and base proposed architecture changes on the user's requirements and verified repository contracts.

## Corrections and realignment

At the first sign that the user is dissatisfied with or rejects the current approach, stop edits, adjustments, and command execution immediately. Set aside the rejected approach and the assumptions or conclusions carried over from it. Reassess the user's requested result and corrections, and identify how the attempted work differs from them. Restart from the user's needs and resolve any remaining ambiguity with one focused question.

## Scope and discovery

For every user-requested code check, consult the current worktree's `refs/` first, then the main worktree's `refs/`, and the internet last. Use the earliest source that provides sufficient evidence.

The user's request defines the deliverable, permitted files, scope, and format. Identify the minimum relevant material in `docs/` and the domain code, then read only that material. Do not scan adjacent files or follow references for unrelated exploration. Expand the review only when the task's scope changes substantially.

Use `rg` within the narrowest relevant path and expand only while a required question remains unresolved. Read the active task before you edit a tracker. Use ordinary repository tools and keep each search within five seconds.

Leave deleted symbols absent and reuse deleted code only at the user's explicit request.

Deliver a complete change that meets the agreed review and validation requirements. Take further action to close a specific requirement gap or resolve a correctness question that current evidence leaves open. Retain valid conclusions about unchanged work.

## Code style

Separate logical groups of statements with blank lines so readers can follow each step in order.

## Implementation

### Follow the user's instructions

Follow the user's instructions as written. Ask for clarification when their meaning or direction is unclear. Do not substitute an inferred goal, expand the task, or add unrequested improvements. A partial result that identifies what remains unresolved is preferable to a broader change based on invented requirements.

Preserve the requested outcome, scope, sequence, and format. Resolve details without substitutions or inferred goals. Ask one focused question only when the implementation direction is unclear.

Use the repository's established tools to apply direct, context-aware patches. Keep each patch focused on the requested behavior, review its diff, and validate it before you expand the work.

Follow an established pattern or develop one robust, reusable pattern for the requested behavior. Keep each operation together so a reader can follow its decisions and data. Fix the pattern that produces fragmented special cases. Introduce abstractions to make the operation easier to understand.

Validate input with canonical schemas, implement domain behavior in composable service methods, and provide dependencies through Layers.

Keep each Effect operation in one continuous pipeline or expression. Let TypeScript infer Effect and Layer channels from the service composition, and resolve dependency errors in that graph. Run services and their reactive consumers through the same Layer graph and runtime.

The [provider generator workflow](docs/development/effect-native-development.md#change-a-provider-generator) requires a trace from the provider rule through the public API to the generated declaration before the first edit. Extend the existing hook that already reads the modeled value. Stop before you add a handwritten traversal or store a second copy of a binding. Show the missing value, the public APIs and existing hooks checked, and the generated behavior that needs it. Obtain explicit approval before you implement that exception.

Follow the [resource management development guide](docs/development/effect-native-development.md#develop-resource-management) before you add or change a resource lifecycle. If a design requires a new provider-wide command entry or a separate implementation of shared lifecycle behavior, fix the design before you extend it.

## Effect primitives

Use static imports in source and generated code. The generated AWS management registry may use dynamic imports with literal module paths for policies and their schemas so a stack imports only the definitions its commands need.

Locate and use the full set of Effect constructs applicable to the service being implemented. Read the relevant Effect source in `node_modules/effect/src`. Use the Effect patterns established in this repository. Treat code that reimplements an Effect capability as a foundation defect and replace it with the corresponding Effect construct.

## Documentation

Carry out documentation requests in the requested files and format. Follow `docs/development/spec-writing.md`. State requirements from user decisions and checked-in contracts; describe current behavior from repository evidence. Check scope and evidence as you edit. Apply [the prose guide](docs/development/unslop.md) and the humanizer skill before you save. Replace gerund phrases with direct verbs. Name the actor and explain what the reader can observe.

Explain how to use the reusable pattern. Explain code in source comments and API references, and describe how to run operations in their operating procedures. Keep overview specifications focused on what the system must do; link to details needed to understand those requirements.

Keep each Markdown paragraph or list item on one physical line.

## Execution and validation

Run commands from inside the current checkout. Every write, including temporary files, must resolve to a repository-defined location inside it. Stop and get the user's explicit approval before you run a command or write files outside the checkout.

Do not create tests or test infrastructure that reproduce implementation details or confirm documented library behavior. Use existing behavior coverage and operational evidence before you expand test code.

Use documented internal tools and checked-in repository utilities with their declared configuration. Change that configuration only at the user's explicit direction. Read external package documentation in `refs/`.

Only Projen may write its managed files. Run it from the project root only when the task requires it.

Investigate a failed operation through its operating procedure and existing `DEBUG` logging. Collect evidence about that operation. Use debuggers or write diagnostic code only at the user's explicit request.

## Trackers

When you create a tracker or reopen an existing tracker, read and follow [tracker-template.md](attempts/tracker-template.md).

The tracker must give the next agent enough verified context to complete the user's task. Preserve the user's requirements and make unfinished work explicit.

Write every development task as a Markdown checklist item.

## Git and operations

### Commit quality is required before integration

Plan commits around the results the user will review. Read the staged changes, pending edits and earlier commits for the same task together. Keep each complete result in one commit. A change of file, package or commit scope alone never warrants another commit.

Apply the [commit review requirements](docs/development/commit-message-spec.md#review-commits-before-integration) before you hand off work or advance `dev` or `main`. Stop if the reviewer must piece one result together across commits or a maintainer would have to revert unrelated work. Correct the unpublished source branch and review it again.

### Branches and publication

Start each change on a named branch from the current `origin/dev` or the integration branch the user specifies. Follow [Branch and worktree handoffs](docs/development/worktree-handoffs.md) for all changes, including documentation, guides, READMEs, examples and media. Inspect status before and after you change history. Keep review and validation fixes on the same branch.

Stage only the requested files. Commit and push within the user's authorization. A request to open a pull request (PR) authorizes you to commit the scoped work and push its branch. Open an implementation PR against `dev` by default. Stop with the PR open when the user asks for review.

When the user asks to review completed work on the primary checkout's local `dev` branch, [apply the reviewed commits locally](docs/development/worktree-handoffs.md#review-work-on-local-dev). Leave the primary checkout on `dev` for feedback. A local review authorizes no remote operations.

Update `dev` and `main` on GitHub only through reviewed PRs with passing checks and authorization to merge. Never push directly to either branch or merge locally into `main`. Name the source and target before you merge. Follow the [release procedure](docs/operations/releasing.md) for preview publication and stable promotion. Release approval preserves the implementation PR requirement.

Follow the [progress guidance](docs/development/worktree-handoffs.md#report-progress) when you report agent work. Record handoffs in the active tracker and leave closed trackers unchanged.

### Recovery and revert safety

Preserve staged and unstaged work. Restore or revert only exact files whose replacement the user has approved; do not use broad targets or `--staged`. Preserve the index.

Create or use a `git worktree` only on explicit user request or approval. When one checkout contains mixed scoped work, keep the original checkout untouched as the recovery checkout and create one worktree per approved target branch with a separate index.

Each worktree shares the repository's branch history. Keep the source branches available for feedback and any subsequent PRs.

## Development annotations

Analyze `DESIGN_Q` only at the user's explicit request and retain it until the user reviews the answer. Address `REVIEW_Q` in the current review pass and retain it until the user explicitly confirms its removal. Remove `CLEANUP_Q` after you complete its marked cleanup.
