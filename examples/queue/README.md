# Change the visibility timeout of an Amazon SQS queue

An application sends jobs to an Amazon SQS queue. Workers take jobs from the queue and delete each message when the job finishes. While one worker processes a message, SQS hides it from the others. The queue's visibility timeout controls how long that lasts.

A job that takes 45 seconds can outlast the default 30-second timeout. Another worker could receive the same message before the first worker finishes. A 60-second timeout gives the first worker enough time to finish the job.

The [stack](application.ts) sets the timeout in seconds. After you increase it, compare the queue URL with the one AWS returned at creation. If the URL stays the same, producers can continue to send jobs to the original address.

## AWS sandbox configuration

After [repository setup](../../docs/cli/stack-commands.md#repository-setup), set `AWS_PROFILE` to a sandbox profile with permission to manage SQS queues. The stack deploys to `us-east-1` regardless of `AWS_REGION`. Check that `nomoss-native-sqs-example` is available there, then preview the deployment from the repository root:

```sh
yarn examples queue diff
```

For a new deployment, expect `create` beside `Queue`. Continue to the creation step only if the plan proposes a new queue and the name is available in your sandbox.

If the plan reports `update` or `unchanged`, run `yarn examples queue state read Queue`. Check that `QueueUrl` identifies your sandbox account and the exercise queue. Save that URL for comparison. If the saved timeout is 30 seconds, continue with [the update](#increase-the-visibility-timeout). If it is already 60 seconds, set the declaration to 60 and confirm that `diff` reports `unchanged` before [cleanup](#delete-the-exercise-queue).

## Create the queue and record its URL

The stack starts with a 30-second visibility timeout. Deploy it, then inspect the state Nomoss saved for the resource named `Queue`:

```sh
yarn examples queue create
yarn examples queue state read Queue
```

Copy `QueueUrl` from the resource outputs. When you update the queue, the AWS provider uses this URL to send the new settings to SQS.

<a id="visibility-timeout-of-60-seconds"></a>

## Increase the visibility timeout

In [application.ts](application.ts), change `VisibilityTimeout: 30` to `VisibilityTimeout: 60`. Keep the queue name and logical ID unchanged. Compare the edited declaration with the saved state:

```sh
yarn examples queue diff --detailed
```

Check that the plan shows an update to `Queue` and that only the timeout changes. For a fresh exercise, the old value is 30 seconds and the new one is 60. If the plan proposes replacement or deletion, check the name and logical ID before you apply the plan.

Apply the update, inspect the saved values and check for outstanding changes:

```sh
yarn examples queue update
yarn examples queue state read Queue
yarn examples queue diff
```

The saved timeout should be 60 seconds and `QueueUrl` should match the URL you copied. The final `diff` should report `unchanged`, which means the saved configuration matches the declaration.

## Delete the exercise queue

Run these commands in the same checkout to delete the queue and its messages, then check the stack state:

```sh
yarn examples queue delete
yarn examples queue state list
```

The stack should now be empty. Restore `VisibilityTimeout: 30` in [application.ts](application.ts) before the next run.

The [Step Functions example](../state-machine/README.md) adds a dependency. AWS has to create an IAM role before Nomoss can deploy the workflow that uses it.
