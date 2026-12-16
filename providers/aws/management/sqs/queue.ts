import { makeSQSClient } from "@nomoss/aws-sdk/sqs";
import { QueueAttributeMap } from "@nomoss/aws-sdk/sqs/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  String as Str,
  Stream,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
  resourceGeneration,
} from "nomoss/core/resource/model";
import {
  ResourceCommandStackName,
  ResourceUpdateRejected,
} from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSQueueRequestSchema } from "../../generated/resources/sqs/queue.js";
import { AwsResourceTags } from "../resourceTags.js";
import {
  encodeQueueAttributes,
  queueAttributesMatch,
  updateQueueAttributes,
} from "./queueAttributes.js";

const identity = Schema.Struct({
  QueueUrl: Schema.NonEmptyString.pipe(Schema.brand("AwsSqsQueueUrl")),
  Arn: AwsArn,
});
const observation = identity.mapFields(
  Struct.assign({ Attributes: Schema.optionalKey(QueueAttributeMap) }),
);
const decodeIdentity = Schema.decodeUnknownEffect(identity);
const decodeObservation = Schema.decodeUnknownEffect(observation);
const seed = Schema.fromJsonString(
  Schema.Tuple([Schema.String, Schema.String, Schema.Int]),
);
const missing = AwsServiceError.hasCode(
  "AWS.SimpleQueueService.NonExistentQueue",
  "QueueDoesNotExist",
);
const tag = Schema.Struct({ Key: Schema.String, Value: Schema.String });
const tagMap = (tags: ReadonlyArray<typeof tag.Type>) =>
  Record.fromEntries(Arr.map(tags, ({ Key, Value }) => [Key, Value] as const));

class SqsQueueAlreadyExists extends Data.TaggedError("SqsQueueAlreadyExists")<{
  readonly arn: AwsArn;
}> {}
class SqsQueueCreateRejected extends Data.TaggedError(
  "SqsQueueCreateRejected",
)<{ readonly cause: unknown }> {}

