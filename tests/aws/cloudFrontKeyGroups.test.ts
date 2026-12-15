import { assert, it } from "@effect/vitest";
import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSKeyGroup } from "../../providers/aws/generated/resources/cloudfront/keygroup.js";
import { AWSPublicKey } from "../../providers/aws/generated/resources/cloudfront/publickey.js";
import { ResourceStackOperations } from "../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../src/core/state/stateStore.js";
import {
  advanceAwsFixtureClock,
  awsResourceTestLayer,
} from "../support/awsResourceTestLayer.js";

const signingKeys = Effect.fnUntraced(function* (names: readonly string[]) {
  const keys = yield* Effect.forEach(names, (name) =>
    AWSPublicKey({
      logicalId: name,
      props: {
        PublicKeyConfig: {
          CallerReference: `downloads-${name}`,
          Name: `downloads-${name}`,
          EncodedKey: `test-public-key-${name}`,
        },
      },
    }),
  );
  const group = yield* AWSKeyGroup({
    logicalId: "SignedDownloads",
    props: {
      KeyGroupConfig: { Name: "downloads", Items: keys },
    },
  });

  return () => ({ group: group.Id, keys: keys.map((key) => key.Id) });
});

it.effect(
  "Signed downloads can retire the old key in the same apply that removes it from the key group",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const cloudFront = yield* makeCloudFrontClient;
      const name = "signed-downloads";

      const active = yield* stacks.Stack(name, signingKeys(["Original"]));
      const initial = yield* stacks.apply(active);
      const readGroup = cloudFront.getKeyGroup({ Id: initial.outputs.group });
      const original = initial.outputs.keys[0];
      assert.isDefined(original);

      const staged = yield* stacks.Stack(
        name,
        signingKeys(["Original", "Revised"]),
      );
      const overlap = yield* stacks.apply(staged);

      assert.strictEqual(overlap.outputs.group, initial.outputs.group);
      assert.sameMembers(
        [...((yield* readGroup).KeyGroup?.KeyGroupConfig.Items ?? [])],
        [...overlap.outputs.keys],
      );

      const rotated = yield* stacks.Stack(name, signingKeys(["Revised"]));
      const revised = yield* stacks.apply(rotated);

      assert.strictEqual(revised.outputs.group, initial.outputs.group);
      assert.deepEqual(
        (yield* readGroup).KeyGroup?.KeyGroupConfig.Items,
        revised.outputs.keys,
      );
      assert.isTrue(
        AwsServiceError.hasCode("NoSuchPublicKey")(
          yield* Effect.flip(cloudFront.getPublicKey({ Id: original })),
        ),
      );

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(empty);

      assert.isEmpty(yield* state.readSavedStates(name));
      assert.isTrue(
        AwsServiceError.hasCode("NoSuchResource")(
          yield* Effect.flip(readGroup),
        ),
      );
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsResourceTestLayer),
    ),
);
