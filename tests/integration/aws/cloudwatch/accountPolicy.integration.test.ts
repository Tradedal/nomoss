import { assert, it } from "@effect/vitest";
import { makeCloudWatchLogsClient } from "@nomoss/aws-sdk/cloudwatch-logs";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Schema } from "effect";
import { AWSAccountPolicy } from "../../../../providers/aws/generated/resources/logs/accountpolicy.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

it.live(
  "Changing the indexed field keeps the CloudWatch Logs policy confined to the original log group prefix",
  () =>
    Effect.gen(function* () {
      const { aws, name, stacks } = yield* openAwsIntegrationStack("index");
      const logs = yield* makeCloudWatchLogsClient;

      const SelectionCriteria = `LogGroupNamePrefix="${name}/"`;
      const apply = (PolicyDocument: string) =>
        stacks
          .Stack(
            name,
            AWSAccountPolicy({
              logicalId: "Index",
              props: {
                PolicyName: name,
                PolicyType: "FIELD_INDEX_POLICY",
                SelectionCriteria,
                PolicyDocument,
              },
            }).pipe(Effect.map((policy) => () => policy.AccountId)),
          )
          .pipe(Effect.flatMap(stacks.apply));

      const read = Effect.fnUntraced(function* () {
        const { accountPolicies } = yield* logs.describeAccountPolicies({
          policyName: name,
          policyType: "FIELD_INDEX_POLICY",
        });

        return accountPolicies ?? [];
      });

      const { outputs: account } = yield* apply('{"Fields":["orderId"]}');

      assert.strictEqual(account, aws.account);
      assert.strictEqual(
        (yield* read())[0]?.selectionCriteria,
        SelectionCriteria,
      );

      yield* apply('{"Fields":["shipmentId"]}');

      const policies = yield* read();
      const document = yield* Effect.fromNullishOr(policies[0]?.policyDocument);
      const indexed = yield* Schema.decodeEffect(
        Schema.fromJsonString(Schema.Json),
      )(document);

      assert.lengthOf(policies, 1);
      assert.strictEqual(policies[0].selectionCriteria, SelectionCriteria);
      assert.deepStrictEqual(indexed, { Fields: ["shipmentId"] });

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      const remaining = yield* read().pipe(
        Effect.catchIf(
          AwsServiceError.hasCode("ResourceNotFoundException"),
          () => Effect.succeed([]),
        ),
      );
      assert.isEmpty(remaining);
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
