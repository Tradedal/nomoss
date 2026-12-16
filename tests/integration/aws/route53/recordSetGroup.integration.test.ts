import { assert, it } from "@effect/vitest";
import { makeRoute53Client } from "@nomoss/aws-sdk/route-53";
import { Effect } from "effect";
import { AWSHostedZone } from "../../../../providers/aws/generated/resources/route53/hostedzone.js";
import { AWSRecordSetGroup } from "../../../../providers/aws/generated/resources/route53/recordsetgroup.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

it.live.runIf(process.env.NOMOSS_LONG_INTEGRATION === "1")(
  "Updating and destroying a Route 53 record group leaves the TXT record created outside the stack intact",
  () =>
    Effect.gen(function* () {
      const zone = yield* openAwsIntegrationStack("dns-group-zone");
      const group = yield* openAwsIntegrationStack("dns-group");
      const route53 = yield* makeRoute53Client;
      const state = yield* ResourceStateStore;

      const zoneName = `${zone.name}.test.`;
      const zoneStack = yield* zone.stacks.Stack(
        zone.name,
        AWSHostedZone({ logicalId: "Zone", props: { Name: zoneName } }).pipe(
          Effect.map((zone) => () => zone.Id),
        ),
      );
      const { outputs: HostedZoneId } = yield* zone.stacks.apply(zoneStack);

      const records = () => route53.listResourceRecordSets({ HostedZoneId });
      const name = `report.${zoneName}`;
      const external = `audit.${zoneName}`;

      const declare = (value: string) =>
        group.stacks.Stack(
          group.name,
          AWSRecordSetGroup({
            logicalId: "Report",
            props: {
              HostedZoneId,
              RecordSets: [
                {
                  Name: name,
                  Type: "TXT",
                  TTL: "60",
                  ResourceRecords: [value],
                },
              ],
            },
          }).pipe(Effect.map((group) => () => group.Id)),
        );
      const independent = {
        Name: external,
        Type: "TXT" as const,
        TTL: 60,
        ResourceRecords: [{ Value: '"audit"' }],
      };
      const changeExternal = (Action: "CREATE" | "DELETE") =>
        route53.changeResourceRecordSets({
          HostedZoneId,
          ChangeBatch: {
            Changes: [{ Action, ResourceRecordSet: independent }],
          },
        });

      yield* changeExternal("CREATE");
      yield* Effect.addFinalizer(() =>
        changeExternal("DELETE").pipe(Effect.orDie, Effect.asVoid),
      );

      const { outputs: original } = yield* declare('"draft"').pipe(
        Effect.flatMap(group.stacks.apply),
      );
      const before = yield* records();

      assert.deepEqual(
        before.ResourceRecordSets.find(({ Name }) => Name === name)
          ?.ResourceRecords,
        [{ Value: '"draft"' }],
      );

      const revised = yield* declare('"published"');
      const { outputs: updated } = yield* group.stacks.apply(revised);
      const after = yield* records();

      assert.strictEqual(updated, original);
      assert.deepEqual(
        after.ResourceRecordSets.find(({ Name }) => Name === name)
          ?.ResourceRecords,
        [{ Value: '"published"' }],
      );
      assert.deepEqual(
        after.ResourceRecordSets.find(({ Name }) => Name === external),
        independent,
      );

      yield* group.stacks.destroy(revised);

      const remaining = yield* records();
      const saved = yield* state.readSavedStates(group.name);

      assert.isUndefined(
        remaining.ResourceRecordSets.find(({ Name }) => Name === name),
      );
      assert.deepEqual(
        remaining.ResourceRecordSets.find(({ Name }) => Name === external),
        independent,
      );
      assert.isEmpty(state.ownedResources(saved));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  { tags: ["long"], timeout: 360_000 },
);
