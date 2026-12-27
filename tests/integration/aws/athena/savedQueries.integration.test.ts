import { assert, it } from "@effect/vitest";
import { makeAthenaClient } from "@nomoss/aws-sdk/athena";
import { Effect, Stream } from "effect";
import { AwsEnvironment } from "../../../../providers/aws/awsEnvironment.js";
import { AWSNamedQuery } from "../../../../providers/aws/generated/resources/athena/namedquery.js";
import { AWSPreparedStatement } from "../../../../providers/aws/generated/resources/athena/preparedstatement.js";
import { AWSWorkGroup } from "../../../../providers/aws/generated/resources/athena/workgroup.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const queries = Effect.fnUntraced(function* (
  Name: string,
  edition: "daily" | "monthly",
) {
  const reports = {
    daily: {
      WorkGroupConfiguration: { BytesScannedCutoffPerQuery: 20_000_000 },
      Tags: [
        { Key: "Frequency", Value: "daily" },
        { Key: "Pilot", Value: "true" },
      ],
    },
    monthly: {
      WorkGroupConfigurationUpdates: { PublishCloudWatchMetricsEnabled: true },
      Tags: [{ Key: "Frequency", Value: "monthly" }],
    },
  };

  const workgroup = yield* AWSWorkGroup({
    logicalId: "Reports",
    props: { Name, RecursiveDeleteOption: true, ...reports[edition] },
  });

  const query = yield* AWSNamedQuery({
    logicalId: "Period",
    props: {
      Database: "default",
      WorkGroup: workgroup,
      QueryString: `SELECT '${edition}' AS period`,
    },
  });

  const statement = yield* AWSPreparedStatement({
    logicalId: "Filter",
    props: {
      WorkGroup: workgroup,
      StatementName: "report_period",
      QueryStatement: `SELECT '${edition}' WHERE 1 = ?`,
    },
  });

  return () => ({
    created: workgroup.CreationTime,
    query: query.NamedQueryId,
    statement: {
      StatementName: statement.StatementName,
      WorkGroup: statement.WorkGroup,
    },
  });
});

it.live(
  "A report revision replaces the saved query, updates its statement and removes the workgroup scan limit",
  () =>
    Effect.gen(function* () {
      const { aws, name, stacks } = yield* openAwsIntegrationStack("athena");
      const athena = yield* makeAthenaClient;
      const environment = yield* AwsEnvironment;
      const state = yield* ResourceStateStore;
      const ResourceARN = yield* environment.formatArn(aws, {
        service: "athena",
        resource: `workgroup/${name}`,
      });

      const apply = (edition: "daily" | "monthly") =>
        stacks
          .Stack(name, queries(name, edition))
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: original } = yield* apply("daily");
      const group = athena.getWorkGroup({ WorkGroup: name });
      const statement = athena.getPreparedStatement(original.statement);

      assert.strictEqual(
        (yield* group).WorkGroup?.Configuration?.BytesScannedCutoffPerQuery,
        20_000_000,
      );
      assert.strictEqual(
        (yield* statement).PreparedStatement?.QueryStatement,
        "SELECT 'daily' WHERE 1 = ?",
      );
      assert.isString(original.query);
      assert.isString(original.created);

      const external = { Key: "Department", Value: "Finance" };

      yield* athena.tagResource({ ResourceARN, Tags: [external] });

      const { outputs: revised } = yield* apply("monthly");
      const { WorkGroup } = yield* group;
      const { Tags } = yield* athena.listTagsForResource({ ResourceARN });
      const { NamedQueryIds } = yield* athena.listNamedQueries({
        WorkGroup: name,
      });
      const { NamedQuery } = yield* athena.getNamedQuery({
        NamedQueryId: yield* Effect.fromNullishOr(revised.query),
      });

      assert.strictEqual(revised.created, original.created);
      assert.deepStrictEqual(revised.statement, original.statement);
      assert.strictEqual(
        (yield* statement).PreparedStatement?.QueryStatement,
        "SELECT 'monthly' WHERE 1 = ?",
      );
      assert.notStrictEqual(revised.query, original.query);
      assert.deepStrictEqual(NamedQueryIds, [revised.query]);
      assert.strictEqual(NamedQuery?.QueryString, "SELECT 'monthly' AS period");
      assert.isUndefined(WorkGroup?.Configuration?.BytesScannedCutoffPerQuery);
      assert.isTrue(WorkGroup?.Configuration?.PublishCloudWatchMetricsEnabled);
      assert.deepInclude(Tags ?? [], external);
      assert.deepInclude(Tags ?? [], { Key: "Frequency", Value: "monthly" });
      assert.isFalse(Tags?.some(({ Key }) => Key === "Pilot"));

      yield* athena.createNamedQuery({
        WorkGroup: name,
        ClientRequestToken: name,
        Name: "Scratch",
        Database: "default",
        QueryString: "SELECT 1",
      });

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      const remaining = yield* athena.listWorkGroupsPages({}).pipe(
        Stream.filter(
          ({ WorkGroups }) =>
            WorkGroups?.some(({ Name }) => Name === name) ?? false,
        ),
        Stream.runCollect,
      );

      assert.isEmpty(remaining);
      assert.isEmpty(yield* state.loadResources(name));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  { timeout: 420_000 },
);
