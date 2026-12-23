# Technical writing

Start with the information the title promises. A reader who follows a section link should understand which operation, decision or requirement the section covers. Follow the [documentation template](documentation-template.md) for the kind of document you are writing.

A coverage reference should let readers look up a service and identify what they can use, which configurations work and where they need another tool. Compare support with the provider's published capabilities. A list of the declarations Nomoss generates cannot establish how much of a service it covers.

A tutorial should follow one change through to a result the reader can verify. For example, a job that outlasts the SQS visibility timeout can reach a second worker. Show how to increase the timeout, check that the plan proposes an update and verify that the queue keeps its URL.

## Behavioral requirements

Use the user's decisions to establish what the software must do, for whom and under which conditions. Check current behavior against the repository. Identify planned capabilities explicitly and record unresolved choices in the assigned tracker with enough context to decide them.

When you combine requirements, preserve the reasons, scope and qualifications that affect how they apply. Translate feedback into ordinary English. Keep conversations, private project details and accounts of the investigation out of published documentation.

## Software behavior

Follow one operation through each paragraph. Introduce a resource or record before you rely on it. When one operation depends on another, explain which result it needs and why. A contributor who selects a field mapping, for example, needs to know how AWS treats that field on creation and update.

For a command, explain when to run it, what it changes and how to interpret its output. Put configuration and recovery beside the steps that need them. For an operating procedure, give the working directory, prerequisites and commands in execution order. Include the checks that establish success and the steps to remove any resources the exercise creates.

In an architecture specification, explain which constraint requires a particular library or service. In an API reference, show how to invoke it and use the result. Keep constructor details and Layer composition with the implementation or API. [Source comments](code-documentation.md) explain constraints the declaration alone cannot establish.

## Requirements and sources

Place a reference beside the claim it supports. Link to the authoritative schema for fields it defines. Identify the source of configuration values and define every variable and unit in a formula. For measurements, introduce the workload and alternatives before the versions. Explain which decision the comparison informs.

Use sentence case for headings and name the technical subject, as in [Request construction from the service model](design-walkthroughs.md#request-construction-from-the-service-model). Write each Markdown paragraph or list item on one physical line. Keep code, equations and tables in their required format. Replace field catalogues, pseudo-code declarations and decorative diagrams with an explanation of how the reader uses the information.

## Package READMEs

Use the npm package name as the title. Keep the centered Nomoss logo and slogan below the title. Copy the markup from the [project README](../../README.md) so the image loads from a public release on both GitHub and npm.

Open with the operation the reader can perform and the result they receive. Explain when to choose a neighboring package where the distinction affects installation.

### First example

Give the runtime version, install command and required settings before the first call. Use public package imports. A reader who starts in a new directory should know where to save the code, which command runs it and how to recognize the result.

For a provider, link to a runnable stack and explain which resources it changes and how to remove them. For an SDK, show one direct call with its inputs and result. For a supporting package, explain when the default client needs that package and where to supply it.

When a package supports both Effect and async TypeScript, export the operation from the first file and run it from a second file with `Effect.runPromise`. Explain how to use the result in an Effect program and what the script reports on failure. Run the files together against the published dependencies.

### Related documentation

Link to the next decision, such as which credentials to supply or which operations the provider supports. Keep measurements in performance references and generation procedures in the contributor guides. Compare the rendered README with the previous version. Check that readers can still find installation, configuration, examples and license terms. Confirm that the example uses published exports and that readers can follow links from npm and GitHub.

### Images on GitHub and npm

The project README pins its logo, demo and deployment diagram to public Git revisions. To replace an image, publish it at a new tag or commit before you change the URL. For a logo change, update the shared markup in each package README. [Compare the published image with the local file](../operations/releasing.md#verify-readme-images) before release.

For the deployment diagram, edit the [Mermaid source](../../media/nomoss-stack-flow.mmd) and export it as `media/nomoss-stack-flow.png`. The [AWS SDK diagram](../../providers/aws/sdk/README.md#aws-client-services) comes from the [HTTP transport dependencies](effect-native-development.md#effect-layer-diagrams). Its URL follows `dev`, so the new PNG appears when that branch receives the export.

## Prose conventions

Read the original and revised documents in full. Apply the [plain English rules](unslop.md), the humanizer skill and the [documentation checklist](review-docs.md) to the finished text. Replace gerund phrases with direct verbs. Name the action in each instruction and explain the result. Keep the rule numbers stable so existing references identify the same corrections.

Check the revised explanation against its source, then follow each link as a reader would. If a section points to an example, verify that its settings and result match the example.
