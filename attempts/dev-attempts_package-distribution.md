# What applications need from an SDK package

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

When handing off work from an agent worktree, record the branch, reviewed commit, target branch, and validation results beside the affected task. Follow [Worktree handoffs](../docs/development/worktree-handoffs.md) to record the integration result.

## Scope statement

An application that supplies its own credentials can already send signed requests through [Fetch](../providers/aws/sdk/client-core/awsClientFetch.ts). Installing the [cloud SDK](../providers/aws/package.json) still brings in the Node platform, even when the application runs in a browser. The same package also contains the code Nomoss uses to manage infrastructure.

The goal is **minimal mandatory dependencies with maximum reuse of Effect.** An application should be able to call an API with the runtime it already uses. Nomoss should maintain the parts of the client that depend on the service protocol and rely on Effect for the behavior it already provides.

## Direction

An SDK gives an application access to an API. A stack provider uses that API to bring a resource into the state described by a Nomoss stack. An application that only calls the API has no use for the provider.

The proposed cloud SDK keeps the service catalog together. The reason to offer a capability separately is that applications can use it independently and avoid a significant cost by leaving it out.

## Completed work

The published `0.0.12-dev.5` cloud SDK occupies 462.98 MB before dependencies. TypeScript declarations account for 304.82 MB.

## Tasks

### Choosing a package

- [ ] A developer looking at a service listing cannot tell which resources Nomoss can manage from the availability of an SDK client. An API may support updating a resource long before Nomoss knows which changes require replacing it. That distinction matters to someone deciding whether they can put an existing resource under stack management.

  The [package guide](../docs/application/provider-packages.md) currently explains which imports belong to the client and which belong to the stack provider. The decision comes earlier, when a developer searches for the service and reads the package description.

### The cost of a direct API call

- [ ] Applications that only call an API still download the resource management code because the cloud and payments packages each combine two products. Changes to stack behavior also give SDK users a new package version to assess even when the API client is unchanged.

  A payments application can update a product directly. A stack managing that product also has to compare its declaration with saved state and decide whether an update is necessary. Only the stack uses that policy.

- [ ] Browser applications install Node dependencies they cannot use because the cloud SDK includes support for local profiles and native HTTP connections. The cost applies even when the application supplies temporary credentials and sends every request through Fetch.

  Authentication and transport are independent choices. A developer using a local profile can still use Fetch. A server that receives credentials from its host may need HTTP/2 without ever reading a profile.

### Responsibility for SDK dependencies

- [ ] A lower dependency count can leave Nomoss maintaining a second implementation of behavior that Effect already provides. Every difference between the two then becomes a problem for applications that expect the SDK to behave like the rest of their Effect program.

  For example, several clients can share a renewable credential session. If each client manages its own lifetime, the same application can end up refreshing the same credentials several times.

- [ ] Treating a required protocol library as optional transfers a service requirement to the application author. An operation can then type-check and still fail on its first request because the SDK lacks the means to encode it.

  The application chooses which operation to call. The remote service determines which encoding it accepts. A developer using a typed client has no reason to know which library supplies that encoding.

### Gaps between generated clients and published imports

- [ ] A service can be missing from the published SDK even though its model is present because contributors have to register the same service twice. A similar omission can leave a generated module unavailable to applications that import the package.

  The [service catalog](../tools/awsServiceResources/awsClientPackages.ts) repeats identifiers from the pinned models. It also records which services have a separate definition module, a fact the [compiler](../tools/awsCloudControl/clientModuleDefinition.ts) already knows. Contributors have to keep those records in agreement every time a service changes.

### The size of the cloud SDK

- [ ] Applications pay the installation cost of all 435 clients even when they use one service. For example, the S3 client files occupy 2.17 MB before shared code, yet importing that client requires the entire 462.98 MB package. A smaller application bundle offers no relief during installation because the package manager has already unpacked the archive.

  Nearly two thirds of the archive consists of TypeScript declarations. Another 81.83 MB consists of generated source files with matching declarations. Some public types still depend on source because they exceed the compiler's declaration size limit. The distinction matters because developers rely on those types to catch invalid requests before they run.

### Availability of an experimental release

- [ ] A published provider is unusable while the SDK version it requires is missing from the registry. A partial release can therefore leave developers unable to run the example in the package guide even when they follow it exactly.

  The experimental release changes package names across the project. Its examples are useful only when the packages they refer to are available together.

- [ ] Private project details can reach a public registry through generated files that never appear in the package description. An approval based on the description alone gives the release owner no way to spot that disclosure.

  The material readers can access includes the contents of the published archive as well as the release notes.

## Release handoff

Commit `306c0f51` on `docs/package-consumption` contains the separated packages, their generated modules, and the archive checks. The [package guide](../docs/application/provider-packages.md) identifies the unscoped `nomoss` engine and the scoped SDK and provider packages. The AWS SDK archive contains 149.6 MB of files before dependencies.

The checkout is `.nomoss/worktrees/package-consumption`. The release owner integrates the changes with `origin/dev` at `6380a8ee` and preserves the stable release metadata. The package checkout passed 35 focused tests, the generator guard and focused type check, npm installation and consumer checks for the SDKs and stack providers, and the archive privacy scan. The staged preview archives passed the same consumer checks with the published `nomoss@0.0.12-dev.6` engine.

- [ ] Adapt the AWS imports added on the integration branch and export the Route 53 adoption helpers from `@nomoss/aws-provider/adoption`. Build and verify the stable archives from the integrated source before staging them in npm.
