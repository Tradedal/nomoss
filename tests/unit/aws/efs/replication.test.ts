import { assert, it } from "@effect/vitest";
import { AWSFileSystem } from "@nomoss/aws-provider/resources/efs/filesystem";
import { makeEFSClient } from "@nomoss/aws-sdk/efs";
import { Effect } from "effect";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

it.effect(
  "Teardown preserves a replacement replica in the same region and retains the source file system",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const fixture = yield* AwsResponseFixture;
      const efs = yield* makeEFSClient;

      const stack = yield* stacks.Stack(
        "archive",
        AWSFileSystem({
          logicalId: "Reports",
          props: {
            Encrypted: true,
            ReplicationConfiguration: {
              Destinations: [{ Region: "us-west-2" }],
            },
          },
        }).pipe(Effect.map((files) => () => files.FileSystemId)),
      );

      const { outputs: FileSystemId } = yield* stacks.apply(stack);
      const read = efs.describeReplicationConfigurations({ FileSystemId });
      const original = yield* read;
      assert.deepInclude(original.Replications?.[0]?.Destinations[0], {
        Region: "us-west-2",
        Status: "ENABLED",
      });

      const replacement = yield* fixture.efs.replaceReplication;
      const empty = yield* stacks.Stack(
        "archive",
        Effect.succeed(() => undefined),
      );
      const failure = yield* stacks.destroy(empty).pipe(Effect.flip);

      assert.nestedPropertyVal(failure, "cause._tag", "EfsReplicationConflict");
      assert.deepStrictEqual((yield* read).Replications, [replacement]);

      const saved = yield* state.loadResources("archive");
      assert.deepInclude(saved[0]?.outputs, { FileSystemId });
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
