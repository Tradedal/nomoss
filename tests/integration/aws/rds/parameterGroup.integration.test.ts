import { assert, it } from "@effect/vitest";
import { makeRDSClient } from "@nomoss/aws-sdk/rds";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Match } from "effect";
import { AWSDBClusterParameterGroup } from "../../../../providers/aws/generated/resources/rds/dbclusterparametergroup.js";
import { AWSDBParameterGroup } from "../../../../providers/aws/generated/resources/rds/dbparametergroup.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const queryLogging = Effect.fnUntraced(function* (enabled: boolean) {
  const Parameters = Match.value(enabled).pipe(
    Match.when(true, () => ({ log_min_duration_statement: "1200" })),
    Match.orElse(() => ({})),
  );

  const instance = yield* AWSDBParameterGroup({
    logicalId: "Database",
    props: {
      Family: "postgres16",
      Description: "Database query logging",
      Parameters,
    },
  });

  const cluster = yield* AWSDBClusterParameterGroup({
    logicalId: "Cluster",
    props: {
      Family: "aurora-postgresql16",
      Description: "Cluster query logging",
      Parameters,
    },
  });

  return () => ({
    instance: instance.DBParameterGroupName,
    cluster: cluster.DBClusterParameterGroupName,
  });
});

it.live(
  "Withdrawing the slow query threshold restores the default in both PostgreSQL parameter groups",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("query-logging");
      const rds = yield* makeRDSClient;

      const apply = (enabled: boolean) =>
        stacks
          .Stack(name, queryLogging(enabled))
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: original } = yield* apply(true);

      const DBParameterGroupName = yield* Effect.fromNullishOr(
        original.instance,
      );
      const DBClusterParameterGroupName = yield* Effect.fromNullishOr(
        original.cluster,
      );

      const instance = rds.describeDBParameters({
        DBParameterGroupName,
        Source: "user",
      });

      const cluster = rds.describeDBClusterParameters({
        DBClusterParameterGroupName,
        Source: "user",
      });

      const threshold = {
        ParameterName: "log_min_duration_statement",
        ParameterValue: "1200",
      };

      assert.deepInclude((yield* instance).Parameters?.[0], threshold);
      assert.deepInclude((yield* cluster).Parameters?.[0], threshold);

      const { outputs: reverted } = yield* apply(false);

      assert.deepStrictEqual(reverted, original);

      assert.isEmpty((yield* instance).Parameters ?? []);
      assert.isEmpty((yield* cluster).Parameters ?? []);

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      const missing = AwsServiceError.hasCode(
        "DBParameterGroupNotFound",
        "DBParameterGroupNotFoundFault",
      );

      assert.isTrue(missing(yield* instance.pipe(Effect.flip)));
      assert.isTrue(missing(yield* cluster.pipe(Effect.flip)));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
