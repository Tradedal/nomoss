# Documentation remediation checklist

Review related pages together. A reader who starts at a README, follows a setup link and opens an example should be able to complete the same task across all three pages. Read them in that order with the requirements and implementation that establish the expected result.

Apply this review to guides, READMEs, AGENTS.md files and other repository text. Work through the checklist in order and correct each defect before you continue.

<a id="meaning-and-requirements"></a>

## Reader context and technical accuracy

Read each title with its opening paragraph, then repeat the check for each section. Can a reader tell why the first technical detail matters? If the text starts with a particular resource, error or command, establish what the reader needs to decide before you introduce it. A reference should answer the lookup implied by the heading. A procedure should give the prerequisites, the action and a way to check the result. A design guide should explain the constraint that led to a decision.

- [ ] Check what each page asks the reader to decide. Check that the stack guide explains how to declare resources and read their outputs. Keep runnable projects in `examples` and command syntax in `docs/cli`. A feature reference must explain what the SDK supports. Report measurements with the versions and workloads in `docs/benchmarks`. Keep design proposals with their task, contributor instructions in development guides and deployment steps in operating procedures. Verify claims about shipped behavior against the implementation.

- [ ] Read each directory README without following its links. Identify the task a reader can complete or the decision the page explains. If it only describes nearby files, move the actual instructions into the README and remove the duplicate, or remove the README when the instructions already belong elsewhere. Check that readers can still reach the instructions from the page where they need them. Apply the same test to any section that received material from the README.

- [ ] Compare the section with its purpose in the [documentation template](documentation-template.md). Move unrelated material to the guide that needs it. For example, a client coverage page should identify available service operations and limits. A stack deployment tutorial belongs in the examples. Verify the revised section in isolation and in sequence.

- [ ] Replace hollow statements and slogans with the facts they omit. For example, replace "ensures correctness" with what is checked and what happens when the check fails. Rewrite disconnected lists as an explanation of how the listed things relate. Explain software behavior through what starts the operation, what the software does, and what result the caller receives. Give instructions that state who acts, when to act, and what action completes the instruction. Rewrite the whole affected paragraph so its sentences develop that explanation.

- [ ] Replace gerund phrases with direct verbs. Name the actor and show what happens next. Put each condition beside the action or result it affects. Preserve the reason for that condition if you split the sentence.

- [ ] Replace invented terminology with the established name for the same concept. Verify names against their declarations, repository usage, and the relevant library or protocol documentation. Read external package documentation in `refs/` first. Keep identifiers exactly as declared, use the same term consistently, and explain unfamiliar terms before you rely on them.

- [ ] Correct factual claims that disagree with the operation or contract they describe. Read the relevant evidence to establish the correction. Mark planned behavior as planned, and describe an implementation defect together with the behavior it prevents. Remove unsupported assertions and retain supported facts and the reasons that connect them.

- [ ] Expand vague restrictions such as "unsupported" or "invalid" into an explanation of the affected action and its consequence. State whether the API omits the operation or rejects a call. For a rejected call, explain the condition that causes rejection and the failure the caller receives.

- [ ] Replace implementation narration in specifications with the required behavior and its reason, following the [specification guide](spec-writing.md). Rewrite API explanations around how the caller invokes the operation and interprets its result, following the [source documentation guide](code-documentation.md). Repair operating instructions with the steps and commands needed to complete the operation. Replace vague agent instructions with the action to perform and the condition that determines when it is complete.

- [ ] Read the title and first paragraph together. Start with the problem the reader needs to solve or the result they want to check. Put setup details beside the first step that requires them. For each paragraph, identify what the reader would miss without it. Cut repetitions and remove detours that interrupt the task. Apply the humanizer skill and [prose guide](unslop.md) to the complete revised prose.

## Review and stage the final text

- [ ] Follow the incoming link and read the rendered page in order. Before each example, check that the reader knows what they want to change, why it matters and what the previous step established. Read the page again after each correction. A successful command verifies the example only. Check separately that the explanation gives the reader enough context to interpret the result.

- [ ] Correct broken links and examples that disagree with the explanation they demonstrate. Run the documented checks affected by those corrections, and retain passing results for unchanged work.

- [ ] When the user requests staging, stage or restage only the requested files after you complete the repairs and self-review. Read the staged content to verify that it contains the reviewed corrections. Repair and recheck any defect found there before you stage the files again. Preserve unrelated staged and unstaged work.
