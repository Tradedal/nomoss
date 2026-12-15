import { assert, it } from "@effect/vitest";
import { makeRoute53Client } from "@nomoss/aws-sdk/route-53";
import type {
  ChangeAction,
  GetChangeResponse,
  ResourceRecordSet,
} from "@nomoss/aws-sdk/route-53/schemas";
import { makeSTSClient } from "@nomoss/aws-sdk/sts";
import { awsClientLayer } from "@nomoss/aws-sdk-core";
import { AwsAccountId } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Config,
  Effect,
  Equal,
  Layer,
  Option,
  Predicate,
  String as Str,
} from "effect";
import { SecureRandom } from "effect/crypto";
import {
  ResourceStabilization,
  resourceStabilizationLayer,
} from "../../../../src/core/resource/resourceStabilization.js";
import { awsIntegrationConfigLayer } from "../../../support/awsResourceIntegrationFixture.js";

const liveClientLayer = Layer.mergeAll(
  awsClientLayer.pipe(Layer.provide(awsIntegrationConfigLayer)),
  SecureRandom.layerWebCrypto,
  resourceStabilizationLayer,
);

const hostedZoneId = Str.replace("/hostedzone/", "");
const changeId = Str.replace("/change/", "");

it.live.runIf(process.env.NOMOSS_LONG_INTEGRATION === "1")(
  "The Route 53 SDK finds a new zone and replaces and removes its TXT record",
  () =>
    Effect.gen(function* () {
      const client = yield* makeRoute53Client;
      const sts = yield* makeSTSClient;
      const random = yield* SecureRandom.SecureRandom;
      const stabilization = yield* ResourceStabilization;

      const expectedAccount = yield* Config.schema(
        AwsAccountId,
        "NOMOSS_AWS_INTEGRATION_ACCOUNT",
      );
      const { Account } = yield* sts.getCallerIdentity({});

      assert.strictEqual(
        Account,
        expectedAccount,
        "The AWS identity must belong to the configured test account",
      );

      const callerReference = yield* random.uuidV4();
      const zoneName = `nomoss-sdk-${callerReference}.test.`;
      const recordName = `_verification.${zoneName}`;

      const ownsZone = Predicate.Struct({
        Name: Equal.equals(zoneName),
        CallerReference: Equal.equals(callerReference),
      });
      const ownsRecord = Predicate.Struct({
        Name: Equal.equals(recordName),
        Type: Equal.equals("TXT"),
      });

      const findZone = () =>
        client
          .listHostedZonesByName({ DNSName: zoneName, MaxItems: 1 })
          .pipe(
            Effect.map(({ HostedZones }) =>
              Arr.findFirst(HostedZones, ownsZone),
            ),
          );

      const findRecord = (zoneId: string) =>
        client
          .listResourceRecordSets({
            HostedZoneId: zoneId,
            StartRecordName: recordName,
            StartRecordType: "TXT",
            MaxItems: 1,
          })
          .pipe(
            Effect.map(({ ResourceRecordSets }) =>
              Arr.findFirst(ResourceRecordSets, ownsRecord),
            ),
          );

      /**
       * Route 53 can accept a change before all of its name servers serve it.
       * The test waits for INSYNC before proceeding to the next operation.
       *
       * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (GetChange)
       */
      const awaitChange = (id: string) =>
        client.getChange({ Id: changeId(id) }).pipe(
          stabilization.waitFor<GetChangeResponse>(
            ({ ChangeInfo }) => ChangeInfo.Status === "INSYNC",
            "90 seconds",
          ),
          Effect.asVoid,
        );

      const changeRecord = Effect.fnUntraced(function* (
        zoneId: string,
        action: ChangeAction,
        record: ResourceRecordSet,
      ) {
        const change = { Action: action, ResourceRecordSet: record };
        const { ChangeInfo } = yield* client.changeResourceRecordSets({
          HostedZoneId: zoneId,
          ChangeBatch: { Changes: [change] },
        });

        yield* awaitChange(ChangeInfo.Id);
      });

      const deleteZoneAndRecord = Effect.fnUntraced(function* (zoneId: string) {
        const record = yield* findRecord(zoneId);

        yield* record.pipe(
          Option.map((found) => changeRecord(zoneId, "DELETE", found)),
          Effect.transposeOption,
        );

        yield* client.deleteHostedZone({ Id: zoneId });
      });

      const removeZone = Effect.fnUntraced(function* () {
        // The name and caller reference identify our fixture even if the
        // create response failed to decode after Route 53 accepted it.
        const zone = yield* findZone();

        yield* zone.pipe(
          Option.map(({ Id }) => deleteZoneAndRecord(hostedZoneId(Id))),
          Effect.transposeOption,
        );
      }, Effect.orDie);

      const verifyZoneRecords = Effect.fnUntraced(function* () {
        yield* Effect.addFinalizer(removeZone);

        const { HostedZone, ChangeInfo } = yield* client.createHostedZone({
          Name: zoneName,
          CallerReference: callerReference,
        });

        yield* awaitChange(ChangeInfo.Id);

        const listed = yield* client.listHostedZones({});
        const selected = yield* findZone().pipe(
          Effect.flatMap(Effect.fromOption),
        );

        assert.isNotEmpty(listed.HostedZones);
        assert.strictEqual(selected.Id, HostedZone.Id);

        const id = hostedZoneId(selected.Id);
        const initial: ResourceRecordSet = {
          Name: recordName,
          Type: "TXT",
          TTL: 60,
          ResourceRecords: [{ Value: '"initial"' }],
        };

        yield* changeRecord(id, "CREATE", initial);

        const created = yield* findRecord(id).pipe(
          Effect.flatMap(Effect.fromOption),
        );

        assert.deepEqual(created.ResourceRecords, initial.ResourceRecords);

        const replacement: ResourceRecordSet = {
          Name: recordName,
          Type: "TXT",
          TTL: 120,
          ResourceRecords: [{ Value: '"replacement"' }],
        };

        yield* changeRecord(id, "UPSERT", replacement);

        const updated = yield* findRecord(id).pipe(
          Effect.flatMap(Effect.fromOption),
        );

        assert.strictEqual(updated.TTL, 120);
        assert.deepEqual(updated.ResourceRecords, replacement.ResourceRecords);

        yield* changeRecord(id, "DELETE", updated);

        assert.isTrue(Option.isNone(yield* findRecord(id)));

        return id;
      }, Effect.scoped);

      const zoneId = yield* verifyZoneRecords();

      const missing = yield* client
        .getHostedZone({ Id: zoneId })
        .pipe(Effect.flip);

      assert.include(missing, {
        _tag: "AwsServiceError",
        code: "NoSuchHostedZone",
      });
    }).pipe(Effect.provide(liveClientLayer)),
  { tags: ["long"], timeout: 650_000 },
);
