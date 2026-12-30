import { assert, it } from "@effect/vitest";
import { Effect } from "effect";
import { AWSAccount } from "../../../../providers/aws/generated/resources/organizations/account.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import {
  advanceAwsFixtureClock,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

it.effect(
  "An account creation retries a conflict and resumes the accepted request after a denied status read",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const declare = stacks.Stack(
        "accounts",
        AWSAccount({
          logicalId: "Reports",
          retainOnDelete: true,
          props: { AccountName: "Reports", Email: "reports@example.com" },
        }).pipe(Effect.map((account) => () => account.AccountId)),
      );

      const failure = yield* stacks
        .apply(yield* declare)
        .pipe(Effect.flip, Effect.raceFirst(advanceAwsFixtureClock));
      assert.nestedPropertyVal(failure, "cause.code", "AccessDeniedException");

      const resumed = yield* stacks.apply(yield* declare);
      assert.strictEqual(resumed.outputs, "111122223333");
      assert.isFalse((yield* stacks.apply(yield* declare)).applied);
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
