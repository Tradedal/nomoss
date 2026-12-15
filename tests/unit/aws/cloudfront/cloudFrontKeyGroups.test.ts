import { assert, it } from "@effect/vitest";
import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSKeyGroup } from "../../../../providers/aws/generated/resources/cloudfront/keygroup.js";
import { AWSPublicKey } from "../../../../providers/aws/generated/resources/cloudfront/publickey.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  advanceAwsFixtureClock,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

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

/**
 * REVIEW_Q: Use the native CloudFront distribution suite with two real signing key pairs.
 * Apply the overlap and removal to the same trusted key group. Verify both
 * signatures work during overlap, then only the revised signature works and
 * GetPublicKey reports the retired key absent after the removal apply.
 */
it.effect(
  "Withdrawing a CloudFront public key declaration and its group membership deletes the key in one apply",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const cloudFront = yield* makeCloudFrontClient;
      const name = "signed-downloads";

      const active = yield* stacks.Stack(
        name,
        signingKeys(["Original", "Revised"]),
      );
      const initial = yield* stacks.apply(active);
      const readGroup = cloudFront.getKeyGroup({ Id: initial.outputs.group });
      const [original, retained] = initial.outputs.keys;
      assert.isDefined(original);
      assert.isDefined(retained);
      assert.sameMembers(
        [...((yield* readGroup).KeyGroup?.KeyGroupConfig.Items ?? [])],
        [original, retained],
      );

      const rotated = yield* stacks.Stack(name, signingKeys(["Revised"]));
      const revised = yield* stacks.apply(rotated);

      assert.strictEqual(revised.outputs.group, initial.outputs.group);
      assert.deepEqual((yield* readGroup).KeyGroup?.KeyGroupConfig.Items, [
        retained,
      ]);
      assert.isTrue(
        AwsServiceError.hasCode("NoSuchPublicKey")(
          yield* Effect.flip(cloudFront.getPublicKey({ Id: original })),
        ),
      );

      assert.sameMembers(
        state
          .ownedResources(yield* state.readSavedStates(name))
          .map(({ key }) => key.logicalId),
        ["SignedDownloads", "Revised"],
      );
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsResourceTestLayer),
    ),
);
