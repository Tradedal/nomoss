# @nomoss/aws-provider

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

The AWS provider deploys infrastructure from a TypeScript stack. Nomoss saves the identifiers AWS assigns to each resource so later deployments can update or remove the same objects. Check [AWS resource coverage](https://github.com/Tradedal/nomoss/blob/dev/docs/providers/aws-resource-coverage.md) for the changes each service supports.

If a job takes 45 seconds and the SQS visibility timeout is 30 seconds, a second worker could receive the message before the first finishes. Increase the queue's visibility timeout to 60 seconds and check that producers can still send jobs to the original URL. Applications that send messages directly can call SQS through the [AWS SDK](https://www.npmjs.com/package/@nomoss/aws-sdk).

<a id="first-project"></a>

## Define an SQS queue in TypeScript

Start in an empty directory with Node.js 24 or later. Install the provider and the compatible version of Nomoss together. The program uses Effect to run the declaration and Node services to read local state.

```sh
npm init -y
npm install nomoss@0.0.14 @nomoss/aws-provider@0.0.14 effect@4.2.1 @effect/platform-node@4.2.1
```

Save the following program as `stack.mts`. The stack name `native-queue` selects the saved deployment. Within it, `Queue` identifies the resource even when you edit the timeout.

```ts
import { NodeServices } from "@effect/platform-node";
import { awsNativeStackLayerLive } from "@nomoss/aws-provider";
import { AWSQueue } from "@nomoss/aws-provider/resources/sqs/queue";
import { Effect, Layer } from "effect";
import { localState, ResourceStackOperations, resourceStackOperationsLayer } from "nomoss/core";

const resources = Effect.gen(function* () {
  const queue = yield* AWSQueue({
    logicalId: "Queue",
    props: {
      QueueName: "nomoss-native-sqs-example",
      VisibilityTimeout: 30,
    },
  });

  return () => ({ queueUrl: queue.QueueUrl });
});

const program = Effect.gen(function* () {
  const stacks = yield* ResourceStackOperations;
  const stack = yield* stacks.Stack("native-queue", resources);
  yield* stacks.renderDiff(stack, true);
});

const runtime = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(awsNativeStackLayerLive),
  Layer.provide(localState()),
  Layer.provideMerge(NodeServices.layer),
);

await Effect.runPromise(program.pipe(Effect.provide(runtime)));
```

## Review the SQS deployment plan

Run the program in the project directory to see which AWS resources Nomoss would change. The call to `renderDiff` compares your declaration with the deployment record in that directory. Use the same region for every run:

```sh
AWS_REGION=us-east-1 node stack.mts
```

In a new directory, look for `aws:sqs:queue/Queue  create` and `VisibilityTimeout: 30`. The program makes no request to SQS at this stage. AWS assigns the queue URL during deployment, so the callback that reads `queue.QueueUrl` runs after creation.

## Deployment and cleanup

For a live exercise, choose a sandbox profile with SQS permissions and confirm that `nomoss-native-sqs-example` is unused in `us-east-1`. Set `AWS_PROFILE` to that profile. Run `AWS_REGION=us-east-1 node stack.mts` from this directory after each edit. Nomoss uses `.nomoss/state` to find the queue on later runs.

### Create the queue

In `stack.mts`, replace `yield* stacks.renderDiff(stack, true);` with `console.log((yield* stacks.apply(stack)).outputs);`. Run the program and copy the returned `queueUrl`. Applications use this URL to send messages to the queue.

### Change the visibility timeout

Restore `yield* stacks.renderDiff(stack, true);` and change `VisibilityTimeout` to `60`. Run the program again. The plan should show an update to the existing queue. Once you have confirmed the update, switch back to the `apply` call and run the program. Compare the URL with the one you copied. It should be the same.

### Delete the queue

Replace the `apply` call with `yield* stacks.destroy(stack);` and run the program once. This deletes the queue and its messages. Restore the `renderDiff` call and run it again. The plan should show `create` for the queue because the stack no longer has a saved queue.

The [repository exercise](https://github.com/Tradedal/nomoss/tree/dev/examples/queue) performs the same change with stack commands.

## License

[MIT](LICENSE)
