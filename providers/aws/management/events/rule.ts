import { makeEventBridgeClient } from "@nomoss/aws-sdk/eventbridge";
import * as Events from "@nomoss/aws-sdk/eventbridge/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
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
import { AWSRuleRequestSchema } from "../../generated/resources/events/rule.js";
import { AwsResourceTags } from "../resourceTags.js";
import { EventBridgeRuleTargets } from "./ruleTargets.js";

const ruleName = Events.PutRuleRequest.fields.Name.pipe(
  Schema.brand("AwsEventBridgeRuleName"),
);
const identity = Schema.Struct({
  Arn: AwsArn,
  Name: ruleName,
  EventBusName: Schema.NonEmptyString,
});
const ruleSettings = Struct.pick(Events.DescribeRuleResponse.fields, [
  "ScheduleExpression",
  "EventPattern",
  "State",
  "Description",
  "RoleArn",
]);
const observation = identity.mapFields(Struct.assign(ruleSettings));
const decodeObservation = Schema.decodeUnknownEffect(observation);
const decodeIdentity = Schema.decodeUnknownEffect(identity);
const decodeRule = Schema.decodeUnknownEffect(Events.PutRuleRequest);
const patternJson = Schema.fromJsonString(Schema.JsonObject);
const nameSeed = Schema.fromJsonString(
  Schema.Tuple([Schema.String, Schema.String, Schema.Int]),
);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const requestTarget = (rule: typeof identity.Type) => ({
  Rule: rule.Name,
  EventBusName: rule.EventBusName,
});
const defaultBus = "default";

class EventBridgeRuleAlreadyExists extends Data.TaggedError(
  "EventBridgeRuleAlreadyExists",
)<{ readonly arn: AwsArn }> {}
class EventBridgeRuleCreateRejected extends Data.TaggedError(
  "EventBridgeRuleCreateRejected",
)<{ readonly cause: unknown }> {}
const equivalentPattern = (
  expected: string | undefined,
  actual: string | undefined,
) =>
  Equal.equals(
    Option.flatMap(
      Option.fromUndefinedOr(expected),
      Schema.decodeOption(patternJson),
    ),
    Option.flatMap(
      Option.fromUndefinedOr(actual),
      Schema.decodeOption(patternJson),
    ),
  );

const ruleMatches = (
  request: Events.PutRuleRequest,
  seen: typeof observation.Type,
) =>
  request.ScheduleExpression === seen.ScheduleExpression &&
  request.Description === seen.Description &&
  request.RoleArn === seen.RoleArn &&
  request.State === seen.State &&
  equivalentPattern(request.EventPattern, seen.EventPattern);

