import { Target } from "@nomoss/aws-sdk/eventbridge/schemas";
import { Array as Arr, Effect, Schema, Struct } from "effect";
import type { ResourceEntity } from "nomoss/core";
import {
  AWSRule,
  type AWSRuleProps,
} from "../../generated/resources/events/rule.js";
import { AWSPermission } from "../../generated/resources/lambda/permission.js";

type RuleTarget = NonNullable<AWSRuleProps["Targets"]>[number];
type LambdaFunction = ResourceEntity<{
  readonly provider: "aws";
  readonly service: "lambda";
  readonly resource: "function";
}>;

export type EventBridgeLambdaTarget = Pick<
  RuleTarget,
  | "Id"
  | "Input"
  | "InputPath"
  | "InputTransformer"
  | "RetryPolicy"
  | "DeadLetterConfig"
> & {
  readonly function: LambdaFunction;
};

/**
 * EventBridge uses each target ID as an update key within its rule. Two entries
 * with the same ID could replace one another, including entries created for
 * different functions.
 *
 * @see ../../../../refs/aws-api-models/models/eventbridge/service/2015-10-07/eventbridge-2015-10-07.json (PutTargets and Target)
 */
const targetIds = Schema.decodeEffect(Schema.UniqueArray(Target.fields.Id));

/**
 * Pass functions declared in the same stack. EventBridge sends matching events
 * to those functions, and each invocation permission accepts only this rule's
 * ARN. Keep target IDs stable to preserve the same target and permission when
 * changing the payload or retry policy.
 * A dead-letter queue also needs a queue policy that allows this rule to send
 * messages to it.
 *
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-events-targets/lib/lambda.ts (LambdaFunction.bind)
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-events-targets/lib/util.ts (addLambdaPermission)
 */
export const eventBridgeRuleWithLambdaTargets = Effect.fn(
  "EventBridge.ruleWithLambdaTargets",
)(function* ({
  logicalId,
  props,
  lambdaTargets,
}: {
  readonly logicalId: string;
  readonly props: Omit<AWSRuleProps, "Targets"> & { readonly Targets?: never };
  readonly lambdaTargets: readonly [
    EventBridgeLambdaTarget,
    ...EventBridgeLambdaTarget[],
  ];
}) {
  yield* targetIds(Arr.map(lambdaTargets, ({ Id }) => Id));

  const Targets = Arr.map(lambdaTargets, (target) =>
    Struct.assign(Struct.omit(target, ["function"]), { Arn: target.function }),
  );

  const rule = yield* AWSRule({
    logicalId,
    props: Struct.assign(props, { Targets }),
  });

  const permissions = yield* Effect.forEach(
    lambdaTargets,
    ({ Id, function: fn }) =>
      AWSPermission({
        logicalId: `${logicalId}.LambdaInvoke.${Id}`,
        props: {
          Action: "lambda:InvokeFunction",
          FunctionName: fn,
          Principal: "events.amazonaws.com",
          SourceArn: rule,
        },
      }),
  );

  return { rule, permissions };
});
