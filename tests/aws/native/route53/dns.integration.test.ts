import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { AwsAccountId, AwsServiceError } from "@nomoss/aws/model";
import { makeRoute53Client } from "@nomoss/aws/route-53";
import type {
  Change,
  ResourceRecordSet,
  RRType,
} from "@nomoss/aws/route-53/schemas";
import { makeSTSClient } from "@nomoss/aws/sts";
import {
  Array as Arr,
  Config,
  Effect,
  Exit,
  Layer,
  Match,
  Option,
  pipe,
  Record,
  Schedule,
  String as Str,
  Struct,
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
  return expected;
});

const waitForChange = Effect.fn("Route53Integration.waitForChange")(function* (
  changeId: string,
) {
  const route53 = yield* makeRoute53Client;
  const Id = Str.replace("/change/", "")(changeId);

  yield* route53.getChange({ Id }).pipe(
    Effect.repeat({
      until: ({ ChangeInfo }) => ChangeInfo.Status === "INSYNC",
      schedule: Schedule.spaced("1 second"),
    }),
    Effect.timeout("2 minutes"),
  );
});

const retainedRecords = (
  zone: string,
  zoneId: string,
): ReadonlyArray<ResourceRecordSet> => {
  const digest = "ab".repeat(32);
  const values: Readonly<Record<Exclude<RRType, "SOA">, string>> = {
    A: "192.0.2.30",
    AAAA: "2001:db8::30",
    CAA: '0 issue "example.test"',
    CNAME: `a.${zone}`,
    DS: `33783 13 2 ${digest}`,
    HTTPS: `1 a.${zone} alpn="h2"`,
    MX: `10 a.${zone}`,
    NAPTR: `100 10 "s" "SIP+D2U" "" srv.${zone}`,
    NS: "ns.example.test.",
    PTR: `a.${zone}`,
    SPF: '"v=spf1 -all"',
    SRV: `10 5 5060 a.${zone}`,
    SSHFP: `4 2 ${digest}`,
    SVCB: `1 a.${zone} alpn="h2"`,
    TLSA: `3 1 1 ${digest}`,
    TXT: '"origin verification"',
  };
  const ordinary = Arr.map(Record.toEntries(values), ([Type, Value]) => ({
    Name: `${Str.toLowerCase(Type)}.${zone}`,
    Type,
    TTL: 60,
    ResourceRecords: [{ Value }],
  }));

  const aliases = Arr.map(["A", "AAAA"] as const, (Type) => ({
    Name: `service.${zone}`,
    Type,
    AliasTarget: {
      HostedZoneId: zoneId,
      DNSName: `${Str.toLowerCase(Type)}.${zone}`,
      EvaluateTargetHealth: false,
    },
  }));

  const weighted = Arr.map(
    [
      ["primary", "192.0.2.31"],
      ["secondary", "192.0.2.32"],
    ] as const,
    ([SetIdentifier, Value]) => ({
      Name: `reports.${zone}`,
      Type: "A" as const,
      SetIdentifier,
      Weight: 1,
      TTL: 60,
      ResourceRecords: [{ Value }],
    }),
  );

  return Arr.appendAll(Arr.appendAll(ordinary, aliases), weighted);
};

const recordProps = (HostedZoneId: string, record: ResourceRecordSet) => {
  const values = Option.match(Option.fromUndefinedOr(record.ResourceRecords), {
    onNone: () => ({}),
    onSome: (entries) => ({
      ResourceRecords: Arr.map(entries, ({ Value }) => Value),
    }),
  });
  const ttl = Option.match(Option.fromUndefinedOr(record.TTL), {
    onNone: () => ({}),
    onSome: (seconds) => ({ TTL: String(seconds) }),
  });

  return pipe(
    Struct.omit(record, ["ResourceRecords", "TTL", "TrafficPolicyInstanceId"]),
    Struct.assign({ HostedZoneId }),
    Struct.assign(values),
    Struct.assign(ttl),
  );
};

/**
 * A retained zone can contain mail, verification, alias, and routed
 * records that must keep answering during adoption. Compare the live
 * records before and after apply, then change one routed member.
 *
 * @see ../../../../docs/application/resource-operations.md (Adopt an existing record set)
 */
