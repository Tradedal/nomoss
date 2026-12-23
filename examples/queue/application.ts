import { AWSQueue } from "@nomoss/aws-provider/resources/sqs/queue";
import { Effect } from "effect";

export const queueStack = {
  name: "native-queue",
  resources: Effect.gen(function* () {
    const queue = yield* AWSQueue({
      logicalId: "Queue",
      props: {
        QueueName: "nomoss-native-sqs-example",
        VisibilityTimeout: 30,
      },
    });

    return () => ({ queueUrl: queue.QueueUrl });
  }),
};
