import { makeSNSClient } from "@nomoss/aws-sdk/sns";
import { Tag, TopicAttributesMap } from "@nomoss/aws-sdk/sns/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Boolean as Bool,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSTopicRequestSchema } from "../../generated/resources/sns/topic.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { AwsResourceTags } from "../resourceTags.js";
import { encodeAttributes, reconcileAttributes } from "./attributes.js";

const fields = AWSTopicRequestSchema.fields;
const declaration = Schema.Struct({
  ...fields,
  Tags: fields.Tags.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed([])),
  ),
  Subscription: fields.Subscription.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed([])),
  ),
  DeliveryStatusLogging: fields.DeliveryStatusLogging.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed([])),
  ),
});

const sameProtection = Schema.toEquivalence(
  Schema.UndefinedOr(fields.DataProtectionPolicy.schema),
);

const identity = Schema.Struct({ TopicArn: AwsArn });
const observation = identity.mapFields(
  Struct.assign({ Attributes: Schema.optionalKey(TopicAttributesMap) }),
);
const document = Schema.fromJsonString(Schema.JsonObject);
const missing = AwsServiceError.hasCode("NotFound", "NotFoundException");
const defaults = {
  SignatureVersion: "1",
  TracingConfig: "PassThrough",
  ContentBasedDeduplication: "false",
  FifoThroughputScope: "Topic",
  FifoTopic: "false",
};
const prefix = {
  "http/s": "HTTP",
  sqs: "SQS",
  lambda: "Lambda",
  application: "Application",
  firehose: "Firehose",
};

class TopicAlreadyExists extends Data.TaggedError("TopicAlreadyExists")<{
  readonly TopicArn: string;
}> {}

const attributes = (props: typeof declaration.Type) => {
  const settings = Struct.omit(props, [
    "TopicName",
    "Tags",
    "Subscription",
    "DataProtectionPolicy",
    "DeliveryStatusLogging",
  ]);
  const logging = Arr.flatMap(
    props.DeliveryStatusLogging,
    ({ Protocol, ...config }) =>
      Object.entries(config).map(
        ([key, value]) => [`${prefix[Protocol]}${key}`, value] as const,
      ),
  );

  return encodeAttributes({ ...settings, ...Record.fromEntries(logging) });
};

/**
 * SNS returns an existing topic for a repeated name. Creation checks
 * ownership before accepting an ARN. Embedded subscriptions are matched
 * by protocol and destination so other subscribers survive an update.
 *
 * @see ../../../../refs/aws-api-models/models/sns/service/2010-03-31/sns-2010-03-31.json (CreateTopic and ListSubscriptionsByTopic)
 */