it.live(
  "Adopting retained records preserves DNS answers and lets Nomoss update one routed record",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const route53 = yield* makeRoute53Client;
      const random = yield* SecureRandom.SecureRandom;
      const account = yield* requireIntegrationAccount();

      const stackName = `nomoss-records-${yield* random.uuidV4()}`;
      const zoneName = `${stackName}.test.`;
      const { HostedZone, ChangeInfo } = yield* route53.createHostedZone({
        Name: zoneName,
        CallerReference: stackName,
      });

      const HostedZoneId = Str.replace("/hostedzone/", "")(HostedZone.Id);
      const records = retainedRecords(zoneName, HostedZoneId);
      const readRecords = Effect.fn("Route53Integration.readRecords")(() =>
        route53
          .listResourceRecordSets({ HostedZoneId })
          .pipe(Effect.map(({ ResourceRecordSets }) => ResourceRecordSets)),
      );

      const changeRecords = Effect.fnUntraced(function* (
        Changes: ReadonlyArray<Change>,
      ) {
        const result = yield* route53.changeResourceRecordSets({
          HostedZoneId,
          ChangeBatch: { Changes },
        });

        yield* waitForChange(result.ChangeInfo.Id);
      });

      yield* Effect.addFinalizer(() =>
        Effect.gen(function* () {
          const live = yield* readRecords();
          const reclaim = Arr.filter(
            live,
            ({ Name, Type }) =>
              Name !== zoneName || (Type !== "NS" && Type !== "SOA"),
          );

          yield* changeRecords(
            Arr.map(reclaim, (ResourceRecordSet) => ({
              Action: "DELETE",
              ResourceRecordSet,
            })),
          ).pipe(
            Effect.when(Effect.succeed(Arr.isReadonlyArrayNonEmpty(reclaim))),
          );

          const deleted = yield* route53.deleteHostedZone({ Id: HostedZoneId });
          yield* waitForChange(deleted.ChangeInfo.Id);
        }).pipe(Effect.orDie),
      );

      yield* waitForChange(ChangeInfo.Id);
      yield* changeRecords(
        Arr.map(records, (ResourceRecordSet) => ({
          Action: "CREATE",
          ResourceRecordSet,
        })),
      );

      const before = yield* readRecords();

      const aliasAnswer = Effect.fn("Route53Integration.aliasAnswer")(() =>
        route53
          .testDNSAnswer({
            HostedZoneId,
            RecordName: `service.${zoneName}`,
            RecordType: "A",
          })
          .pipe(
            Effect.map(({ RecordData, ResponseCode }) => ({
              RecordData,
              ResponseCode,
            })),
          ),
      );

      const answerBefore = yield* aliasAnswer();

      const declare = (
        name: string,
        selected: ReadonlyArray<ResourceRecordSet>,
        configure: (record: ResourceRecordSet) => ResourceRecordSet,
      ) =>
        stacks.Stack(
          name,
          Effect.gen(function* () {
            yield* Effect.forEach(
              selected,
              Effect.fnUntraced(function* (record, index) {
                const resource = yield* AWSRecordSet({
                  logicalId: `Record${index}`,
                  props: recordProps(HostedZoneId, configure(record)),
                });

                const selection = {
                  account,
                  hostedZoneId: HostedZoneId,
                  name: record.Name,
                  type: record.Type,
                };
                const identity = Option.match(
                  Option.fromUndefinedOr(record.SetIdentifier),
                  {
                    onNone: () => selection,
                    onSome: (setIdentifier) =>
                      Struct.assign(selection, { setIdentifier }),
                  },
                );

                yield* stacks.requireAdoption(resource.key, identity);
              }),
              { discard: true },
            );

            return () => undefined;
          }),
        );

      const mail = yield* Arr.findFirst(
        before,
        ({ Type }) => Type === "MX",
      ).pipe(Effect.fromOption);
      const mismatch = yield* declare(
        `${stackName}-mismatch`,
        [mail],
        (record) => Struct.assign(record, { TTL: 120 }),
      );
      const rejected = yield* stacks.apply(mismatch).pipe(Effect.flip);

      assert.include(rejected.message, "different values");

      yield* stacks.apply(
        yield* declare(stackName, before, (record) => record),
      );

      const unchanged = yield* stacks.planPrepared(
        yield* declare(stackName, before, (record) => record),
      );

      assert.deepStrictEqual(unchanged.plan.createOrUpdate, []);
      assert.deepStrictEqual(yield* readRecords(), before);
      assert.deepStrictEqual(yield* aliasAnswer(), answerBefore);

      const competing = yield* declare(
        `${stackName}-other`,
        [mail],
        (record) => record,
      );
      const conflict = yield* stacks.apply(competing).pipe(Effect.flip);

      assert.include(conflict.message, "already belongs");

      const update = (record: ResourceRecordSet) =>
        Match.value(record.SetIdentifier).pipe(
          Match.when("primary", () =>
            Struct.assign(record, {
              ResourceRecords: [{ Value: "192.0.2.33" }],
            }),
          ),
          Match.orElse(() => record),
        );

      yield* stacks.apply(yield* declare(stackName, before, update));

      assert.deepStrictEqual(yield* readRecords(), Arr.map(before, update));
    }).pipe(Effect.scoped, Effect.provide(integrationLayer)),
  360_000,
);

