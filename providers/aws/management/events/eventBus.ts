import { makeEventBridgeClient } from "@nomoss/aws-sdk/eventbridge";
import * as Api from "@nomoss/aws-sdk/eventbridge/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Schema,
  Stream,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSEventBusRequestSchema } from "../../generated/resources/events/eventbus.js";
import { policyDocument, policyEqual } from "../iam/policyDocument.js";
import { containsSettings } from "../resourceRequest.js";
import { AwsResourceTags } from "../resourceTags.js";

const identity = Schema.Struct({
  Name: Api.EventBusName.pipe(Schema.brand("AwsEventBusName")),
  Arn: AwsArn,
});
const observation = identity.pipe(
  Schema.fieldsAssign({
    bus: Schema.optionalKey(Api.DescribeEventBusResponse),
    Tags: Schema.optionalKey(Schema.Array(Api.Tag)),
  }),
);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const policy = Schema.Union([Schema.JsonObject, policyDocument]);
const samePolicy = Option.makeEquivalence(policyEqual);
const readPolicy = (value: typeof AWSEventBusRequestSchema.Type.Policy) =>
  Option.fromUndefinedOr(value).pipe(
    Option.map(Schema.decodeEffect(policy)),
    Effect.transposeOption,
  );

const decode = Schema.decodeUnknownEffect(observation);

class EventBusChangeRejected extends Data.TaggedError(
  "EventBusChangeRejected",
)<{ readonly message: string }> {}

/**
 * Rules use the bus name and archives use its ARN. A stack can withdraw
 * its policy only while the live permissions still match the saved policy.
 *
 * @see ../../../../refs/aws-api-models/models/eventbridge/service/2015-10-07/eventbridge-2015-10-07.json (CreateEventBus, UpdateEventBus, PutPermission, RemovePermission, DeleteEventBus)
 */
