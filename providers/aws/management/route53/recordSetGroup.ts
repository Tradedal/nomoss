import { makeRoute53Client } from "@nomoss/aws-sdk/route-53";
import {
  type Change,
  type ListResourceRecordSetsRequest,
  ResourceRecordSet,
} from "@nomoss/aws-sdk/route-53/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Record,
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
import { AWSRecordSetGroupRequestSchema } from "../../generated/resources/route53/recordsetgroup.js";
import { AwsResourceEntries } from "../resourceEntries.js";
import { makeAwsResourceName } from "../resourceName.js";
import {
  absoluteDnsName,
  bareRoute53Id,
  changeId,
  hostedZoneId,
  Route53Changes,
} from "./changes.js";
import {
  InvalidRecordSetConfiguration,
  prepareRecordSet,
  recordName,
  recordSetsMatch,
} from "./recordSetConfiguration.js";

const identity = Schema.Struct({
  Id: Schema.NonEmptyString.pipe(Schema.brand("AwsRoute53RecordSetGroupId")),
  HostedZoneId: hostedZoneId,
});
const records = Schema.Array(Schema.toType(ResourceRecordSet));
const checkpoint = identity.pipe(
  Schema.fieldsAssign({
    Owned: records,
    ChangeId: Schema.optionalKey(changeId),
  }),
);
const observation = checkpoint.pipe(
  Schema.fieldsAssign({ Live: Schema.optionalKey(records) }),
);
const outputs = (seen: typeof observation.Type) => Struct.omit(seen, ["Live"]);
const bareZone = bareRoute53Id("/hostedzone/");
const missing = AwsServiceError.hasCode("NoSuchHostedZone");

const encodeAddress = Schema.encodeSync(
  Schema.fromJsonString(
    Schema.Tuple([Schema.String, Schema.String, Schema.NullOr(Schema.String)]),
  ),
);
const address = ({ Name, Type, SetIdentifier }: ResourceRecordSet) =>
  encodeAddress([recordName(Name), Type, SetIdentifier ?? null]);
const groupRequest = AWSRecordSetGroupRequestSchema.mapFields((fields) => ({
  ...fields,
  RecordSets: fields.RecordSets.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed([])),
  ),
}));

class RecordSetGroupConflict extends Data.TaggedError(
  "RecordSetGroupConflict",
)<{
  readonly record: ResourceRecordSet;
}> {
  override get message() {
    return `Route 53 contains an independently changed record at ${this.record.Name} (${this.record.Type}).`;
  }
}

const change = (
  Action: Change["Action"],
  ResourceRecordSet: ResourceRecordSet,
): Change => ({ Action, ResourceRecordSet });

/**
 * Route 53 has no group object. The stack saves the zone and the records
 * accepted in its change batch. Deletion checks those record values before
 * removing them, because another writer can reuse a name and record type.
 *
 * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (ChangeResourceRecordSets and ListResourceRecordSets)
 */