/**
 * A stack taking over a hosted zone needs to preserve delegation and DNS
 * records that were already in use before it recorded ownership.
 * @see ../../../../docs/application/resource-operations.md
 */
it.live(
  "Adopting a zone preserves its DNS, leaves an empty plan, and prevents a second stack from claiming it",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const route53 = yield* makeRoute53Client;
      const random = yield* SecureRandom.SecureRandom;
      const account = yield* requireIntegrationAccount();
      const stackName = `nomoss-adopt-${yield* random.uuidV4()}`;
      const Name = `${stackName}.test.`;
      const bareId = Str.replace("/hostedzone/", "");

      const { DelegationSet } = yield* route53.createReusableDelegationSet({
        CallerReference: stackName,
      });
      const delegationSetId = yield* Effect.fromOption(
        Option.fromUndefinedOr(DelegationSet.Id),
      );
      const setId = Str.replace("/delegationset/", "")(delegationSetId);
      yield* Effect.addFinalizer(() =>
        route53
          .deleteReusableDelegationSet({ Id: setId })
          .pipe(Effect.orDie, Effect.asVoid),
      );

      const existing = yield* route53.createHostedZone({
        Name,
        CallerReference: stackName,
        DelegationSetId: setId,
      });
      const Id = bareId(existing.HostedZone.Id);
      const existingRecord = {
        Name: `_verification.${Name}`,
        Type: "TXT" as const,
        TTL: 60,
        ResourceRecords: [{ Value: '"original"' }],
      };
      const changeRecord = Effect.fnUntraced(function* (
        Action: "UPSERT" | "DELETE",
      ) {
        const { ChangeInfo } = yield* route53.changeResourceRecordSets({
          HostedZoneId: Id,
          ChangeBatch: {
            Changes: [{ Action, ResourceRecordSet: existingRecord }],
          },
        });
        yield* waitForChange(ChangeInfo.Id);
      });
      yield* Effect.addFinalizer(() =>
        route53.deleteHostedZone({ Id }).pipe(
          Effect.flatMap(({ ChangeInfo }) => waitForChange(ChangeInfo.Id)),
          Effect.orDie,
        ),
      );
      yield* waitForChange(existing.ChangeInfo.Id);
      yield* changeRecord("UPSERT");
      yield* Effect.addFinalizer(() =>
        changeRecord("DELETE").pipe(Effect.orDie),
      );
      const externalTag = { Key: "Inventory", Value: "External" };
      const tagTarget = { ResourceId: Id, ResourceType: "hostedzone" as const };
      yield* route53.changeTagsForResource({
        ...tagTarget,
        AddTags: [externalTag],
      });
      const before = yield* route53.listResourceRecordSets({
        HostedZoneId: Id,
      });

      const declare = (name: string, hostedZoneId = existing.HostedZone.Id) =>
        stacks.Stack(
          name,
          Effect.gen(function* () {
            const zone = yield* AWSHostedZone({
              logicalId: "PublicZone",
              props: { Name },
            });
            yield* stacks.requireAdoption(zone.key, {
              account,
              hostedZoneId,
              delegationSetId,
            });
            return () => ({ Id: zone.Id, NameServers: zone.NameServers });
          }),
        );
      const initial = yield* declare(stackName);
      const applied = yield* stacks.apply(initial);
      const review = yield* declare(stackName);
      const plan = yield* stacks.planPrepared(review);
      const saved = yield* state.readSavedStates(stackName);
      const after = yield* route53.listResourceRecordSets({ HostedZoneId: Id });
      const tags = yield* route53.listTagsForResource(tagTarget);

      assert.strictEqual(applied.outputs.Id, Id);
      assert.sameMembers(
        [...applied.outputs.NameServers],
        [...DelegationSet.NameServers],
      );
      assert.deepStrictEqual(
        after.ResourceRecordSets,
        before.ResourceRecordSets,
      );
      assert.deepInclude(tags.ResourceTagSet.Tags ?? [], externalTag);
      assert.deepStrictEqual(
        state.ownedResources(saved).map(({ outputs }) => outputs),
        [applied.outputs],
      );
      assert.deepStrictEqual(plan.plan, {
        createOrUpdate: [],
        delete: [],
        destroy: [],
      });

      const wrongSelection = yield* declare(stackName, "Z0123456789EXAMPLE");
      const changed = yield* stacks
        .planPrepared(wrongSelection)
        .pipe(Effect.flip);
      assert.include(changed.message, "Keep the saved adoption selection");

      const other = yield* declare(`${stackName}-other`);
      const conflict = yield* stacks.apply(other).pipe(Effect.flip);
      assert.include(
        conflict.message,
        "already carries another Nomoss ownership claim",
      );
    }).pipe(Effect.scoped, Effect.provide(integrationLayer)),
  360_000,
);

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