export class EventBridgeRulePolicy extends Context.Service<EventBridgeRulePolicy>()(
  "@nomoss/aws-provider/management/events/rule/EventBridgeRulePolicy",
  {
    make: Effect.gen(function* () {
      const events = yield* makeEventBridgeClient;
      const model = yield* ResourceModel;
      const resourceLifecycle = yield* ResourceLifecycle;
      const environment = yield* AwsEnvironment;
      const resolve = yield* Effect.cached(environment.resolve());
      const digest = yield* Digest.Digest;
      const ruleTargets = yield* EventBridgeRuleTargets;

      const tags = (yield* AwsResourceTags).forResource({
        declared: Schema.Array(Events.Tag),
        observed: Schema.Array(Events.Tag),
        key: ({ Key }) => Key,
      });

      const prepareEntries = Effect.fn("EventBridgeRulePolicy.prepareEntries")(
        (props: typeof AWSRuleRequestSchema.Type) =>
          Effect.all({
            ownedTags: tags.prepare(
              Option.getOrElse(Option.fromUndefinedOr(props.Tags), () => []),
            ),
            ownedTargets: ruleTargets.prepare(
              Option.getOrElse(Option.fromUndefinedOr(props.Targets), () => []),
            ),
          }),
      );

      const lookup = (saved: typeof identity.Type) =>
        events.describeRule(Struct.pick(saved, ["Name", "EventBusName"])).pipe(
          Effect.flatMap(decodeObservation),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resourceLifecycle.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["Arn", "Name", "EventBusName"]),
          ownership: {
            matches: (saved, seen) =>
              saved.Arn === seen.Arn &&
              saved.Name === seen.Name &&
              saved.EventBusName === seen.EventBusName,
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
        },
        "2 minutes",
      );

      const generatedName = Effect.fn("EventBridgeRulePolicy.generatedName")(
        function* (node: ResourceNode) {
          const stack = yield* ResourceCommandStackName.pipe(
            Effect.flatMap(Effect.fromOption),
          );
          const seed = yield* Schema.encodeEffect(nameSeed)([
            stack,
            node.key.logicalId,
            resourceGeneration(node),
          ]);
          const hash = yield* digest.digestHex(
            Digest.sha256,
            new TextEncoder().encode(seed),
          );
          return `nomoss-${Str.takeLeft(48)(hash)}`;
        },
      );

      const readBusName = Effect.fn("EventBridgeRulePolicy.readBusName")(
        function* (Name: string) {
          const { Name: returnedName, Arn } = yield* events.describeEventBus({
            Name,
          });
          const busName = yield* Schema.decodeUnknownEffect(
            Schema.NonEmptyString,
          )(returnedName);
          const aws = yield* resolve;
          const expected = yield* environment.formatArn(aws, {
            service: "events",
            resource: `event-bus/${busName}`,
          });

          yield* Effect.fail(
            new ResourceIdentityMismatch({
              property: "EventBusName",
              expected,
              actual: Option.getOrNull(Option.fromUndefinedOr(Arn)),
            }),
          ).pipe(Effect.when(Effect.succeed(Arn !== expected)));
          return busName;
        },
      );

      const prepare = Effect.fn("EventBridgeRulePolicy.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model.decodeProps(node, AWSRuleRequestSchema);

        const Name = yield* Option.match(Option.fromUndefinedOr(props.Name), {
          onNone: () => generatedName(node),
          onSome: Effect.succeed,
        });
        const aws = yield* resolve;
        const EventBusName = yield* Option.match(
          Option.fromUndefinedOr(props.EventBusName),
          {
            onNone: () => Effect.succeed(defaultBus),
            onSome: readBusName,
          },
        );

        const resource = Match.value(EventBusName).pipe(
          Match.when(defaultBus, () => `rule/${Name}`),
          Match.orElse((bus) => `rule/${bus}/${Name}`),
        );
        const Arn = yield* environment.formatArn(aws, {
          service: "events",
          resource,
        });
        const target = yield* decodeIdentity({ Arn, Name, EventBusName });

        const pattern = yield* Option.fromUndefinedOr(props.EventPattern).pipe(
          Option.map(
            Match.type<string | Schema.JsonObject>().pipe(
              Match.when(Match.string, (json) =>
                Schema.decodeEffect(patternJson)(json).pipe(
                  Effect.map(() => json),
                ),
              ),
              Match.orElse(Schema.encodeEffect(patternJson)),
            ),
          ),
          Effect.transposeOption,
        );
        const { ownedTags, ownedTargets } = yield* prepareEntries(props);
        const request = yield* decodeRule(
          Struct.assign(
            Struct.omit(props, ["Targets", "EventPattern"]),
            Struct.assign(
              {
                Name,
                EventBusName,
                State: Option.getOrElse(
                  Option.fromUndefinedOr(props.State),
                  () => "ENABLED",
                ),
                Tags: Record.values(ownedTags),
              },
              Option.match(pattern, {
                onNone: () => ({}),
                onSome: (EventPattern) => ({ EventPattern }),
              }),
            ),
          ),
        );
        return { target, request, ownedTargets, ownedTags };
      });

      const writeRule = Effect.fn("EventBridgeRulePolicy.writeRule")(function* (
        request: Events.PutRuleRequest,
        target: typeof identity.Type,
      ) {
        const { RuleArn } = yield* events.putRule(request);

        yield* Effect.fail(
          new ResourceIdentityMismatch({
            property: "Arn",
            expected: target.Arn,
            actual: Option.getOrNull(Option.fromUndefinedOr(RuleArn)),
          }),
        ).pipe(Effect.when(Effect.succeed(RuleArn !== target.Arn)));
        return target;
      });

      const listTags = ({ Arn }: typeof identity.Type) =>
        events
          .listTagsForResource({ ResourceARN: Arn })
          .pipe(
            Effect.map(({ Tags }) =>
              Option.getOrElse(Option.fromUndefinedOr(Tags), () => []),
            ),
          );

      const create = Effect.fn("EventBridgeRulePolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const { target, request, ownedTargets, ownedTags } =
          yield* prepare(node);

        const { afterConfiguration } = yield* lifecycle.create(
          node,
          lookup(target).pipe(
            Effect.flatMap((found) =>
              Effect.fail(
                new EventBridgeRuleAlreadyExists({ arn: target.Arn }),
              ).pipe(Effect.when(Effect.succeed(Option.isSome(found)))),
            ),
            Effect.mapError(
              (cause) => new EventBridgeRuleCreateRejected({ cause }),
            ),
            Effect.andThen(writeRule(request, target)),
          ),
          {
            checkpoint: observation,
            definitiveRejection: (failure) =>
              failure instanceof EventBridgeRuleCreateRejected,
            matches: (_, current) => ruleMatches(request, current),
          },
        );

        const targets = ruleTargets.reconcile(ownedTargets);
        yield* targets.apply(requestTarget(target));

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(() => targets.confirm(requestTarget(target))),
          Stream.filterEffect(() =>
            tags.reconcile(ownedTags).confirm(listTags(target)),
          ),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("EventBridgeRulePolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { saved, desired, previous } = yield* Effect.gen(function* () {
          const saved = yield* lifecycle.readForUpdate(current);
          const prepared = yield* Effect.all({
            desired: prepare(node),
            previous: model
              .decodeProps(current, AWSRuleRequestSchema)
              .pipe(Effect.flatMap(prepareEntries)),
          });
          yield* Effect.fail(
            new ResourceIdentityMismatch({
              property: "Arn",
              expected: saved.Arn,
              actual: prepared.desired.target.Arn,
            }),
          ).pipe(
            Effect.when(
              Effect.succeed(saved.Arn !== prepared.desired.target.Arn),
            ),
          );
          return Struct.assign(prepared, { saved });
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const { target, request, ownedTargets, ownedTags } = desired;
        yield* writeRule(Struct.omit(request, ["Tags"]), target).pipe(
          Effect.when(Effect.succeed(!ruleMatches(request, saved))),
        );

        const targets = ruleTargets.reconcile(
          ownedTargets,
          previous.ownedTargets,
        );
        yield* targets.apply(requestTarget(target));

        const changedTags = tags.reconcile(ownedTags, previous.ownedTags);
        const ResourceARN = target.Arn;

        yield* listTags(target).pipe(
          changedTags.planWrites.incremental,
          Stream.runForEach((change) =>
            Match.value(change).pipe(
              Match.tagsExhaustive({
                UpsertTags: ({ tags: Tags }) =>
                  events.tagResource({ ResourceARN, Tags }),
                RemoveTags: ({ tags }) =>
                  events.untagResource({
                    ResourceARN,
                    TagKeys: Arr.map(tags, ({ Key }) => Key),
                  }),
              }),
            ),
          ),
        );
        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );
        return yield* observations.pipe(
          Stream.filter(({ outputs }) => ruleMatches(request, outputs)),
          Stream.filterEffect(() => targets.confirm(requestTarget(target))),
          Stream.filterEffect(() => changedTags.confirm(listTags(target))),
          lifecycle.confirmUpdate,
        );
      });

      const read = lifecycle.observe;
      const destroy = lifecycle.remove(({ identity }) =>
        ruleTargets.detachAll(requestTarget(identity)).pipe(
          Effect.andThen(
            events.deleteRule(Struct.pick(identity, ["Name", "EventBusName"])),
          ),
          Effect.catchIf(missing, () => Effect.void),
        ),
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
    EventBridgeRulePolicy,
    EventBridgeRulePolicy.make,
  ).pipe(Layer.provide(EventBridgeRuleTargets.layer));
}
