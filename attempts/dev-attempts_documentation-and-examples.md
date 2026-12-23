# Nomoss documentation and examples rebuild

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

The [project README](../README.md) and the AWS references now cover the project introduction, infrastructure support and SDK capabilities. The guides distinguish project setup from deployment, direct SDK access and contributor procedures. Live provider verification remains open. Preserve edits outside the assigned pages. Record progress here and leave CLI implementation and closed trackers alone.

The working branch is `docs/rebuild-documentation-and-examples` for [PR #78](https://github.com/Tradedal/nomoss/pull/78) against `dev`. Use `e84c527d`, the revision before the rebuild, to identify useful material that readers may have lost.

## Direction

1. Start with the [review requirements](#review-before-completion-or-publication) for every page. Before writing prose, check each proposed section against the reader's decision. Stop if you cannot explain what the reader would lose by omitting that section. The examples in the tasks test whether readers can find answers. They do not prescribe headings or require new walkthroughs.
2. Give each explanation one home. A project introduction explains why someone would use Nomoss. A package README helps a developer use that package. A tutorial walks through a change. A reference answers a lookup. When a section answers another page's question, check that the destination contains the explanation and link to it. Preserve the context readers need to understand the link.
3. Apply each correction wherever the same problem occurs within the assigned scope. Keep the facts readers need to interpret the result when you remove unnecessary commentary. Identify the unanswered question before adding material. Stop if the proposed revision repeats a rejected approach under a different heading.

## Completed work

- [x] Stack authors can [preview a change](../examples/stripe-billing/preview.md) and [run stack commands](../docs/cli/stack-commands.md). The [provider reference](../docs/providers/provider-packages.md) distinguishes managed resources from [direct SDK calls](../docs/sdk/aws-sdk-client-coverage.md). The [framework design](../docs/design/resource-lifecycle.md) explains how Nomoss tracks a deployment across runs. The diagram generator verified both diagrams at their new paths.

- [x] The [TypeScript preview](../examples/stripe-billing/preview.md#review-the-proposed-change) shows the product name and the action in the same plan. On Node.js 24.15.0, two different names appeared under `Membership` with the action `create` because neither preview deployed the product. The preview and the Stripe and Tastytrade SDK scripts passed strict TypeScript checks with Effect 4.2.1 and the published 0.0.13 packages. The standalone [AWS](../providers/aws/README.md#first-project) and [Stripe](../src/providers/stripe/README.md#first-project) projects passed strict TypeScript checks and previewed their resources with published packages at version 0.0.14 and 0.0.13 respectively.
- [x] The [stack command guide](../docs/cli/stack-commands.md#repository-setup) provides shared checkout instructions. The queue preview found existing state, the workflow preview showed its role dependency and the Items API handler bundled locally. The Stripe preview proposed four resources. The AWS, Stripe and Tastytrade SDK modules loaded locally.
- [x] The [resource guide](../docs/stacks.md) explains the Items API's table references. The [lifecycle guide](../docs/design/resource-lifecycle.md#plan-execution-and-recovery) explains how to resume an interrupted deployment.

- [x] The earlier rebuild passed the project typecheck, scoped Biome checks and 24 CLI and stack lifecycle tests. Local links and headings resolved, both generated diagrams matched their sources and the four public media files matched their repository copies. These results apply to the versions checked during the rebuild.

- [x] The [project introduction](../README.md) explains how teams review infrastructure changes alongside their application. The deployment recording shows the result. [Providers and SDKs](../README.md#providers-and-sdks) explains how the generated Effect-native SDKs power deployments. The [resource guide](../docs/stacks.md) and [Items API exercise](../examples/items-api/README.md) cover table references and route changes. The rendered README retains the logo, diagram, recording and links to the preview and provider projects.
- [x] [AWS resource coverage](../docs/providers/aws-resource-coverage.md) distinguishes HTTP and WebSocket APIs from REST APIs and identifies which security group changes Nomoss can manage. The service comparisons describe replacement requirements checked against the [management catalog](../providers/aws/generated/managementRegistry.ts), provider policies and resource declarations.

- [x] [AWS SDK service coverage](../docs/sdk/aws-sdk-client-coverage.md#find-a-service-operation) connects service imports to their client methods. The S3 section explains how the application tracks each uploaded part. The Route 53 section identifies the key that must be active before the service can sign a zone.
- [x] [AWS SDK feature support](../docs/sdk/aws-sdk-feature-support.md#http-clients-and-streams) identifies the HTTP/2 Layer, region and credential provider for Kinesis. It explains when the application must resend an upload. The [AWS SDK benchmark report](../docs/benchmarks/aws-sdk.md) compares startup size, total deployment size and request latency for three workloads.

- [x] The [queue](../examples/queue/README.md#aws-sandbox-configuration) and [workflow](../examples/state-machine/README.md#deploy-the-role-and-state-machine) explain which profile and region each deployment uses. The SDK guides cover direct API calls and configuration. The standalone command pages and local file tutorial have been removed. The [README guide](../docs/development/spec-writing.md#images-on-github-and-npm) explains when an image needs a new URL. The [release procedure](../docs/operations/releasing.md#verify-readme-images) covers the file comparison. The logo matches tag `v0.0.7`.

- [x] The project links directly to the preview and CLI. The [benchmark procedure](../docs/development/testing.md#aws-sdk-performance-benchmarks) gives the report server command.

- [x] The [AWS client tracker](dev-attempts_aws-client-designs.md) now holds the eight standalone SDK proposals alongside their validation records. The [walkthrough guide](../docs/development/design-walkthroughs.md#walkthrough-review) keeps future proposals with their task. The [review checklist](../docs/development/review-docs.md#reader-context-and-technical-accuracy) requires evidence from the public API before a proposal can establish feature support.

- [x] The [generator design](../docs/design/generation-architecture.md) explains how the generated SDKs execute stack changes. The [schema checks](../docs/development/sdk-schema-emission.md) cover inspection and regeneration. The [ownership contract](../docs/design/resource-operations.md#adoption-of-existing-aws-resources) explains what survives teardown and the [AWS adoption procedure](../docs/operations/aws-resource-adoption.md) gives the steps for each resource.

- [x] The [AWS SDK guide](../providers/aws/sdk/README.md#service-imports) explains when to import one operation or a full client. The [schema guide](../docs/development/sdk-schema-emission.md#inspect-the-schemas-for-one-operation) distinguishes inspection from regeneration. The [testing guide](../docs/development/testing.md#generated-metadata-checks) identifies the Registry file the queue catalog test reads.

## Tasks

### Review before completion or publication

- [ ] A command or directory alone does not justify an example. Identify the application task first. Remove examples that only demonstrate a command, and leave them out when no application task requires a replacement. Apply the [directory README check](../docs/development/review-docs.md#reader-context-and-technical-accuracy) before adding or retaining a page. Read the parent and its children together. Identify where the reader gets the answer and remove any intermediate page that only repeats the file list, even in prose. Verify the direct route to the answer and check the destination for a displaced list. Read the rendered title and introduction together. Remove any paragraph that repeats the title, describes the repository without advancing the task or sends readers to a different task before they can verify the result.

- [ ] Check each explanation for filler such as "you use" or "you can use". Name the component and explain what it does for the reader. For example, "You use the definitions to declare resources" leaves the benefit unexplained. "The definitions tell TypeScript which properties each resource accepts" gives the reader that information. Keep direct instructions where the reader has a specific action to take. Reread the whole section for the same pattern.
- [ ] Before editing each page, read it in full and follow the links that bring readers there and take them to the next step. Record its intended reader and the decision it supports beside its task if either is missing. Compare the page with the earlier revision. Identify useful content at risk and the destination for any material that needs to move. The [original audit](documentation-and-examples/audit.md) records where the setup instructions and examples disagreed.
- [ ] Read the rendered revision from the reader's starting point. Answer the task's review questions using only what the reader sees. Follow each link needed for the next step and verify that the destination supplies the promised information. If a table needs an explanation of support or an empty cell could mean either full coverage or missing information, resolve that ambiguity before proceeding. Remove qualifications that change no decision.
- [ ] Before marking a page complete, record the answer a reader can now find, the section that supplies it and where any displaced material remains available. Record unresolved gaps beside the open task. A working example establishes that its instructions run. A link check establishes that the destination exists. Neither establishes that a section belongs on the page.
- [ ] Before a requested push, compare the final diff with the assigned scope and the page decisions above. Keep the task open if the rendered page still fails a review question. Record the reviewed revision and the checks that apply to it. Follow the [branch handoff procedure](../docs/development/worktree-handoffs.md#report-progress) for the action the user authorized.

### Sandbox verification

- [ ] Complete the live AWS exercises in a designated sandbox. Use an unused queue name and workflow, an existing public hosted zone and separate hostnames for Nomoss and CDK. Confirm the updated timeout, the workflow's ready result and the same item before and after the route change. Remove the exercise deployments from their original state stores.
- [ ] Complete the optional provider exercises with sandbox credentials. Compare the Stripe portal with the returned price IDs and confirm deactivation after deletion.

## References

Use the [writing guide](../docs/development/spec-writing.md) to distinguish package instructions from project content. Apply the [documentation template](../docs/development/documentation-template.md) to the relevant kind of page and the [review checklist](../docs/development/review-docs.md) to the finished text. Check the [plain English rules](../docs/development/unslop.md) and apply the humanizer skill before saving.
