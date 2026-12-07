import { AwsServiceError } from "@nomoss/aws/model";
import { makeRoute53Client } from "@nomoss/aws/route-53";
import { type Change, ResourceRecordSet } from "@nomoss/aws/route-53/schemas";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Order,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AWSRecordSetRequestSchema } from "../../generated/resources/route53/recordset.js";
import {
  absoluteDnsName,
  bareRoute53Id,
  changeId,
  hostedZoneId,
  Route53Changes,
} from "./changes.js";

const recordType = Schema.Literals(["TXT", "NS"]);
const ttl = Schema.NumberFromString.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
);

// Route 53 addresses a simple record by its zone, owner name, and type.
// The Registry exposes a single ID, so persist the address as one value.
// See refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json
// (ListResourceRecordSetsRequest).
const recordKey = Schema.fromJsonString(
  Schema.Struct({
    HostedZoneId: hostedZoneId,
    Name: Schema.NonEmptyString,
    Type: recordType,
  }),
);
const identity = Schema.Struct({
  Id: Schema.NonEmptyString.pipe(Schema.brand("AwsRoute53RecordSetId")),
});
const observation = identity.pipe(
  Schema.fieldsAssign({
    Record: Schema.optionalKey(Schema.toType(ResourceRecordSet)),
    ChangeId: Schema.optionalKey(changeId),
  }),
);

const missingZone = AwsServiceError.hasCode("NoSuchHostedZone");
const pendingChange = AwsServiceError.hasCode("PriorRequestNotComplete");
const bareZone = bareRoute53Id("/hostedzone/");

class InvalidRecordSetConfiguration extends Data.TaggedError(
  "InvalidRecordSetConfiguration",
)<{ readonly message: string }> {}

/**
 * Ownership covers one simple TXT or NS record at a saved zone address.
 * Changes use the exact current record for deletion and leave other
 * records in that zone untouched.
 *
 * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (ChangeResourceRecordSets)
 */