export class RecordSetGroupPolicy extends Context.Service<RecordSetGroupPolicy>()(
  "@nomoss/aws-provider/management/route53/recordSetGroup/RecordSetGroupPolicy",
  {
    make: Effect.gen(function* () {
      const route53 = yield* makeRoute53Client;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const entries = yield* AwsResourceEntries;
      const generateName = yield* makeAwsResourceName;
      const changes = yield* Route53Changes;
      const collection = entries.forEntries(
        "RecordSets",
        address,
        recordSetsMatch,
      );

      const findPublicZone = Effect.fn("RecordSetGroup.findPublicZone")(
        (HostedZoneName: string) => {
          const name = absoluteDnsName(HostedZoneName);
          return route53
            .listHostedZonesByName({ DNSName: name, MaxItems: 2 })
            .pipe(
              Effect.flatMap(({ HostedZones, NextDNSName }) => {
                const exact = HostedZones.filter(
                  ({ Name }) => absoluteDnsName(Name) === name,
                );
                const [zone] = exact;
                const unique =
                  exact.length === 1 &&
                  zone?.Config?.PrivateZone !== true &&
                  (NextDNSName === undefined ||
                    absoluteDnsName(NextDNSName) !== name);
                return Option.fromNullishOr(zone).pipe(
                  Option.filter(() => unique),
                  Option.match({
                    onNone: () =>
                      Effect.fail(
                        new InvalidRecordSetConfiguration({
                          message: `Select a public hosted zone by ID. The name ${name} must match exactly one public hosted zone.`,
                        }),
                      ),
                    onSome: ({ Id }) => Effect.succeed(Id),
                  }),
                );
              }),
              Effect.flatMap((Id) =>
                Schema.decodeEffect(hostedZoneId)(bareZone(Id)),
              ),
            );
        },
      );

      const resolveZone = Effect.fn("RecordSetGroup.resolveZone")(
        (props: typeof AWSRecordSetGroupRequestSchema.Type) =>
          Match.value({
            HostedZoneId: props.HostedZoneId,
            HostedZoneName: props.HostedZoneName,
          }).pipe(
            Match.when(
              { HostedZoneId: Match.string, HostedZoneName: undefined },
              ({ HostedZoneId }) =>
                Schema.decodeEffect(hostedZoneId)(bareZone(HostedZoneId)),
            ),
            Match.when(
              { HostedZoneId: undefined, HostedZoneName: Match.string },
              ({ HostedZoneName }) => findPublicZone(HostedZoneName),
            ),
            Match.orElse(() =>
              Effect.fail(
                new InvalidRecordSetConfiguration({
                  message:
                    "Specify exactly one of HostedZoneId and HostedZoneName.",
                }),
              ),
            ),
          ),
      );

      const prepare = Effect.fn("RecordSetGroup.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model
          .decodeProps(node, AWSRecordSetGroupRequestSchema)
          .pipe(Effect.flatMap(Schema.decodeEffect(groupRequest)));
        const HostedZoneId = yield* resolveZone(props);
        const desired = yield* Effect.forEach(props.RecordSets, (record) =>
          prepareRecordSet({ HostedZoneId, ...record }).pipe(
            Effect.filterOrFail(
              ({ Host }) =>
                Host.HostedZoneId === HostedZoneId &&
                Host.HostedZoneName === undefined,
              () =>
                new InvalidRecordSetConfiguration({
                  message:
                    "Every record in the group must use the group's hosted zone.",
                }),
            ),
            Effect.map(({ desired }) => desired),
          ),
        );
        const indexed = yield* collection.prepare(desired);

        return { HostedZoneId, desired: indexed, Comment: props.Comment };
      });

      const list = (HostedZoneId: typeof hostedZoneId.Type) => {
        const first: ListResourceRecordSetsRequest = { HostedZoneId };

        return Stream.paginate(first, (request) =>
          route53.listResourceRecordSets(request).pipe(
            Effect.map(
              ({
                ResourceRecordSets,
                IsTruncated,
                NextRecordName,
                NextRecordType,
                NextRecordIdentifier,
              }) => {
                const next = Match.value({
                  IsTruncated,
                  NextRecordName,
                  NextRecordType,
                }).pipe(
                  Match.when(
                    {
                      IsTruncated: true,
                      NextRecordName: Match.string,
                      NextRecordType: Match.defined,
                    },
                    ({ NextRecordName, NextRecordType }) => {
                      const cursor: ListResourceRecordSetsRequest = {
                        HostedZoneId,
                        StartRecordName: NextRecordName,
                        StartRecordType: NextRecordType,
                      };
                      return Option.fromNullishOr(NextRecordIdentifier).pipe(
                        Option.match({
                          onNone: () => cursor,
                          onSome: (StartRecordIdentifier) =>
                            Struct.assign(cursor, { StartRecordIdentifier }),
                        }),
                        Option.some,
                      );
                    },
                  ),
                  Match.orElse(() => Option.none()),
                );
                return [ResourceRecordSets, next] as const;
              },
            ),
          ),
        ).pipe(Stream.runCollect);
      };

      const lookup = Effect.fn("RecordSetGroup.lookup")(
        function* ({ HostedZoneId }: typeof identity.Type, node: ResourceNode) {
          const saved = yield* model.decodeOutputs(node, checkpoint);
          const Live = yield* list(HostedZoneId);

          return Option.some(observation.make({ ...saved, Live }));
        },
        Effect.catchIf(missing, () => Effect.succeedNone),
      );
      const lifecycle = resources.forResource(
        { identity, lookup, projectOutputs: outputs },
        "2 minutes",
      );

      const submit = Effect.fn("RecordSetGroup.submit")(
        (
          HostedZoneId: typeof hostedZoneId.Type,
          Changes: ReadonlyArray<Change>,
          Comment: string | undefined,
        ) => {
          const ChangeBatch = Option.match(Option.fromNullishOr(Comment), {
            onNone: () => ({ Changes }),
            onSome: (Comment) => ({ Changes, Comment }),
          });
          return changes.submit({ HostedZoneId, ChangeBatch });
        },
      );

      const create = Effect.fn("RecordSetGroup.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const { HostedZoneId, desired, Comment } = yield* prepare(node);
        const Id = yield* generateName(node).pipe(
          Effect.flatMap(Schema.decodeEffect(identity.fields.Id)),
        );
        const Owned = Record.values(desired);
        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          Effect.gen(function* () {
            const accepted = yield* submit(
              HostedZoneId,
              Owned.map((record) => change("CREATE", record)),
              Comment,
            ).pipe(Effect.when(Effect.succeed(Owned.length > 0)));

            return Option.match(accepted, {
              onNone: () => checkpoint.make({ Id, HostedZoneId, Owned }),
              onSome: (ChangeId) =>
                checkpoint.make({ Id, HostedZoneId, Owned, ChangeId }),
            });
          }),
          { checkpoint },
        );
        yield* Option.fromNullishOr(observed.outputs.ChangeId).pipe(
          Option.map(changes.waitForSync),
          Effect.transposeOption,
        );

        return yield* afterConfiguration.pipe(
          Stream.filter(
            ({ outputs }) =>
              outputs.Live !== undefined &&
              collection.compare(desired, {}).matches(outputs.Live),
          ),
          lifecycle.confirmCreated,
        );
      });

      const plan = Effect.fn("RecordSetGroup.plan")(function* (
        desired: Readonly<Record<string, ResourceRecordSet>>,
        saved: typeof observation.Type,
      ) {
        const previous = yield* collection.prepare(saved.Owned);
        const compare = collection.compare(desired, previous);
        const live = yield* Effect.fromNullishOr(saved.Live);
        const indexed = yield* collection.prepare(live);
        const conflict = saved.Owned.find((expected) => {
          const key = address(expected);
          return Record.get(indexed, key).pipe(
            Option.exists(
              (actual) =>
                !recordSetsMatch(expected, actual) &&
                !Record.get(desired, key).pipe(
                  Option.exists((next) => recordSetsMatch(next, actual)),
                ),
            ),
          );
        });
        yield* Option.fromNullishOr(conflict).pipe(
          Option.map((record) =>
            Effect.fail(new RecordSetGroupConflict({ record })),
          ),
          Effect.transposeOption,
        );

        return { previous, indexed, compare, live };
      });

      const update = Effect.fn("RecordSetGroup.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { HostedZoneId, desired, Comment } = yield* prepare(node).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const saved = yield* lifecycle.readForUpdate(current);
        yield* Effect.fail(
          new ResourceUpdateRejected({
            cause: new InvalidRecordSetConfiguration({
              message:
                "The declared zone now resolves to a different hosted zone ID.",
            }),
          }),
        ).pipe(
          Effect.when(Effect.succeed(HostedZoneId !== saved.HostedZoneId)),
        );
        const { previous, indexed, compare, live } = yield* plan(
          desired,
          saved,
        );

        const overlap = Record.values(desired).find(
          (record) =>
            !Record.has(previous, address(record)) &&
            Record.has(indexed, address(record)),
        );
        yield* Option.fromNullishOr(overlap).pipe(
          Option.map((record) =>
            Effect.fail(
              new ResourceUpdateRejected({
                cause: new RecordSetGroupConflict({ record }),
              }),
            ),
          ),
          Effect.transposeOption,
        );

        const mutations = yield* compare.planChanges(Effect.succeed(live)).pipe(
          Stream.flatMap(({ removed, changed }) =>
            Stream.fromIterable([
              ...removed.map((record) => change("DELETE", record)),
              ...changed.flatMap((record) => [
                ...Option.toArray(Record.get(indexed, address(record))).map(
                  (current) => change("DELETE", current),
                ),
                change("CREATE", record),
              ]),
            ]),
          ),
          Stream.runCollect,
        );
        yield* submit(HostedZoneId, mutations, Comment).pipe(
          Effect.flatMap(changes.waitForSync),
          Effect.when(Effect.succeed(mutations.length > 0)),
        );

        const observed = yield* lifecycle.observeUpdate(node, {
          Id: saved.Id,
          HostedZoneId,
          Owned: Record.values(desired),
        });
        return yield* observed.pipe(
          Stream.filter(
            ({ outputs }) =>
              outputs.Live !== undefined && compare.matches(outputs.Live),
          ),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(
        ({ identity, observed }) =>
          Effect.gen(function* () {
            const { compare, live } = yield* plan({}, observed);
            const removed = yield* compare
              .planChanges(Effect.succeed(live))
              .pipe(
                Stream.flatMap(({ removed }) => Stream.fromIterable(removed)),
                Stream.runCollect,
              );
            yield* submit(
              identity.HostedZoneId,
              removed.map((record) => change("DELETE", record)),
              undefined,
            ).pipe(
              Effect.flatMap(changes.waitForSync),
              Effect.when(Effect.succeed(removed.length > 0)),
            );
          }).pipe(Effect.catchIf(missing, () => Effect.void)),
        ({ Owned, Live }) =>
          !Live?.some((record) =>
            Owned.some((owned) => address(owned) === address(record)),
          ),
      );

      const execute = Effect.fn("RecordSetGroup.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Read: lifecycle.observe,
            Create: create,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );
      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    RecordSetGroupPolicy,
    RecordSetGroupPolicy.make,
  ).pipe(Layer.provide(Route53Changes.layer));
}
