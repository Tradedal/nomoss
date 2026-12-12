import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { makeSSMClient } from "@nomoss/aws-sdk/ssm";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Exit, Layer } from "effect";
import { SecureRandom } from "effect/crypto";
import { KeyValueStore } from "effect/persistence";
import { AWSParameter } from "../../../../providers/aws/generated/resources/ssm/parameter.js";
import { awsNativeStackLayer } from "../../../../providers/aws/runtime.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../../../src/core/state/stateSecretService.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import { awsIntegrationConfigLayer } from "../../../support/awsResourceIntegrationFixture.js";

const integrationLayer = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(awsNativeStackLayer),
  Layer.provide([
    awsIntegrationConfigLayer,
    KeyValueStore.layerMemory,
    StateSecretServiceDefaultLayer,
  ]),
  Layer.provideMerge([NodeServices.layer, SecureRandom.layerWebCrypto]),
);

it.live(
  "A DNS publisher changes the advertised role without replacing the discovery parameter",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const ssm = yield* makeSSMClient;
      const random = yield* SecureRandom.SecureRandom;
      const stackName = `nomoss-discovery-${yield* random.uuidV4()}`;
      const Name = `/${stackName}/dns`;
      const empty = yield* stacks.Stack(
        stackName,
        Effect.succeed(() => undefined),
      );
      yield* Effect.addFinalizer((exit) =>
        stacks
          .destroy(empty)
          .pipe(
            Effect.when(Effect.succeed(Exit.isFailure(exit))),
            Effect.orDie,
            Effect.asVoid,
          ),
      );

      const declare = (Value: string, Tags: Readonly<Record<string, string>>) =>
        stacks.Stack(
          stackName,
          AWSParameter({
            logicalId: "DnsDiscovery",
            props: { Name, Value, Tier: "Advanced", Type: "String", Tags },
          }).pipe(
            Effect.map((parameter) => () => ({
              Arn: parameter.Arn,
              Name: parameter.Name,
            })),
          ),
        );
      const firstRole = "arn:aws:iam::111122223333:role/DnsPublisher";
      const nextRole = "arn:aws:iam::111122223333:role/DnsPublisherV2";
      const initial = yield* declare(firstRole, { publisher: "dns" });
      const { outputs } = yield* stacks.apply(initial);
      const before = yield* ssm.getParameter({ Name: outputs.Arn });
      assert.strictEqual(outputs.Name, Name);
      assert.strictEqual(before.Parameter?.ARN, outputs.Arn);
      assert.strictEqual(before.Parameter?.Value, firstRole);

      const tagTarget = {
        ResourceType: "Parameter" as const,
        ResourceId: Name,
      };
      yield* ssm.addTagsToResource({
        ...tagTarget,
        Tags: [{ Key: "inventory", Value: "external" }],
      });
      const next = yield* declare(nextRole, {});
      const updated = yield* stacks.apply(next);
      const after = yield* ssm.getParameter({ Name: outputs.Arn });
      const tags = yield* ssm.listTagsForResource(tagTarget);
      const metadata = yield* ssm.describeParameters({
        ParameterFilters: [{ Key: "Name", Option: "Equals", Values: [Name] }],
      });

      assert.deepStrictEqual(updated.outputs, outputs);
      assert.strictEqual(after.Parameter?.ARN, outputs.Arn);
      assert.strictEqual(after.Parameter?.Value, nextRole);
      assert.strictEqual(metadata.Parameters?.[0]?.Tier, "Advanced");
      assert.deepStrictEqual(tags.TagList, [
        { Key: "inventory", Value: "external" },
      ]);

      yield* stacks.destroy(empty);
      const deleted = yield* ssm
        .getParameter({ Name: outputs.Arn })
        .pipe(Effect.flip);
      const saved = yield* state.readSavedStates(stackName);
      assert.isTrue(AwsServiceError.hasCode("ParameterNotFound")(deleted));
      assert.isEmpty(state.ownedResources(saved));
    }).pipe(Effect.scoped, Effect.provide(integrationLayer)),
  180_000,
);
