import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { AwsAccountId, AwsServiceError } from "@nomoss/aws/model";
import { makeRoute53Client } from "@nomoss/aws/route-53";
import type { ResourceRecordSet } from "@nomoss/aws/route-53/schemas";
import { makeSTSClient } from "@nomoss/aws/sts";
import {
  Array as Arr,
  Config,
  Effect,
  Exit,
  Layer,
  Option,
  Schedule,
  String as Str,
} from "effect";
import { SecureRandom } from "effect/crypto";
import { KeyValueStore } from "effect/persistence";
import {
  AWSHostedZone,
  type AWSHostedZoneProps,
} from "../../../../providers/aws/generated/resources/route53/hostedzone.js";
import { AWSRecordSet } from "../../../../providers/aws/generated/resources/route53/recordset.js";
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

// A fully qualified DNS value may have a terminal root dot. This pattern
// turns ns.example. into ns.example and leaves ns.example as it is.
const dnsRootDot = /\.$/;

const requireIntegrationAccount = Effect.fn(
  "Route53Integration.requireIntegrationAccount",
)(function* () {
  const expected = yield* Config.schema(
    AwsAccountId,
    "NOMOSS_AWS_INTEGRATION_ACCOUNT",
  );
  const sts = yield* makeSTSClient;

  const { Account } = yield* sts.getCallerIdentity({});

  assert.strictEqual(
    Account,
    expected,
    "Use the isolated Route 53 test account",
  );
});

/**
 * The first apply supplies the hosted zone ID and name servers. The next
 * apply must change the comment and owned tags on the same zone.
 *
 * @see ../../../../docs/application/resource-operations.md (Create a resource and Update a resource)
 */
it.live(
  "Applying a public hosted zone comment update keeps its ID and name servers",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const route53 = yield* makeRoute53Client;
      const random = yield* SecureRandom.SecureRandom;

      yield* requireIntegrationAccount();

      const stackName = `nomoss-zone-${yield* random.uuidV4()}`;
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

      const declare = (
        settings: Pick<
          AWSHostedZoneProps,
          "HostedZoneConfig" | "HostedZoneTags"
        >,
      ) =>
        stacks.Stack(
          stackName,
          AWSHostedZone({
            logicalId: "PublicZone",
            props: { Name: `${stackName}.test.`, ...settings },
          }).pipe(
            Effect.map((zone) => () => ({
              Id: zone.Id,
              NameServers: zone.NameServers,
            })),
          ),
        );

      const initial = yield* declare({
        HostedZoneConfig: { Comment: "Draft DNS" },
        HostedZoneTags: [{ Key: "Stage", Value: "Draft" }],
      });
      const { outputs: created } = yield* stacks.apply(initial);
      const before = yield* route53.getHostedZone({ Id: created.Id });

      assert.strictEqual(before.HostedZone.Config?.Comment, "Draft DNS");
      assert.isNotEmpty(created.NameServers);
      assert.deepStrictEqual(
        created.NameServers,
        before.DelegationSet?.NameServers,
      );

      const tagTarget = {
        ResourceType: "hostedzone" as const,
        ResourceId: created.Id,
      };
      const external = { Key: "Audit", Value: "External" };
      yield* route53.changeTagsForResource({
        ...tagTarget,
        AddTags: [external],
      });

      const revised = yield* declare({
        HostedZoneConfig: { Comment: "Published DNS" },
      });
      const { outputs: updated } = yield* stacks.apply(revised);
      const after = yield* route53.getHostedZone({ Id: updated.Id });
      const { ResourceTagSet } = yield* route53.listTagsForResource(tagTarget);

      assert.deepStrictEqual(updated, created);
      assert.strictEqual(after.HostedZone.Config?.Comment, "Published DNS");
      assert.deepStrictEqual(ResourceTagSet.Tags, [external]);

      yield* stacks.destroy(empty);

      const absent = yield* route53
        .getHostedZone({ Id: updated.Id })
        .pipe(Effect.flip);
      const saved = yield* state.readSavedStates(stackName);

      assert.isTrue(AwsServiceError.hasCode("NoSuchHostedZone")(absent));
      assert.isEmpty(state.ownedResources(saved));
    }).pipe(Effect.scoped, Effect.provide(integrationLayer)),
  240_000,
);

/**
 * A stack publishes a TXT record in its own hosted zone and another stack
 * uses that zone's ID for a child delegation. Removing either declaration
 * must preserve an unrelated record in the parent zone.
 *
 * @see ../../../../docs/application/resource-operations.md (Remove a resource)
 */
