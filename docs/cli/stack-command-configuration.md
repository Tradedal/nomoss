# Stack command configuration

Create `nomoss.run.ts` and export the result of `defineStack` from `nomoss/cli` as the default export. Give the stack a stable name, a `resources` Effect and a `runtime` Layer that supplies the stack operations and the services your resources need. Nomoss uses the name and the state store you supply to find the previous deployment.

If your stack always uses the same services, supply the Layer directly. When the runtime depends on the deployment target, supply a function that returns a Layer. Nomoss passes the value of `--target` to that function, or `undefined` when you omit the flag.

Run `yarn nomoss diff` beside the file to preview your changes. The [stack commands](stack-commands.md) load the module when you run an operation. State inspection and deletion use saved records without executing the `resources` Effect.

The [SQS example](../../examples/queue/application.ts) names its stack `native-queue`. Its `resources` Effect declares the queue and returns a callback that reads `queue.QueueUrl`. Nomoss evaluates the callback after deployment, when AWS has assigned the URL, and returns it as the [stack output](../stacks.md#output-values-after-apply) `queueUrl`.

## Embed stack commands in an application CLI

In the [example CLI](../../examples/commands.ts), `withStackCommands` attaches the standard operations to an Effect command. `Command.provide` supplies the provider and local state to the same runtime that prepares and applies changes.

Use `stackCommands` to configure each operation separately. The [Items API](../../examples/items-api/index.ts) resolves the current AWS principal and region for deployment commands, including deletion. Its `state` commands need only `ITEMS_STACK` and the local store. The [billing example](../../examples/commands.ts) supplies the Stripe provider to individual commands so `--help` works before you set a sandbox key.

For native AWS stacks, provide `AwsProviderLive` with credentials and HTTP transport. The queue pins its region to `us-east-1`. The workflow reads the region from its environment or profile.

## Stack outputs

A stack can supply `renderOutputs` to publish confirmed values after `create` and `update`. If the output write fails, rerun `update`. The CLI uses the saved values when the resources need no changes. If the application also supplies `renderCreateOutputs`, `create` runs that callback before `renderOutputs`.

## Deployment assets

For a Lambda deployment package, choose the [asset source](../../src/core/asset.ts) that matches your project. Use `Asset.fromPath` for a file or directory and `Asset.fromBuild` for a source entry point and its build settings. For source builds, install esbuild as a development dependency and launch Nomoss from a package script so it can find the executable.

`diff`, `create` and `update` prepare each asset and record its SHA-256 digest in the plan. Detailed output shows the source and digest. Apply uses the exact bytes from that plan. To deploy a later edit, prepare a new plan. The asset service skips builds for `dependencies`, `state`, `reconcile` and `delete`. Code inside the declaration can still run. For example, the Items API calls `bundleHandler` when `dependencies` and `reconcile` evaluate its resources.

Use `Asset.fromPath(directory, { preserveInternalLinks: true })` if a package depends on relative symbolic links. Nomoss rejects broken links and links that point outside the directory.

## AWS lookup and deployment roles

When an application uses separate roles for inspection and deployment, register the stack with [`withAwsStackCommands`](../../providers/aws/runtime.ts). It uses the target's lookup role for `diff`, `dependencies` and `reconcile`. The deploy role authorizes `create`, `update` and `delete`. Saved state inspection works offline.

For local Lambda ZIPs, set `bootstrap: "assets"` on the stack. Before Nomoss evaluates the declaration, both `create` and `update` check for bootstrap version 2 and the shared bucket. A failed check identifies the target and required version. Follow the [AWS bootstrap procedure](../operations/aws-bootstrap.md) to install the roles and choose a bucket.
