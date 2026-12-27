# Stack command configuration

To deploy a Nomoss stack from an Effect CLI, register the [stack commands](stack-commands.md) with the resource declaration and the services that execute it. Give every command for that stack the same stack name and state store. Otherwise, `update` and `delete` may look for the previous deployment in the wrong place.

The [SQS example](../../examples/queue/application.ts) names its stack `native-queue`. Its `resources` Effect declares the queue and returns a callback that reads `queue.QueueUrl`. Nomoss evaluates the callback after deployment, when AWS has assigned the URL, and returns it as the [stack output](../stacks.md#output-values-after-apply) `queueUrl`.

## Stack registration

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
