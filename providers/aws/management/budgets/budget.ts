import { makeBudgetsClient } from "@nomoss/aws-sdk/budgets";
import {
  Budget,
  BudgetName,
  CreateBudgetRequest,
  NotificationWithSubscribers,
  Subscriber,
  UpdateBudgetRequest,
} from "@nomoss/aws-sdk/budgets/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSBudgetRequestSchema } from "../../generated/resources/budgets/budget.js";

const identity = Schema.Struct({
  Id: BudgetName.pipe(Schema.brand("AwsBudgetName")),
});
const observation = identity.mapFields(
  Struct.assign({
    budget: Schema.optionalKey(Budget),
    alerts: Schema.optionalKey(Schema.Array(NotificationWithSubscribers)),
  }),
);

const fields = AWSBudgetRequestSchema.fields;
const fixedBudget = Schema.Struct({
  Budget: Schema.Struct({
    BudgetName,
    BudgetLimit: fields.Budget.fields.BudgetLimit.schema,
    BudgetType: Schema.Literal("COST"),
    TimeUnit: fields.Budget.fields.TimeUnit,
  }),
  NotificationsWithSubscribers: fields.NotificationsWithSubscribers,
});

const missing = AwsServiceError.hasCode("NotFoundException");
const missingSubscribers = Arr.differenceWith(Schema.toEquivalence(Subscriber));

const sameAlert = (
  left: NotificationWithSubscribers,
  right: NotificationWithSubscribers,
) =>
  left.Notification.NotificationType === right.Notification.NotificationType &&
  left.Notification.ComparisonOperator ===
    right.Notification.ComparisonOperator &&
  left.Notification.Threshold === right.Notification.Threshold &&
  (left.Notification.ThresholdType ?? "PERCENTAGE") ===
    (right.Notification.ThresholdType ?? "PERCENTAGE") &&
  left.Subscribers.length === right.Subscribers.length &&
  missingSubscribers(left.Subscribers, right.Subscribers).length === 0;

class BudgetChangeRejected extends Data.TaggedError("BudgetChangeRejected")<{
  readonly message: string;
}> {}

/**
 * A named cost budget keeps its history when the limit changes. UpdateBudget
 * cannot rename it or edit its notifications. Read each notification and
 * its subscribers separately because DescribeBudget omits both.
 *
 * @see ../../../../refs/aws-api-models/models/budgets/service/2016-10-20/budgets-2016-10-20.json (UpdateBudget, DescribeNotificationsForBudget and DescribeSubscribersForNotification)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (mapEffect and runCollect)
 */
export class BudgetPolicy extends Context.Service<BudgetPolicy>()(
  "@nomoss/aws-provider/management/budgets/budget/BudgetPolicy",
  {
    make: Effect.gen(function* () {
      const budgets = yield* makeBudgetsClient;
      const environment = yield* AwsEnvironment;
      const resolve = yield* Effect.cached(environment.resolve());
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const lookup = Effect.fn("BudgetPolicy.lookup")(function* ({
        Id,
      }: typeof identity.Type) {
        const { account: AccountId } = yield* resolve;
        const key = { AccountId, BudgetName: Id };
        const current = yield* budgets.describeBudget(key).pipe(
          Effect.flatMap(({ Budget: value }) =>
            Schema.decodeUnknownEffect(Budget)(value),
          ),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeed(Option.none<Budget>())),
        );

        return yield* current.pipe(
          Option.map(
            Effect.fnUntraced(function* (budget) {
              const alerts = yield* budgets
                .describeNotificationsForBudgetPages(key)
                .pipe(
                  Stream.flatMap((page) =>
                    Stream.fromIterable(page.Notifications ?? []),
                  ),
                  Stream.mapEffect(
                    Effect.fnUntraced(function* (Notification) {
                      const Subscribers = yield* budgets
                        .describeSubscribersForNotificationPages({
                          ...key,
                          Notification,
                        })
                        .pipe(
                          Stream.flatMap((page) =>
                            Stream.fromIterable(page.Subscribers ?? []),
                          ),
                          Stream.runCollect,
                        );

                      return { Notification, Subscribers };
                    }),
                  ),
                  Stream.runCollect,
                );

              return yield* Schema.decodeEffect(observation)({
                Id: budget.BudgetName,
                budget,
                alerts,
              });
            }),
          ),
          Effect.transposeOption,
        );
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: ({ Id }) => ({ Id }),
        },
        "2 minutes",
      );

      const prepare = Effect.fn("BudgetPolicy.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model.decodeProps(node, AWSBudgetRequestSchema);
        const { Budget: budget, NotificationsWithSubscribers } =
          yield* Schema.decodeUnknownEffect(fixedBudget)(props, {
            onExcessProperty: "error",
          });

        const { account: AccountId } = yield* resolve;
        const Amount = yield* Schema.encodeEffect(Schema.NumberFromString)(
          budget.BudgetLimit.Amount,
        );
        const request = yield* Schema.decodeUnknownEffect(CreateBudgetRequest)({
          AccountId,
          Budget: { ...budget, BudgetLimit: { ...budget.BudgetLimit, Amount } },
          NotificationsWithSubscribers: NotificationsWithSubscribers ?? [],
        });

        return { request, amount: budget.BudgetLimit.Amount };
      });

      return lifecycle.direct({
        checkpoint: identity,
        verifyRead: true,
        prepare,
        definitiveRejection: AwsServiceError.hasCode(
          "DuplicateRecordException",
        ),
        create: ({ request }) =>
          budgets.createBudget(request).pipe(
            Effect.andThen(
              Schema.decodeEffect(identity)({
                Id: request.Budget.BudgetName,
              }),
            ),
          ),
        update: Effect.fnUntraced(function* ({ request }, { Id, budget }) {
          yield* Effect.fail(
            new BudgetChangeRejected({
              message: "UpdateBudget requires the original budget name.",
            }),
          ).pipe(Effect.when(Effect.succeed(request.Budget.BudgetName !== Id)));

          const live = yield* Effect.fromOption(Option.fromUndefinedOr(budget));
          const change = yield* Schema.decodeEffect(UpdateBudgetRequest)({
            AccountId: request.AccountId,
            NewBudget: Struct.assign(
              Struct.pick(live, ["TimePeriod", "CostTypes"]),
              request.Budget,
            ),
          });

          yield* budgets.updateBudget(change);
        }),
        matches: ({ request, amount }, { budget, alerts }) => {
          const expected = request.NotificationsWithSubscribers ?? [];

          return (
            budget?.BudgetName === request.Budget.BudgetName &&
            budget.BudgetType === request.Budget.BudgetType &&
            budget.TimeUnit === request.Budget.TimeUnit &&
            budget.BudgetLimit?.Unit === request.Budget.BudgetLimit?.Unit &&
            Option.contains(
              Schema.decodeUnknownOption(Schema.NumberFromString)(
                budget.BudgetLimit?.Amount,
              ),
              amount,
            ) &&
            alerts !== undefined &&
            alerts.length === expected.length &&
            Arr.differenceWith(sameAlert)(expected, alerts).length === 0
          );
        },
        destroy: Effect.fnUntraced(function* ({ Id }) {
          const { account: AccountId } = yield* resolve;

          yield* budgets
            .deleteBudget({ AccountId, BudgetName: Id })
            .pipe(Effect.catchIf(missing, () => Effect.void));
        }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(BudgetPolicy, BudgetPolicy.make);
}