it.live(
  "Updating TXT and child delegation records preserves the unrelated record through teardown",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const route53 = yield* makeRoute53Client;
      const random = yield* SecureRandom.SecureRandom;

      yield* requireIntegrationAccount();

      const stackName = `nomoss-records-${yield* random.uuidV4()}`;
      const delegationStack = `${stackName}-delegation`;
      const domain = `${stackName}.test.`;
      const childDomain = `child.${domain}`;
      const verificationName = `_verification.${domain}`;
      const unrelatedName = `_unrelated.${domain}`;

      const empty = yield* stacks.Stack(
        stackName,
        Effect.succeed(() => undefined),
      );
      const emptyDelegation = yield* stacks.Stack(
        delegationStack,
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

      const declareZones = (value?: string) =>
        stacks.Stack(
          stackName,
          Effect.gen(function* () {
            const zone = yield* AWSHostedZone({
              logicalId: "ParentZone",
              props: { Name: domain },
            });
            const child = yield* AWSHostedZone({
              logicalId: "ChildZone",
              props: { Name: childDomain },
            });

            const verification = yield* Option.fromUndefinedOr(value).pipe(
              Option.map((value) =>
                AWSRecordSet({
                  logicalId: "Verification",
                  props: {
                    HostedZoneName: domain,
                    Name: verificationName,
                    Type: "TXT",
                    TTL: "60",
                    ResourceRecords: [value],
                  },
                }).pipe(
                  Effect.tap((record) =>
                    stacks.requireBefore(
                      zone.key,
                      record.key,
                      "The TXT record needs its hosted zone",
                    ),
                  ),
                ),
              ),
              Effect.transposeOption,
            );

            return () => ({
              zoneId: zone.Id,
              childId: child.Id,
              nameServers: child.NameServers,
              verification: Option.map(verification, (record) => record.Id),
            });
          }),
        );

      const initial = yield* declareZones('"draft"');
      const { outputs: original } = yield* stacks.apply(initial);
      const { zoneId, nameServers } = original;
      const readRecords = () =>
        route53.listResourceRecordSets({ HostedZoneId: zoneId });

      const changeUnrelated = Effect.fn("Route53Integration.changeUnrelated")(
        function* (
          Action: "CREATE" | "DELETE",
          ResourceRecordSet: ResourceRecordSet,
        ) {
          const { ChangeInfo } = yield* route53.changeResourceRecordSets({
            HostedZoneId: zoneId,
            ChangeBatch: { Changes: [{ Action, ResourceRecordSet }] },
          });

          yield* route53
            .getChange({ Id: Str.replace("/change/", "")(ChangeInfo.Id) })
            .pipe(
              Effect.repeat({
                while: ({ ChangeInfo }) => ChangeInfo.Status === "PENDING",
                schedule: Schedule.spaced("1 second"),
              }),
              Effect.timeout("2 minutes"),
            );
        },
      );

      const removeUnrelated = Effect.fn("Route53Integration.removeUnrelated")(
        () =>
          readRecords().pipe(
            Effect.flatMap(({ ResourceRecordSets }) =>
              Arr.findFirst(
                ResourceRecordSets,
                ({ Name }) => Name === unrelatedName,
              ).pipe(
                Option.map((record) => changeUnrelated("DELETE", record)),
                Effect.transposeOption,
              ),
            ),
            Effect.catchIf(
              AwsServiceError.hasCode("NoSuchHostedZone"),
              () => Effect.void,
            ),
            Effect.asVoid,
          ),
      );

      yield* Effect.addFinalizer(() => removeUnrelated().pipe(Effect.orDie));
      yield* changeUnrelated("CREATE", {
        Name: unrelatedName,
        Type: "TXT",
        TTL: 60,
        ResourceRecords: [{ Value: '"external"' }],
      });

      yield* Effect.addFinalizer((exit) =>
        stacks
          .destroy(emptyDelegation)
          .pipe(
            Effect.when(Effect.succeed(Exit.isFailure(exit))),
            Effect.orDie,
            Effect.asVoid,
          ),
      );

      const declareDelegation = (TTL: string) =>
        stacks.Stack(
          delegationStack,
          AWSRecordSet({
            logicalId: "ChildDelegation",
            props: {
              HostedZoneId: zoneId,
              Name: childDomain,
              Type: "NS",
              TTL,
              ResourceRecords: nameServers,
            },
          }).pipe(Effect.map((record) => () => record.Id)),
        );

      const delegation = yield* declareDelegation("300");
      const { outputs: delegationId } = yield* stacks.apply(delegation);

      const revisedZones = yield* declareZones('"published"');
      const { outputs: revised } = yield* stacks.apply(revisedZones);

      const revisedDelegation = yield* declareDelegation("600");
      const { outputs: updatedDelegationId } =
        yield* stacks.apply(revisedDelegation);
      const { ResourceRecordSets } = yield* readRecords();
      const verification = ResourceRecordSets.find(
        ({ Name }) => Name === verificationName,
      );
      const delegated = ResourceRecordSets.find(
        ({ Name }) => Name === childDomain,
      );
      const unrelated = ResourceRecordSets.find(
        ({ Name }) => Name === unrelatedName,
      );

      assert.deepStrictEqual(revised.verification, original.verification);
      assert.strictEqual(updatedDelegationId, delegationId);
      assert.deepStrictEqual(verification?.ResourceRecords, [
        { Value: '"published"' },
      ]);
      assert.strictEqual(delegated?.TTL, 600);
      assert.sameMembers(
        (delegated?.ResourceRecords ?? []).map(({ Value }) =>
          Str.replace(dnsRootDot, "")(Value),
        ),
        nameServers.map(Str.replace(dnsRootDot, "")),
      );
      assert.deepStrictEqual(unrelated?.ResourceRecords, [
        { Value: '"external"' },
      ]);

      yield* stacks.destroy(emptyDelegation);
      const withoutVerification = yield* declareZones();
      yield* stacks.apply(withoutVerification);

      const remaining = yield* readRecords();
      const nonApexRecords = remaining.ResourceRecordSets.filter(
        ({ Name }) => Name !== domain,
      );

      assert.deepStrictEqual(
        nonApexRecords.map(({ Name }) => Name),
        [unrelatedName],
      );

      yield* removeUnrelated();
      yield* stacks.destroy(empty);

      const removedParent = yield* route53
        .getHostedZone({ Id: zoneId })
        .pipe(Effect.flip);
      const removedChild = yield* route53
        .getHostedZone({ Id: original.childId })
        .pipe(Effect.flip);

      assert.isTrue(AwsServiceError.hasCode("NoSuchHostedZone")(removedParent));
      assert.isTrue(AwsServiceError.hasCode("NoSuchHostedZone")(removedChild));
    }).pipe(Effect.scoped, Effect.provide(integrationLayer)),
  480_000,
);