export class SqsQueuePolicy extends Context.Service<SqsQueuePolicy>()(
  "@nomoss/aws-provider/management/sqs/queue/SqsQueuePolicy",
  {
    make: Effect.gen(function* () {
      const sqs = yield* makeSQSClient;
      const model = yield* ResourceModel;
      const environment = yield* AwsEnvironment;
      const resolve = yield* Effect.cached(environment.resolve());
      const resourceLifecycle = yield* ResourceLifecycle;
      const digest = yield* Digest.Digest;

      const tags = (yield* AwsResourceTags).forResource({
        declared: Schema.Array(tag),
        observed: Schema.Array(tag),
        key: ({ Key }) => Key,
      });

      // Standard queues reject requests for FIFO attributes by name. Asking
      // for All lets SQS return the attributes that apply to the saved queue.
      // See refs/aws-api-models/models/sqs/service/2012-11-05/sqs-2012-11-05.json (GetQueueAttributes).
      const lookup = ({ QueueUrl }: typeof identity.Type) =>
        sqs
          .getQueueAttributes({
            QueueUrl,
            AttributeNames: ["All"],
          })
          .pipe(
            Effect.flatMap(({ Attributes }) =>
              decodeObservation({
                QueueUrl,
                Arn: Attributes?.QueueArn,
                Attributes,
              }),
            ),
            Effect.asSome,
            Effect.catchIf(missing, () => Effect.succeedNone),
          );

      const lifecycle = resourceLifecycle.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["QueueUrl", "Arn"]),
          ownership: {
            matches: (saved, seen) => saved.Arn === seen.Arn,
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
        },
        "15 minutes",
      );

      const listTags = (QueueUrl: typeof identity.Type.QueueUrl) =>
        sqs.listQueueTags({ QueueUrl }).pipe(
          Effect.map(({ Tags }) =>
            Option.fromUndefinedOr(Tags).pipe(
              Option.map((tags) =>
                Arr.map(Record.toEntries(tags), ([Key, Value]) => ({
                  Key,
                  Value,
                })),
              ),
              Option.getOrElse(() => []),
            ),
          ),
        );

      const prepare = Effect.fn("SqsQueuePolicy.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model.decodeProps(node, AWSQueueRequestSchema);

        const Attributes = yield* encodeQueueAttributes(props);
        const ownedTags = yield* tags.prepare(
          Option.getOrElse(Option.fromUndefinedOr(props.Tags), () => []),
        );

        return { props, Attributes, ownedTags };
      });

      const generatedName = Effect.fn("SqsQueuePolicy.generatedName")(
        function* (node: ResourceNode, fifo: boolean) {
          const stack = yield* ResourceCommandStackName.pipe(
            Effect.flatMap(Effect.fromOption),
          );
          const input = yield* Schema.encodeEffect(seed)([
            stack,
            node.key.logicalId,
            resourceGeneration(node),
          ]);
          const hash = yield* digest.digestHex(
            Digest.sha256,
            new TextEncoder().encode(input),
          );

          const name = `nomoss-${Str.takeLeft(48)(hash)}`;

          return Match.value(fifo).pipe(
            Match.when(true, () => `${name}.fifo`),
            Match.orElse(() => name),
          );
        },
      );

      const create = Effect.fn("SqsQueuePolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const { props, Attributes, ownedTags } = yield* prepare(node);

        const QueueName = yield* Option.match(
          Option.fromUndefinedOr(props.QueueName),
          {
            onNone: () => generatedName(node, props.FifoQueue === true),
            onSome: Effect.succeed,
          },
        );

        const aws = yield* resolve;
        const Arn = yield* environment.formatArn(aws, {
          service: "sqs",
          resource: QueueName,
        });

        // CreateQueue may return an existing queue when its attributes match.
        // Check the name first to avoid claiming a queue owned elsewhere.
        // See refs/aws-api-models/models/sqs/service/2012-11-05/sqs-2012-11-05.json (CreateQueue).
        const { afterConfiguration } = yield* lifecycle.create(
          node,
          sqs
            .getQueueUrl({ QueueName, QueueOwnerAWSAccountId: aws.account })
            .pipe(
              Effect.flatMap(() =>
                Effect.fail(new SqsQueueAlreadyExists({ arn: Arn })),
              ),
              Effect.catchIf(missing, () => Effect.void),
              Effect.mapError((cause) => new SqsQueueCreateRejected({ cause })),
              Effect.andThen(
                sqs.createQueue({
                  QueueName,
                  Attributes,
                  tags: tagMap(Record.values(ownedTags)),
                }),
              ),
              Effect.flatMap(({ QueueUrl }) =>
                decodeIdentity({ QueueUrl, Arn }),
              ),
            ),
          {
            checkpoint: observation,
            definitiveRejection: (failure) =>
              failure instanceof SqsQueueCreateRejected,
            matches: (_, seen) =>
              Option.exists(Option.fromUndefinedOr(seen.Attributes), (actual) =>
                queueAttributesMatch(Attributes, actual),
              ),
          },
        );

        // SQS can return a queue URL before dependent policy writes can use it.
        // See refs/aws-api-models/models/sqs/service/2012-11-05/sqs-2012-11-05.json (CreateQueue, one-second wait).
        yield* Effect.sleep("1 second");

        const tagChanges = tags.reconcile(ownedTags);

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) =>
            tagChanges.confirm(listTags(outputs.QueueUrl)),
          ),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("SqsQueuePolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { saved, desired, previous } = yield* Effect.all({
          saved: lifecycle.readForUpdate(current),
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const { QueueUrl } = saved;
        const Attributes = updateQueueAttributes(
          desired.Attributes,
          previous.Attributes,
        );

        const matches = (seen: typeof observation.Type) =>
          Option.exists(Option.fromUndefinedOr(seen.Attributes), (actual) =>
            queueAttributesMatch(Attributes, actual),
          );

        yield* sqs
          .setQueueAttributes({ QueueUrl, Attributes })
          .pipe(Effect.when(Effect.succeed(!matches(saved))));

        const tagChanges = tags.reconcile(
          desired.ownedTags,
          previous.ownedTags,
        );

        yield* listTags(QueueUrl).pipe(
          tagChanges.planWrites.incremental,
          Stream.runForEach((change) =>
            Match.value(change).pipe(
              Match.tagsExhaustive({
                RemoveTags: ({ tags }) =>
                  sqs.untagQueue({
                    QueueUrl,
                    TagKeys: Arr.map(tags, ({ Key }) => Key),
                  }),
                UpsertTags: ({ tags }) =>
                  sqs.tagQueue({ QueueUrl, Tags: tagMap(tags) }),
              }),
            ),
          ),
        );

        const observed = yield* lifecycle.observeUpdate(node, current.outputs);

        return yield* observed.pipe(
          Stream.filter(({ outputs }) => matches(outputs)),
          Stream.filterEffect(() => tagChanges.confirm(listTags(QueueUrl))),
          lifecycle.confirmUpdate,
        );
      });

      const read = lifecycle.observe;
      const destroy = lifecycle.remove(({ identity }) =>
        sqs
          .deleteQueue({ QueueUrl: identity.QueueUrl })
          .pipe(Effect.catchIf(missing, () => Effect.void)),
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: read,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { create, read, update, destroy, execute };
    }),
  },
) {
  static readonly layer = Layer.effect(SqsQueuePolicy, SqsQueuePolicy.make);
}
