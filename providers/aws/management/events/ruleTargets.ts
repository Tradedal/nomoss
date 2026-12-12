import { makeEventBridgeClient } from "@nomoss/aws-sdk/eventbridge";
import * as Events from "@nomoss/aws-sdk/eventbridge/schemas";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Option,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import { AwsResourceEntries } from "../resourceEntries.js";

type Rule = Pick<Events.ListTargetsByRuleRequest, "Rule" | "EventBusName">;
type Targets = Readonly<Record<string, Events.Target>>;

class EventBridgeTargetWriteFailed extends Data.TaggedError(
  "EventBridgeTargetWriteFailed",
)<{
  readonly operation: "PutTargets" | "RemoveTargets";
  readonly response: Events.PutTargetsResponse | Events.RemoveTargetsResponse;
}> {}

/**
 * A successful API response can still carry target failures. Report those
 * failures so the next apply can retry the entries that remain out of date.
 *
 * @see ../../../../refs/aws-api-models/models/eventbridge/service/2015-10-07/eventbridge-2015-10-07.json (PutTargets and RemoveTargets)
 */
const confirmWrite = (
  operation: "PutTargets" | "RemoveTargets",
  response: Events.PutTargetsResponse | Events.RemoveTargetsResponse,
) =>
  Effect.fail(new EventBridgeTargetWriteFailed({ operation, response })).pipe(
    Effect.when(
      Effect.succeed(
        Option.exists(
          Option.fromUndefinedOr(response.FailedEntryCount),
          (count) => count > 0,
        ) ||
          Option.exists(
            Option.fromUndefinedOr(response.FailedEntries),
            Arr.isReadonlyArrayNonEmpty,
          ),
      ),
    ),
    Effect.asVoid,
  );

/**
 * Updates use the last applied declaration to identify targets the stack can
 * withdraw. Targets added outside the stack remain attached during updates.
 * EventBridge requires an empty target list before deleting the whole rule.
 *
 * @see ../../../../refs/aws-api-models/models/eventbridge/service/2015-10-07/eventbridge-2015-10-07.json (DeleteRule and PutTargets)
 * @see ../../../../src/core/resource/resourceEntries.ts (planResourceEntries)
 */
export class EventBridgeRuleTargets extends Context.Service<EventBridgeRuleTargets>()(
  "@nomoss/aws-provider/management/events/ruleTargets/EventBridgeRuleTargets",
  {
    make: Effect.gen(function* () {
      const events = yield* makeEventBridgeClient;
      const entries = (yield* AwsResourceEntries).forEntries(
        "EventBridge targets",
        (target: Events.Target) => target.Id,
        Equal.equals,
      );
      const decode = Schema.decodeUnknownEffect(Schema.Array(Events.Target));
      const prepare = (targets: ReadonlyArray<unknown>) =>
        decode(targets).pipe(Effect.flatMap(entries.prepare));

      const list = (rule: Rule) =>
        Stream.paginate(rule, (request: Events.ListTargetsByRuleRequest) =>
          events
            .listTargetsByRule(request)
            .pipe(
              Effect.map(
                ({ Targets, NextToken }) =>
                  [
                    Option.getOrElse(Option.fromUndefinedOr(Targets), () => []),
                    Option.map(Option.fromUndefinedOr(NextToken), (NextToken) =>
                      Struct.assign(rule, { NextToken }),
                    ),
                  ] as const,
              ),
            ),
        ).pipe(Stream.runCollect);

      const remove = Effect.fn("EventBridgeRuleTargets.remove")(
        (rule: Rule, ids: ReadonlyArray<string>) =>
          Effect.forEach(
            Arr.chunksOf(ids, 10),
            (Ids) =>
              events
                .removeTargets(Struct.assign(rule, { Ids }))
                .pipe(
                  Effect.flatMap((response) =>
                    confirmWrite("RemoveTargets", response),
                  ),
                ),
            { discard: true },
          ),
      );

      const reconcile = (desired: Targets, previous: Targets = {}) => {
        const changes = entries.compare(desired, previous);
        const apply = (rule: Rule) =>
          list(rule).pipe(
            changes.planChanges,
            Stream.runForEach(({ removed, changed }) =>
              Effect.gen(function* () {
                // PutTargets can retain a role when an existing target stops declaring
                // it. Remove that target before recreating it without the role.
                // See refs/aws-api-models/models/eventbridge/service/2015-10-07/eventbridge-2015-10-07.json (PutTargets).
                const reset = Arr.filter(
                  changed,
                  ({ Id, RoleArn }) =>
                    RoleArn === undefined &&
                    Option.exists(
                      Record.get(previous, Id),
                      (prior) => prior.RoleArn !== undefined,
                    ),
                );
                yield* remove(
                  rule,
                  Arr.map(Arr.appendAll(removed, reset), ({ Id }) => Id),
                );

                yield* Effect.forEach(
                  Arr.chunksOf(changed, 10),
                  (Targets) =>
                    events
                      .putTargets(Struct.assign(rule, { Targets }))
                      .pipe(
                        Effect.flatMap((response) =>
                          confirmWrite("PutTargets", response),
                        ),
                      ),
                  { discard: true },
                );
              }),
            ),
          );

        const confirm = (rule: Rule) => changes.confirmed(list(rule));
        return { apply, confirm };
      };

      const detachAll = (rule: Rule) =>
        list(rule).pipe(
          Effect.flatMap((targets) =>
            remove(
              rule,
              Arr.map(targets, ({ Id }) => Id),
            ),
          ),
        );

      return { prepare, reconcile, detachAll };
    }),
  },
) {
  static readonly layer = Layer.effect(
    EventBridgeRuleTargets,
    EventBridgeRuleTargets.make,
  );
}
