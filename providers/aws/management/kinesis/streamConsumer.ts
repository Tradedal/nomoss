import { makeKinesisClient } from "@nomoss/aws-sdk/kinesis";
import {
  ConsumerDescription,
  RegisterStreamConsumerInput,
} from "@nomoss/aws-sdk/kinesis/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Effect,
  Layer,
  Option,
  Predicate,
  Record,
  Schema,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AWSStreamConsumerRequestSchema } from "../../generated/resources/kinesis/streamconsumer.js";
import { kinesisResourceTags, kinesisTags } from "./resourceTags.js";

const identity = Schema.Struct({ ConsumerARN: AwsArn });
const observation = identity.pipe(
  Schema.fieldsAssign({
    consumer: Schema.optionalKey(ConsumerDescription),
    Tags: Schema.optionalKey(kinesisTags),
  }),
);
const decode = Schema.decodeUnknownEffect(observation);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

/**
 * Kinesis can reuse a consumer name after deregistration. Only its ARN,
 * which includes the creation time, identifies the registration the stack owns.
 *
 * @see ../../../../refs/aws-api-models/models/kinesis/service/2013-12-02/kinesis-2013-12-02.json (RegisterStreamConsumer, DescribeStreamConsumer, DeregisterStreamConsumer)
 */
export class KinesisStreamConsumerPolicy extends Context.Service<KinesisStreamConsumerPolicy>()(
  "@nomoss/aws-provider/management/kinesis/streamConsumer/KinesisStreamConsumerPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeKinesisClient;
      const resources = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;
      const model = yield* ResourceModel;
      const tags = yield* kinesisResourceTags;

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ ConsumerARN }) =>
            client.describeStreamConsumer({ ConsumerARN }).pipe(
              Effect.flatMap(
                Effect.fnUntraced(function* ({
                  ConsumerDescription: consumer,
                }) {
                  const Tags = yield* tags
                    .read(ConsumerARN)
                    .pipe(
                      Effect.when(
                        Effect.succeed(consumer.ConsumerStatus === "ACTIVE"),
                      ),
                      Effect.map(Option.getOrElse(() => [])),
                    );

                  return yield* decode({
                    ConsumerARN: consumer.ConsumerARN,
                    consumer,
                    Tags,
                  });
                }),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ ConsumerARN }) =>
              new ResourceIdentityMismatch({
                property: "ConsumerARN",
                expected: ConsumerARN,
                actual: null,
              }),
          },
          projectOutputs: ({ ConsumerARN, consumer }) =>
            Record.filter(
              {
                ConsumerARN,
                ConsumerStatus: consumer?.ConsumerStatus,
                ConsumerCreationTimestamp:
                  consumer?.ConsumerCreationTimestamp.toString(),
              },
              Predicate.isNotUndefined,
            ),
        },
        "5 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const { Tags, ...props } = yield* model.decodeProps(
          node,
          AWSStreamConsumerRequestSchema,
        );
        const change = yield* tags.reconcile(Tags);

        const request = yield* Schema.decodeUnknownEffect(
          RegisterStreamConsumerInput,
        )(
          Record.filter(
            { ...props, Tags: change.Tags },
            Predicate.isNotUndefined,
          ),
        );

        return { request, change };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ request }) =>
          client.registerStreamConsumer(request).pipe(
            Effect.retry(
              stabilization.retrySchedule(
                AwsServiceError.hasCode("ResourceInUseException"),
                "2 minutes",
              ),
            ),
            Effect.flatMap(({ Consumer }) => decode(Consumer)),
          ),
        matches: ({ request, change }, { consumer, Tags }) =>
          consumer?.ConsumerStatus === "ACTIVE" &&
          consumer.StreamARN === request.StreamARN &&
          consumer.ConsumerName === request.ConsumerName &&
          change.matches(Tags ?? []),
        destroy: ({ ConsumerARN }, { consumer }) =>
          client.deregisterStreamConsumer({ ConsumerARN }).pipe(
            Effect.catchIf(missing, () => Effect.void),
            Effect.when(
              Effect.succeed(consumer?.ConsumerStatus !== "DELETING"),
            ),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    KinesisStreamConsumerPolicy,
    KinesisStreamConsumerPolicy.make,
  );
}
