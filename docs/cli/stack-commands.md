# Stack commands

Nomoss compares the resources in a stack with its last deployment. Run `diff` before you deploy to see which resources Nomoss would create, update, replace or delete.

## Repository setup

The examples require Node.js 24 or later and Yarn. From the root of the [Nomoss repository](https://github.com/Tradedal/nomoss), install the dependencies and list the available commands:

```sh
yarn install --immutable
yarn nomoss --help
```

## Choose a stack

Run `yarn nomoss diff` in the directory that contains your [stack definition](stack-command-configuration.md). Nomoss reads the default export of `nomoss.run.ts`. To work from the repository root, pass a file path after the operation or use `--config`. These commands show the same plan:

```sh
yarn nomoss diff examples/resource-policies/nomoss.run.ts
yarn nomoss diff --config examples/resource-policies/nomoss.run.ts
```

The [resource policies example](../../examples/resource-policies/README.md) shows how to create the stack, try a deletion and verify the result. Its local state stays in the repository’s `.nomoss/state` directory whichever command you use. For the other repository examples, run `yarn examples --help`.

## Review and apply infrastructure changes

For example, before you increase an SQS queue's visibility timeout, check whether Nomoss plans to update the existing queue or replace it:

```sh
yarn examples queue diff
```

Here `queue` selects the [SQS example](../../examples/queue/README.md). Nomoss compares the declaration with the saved deployment for the stack named `native-queue`.

Use `diff --detailed` to compare declared properties with saved state. The plan redacts protected values and marks references that need a provider result. [The queue exercise](../../examples/queue/README.md#visibility-timeout-of-60-seconds) shows what the plan looks like after you change the timeout.

Use `create` for the first deployment. Once Nomoss has successfully deployed at least one resource, use `update` to apply further changes or resume an interrupted deployment. Review removals with `diff` first. When you omit a resource from the declaration, the next deployment can delete it. Both `create` and `update` prepare a fresh plan, print it and execute it in the same command.

If the saved state changes after Nomoss prepares a plan, the plan is no longer valid. Run `diff` again to see how the new state affects the proposed changes.

When a change requires replacement, the plan identifies the resource to replace and shows the order of its creation and removal operations. A resumed plan lists the operations that still need to run. Nomoss checks the values supplied by dependencies again during execution.

Independent creations and updates run in parallel. Set `NOMOSS_MAX_CONCURRENT_ACTIONS` to a positive integer to limit them, or to `1` for sequential execution. A dependent action can count as unchanged if the values it receives match the saved request. Nomoss skips that provider call. A plan with no actions reports all retained resources as unchanged.

## Stack state and dependencies

When a deployment stops partway through, use `state list` to see which resources succeeded and which operation was in progress. For details about one resource, pass its logical ID to `state read`. For example, `yarn examples queue state read Queue` shows the queue's provider identifier, properties and outputs. Nomoss redacts protected values. If the ID is unknown, the command reports an error and points you to `state list`.

Both commands read the saved record. To compare that record with what the provider currently reports, use `reconcile`.

If a resource must wait for another one, run `dependencies` to see why. In the [billing stack](../../examples/stripe-billing/README.md), Stripe must create the product before it can assign prices to it. The billing portal then needs both price IDs. Nomoss uses these [dependencies](../stacks.md) to decide which operations can run together.

## Reconciliation and deletion

Run `reconcile` to ask the provider about deployed resources that still appear in the declaration. Nomoss refreshes the records it finds and drops a record only after the provider confirms the object is absent. It keeps records for removed declarations until it can delete those objects. If a previous operation is unfinished, [resume it](#resume-an-interrupted-deployment) before reconciliation.

Run `delete` to remove the stack's managed resources. The command plans from saved state, so it can run when the declaration is incomplete. It removes dependent resources before their prerequisites. Changes to saved state invalidate this plan under the same rules as a create or update plan. Existing scripts can also call the command as `destroy`.

## Deployment progress and errors

During create, update, and delete, Nomoss shows the current resource action and its elapsed time. Completed rows show provider identifiers where available. When the native AWS client waits to retry a request, the row shows the operation and retry delay. An interactive terminal updates resource rows in place and checks off each completed action. Redirected output appends plain progress records as events arrive.

Failure diagnostics identify the stack operation and affected resource and preserve the provider's typed error. An interrupt stops local work. Check the provider before you retry because a request it accepted can still finish.

After a successful create, update, or delete, the CLI reports elapsed time and actual resource totals. Each replacement counts once. A teardown retry counts only the removals it completed. The timer starts when the displayed plan begins execution and stops after Nomoss saves the results, evaluates application outputs, and writes the final progress events. Plan preparation, source builds, and the summary itself fall outside that interval.

### Resume an interrupted deployment

After a failure, run `state list` before you choose a retry. [Independent operations](../design/resource-lifecycle.md#plan-execution-and-recovery) may have finished after the first error. Correct the cause, then retry `create` if no resource completed creation. If any resource succeeded, resume with `update`. For an interrupted teardown, repeat `delete`.

## Application configuration

See [stack command configuration](stack-command-configuration.md) to connect your application to these operations. For deploy and lookup roles, follow [AWS bootstrap](../operations/aws-bootstrap.md).
