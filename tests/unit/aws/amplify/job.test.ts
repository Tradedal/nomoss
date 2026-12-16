import { assert, it } from "@effect/vitest";
import { AWSDeployment } from "@nomoss/aws-provider/resources/amplify/deployment";
import { AWSJob } from "@nomoss/aws-provider/resources/amplify/job";
import { makeAmplifyClient } from "@nomoss/aws-sdk/amplify";
import { Effect, Struct } from "effect";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

/**
 * The Amplify recovery test distinguishes the submitted source ID from the
 * job that the stack owns. Retrying after a denied read must finish the
 * original execution. Teardown must leave that execution absent in Amplify.
 *
 * @see ../../../../docs/application/resource-operations.md (Read a saved resource and Remove a resource)
 */
it.effect(
  "A retry completes the original Amplify job and removes it when the declaration disappears",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const fixture = yield* AwsResponseFixture;
      const amplify = yield* makeAmplifyClient;
      const stack = "site-build";
      const branch = { AppId: "dsite", BranchName: "main" };
      const build = stacks.Stack(
        stack,
        AWSJob({
          logicalId: "Build",
          props: Struct.assign(branch, {
            JobType: "RETRY",
            SourceJobId: "42",
          }),
        }).pipe(
          Effect.map((job) => () => ({ JobId: job.JobId, Status: job.Status })),
        ),
      );

      yield* fixture.rejectNextJobRead;
      yield* stacks.apply(yield* build).pipe(Effect.flip);
      const [submitted] = state.ownedResources(
        yield* state.readSavedStates(stack),
      );

      const completed = yield* stacks.apply(yield* build);
      assert.notStrictEqual(completed.outputs.JobId, "42");
      assert.nestedPropertyVal(
        submitted,
        "outputs.JobId",
        completed.outputs.JobId,
      );
      assert.strictEqual(completed.outputs.Status, "SUCCEED");

      const publish = yield* stacks.Stack(
        stack,
        AWSDeployment({
          logicalId: "Publish",
          props: Struct.assign(branch, { UploadJobId: "37" }),
        }).pipe(Effect.map((deployment) => () => deployment.JobId)),
      );
      const published = yield* stacks.apply(publish);
      assert.notStrictEqual(published.outputs, "37");

      const lookup = (jobId: string) =>
        amplify.getJob({ appId: "dsite", branchName: "main", jobId });
      assert.propertyVal(
        yield* lookup(completed.outputs.JobId).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
      assert.strictEqual(
        (yield* lookup(published.outputs)).job.summary.jobId,
        published.outputs,
      );

      yield* stacks.destroy(publish);
      assert.propertyVal(
        yield* lookup(published.outputs).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