export class EventBridgeEventBusPolicy extends Context.Service<EventBridgeEventBusPolicy>()(
  "@nomoss/aws-provider/management/events/eventBus/EventBridgeEventBusPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeEventBridgeClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const tags = (yield* AwsResourceTags).forResource({
        declared: Schema.Array(Api.Tag),
        observed: Schema.Array(Api.Tag),
        key: ({ Key }) => Key,
      });

      const observe = Effect.fnUntraced(function* (
        bus: Api.DescribeEventBusResponse,
      ) {
        const id = yield* Schema.decodeUnknownEffect(identity)(bus);

        const { Tags = [] } = yield* client.listTagsForResource({
          ResourceARN: id.Arn,
        });

        return yield* decode({ ...id, bus, Tags });
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Name }) =>
            client.describeEventBus({ Name }).pipe(
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
              Effect.flatMap((found) =>
                found.pipe(Option.map(observe), Effect.transposeOption),
              ),
            ),
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
          projectOutputs: ({ Name, Arn }) => ({ Name, Arn }),
        },
        "3 minutes",
      );

      /**
       * PutPermission replaces the policy as a whole. When a policy has
       * changed outside the stack, even a tag update must leave it alone.
       *
       * @see ../../../../refs/aws-api-models/models/eventbridge/service/2015-10-07/eventbridge-2015-10-07.json (PutPermissionRequest.Policy and RemovePermissionRequest.RemoveAllPermissions)
       */
      const reconcilePolicy = Effect.fnUntraced(function* (
        Name: string,
        desired: Option.Option<Schema.JsonObject>,
        previous: Option.Option<Schema.JsonObject>,
        current: string | undefined,
      ) {
        const live = yield* readPolicy(current);
        const managed = Option.isSome(desired) || Option.isSome(previous);
        const needsWrite = managed && !samePolicy(live, desired);
        const externalChange =
          needsWrite && Option.isSome(live) && !samePolicy(live, previous);

        yield* Effect.fail(
          new EventBusChangeRejected({
            message: "The event bus policy changed outside this stack.",
          }),
        ).pipe(Effect.when(Effect.succeed(externalChange)));

        const document = yield* desired.pipe(
          Option.map(Schema.encodeEffect(policyDocument)),
          Effect.transposeOption,
        );

        const write = Option.match(document, {
          onNone: () =>
            client.removePermission({
              EventBusName: Name,
              RemoveAllPermissions: true,
            }),
          onSome: (Policy) =>
            client.putPermission({ EventBusName: Name, Policy }),
        });

        yield* write.pipe(Effect.when(Effect.succeed(needsWrite)));
      });

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const props = yield* model.decodeProps(node, AWSEventBusRequestSchema);

        const prior = yield* update.pipe(
          Option.map(({ current }) =>
            model.decodeProps(current, AWSEventBusRequestSchema),
          ),
          Effect.transposeOption,
        );
        const previous = Option.getOrUndefined(prior);

        const changesSource =
          previous !== undefined &&
          previous.EventSourceName !== props.EventSourceName;
        const removesQueue =
          previous?.DeadLetterConfig !== undefined &&
          props.DeadLetterConfig === undefined;
        const resetsLogging =
          previous?.LogConfig !== undefined && props.LogConfig === undefined;

        yield* Effect.fail(
          new EventBusChangeRejected({
            message:
              "Choose a custom event bus name. AWS owns the default event bus.",
          }),
        ).pipe(Effect.when(Effect.succeed(props.Name === "default")));

        yield* Effect.fail(
          new EventBusChangeRejected({
            message:
              "Create a separate event bus to change the partner event source or remove the dead letter queue.",
          }),
        ).pipe(Effect.when(Effect.succeed(changesSource || removesQueue)));

        const input = { ...props, Description: props.Description ?? "" };
        const request = yield* Schema.decodeEffect(Api.CreateEventBusRequest)(
          input,
        );

        const settings = yield* Schema.decodeEffect(Api.UpdateEventBusRequest)(
          Match.value(resetsLogging).pipe(
            Match.when(true, () => ({
              ...request,
              LogConfig: { Level: Api.Level.make("OFF") },
            })),
            Match.orElse(() => request),
          ),
        );

        const owned = yield* tags.prepare(request.Tags ?? []);
        const old = yield* tags.prepare(previous?.Tags ?? []);
        const change = tags.reconcile(owned, old);

        const desired = yield* readPolicy(props.Policy);
        const previousPolicy = yield* readPolicy(previous?.Policy);

        return { request, settings, desired, previousPolicy, change };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ request }) =>
          client
            .createEventBus(request)
            .pipe(
              Effect.flatMap(({ EventBusArn }) =>
                decode({ Name: request.Name, Arn: EventBusArn }),
              ),
            ),
        configureAfterCreate: ({ desired }, { Name, bus }) =>
          reconcilePolicy(Name, desired, Option.none(), bus?.Policy),
        matches: (
          { settings, desired, previousPolicy, change },
          { bus, Tags },
        ) => {
          const observed = Option.fromUndefinedOr(bus?.Policy).pipe(
            Option.flatMap(Schema.decodeOption(policyDocument)),
          );
          const unmanaged =
            Option.isNone(desired) && Option.isNone(previousPolicy);
          const policyConfirmed = unmanaged || samePolicy(desired, observed);

          const current = { ...bus, Description: bus?.Description ?? "" };

          return (
            policyConfirmed &&
            containsSettings(settings, current) &&
            settings.KmsKeyIdentifier === bus?.KmsKeyIdentifier &&
            change.matches(Tags ?? [])
          );
        },
        update: Effect.fnUntraced(function* (
          { settings, desired, previousPolicy, change },
          { Name, Arn, Tags, bus },
        ) {
          yield* reconcilePolicy(Name, desired, previousPolicy, bus?.Policy);

          yield* client.updateEventBus(settings);

          yield* Effect.succeed(Tags ?? []).pipe(
            change.planWrites.incremental,
            Stream.runForEach((write) =>
              Match.value(write).pipe(
                Match.tagsExhaustive({
                  UpsertTags: ({ tags }) =>
                    client.tagResource({ ResourceARN: Arn, Tags: tags }),
                  RemoveTags: ({ tags }) =>
                    client.untagResource({
                      ResourceARN: Arn,
                      TagKeys: tags.map(({ Key }) => Key),
                    }),
                }),
              ),
            ),
          );
        }),
        destroy: ({ Name }) =>
          client
            .deleteEventBus({ Name })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    EventBridgeEventBusPolicy,
    EventBridgeEventBusPolicy.make,
  );
}
