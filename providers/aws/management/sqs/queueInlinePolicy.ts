import { makeSQSClient } from "@nomoss/aws-sdk/sqs";
import { AwsArnFromString, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Option,
  Schema,
  String as Str,
  Stream,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSQueueInlinePolicyRequestSchema } from "../../generated/resources/sqs/queueinlinepolicy.js";

const identity = Schema.Struct({
  Queue: Schema.NonEmptyString.pipe(Schema.brand("AwsSqsInlinePolicyQueueUrl")),
});
const observation = identity.mapFields(
  Struct.assign({ PolicyDocument: Schema.JsonObject }),
);
const policyJson = Schema.fromJsonString(Schema.JsonObject);
const decode = Schema.decodeUnknownEffect(policyJson);
const encode = Schema.encodeEffect(policyJson);
const missing = AwsServiceError.hasCode(
  "AWS.SimpleQueueService.NonExistentQueue",
  "QueueDoesNotExist",
);

class SqsInlinePolicyAlreadyExists extends Data.TaggedError(
  "SqsInlinePolicyAlreadyExists",
)<{ readonly queue: string }> {}
class SqsInlinePolicyCreateRejected extends Data.TaggedError(
  "SqsInlinePolicyCreateRejected",
)<{ readonly cause: unknown }> {}
class SqsInlinePolicyChangedOutsideStack extends Data.TaggedError(
  "SqsInlinePolicyChangedOutsideStack",
)<{ readonly queue: string }> {}

/**
 * SQS stores one inline policy on the queue. The stack refuses an existing
 * policy on creation and preserves external changes during update or removal.
 *
 * @see ../../../../refs/aws-api-models/models/sqs/service/2012-11-05/sqs-2012-11-05.json (GetQueueAttributes and SetQueueAttributes)
 * @see ../../../../refs/terraform-provider-aws/internal/service/sqs/attribute_funcs.go (clear the Policy attribute)
 */
