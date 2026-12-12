import {
  AwsProviderLive,
  AwsRegion,
  awsClientConfigLayer,
} from "@nomoss/aws-provider";
import { AWSQueue } from "@nomoss/aws-provider/resources/sqs/queue";
import { Effect, Layer, Option } from "effect";
import { FetchHttpClient } from "effect/http";
import { localState } from "nomoss/core";

const awsRegion = Layer.succeed(
  AwsRegion,
  Option.some(AwsRegionName.make("us-east-1")),
);

const awsConfig = awsClientConfigLayer.pipe(Layer.provide(awsRegion));

export const queueStack = {
  name: "native-queue",
  providers: AwsProviderLive.pipe(
    Layer.provide(Layer.provideMerge(awsConfig, FetchHttpClient.layer)),
  ),
  state: localState(),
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

import { AwsRegionName } from "@nomoss/aws-sdk-core/model";
