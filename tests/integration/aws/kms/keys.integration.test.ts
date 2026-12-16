import { assert, it } from "@effect/vitest";
import { makeKMSClient } from "@nomoss/aws-sdk/kms";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSAlias } from "../../../../providers/aws/generated/resources/kms/alias.js";
import { AWSKey } from "../../../../providers/aws/generated/resources/kms/key.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const keyStack = Effect.fnUntraced(function* (Description: string) {
  const first = yield* AWSKey({
    logicalId: "First",
    props: {
      Description,
      PendingWindowInDays: 7,
    },
  });
  const second = yield* AWSKey({
    logicalId: "Second",
    props: { PendingWindowInDays: 7 },
  });

  return () => ({
    first: first.KeyId,
    second: second.KeyId,
  });
});

const aliasStack = Effect.fnUntraced(function* (
  AliasName: string,
  TargetKeyId: string,
) {
  const alias = yield* AWSAlias({
    logicalId: "Active",
    props: { AliasName, TargetKeyId },
  });

  return () => alias.AliasName;
});

/**
 * Applications can move an alias to a new encryption key and continue
 * accessing both keys by ID. Removing the alias must leave both keys
 * enabled until their own stack tears down.
 *
 * @see ../../../../refs/aws-api-models/models/kms/service/2014-11-01/kms-2014-11-01.json (UpdateAlias and ScheduleKeyDeletion)
 */
it.live(
  "Destroying the alias stack leaves both KMS keys enabled until the key stack is destroyed",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("kms-keys");
      const { name: aliasName } = yield* openAwsIntegrationStack("kms-alias");
      const kms = yield* makeKMSClient;
      const state = yield* ResourceStateStore;
      const AliasName = `alias/${aliasName}`;

      const applyKeys = (description: string) =>
        stacks
          .Stack(name, keyStack(description))
          .pipe(Effect.flatMap(stacks.apply));
      const applyAlias = (key: string) =>
        stacks
          .Stack(aliasName, aliasStack(AliasName, key))
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: original } = yield* applyKeys("Active key");
      const { outputs: alias } = yield* applyAlias(original.first);
      const initial = yield* kms.describeKey({ KeyId: alias });

      assert.strictEqual(initial.KeyMetadata?.KeyId, original.first);

      const { outputs: moved } = yield* applyAlias(original.second);
      const { outputs: keys } = yield* applyKeys("Original key");
      const current = yield* kms.describeKey({ KeyId: moved });
      const oldKey = yield* kms.describeKey({ KeyId: original.first });

      assert.strictEqual(moved, alias);
      assert.deepEqual(keys, original);
      assert.strictEqual(current.KeyMetadata?.KeyId, original.second);
      assert.strictEqual(oldKey.KeyMetadata?.Description, "Original key");

      const emptyAlias = yield* stacks.Stack(
        aliasName,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(emptyAlias);

      const aliasState = yield* state.readSavedStates(aliasName);
      const keyState = yield* state.readSavedStates(name);

      assert.isEmpty(state.ownedResources(aliasState));
      assert.sameMembers(
        state.ownedResources(keyState).map(({ key }) => key.logicalId),
        ["First", "Second"],
      );

      const removedAlias = yield* kms
        .describeKey({ KeyId: alias })
        .pipe(Effect.flip);
      const active = yield* Effect.forEach(
        [original.first, original.second],
        (KeyId) => kms.describeKey({ KeyId }),
      );

      assert.isTrue(AwsServiceError.hasCode("NotFoundException")(removedAlias));
      assert.deepEqual(
        active.map(({ KeyMetadata }) => KeyMetadata?.KeyState),
        ["Enabled", "Enabled"],
      );

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(empty);

      assert.isEmpty(state.ownedResources(yield* state.readSavedStates(name)));

      const retiring = yield* Effect.forEach(
        [original.first, original.second],
        (KeyId) => kms.describeKey({ KeyId }),
      );

      assert.deepEqual(
        retiring.map(({ KeyMetadata }) => KeyMetadata?.KeyState),
        ["PendingDeletion", "PendingDeletion"],
      );
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