export class SnsTopicPolicyManager extends Context.Service<SnsTopicPolicyManager>()(
  "@nomoss/aws-provider/management/sns/topic/SnsTopicPolicyManager",
  {
    make: Effect.gen(function* () {
      const sns = yield* makeSNSClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const generateName = yield* makeAwsResourceName;
      const environment = yield* AwsEnvironment;
      const resolve = yield* Effect.cached(environment.resolve());
      const tags = (yield* AwsResourceTags).forResource({
        declared: Schema.Array(Tag),
        observed: Schema.Array(Tag),
        key: ({ Key }) => Key,
      });

      const lookup = (key: typeof identity.Type) =>
        sns.getTopicAttributes(key).pipe(
          Effect.flatMap(({ Attributes }) =>
            Schema.decodeUnknownEffect(observation)({
              TopicArn: Attributes?.TopicArn,
              Attributes,
            }),
          ),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        { identity, lookup, projectOutputs: ({ TopicArn }) => ({ TopicArn }) },
        "2 minutes",
      );

      const listTags = (ResourceArn: string) =>
        sns
          .listTagsForResource({ ResourceArn })
          .pipe(Effect.map((reply) => reply.Tags ?? []));

      const subscriptions = (TopicArn: string) =>
        sns.listSubscriptionsByTopicPages({ TopicArn }).pipe(
          Stream.flatMap((page) =>
            Stream.fromIterable(page.Subscriptions ?? []),
          ),
          Stream.runCollect,
        );

      const prepare = Effect.fn("SnsTopic.prepare")(function* (
        node: ResourceNode,
        previous?: ResourceNode,
      ) {
        const decode = (resource: ResourceNode) =>
          model
            .decodeProps(resource, AWSTopicRequestSchema)
            .pipe(Effect.flatMap(Schema.decodeEffect(declaration)));
        const props = yield* decode(node);
        const before = yield* Option.match(Option.fromUndefinedOr(previous), {
          onNone: () => Schema.decodeEffect(declaration)({}),
          onSome: decode,
        });

        const suffix = Bool.match(props.FifoTopic === true, {
          onTrue: () => ".fifo",
          onFalse: () => "",
        });
        const Name = yield* resolveAwsResourceName(
          (resource) =>
            generateName(resource).pipe(Effect.map((name) => name + suffix)),
          node,
          props.TopicName,
        );
        const TopicArn = yield* environment.formatArn(yield* resolve, {
          service: "sns",
          resource: Name,
        });

        const Attributes = yield* attributes(props);
        const settings = reconcileAttributes(
          Attributes,
          yield* attributes(before),
          defaults,
        );

        const owned = yield* tags.prepare(props.Tags);
        const tagChanges = tags.reconcile(
          owned,
          yield* tags.prepare(before.Tags),
        );

        const protection = yield* Option.fromUndefinedOr(
          props.DataProtectionPolicy,
        ).pipe(
          Option.map(Schema.encodeEffect(document)),
          Effect.transposeOption,
        );

        const desired = props.Subscription;
        const withdrawn = Arr.difference(before.Subscription, desired);
        const list = () =>
          subscriptions(TopicArn).pipe(
            Effect.when(Effect.succeed(desired.length + withdrawn.length > 0)),
            Effect.map(Option.getOrElse(() => [])),
          );

        const configure = Effect.fnUntraced(function* () {
          const current = yield* list();

          yield* Effect.forEach(
            withdrawn,
            ({ Protocol, Endpoint }) =>
              Arr.findFirst(
                current,
                (s) => s.Protocol === Protocol && s.Endpoint === Endpoint,
              ).pipe(
                Option.flatMap((s) =>
                  Option.fromUndefinedOr(s.SubscriptionArn),
                ),
                Option.map((SubscriptionArn) =>
                  sns.unsubscribe({ SubscriptionArn }),
                ),
                Effect.transposeOption,
              ),
            { discard: true },
          );

          yield* Effect.forEach(
            desired,
            ({ Protocol, Endpoint }) =>
              sns
                .subscribe({ TopicArn, Protocol, Endpoint })
                .pipe(
                  Effect.when(
                    Effect.succeed(
                      !current.some(
                        (s) =>
                          s.Protocol === Protocol && s.Endpoint === Endpoint,
                      ),
                    ),
                  ),
                ),
            { discard: true },
          );
        });

        const confirmed = Effect.fnUntraced(function* (
          seen: typeof observation.Type,
        ) {
          const tagsMatch = yield* tagChanges.confirm(listTags(TopicArn));
          const actual = yield* sns
            .getDataProtectionPolicy({ ResourceArn: TopicArn })
            .pipe(
              Effect.flatMap((reply) =>
                Option.fromUndefinedOr(reply.DataProtectionPolicy).pipe(
                  Option.map(Schema.decodeEffect(document)),
                  Effect.transposeOption,
                ),
              ),
              Effect.when(
                Effect.succeed(
                  Boolean(
                    props.DataProtectionPolicy || before.DataProtectionPolicy,
                  ),
                ),
              ),
              Effect.map(Option.flatten),
              Effect.map(Option.getOrUndefined),
            );

          const current = yield* list();
          const present = ({ Protocol, Endpoint }: (typeof desired)[number]) =>
            current.some(
              (s) => s.Protocol === Protocol && s.Endpoint === Endpoint,
            );

          return (
            seen.TopicArn === TopicArn &&
            seen.Attributes !== undefined &&
            settings.matches(seen.Attributes) &&
            tagsMatch &&
            sameProtection(actual, props.DataProtectionPolicy) &&
            desired.every(present) &&
            !withdrawn.some(present)
          );
        });

        const request = Option.match(protection, {
          onSome: (DataProtectionPolicy) => ({
            Name,
            Attributes,
            Tags: Record.values(owned),
            DataProtectionPolicy,
          }),
          onNone: () => ({ Name, Attributes, Tags: Record.values(owned) }),
        });

        return {
          TopicArn,
          request,
          settings,
          tagChanges,
          configure,
          confirmed,
          protection,
          changeProtection: !sameProtection(
            before.DataProtectionPolicy,
            props.DataProtectionPolicy,
          ),
        };
      });

      const create = Effect.fn("SnsTopic.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const { TopicArn, request, configure, confirmed } =
          yield* prepare(node);
        const { afterConfiguration } = yield* lifecycle.create(
          node,
          Effect.gen(function* () {
            yield* Effect.fail(new TopicAlreadyExists({ TopicArn })).pipe(
              Effect.when(lookup({ TopicArn }).pipe(Effect.map(Option.isSome))),
            );

            return yield* sns
              .createTopic(request)
              .pipe(Effect.flatMap(Schema.decodeUnknownEffect(identity)));
          }),
          {
            checkpoint: identity,
            definitiveRejection: (error) => error instanceof TopicAlreadyExists,
          },
        );

        yield* configure();

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) => confirmed(outputs)),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("SnsTopic.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* prepare(node, current);
        const { TopicArn, Attributes } =
          yield* lifecycle.readForUpdate(current);

        yield* Effect.fail(new TopicAlreadyExists({ TopicArn })).pipe(
          Effect.when(Effect.succeed(desired.TopicArn !== TopicArn)),
        );

        const actual = yield* Effect.fromOption(
          Option.fromUndefinedOr(Attributes),
        );

        yield* Effect.forEach(
          Record.toEntries(desired.settings.changes(actual)),
          ([AttributeName, AttributeValue]) =>
            sns.setTopicAttributes({ TopicArn, AttributeName, AttributeValue }),
          { discard: true },
        );

        yield* sns
          .putDataProtectionPolicy({
            ResourceArn: TopicArn,
            DataProtectionPolicy: Option.getOrElse(
              desired.protection,
              () => "",
            ),
          })
          .pipe(Effect.when(Effect.succeed(desired.changeProtection)));

        yield* listTags(TopicArn).pipe(
          desired.tagChanges.planWrites.incremental,
          Stream.runForEach((change) =>
            Match.value(change).pipe(
              Match.tagsExhaustive({
                RemoveTags: ({ tags }) =>
                  sns.untagResource({
                    ResourceArn: TopicArn,
                    TagKeys: tags.map((tag) => tag.Key),
                  }),
                UpsertTags: ({ tags }) =>
                  sns.tagResource({ ResourceArn: TopicArn, Tags: tags }),
              }),
            ),
          ),
        );

        yield* desired.configure();

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filterEffect(({ outputs }) => desired.confirmed(outputs)),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity }) =>
        sns.deleteTopic(identity),
      );

      return {
        execute: Effect.fn("ResourceLifecycle.execute")(
          ResourceLifecycle.commandAction,
          Effect.flatMap(
            ResourceLifecycle.commands({
              Create: create,
              Read: lifecycle.observe,
              Update: update,
              Destroy: destroy,
            }),
          ),
        ),
      };
    }),
  },
) {
  static readonly layer = Layer.effect(
    SnsTopicPolicyManager,
    SnsTopicPolicyManager.make,
  );
}
