import { makeElasticLoadBalancingV2Client } from "@nomoss/aws-sdk/elastic-load-balancing-v2";
import {
  CreateRuleInput,
  ModifyRuleInput,
  Rule,
} from "@nomoss/aws-sdk/elastic-load-balancing-v2/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Match, Option, Schema, Struct } from "effect";
import { ResourceModel } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSListenerRuleRequestSchema } from "../../generated/resources/elasticloadbalancingv2/listenerrule.js";
import { makeElbTags, matchesDeclared, tagList } from "./collections.js";

const missing = AwsServiceError.hasCode(
  "RuleNotFound",
  "RuleNotFoundException",
);

const identity = Schema.Struct({
  RuleArn: AwsArn.pipe(Schema.brand("AwsElbRuleArn")),
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    IsDefault: Rule.fields.IsDefault,
    Details: Schema.optionalKey(
      Schema.Struct({ Rule: Schema.toType(Rule), Tags: tagList }),
    ),
  }),
);

const properties = Struct.keys(
  Struct.omit(ModifyRuleInput.fields, ["RuleArn", "ResetTransforms"]),
);

/**
 * The rule retains its ARN when its conditions or priority change. ELB
 * assigns priority through a separate write and clears rewrites only when
 * the update requests a transform reset.
 *
 * @see ../../../../refs/aws-api-models/models/elastic-load-balancing-v2/service/2015-12-01/elastic-load-balancing-v2-2015-12-01.json (ModifyRule and SetRulePriorities)
 */
export class ListenerRulePolicy extends Context.Service<ListenerRulePolicy>()(
  "@nomoss/aws-provider/management/elasticloadbalancingv2/listenerRule/ListenerRulePolicy",
  {
    make: Effect.gen(function* () {
      const sdk = yield* makeElasticLoadBalancingV2Client;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const tags = yield* makeElbTags();

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ RuleArn }) =>
            Effect.gen(function* () {
              const { Rules } = yield* sdk.describeRules({
                RuleArns: [RuleArn],
              });

              const Rule = yield* Effect.fromNullishOr(
                Rules?.find((rule) => rule.RuleArn === RuleArn),
              );

              const Tags = yield* tags.read(RuleArn);

              const result = yield* Schema.decodeUnknownEffect(observation)({
                RuleArn,
                IsDefault: Rule.IsDefault,
                Details: { Rule, Tags },
              });

              return Option.some(result);
            }).pipe(Effect.catchIf(missing, () => Effect.succeedNone)),
          projectOutputs: (found) =>
            Struct.pick(found, ["RuleArn", "IsDefault"]),
        },
        "2 minutes",
      );

      return lifecycle.direct({
        checkpoint: identity,
        prepare: (node, changed) =>
          Effect.gen(function* () {
            const props = yield* model.decodeProps(
              node,
              AWSListenerRuleRequestSchema,
            );

            const prior = yield* changed.pipe(
              Option.map(({ current }) =>
                model.decodeProps(current, AWSListenerRuleRequestSchema),
              ),
              Effect.transposeOption,
            );

            const tagPlan = yield* tags.prepare(props, prior);

            const request = yield* Schema.decodeUnknownEffect(
              Schema.toType(CreateRuleInput),
            )(Struct.assign(Struct.omit(props, ["Tags"]), tagPlan.request));

            const resetTransforms =
              request.Transforms === undefined &&
              Option.exists(prior, (old) => old.Transforms !== undefined);

            return { request, tagPlan, resetTransforms };
          }),

        create: ({ request }) =>
          sdk
            .createRule(request)
            .pipe(
              Effect.flatMap(({ Rules }) =>
                Schema.decodeUnknownEffect(observation)(Rules?.[0]),
              ),
            ),

        update: ({ request, tagPlan, resetTransforms }, found) =>
          Effect.gen(function* () {
            const { RuleArn } = found;
            const current = yield* Effect.fromNullishOr(found.Details);

            const fields = Struct.pick(request, properties);

            const input = yield* Schema.decodeEffect(
              Schema.toType(ModifyRuleInput),
            )(
              Match.value(resetTransforms).pipe(
                Match.when(true, () => ({
                  ...fields,
                  RuleArn,
                  ResetTransforms: true,
                })),
                Match.orElse(() => ({ ...fields, RuleArn })),
              ),
            );

            yield* sdk.modifyRule(input);

            const priorityChanged =
              String(request.Priority) !== current.Rule.Priority;

            yield* sdk
              .setRulePriorities({
                RulePriorities: [{ RuleArn, Priority: request.Priority }],
              })
              .pipe(Effect.when(Effect.succeed(priorityChanged)));

            yield* tagPlan.apply(RuleArn, current.Tags);
          }),

        matches: ({ request, tagPlan, resetTransforms }, { Details }) =>
          Details !== undefined &&
          Details.Rule.IsDefault === false &&
          Details.Rule.Priority === String(request.Priority) &&
          matchesDeclared(Struct.pick(request, properties), Details.Rule) &&
          (!resetTransforms || !Details.Rule.Transforms?.length) &&
          tagPlan.matches(Details.Tags),

        destroy: (identity) =>
          sdk
            .deleteRule(identity)
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    ListenerRulePolicy,
    ListenerRulePolicy.make,
  );
}