export class RecordSetPolicy extends Context.Service<RecordSetPolicy>()(
  "@nomoss/aws/management/route53/recordSet/RecordSetPolicy",
  {
    make: Effect.gen(function* () {
      const route53 = yield* makeRoute53Client;
      const model = yield* ResourceModel;
      const resourceLifecycle = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;
      const { waitForSync } = yield* Route53Changes;
      const decodeRecordKey = Schema.decodeEffect(recordKey);

      const lookup = Effect.fn("RecordSet.lookup")(function* ({
        Id,
      }: typeof identity.Type) {
        const { HostedZoneId, Name, Type } = yield* decodeRecordKey(Id);

        return yield* route53
          .listResourceRecordSets({
            HostedZoneId,
            StartRecordName: Name,
            StartRecordType: Type,
            MaxItems: 1,
          })
          .pipe(
            Effect.map(({ ResourceRecordSets }) =>
              Arr.findFirst(
                ResourceRecordSets,
                (record) =>
                  absoluteDnsName(record.Name) === Name &&
                  record.Type === Type &&
                  record.SetIdentifier === undefined,
              ).pipe(Option.map((Record) => observation.make({ Id, Record }))),
            ),
            Effect.catchIf(missingZone, () => Effect.succeedNone),
          );
      });

      const lifecycle = resourceLifecycle.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.omit(["Record"]),
        },
        "2 minutes",
      );

      const findZone = Effect.fn("RecordSet.findZone")(function* (
        requestedName: string | undefined,
      ) {
        const domain = yield* Schema.decodeUnknownEffect(Schema.NonEmptyString)(
          requestedName,
        );
        const name = absoluteDnsName(domain);

        const { HostedZones, NextDNSName } =
          yield* route53.listHostedZonesByName({
            DNSName: name,
            MaxItems: 2,
          });
        const exact = Arr.filter(
          HostedZones,
          ({ Name }) => absoluteDnsName(Name) === name,
        );
        const matched = Arr.head(exact).pipe(
          Option.filter(
            ({ Config }) =>
              exact.length === 1 &&
              Config?.PrivateZone !== true &&
              (NextDNSName === undefined ||
                absoluteDnsName(NextDNSName) !== name),
          ),
        );

        const found = yield* Effect.fromOption(
          matched,
          () =>
            new InvalidRecordSetConfiguration({
              message: `Select a public hosted zone by ID. The name ${name} must match exactly one public hosted zone.`,
            }),
        );

        return yield* Schema.decodeEffect(hostedZoneId)(bareZone(found.Id));
      });

      const prepare = Effect.fn("RecordSet.prepare")(function* (
        node: ResourceNode,
      ) {
        const {
          Comment,
          HostedZoneId,
          HostedZoneName,
          Name,
          ResourceRecords: values,
          TTL,
          Type,
          ...routing
        } = yield* model.decodeProps(node, AWSRecordSetRequestSchema);

        yield* Effect.fail(
          new InvalidRecordSetConfiguration({
            message:
              "This record policy supports simple TXT and NS records without routing settings.",
          }),
        ).pipe(Effect.when(Effect.succeed(Struct.keys(routing).length > 0)));

        yield* Effect.fail(
          new InvalidRecordSetConfiguration({
            message: "Specify exactly one of HostedZoneId and HostedZoneName.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              (HostedZoneId === undefined) === (HostedZoneName === undefined),
            ),
          ),
        );

        const decoded = yield* Effect.all({
          Name: Schema.decodeEffect(Schema.NonEmptyString)(Name),
          Type: Schema.decodeUnknownEffect(recordType)(Type),
          TTL: Schema.decodeUnknownEffect(ttl)(TTL),
          values: Schema.decodeUnknownEffect(
            Schema.NonEmptyArray(Schema.NonEmptyString),
          )(values),
        });

        const normalizeValue = Match.value(decoded.Type).pipe(
          Match.when("NS", () => absoluteDnsName),
          Match.orElse(() => (value: string) => value),
        );
        const ResourceRecords = Arr.map(decoded.values, (value) => ({
          Value: normalizeValue(value),
        }));

        const desired = {
          Name: absoluteDnsName(decoded.Name),
          Type: decoded.Type,
          TTL: decoded.TTL,
          ResourceRecords,
        };

        return { Host: { HostedZoneName, HostedZoneId }, desired, Comment };
      });

      const changeRecords = Effect.fn("RecordSet.changeRecords")(function* (
        HostedZoneId: typeof hostedZoneId.Type,
        Changes: ReadonlyArray<Change>,
        Comment?: string,
      ) {
        const comment = Option.fromUndefinedOr(Comment).pipe(
          Option.match({
            onNone: () => ({}),
            onSome: (Comment) => ({ Comment }),
          }),
        );

        const { ChangeInfo } = yield* route53
          .changeResourceRecordSets({
            HostedZoneId,
            ChangeBatch: { ...comment, Changes },
          })
          .pipe(
            Effect.retry({
              while: pendingChange,
              schedule: stabilization.retrySchedule("2 minutes"),
            }),
          );

        return yield* Schema.decodeEffect(changeId)(ChangeInfo.Id);
      });

      const matches = (
        desired: ResourceRecordSet,
        found: ResourceRecordSet,
      ) => {
        const values = (record: ResourceRecordSet) =>
          Arr.sort(
            Arr.map(record.ResourceRecords ?? [], ({ Value }) =>
              Match.value(record.Type).pipe(
                Match.when("NS", () => absoluteDnsName(Value)),
                Match.orElse(() => Value),
              ),
            ),
            Order.String,
          );

        return (
          desired.TTL === found.TTL &&
          Equal.equals(values(desired), values(found))
        );
      };

      const submit = Effect.fn("RecordSet.submit")(function* ({
        Host,
        desired,
        Comment,
      }: Effect.Success<ReturnType<typeof prepare>>) {
        const zoneId = yield* Option.match(
          Option.fromUndefinedOr(Host.HostedZoneId),
          {
            onSome: (id) => Schema.decodeEffect(hostedZoneId)(bareZone(id)),
            onNone: () => findZone(Host.HostedZoneName),
          },
        );

        const address = yield* Schema.encodeEffect(recordKey)({
          HostedZoneId: zoneId,
          Name: desired.Name,
          Type: desired.Type,
        });
        const { Id } = yield* Schema.decodeEffect(identity)({ Id: address });

        const ChangeId = yield* changeRecords(
          zoneId,
          [{ Action: "CREATE", ResourceRecordSet: desired }],
          Comment,
        );

        return { Id, ChangeId };
      });

      /**
       * AWS rejects creation when the address already holds a record.
       * The caller receives the saved address after Route 53 reports
       * that the create change has propagated.
       *
       * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (ChangeResourceRecordSets and GetChange)
       */
      const create = Effect.fn("RecordSet.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const { Host, desired, Comment } = yield* prepare(node);
        const { identified, afterConfiguration } = yield* lifecycle.create(
          node,
          submit({ Host, desired, Comment }),
          { checkpoint: observation },
        );

        const { ChangeId } = yield* model.decodeOutputs(
          identified,
          Schema.Struct({ ChangeId: changeId }),
        );
        yield* waitForSync(ChangeId);

        return yield* afterConfiguration.pipe(
          Stream.filter(({ outputs }) =>
            Option.exists(Option.fromUndefinedOr(outputs.Record), (actual) =>
              matches(desired, actual),
            ),
          ),
          lifecycle.confirmCreated,
        );
      });

      /**
       * The saved address identifies the exact record name and type even
       * if multiple hosted zones now share the declared zone name.
       *
       * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (ListResourceRecordSets)
       */
      const read = lifecycle.observe;

      /**
       * Route 53 checks the observed record and applies the requested
       * values in one batch. A concurrent value change fails that batch
       * and leaves the provider's newer values in place.
       *
       * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (ChangeResourceRecordSets)
       */
      const update = Effect.fn("RecordSet.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { next, previous } = yield* Effect.all({
          next: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const observed = yield* lifecycle.readForUpdate(current);
        const address = yield* decodeRecordKey(observed.Id);

        yield* Effect.fail(
          new ResourceUpdateRejected({
            cause: new InvalidRecordSetConfiguration({
              message:
                "A different hosted zone, record name, or type requires a separate record set.",
            }),
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              !Equal.equals(next.Host, previous.Host) ||
                next.desired.Name !== address.Name ||
                next.desired.Type !== address.Type,
            ),
          ),
        );

        const currentRecord = yield* Effect.fromOption(
          Option.fromUndefinedOr(observed.Record),
        );
        const ChangeId = yield* changeRecords(
          address.HostedZoneId,
          [
            { Action: "DELETE", ResourceRecordSet: currentRecord },
            { Action: "CREATE", ResourceRecordSet: next.desired },
          ],
          next.Comment,
        );
        yield* waitForSync(ChangeId);

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filter(({ outputs }) =>
            Option.exists(Option.fromUndefinedOr(outputs.Record), (actual) =>
              matches(next.desired, actual),
            ),
          ),
          lifecycle.confirmUpdate,
        );
      });

      /**
       * Route 53 requires the current values, including TTL, to withdraw
       * a record. Use those values for the exact saved address.
       *
       * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (ChangeResourceRecordSets and GetChange)
       */
      const destroy = lifecycle.remove(({ identity, observed }) =>
        Effect.gen(function* () {
          const { HostedZoneId } = yield* decodeRecordKey(identity.Id);
          const current = yield* Effect.fromOption(
            Option.fromUndefinedOr(observed.Record),
          );
          const ChangeId = yield* changeRecords(HostedZoneId, [
            { Action: "DELETE", ResourceRecordSet: current },
          ]);

          yield* waitForSync(ChangeId);
        }).pipe(Effect.catchIf(missingZone, () => Effect.void)),
      );

      const { execute } = ResourceLifecycle.execute(
        ResourceLifecycle.commands({
          Create: create,
          Read: read,
          Update: update,
          Destroy: destroy,
        }),
      );

      return { create, read, update, destroy, execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    RecordSetPolicy,
    RecordSetPolicy.make,
  ).pipe(Layer.provide(Route53Changes.layer));
}
