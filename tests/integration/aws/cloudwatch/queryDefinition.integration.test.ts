import { assert, it } from "@effect/vitest";
import { makeCloudWatchLogsClient } from "@nomoss/aws-sdk/cloudwatch-logs";
import { Effect } from "effect";
import { AWSLogGroup } from "../../../../providers/aws/generated/resources/logs/loggroup.js";
import { AWSQueryDefinition } from "../../../../providers/aws/generated/resources/logs/querydefinition.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const savedQuery = Effect.fnUntraced(function* (
  prefix: string,
  title: string,
  QueryString: string,
) {
  const group = yield* AWSLogGroup({
    logicalId: "Orders",
    props: { LogGroupName: prefix },
  });

  const query = yield* AWSQueryDefinition({
    logicalId: "OrderHistory",
    props: { Name: `${prefix}/${title}`, QueryString, LogGroupNames: [group] },
  });

  return () => query.QueryDefinitionId;
});

it.live(
  "Renaming a saved Logs Insights query updates the original query and keeps its log group",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("queries");
      const logs = yield* makeCloudWatchLogsClient;

      const apply = (title: string, query: string) =>
        stacks
          .Stack(name, savedQuery(name, title, query))
          .pipe(Effect.flatMap(stacks.apply));

      const read = logs.describeQueryDefinitions({
        queryDefinitionNamePrefix: name,
      });

      const { outputs: initial } = yield* apply(
        "recent",
        "fields @message | limit 10",
      );

      const queryString = "fields @message | filter @message like /failed/";
      const { outputs: revised } = yield* apply("failed", queryString);

      const { queryDefinitions } = yield* read;

      assert.strictEqual(revised, initial);
      assert.lengthOf(queryDefinitions ?? [], 1);
      assert.deepInclude(queryDefinitions?.[0], {
        queryDefinitionId: initial,
        name: `${name}/failed`,
        queryString,
        logGroupNames: [name],
      });

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      assert.isEmpty((yield* read).queryDefinitions ?? []);
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