export class SqsQueueInlinePolicy extends Context.Service<SqsQueueInlinePolicy>()(
  "@nomoss/aws-provider/management/sqs/queueInlinePolicy/SqsQueueInlinePolicy",
  {
    make: Effect.gen(function* () {
      const sqs = yield* makeSQSClient;
      const model = yield* ResourceModel;
      const lifecycleService = yield* ResourceLifecycle;
      const environment = yield* AwsEnvironment;

      const resolve = yield* Effect.cached(environment.resolve());

      const lookup = Effect.fn("SqsQueueInlinePolicy.lookup")(function* ({
        Queue,
      }: typeof identity.Type) {
        const { Attributes } = yield* sqs
          .getQueueAttributes({
            QueueUrl: Queue,
            AttributeNames: ["QueueArn", "Policy"],
          })
          .pipe(
            Effect.catchIf(missing, () =>
              Effect.succeed({ Attributes: undefined }),
            ),
          );

        return yield* Option.fromUndefinedOr(Attributes).pipe(
          Option.map(
            Effect.fnUntraced(function* (attributes) {
              const arn = yield* Schema.decodeUnknownEffect(AwsArnFromString)(
                attributes.QueueArn,
              );
              const aws = yield* resolve;

              yield* Effect.fail(
                new ResourceIdentityMismatch({
                  property: "QueueArn",
                  expected: `${aws.partition}:sqs:${aws.region}:${aws.account}`,
                  actual: attributes.QueueArn,
                }),
              ).pipe(
                Effect.when(
                  Effect.succeed(
                    arn.partition !== aws.partition ||
                      arn.service !== "sqs" ||
                      arn.region !== aws.region ||
                      arn.account !== aws.account,
                  ),
                ),
              );

              return yield* Option.fromUndefinedOr(attributes.Policy).pipe(
                Option.filter(Str.isNonEmpty),
                Option.map((policy) =>
                  decode(policy).pipe(
                    Effect.map((PolicyDocument) => ({ Queue, PolicyDocument })),
                  ),
                ),
                Effect.transposeOption,
              );
            }),
          ),
          Effect.transposeOption,
          Effect.map(Option.flatten),
        );
      });

      const lifecycle = lifecycleService.forResource(
        { identity, lookup },
        "2 minutes",
      );

      const prepare = Effect.fn("SqsQueueInlinePolicy.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model.decodeProps(
          node,
          AWSQueueInlinePolicyRequestSchema,
        );

        const Queue = yield* Schema.decodeEffect(identity.fields.Queue)(
          props.Queue,
        );

        return { Queue, PolicyDocument: props.PolicyDocument };
      });

      const write = Effect.fn("SqsQueueInlinePolicy.write")(function* ({
        Queue,
        PolicyDocument,
      }: typeof observation.Type) {
        const Policy = yield* encode(PolicyDocument);

        yield* sqs.setQueueAttributes({
          QueueUrl: Queue,
          Attributes: { Policy },
        });

        return { Queue, PolicyDocument };
      });

      const create = Effect.fn("SqsQueueInlinePolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);

        const { observed } = yield* lifecycle.create(
          node,
          lookup(desired).pipe(
            Effect.flatMap((found) =>
              Effect.fail(
                new SqsInlinePolicyAlreadyExists({ queue: desired.Queue }),
              ).pipe(Effect.when(Effect.succeed(Option.isSome(found)))),
            ),
            Effect.mapError(
              (cause) => new SqsInlinePolicyCreateRejected({ cause }),
            ),
            Effect.andThen(write(desired)),
          ),
          {
            checkpoint: observation,
            definitiveRejection: (failure) =>
              failure instanceof SqsInlinePolicyCreateRejected,
            matches: (_, current) =>
              Equal.equals(desired.PolicyDocument, current.PolicyDocument),
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("SqsQueueInlinePolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, observed } = yield* Effect.gen(function* () {
          const { desired, previous, observed } = yield* Effect.all({
            desired: prepare(node),
            previous: prepare(current),
            observed: lifecycle.readForUpdate(current),
          });

          yield* Effect.fail(
            new SqsInlinePolicyChangedOutsideStack({ queue: observed.Queue }),
          ).pipe(
            Effect.when(
              Effect.succeed(
                desired.Queue !== observed.Queue ||
                  (!Equal.equals(
                    previous.PolicyDocument,
                    observed.PolicyDocument,
                  ) &&
                    !Equal.equals(
                      desired.PolicyDocument,
                      observed.PolicyDocument,
                    )),
              ),
            ),
          );

          return { desired, observed };
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        yield* write(desired).pipe(
          Effect.when(
            Effect.succeed(
              !Equal.equals(observed.PolicyDocument, desired.PolicyDocument),
            ),
          ),
        );

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filter(({ outputs }) =>
            Equal.equals(outputs.PolicyDocument, desired.PolicyDocument),
          ),
          lifecycle.confirmUpdate,
        );
      });

      const read = lifecycle.observe;
      const destroy = lifecycle.remove(
        Effect.fnUntraced(function* ({
          node,
          observed,
          identity,
          pendingUpdate,
        }) {
          const saved = yield* prepare(node);
          const pending = yield* Option.fromUndefinedOr(pendingUpdate).pipe(
            Option.map(prepare),
            Effect.transposeOption,
          );

          const matchesSaved = Equal.equals(
            saved.PolicyDocument,
            observed.PolicyDocument,
          );
          const matchesPending = Option.exists(
            pending,
            (update) =>
              update.Queue === identity.Queue &&
              Equal.equals(update.PolicyDocument, observed.PolicyDocument),
          );

          yield* Effect.fail(
            new SqsInlinePolicyChangedOutsideStack({ queue: identity.Queue }),
          ).pipe(
            Effect.when(
              Effect.succeed(
                saved.Queue !== identity.Queue ||
                  !(matchesSaved || matchesPending),
              ),
            ),
          );

          yield* sqs
            .setQueueAttributes({
              QueueUrl: identity.Queue,
              Attributes: { Policy: "" },
            })
            .pipe(Effect.catchIf(missing, () => Effect.void));
        }),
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
  static readonly layer = Layer.effect(
    SqsQueueInlinePolicy,
    SqsQueueInlinePolicy.make,
  );
}
