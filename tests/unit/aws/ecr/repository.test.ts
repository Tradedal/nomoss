import { assert, it } from "@effect/vitest";
import {
  AWSRepository,
  type AWSRepositoryProps,
} from "@nomoss/aws-provider/resources/ecr/repository";
import { makeECRClient } from "@nomoss/aws-sdk/ecr";
import { Effect } from "effect";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { awsResourceTestLayer } from "../../../support/awsResourceTestLayer.js";

it.effect(
  "A stack locks image tags, restores mutable tags at the same ECR URI and removes the repository",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const ecr = yield* makeECRClient;
      const RepositoryName = "team/worker";

      const declare = (props: AWSRepositoryProps) =>
        stacks.Stack(
          "images",
          AWSRepository({ logicalId: "Worker", props }).pipe(
            Effect.map((repository) => () => repository.RepositoryUri),
          ),
        );

      const read = ecr.describeRepositories({
        repositoryNames: [RepositoryName],
      });
      const original = yield* stacks.apply(yield* declare({ RepositoryName }));

      yield* stacks.apply(
        yield* declare({ RepositoryName, ImageTagMutability: "IMMUTABLE" }),
      );

      const locked = (yield* read).repositories?.[0];
      assert.strictEqual(locked?.imageTagMutability, "IMMUTABLE");
      assert.strictEqual(locked?.repositoryUri, original.outputs);

      const stack = yield* declare({ RepositoryName });
      yield* stacks.apply(stack);

      const restored = (yield* read).repositories?.[0];
      assert.strictEqual(restored?.imageTagMutability, "MUTABLE");
      assert.strictEqual(restored?.repositoryUri, original.outputs);

      yield* stacks.destroy(stack);

      const absent = yield* read.pipe(Effect.flip);
      assert.propertyVal(absent, "code", "RepositoryNotFoundException");
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
