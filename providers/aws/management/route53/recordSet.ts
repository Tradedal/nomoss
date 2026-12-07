import { AwsAccountId, AwsServiceError } from "@nomoss/aws/model";
import { makeRoute53Client } from "@nomoss/aws/route-53";
import {
  type Change,
  ResourceRecordSet,
  RRType,
} from "@nomoss/aws/route-53/schemas";
import {
  Array as Arr,
  Context,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Schema,
  Stream,
  Struct,
} from "effect";
import type { ResourceCommand } from "nomoss/core/resource/lifecycle";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceCommandCreation,
  ResourceUpdateRejected,
} from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSRecordSetRequestSchema } from "../../generated/resources/route53/recordset.js";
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

// Routed variants share a name and type but have distinct set identifiers.
// Omit the identifier for simple records to preserve their saved IDs.
// See refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json
// (ListResourceRecordSetsRequest).
const recordKey = Schema.fromJsonString(
  Schema.Struct({
    HostedZoneId: hostedZoneId,
    Name: Schema.NonEmptyString,
    Type: RRType,
    SetIdentifier: ResourceRecordSet.fields.SetIdentifier,
  }),
);
const identity = Schema.Struct({
  Id: Schema.NonEmptyString.pipe(Schema.brand("AwsRoute53RecordSetId")),
});
const adoptionIdentity = Schema.Struct({
  account: AwsAccountId,
  hostedZoneId: Schema.NonEmptyString,
  name: Schema.NonEmptyString,
  type: RRType,
  setIdentifier: ResourceRecordSet.fields.SetIdentifier,
});
const decodeAdoption = Schema.decodeUnknownOption(adoptionIdentity);
const decodeSavedAddress = Schema.decodeUnknownOption(
  Schema.Struct({ Id: recordKey }),
);
const decodeSavedProps = Schema.decodeUnknownOption(AWSRecordSetRequestSchema);
const observation = identity.pipe(
  Schema.fieldsAssign({
    Record: Schema.optionalKey(Schema.toType(ResourceRecordSet)),
    ChangeId: Schema.optionalKey(changeId),
  }),
);

const missingZone = AwsServiceError.hasCode("NoSuchHostedZone");
const pendingChange = AwsServiceError.hasCode("PriorRequestNotComplete");
const bareZone = bareRoute53Id("/hostedzone/");

/**
 * An update keeps the record's zone, name, type, and routing identifier.
 * Route 53 applies deletion of the observed record and creation of the
 * new values together, so other records at that name stay in place.
 *
 * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (ChangeResourceRecordSets)
 */
export class RecordSetPolicy extends Context.Service<RecordSetPolicy>()(
  "@nomoss/aws/management/route53/recordSet/RecordSetPolicy",
  {
    make: Effect.gen(function* () {
      const route53 = yield* makeRoute53Client;
      const model = yield* ResourceModel;
      const environment = yield* AwsEnvironment;
      const resourceLifecycle = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;
      const { waitForSync } = yield* Route53Changes;
      const decodeRecordKey = Schema.decodeEffect(recordKey);

      const lookup = Effect.fn("RecordSet.lookup")(function* ({
        Id,
      }: typeof identity.Type) {
        const { HostedZoneId, Name, Type, SetIdentifier } =
          yield* decodeRecordKey(Id);
        const start = {
          HostedZoneId,
          StartRecordName: Name,
          StartRecordType: Type,
          MaxItems: 100,
        };

        const records = Stream.paginate(start, (request) =>
          route53.listResourceRecordSets(request).pipe(
            Effect.map(
              ({
                ResourceRecordSets,
                NextRecordName,
                NextRecordType,
                NextRecordIdentifier,
              }) => {
                const next = Option.fromUndefinedOr(NextRecordIdentifier).pipe(
                  Option.filter(
                    () =>
                      NextRecordName !== undefined &&
                      recordName(NextRecordName) === recordName(Name) &&
                      NextRecordType === Type,
                  ),
                  Option.map((StartRecordIdentifier) =>
                    Struct.assign(start, { StartRecordIdentifier }),
                  ),
                );

                return [ResourceRecordSets, next] as const;
              },
            ),
          ),
        );

        return yield* records.pipe(
          Stream.filter(
            (record) =>
              recordName(record.Name) === recordName(Name) &&
              record.Type === Type &&
              record.SetIdentifier === SetIdentifier,
          ),
          Stream.runHead,
          Effect.flatMap(
            Option.match({
              onNone: () => Effect.succeedNone,
              onSome: (Record) =>
                Effect.succeed(observation.make({ Id, Record })).pipe(
                  Effect.filterOrFail(
                    () => Record.TrafficPolicyInstanceId === undefined,
                    () =>
                      new InvalidRecordSetConfiguration({
                        message:
                          "Manage records generated by a Route 53 traffic policy through the traffic policy instance.",
                      }),
                  ),
                  Effect.asSome,
                ),
            }),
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

      const prepare = Effect.fn("RecordSet.prepare")((node: ResourceNode) =>
        model
          .decodeProps(node, AWSRecordSetRequestSchema)
          .pipe(Effect.flatMap(prepareRecordSet)),
      );

      type Configuration = Effect.Success<ReturnType<typeof prepare>>;

      const resolveZone = ({
        HostedZoneId,
        HostedZoneName,
      }: Configuration["Host"]) =>
        Option.match(Option.fromUndefinedOr(HostedZoneId), {
          onSome: (id) => Schema.decodeEffect(hostedZoneId)(bareZone(id)),
          onNone: () => findZone(HostedZoneName),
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
            ChangeBatch: Struct.assign(comment, { Changes }),
          })
          .pipe(
            Effect.retry({
              while: pendingChange,
              schedule: stabilization.retrySchedule("2 minutes"),
            }),
          );

        return yield* Schema.decodeEffect(changeId)(ChangeInfo.Id);
      });

      const encodeAddress = (
        HostedZoneId: typeof hostedZoneId.Type,
        record: ResourceRecordSet,
      ) =>
        Schema.encodeEffect(recordKey)(
          Struct.assign(
            Struct.pick(record, ["Name", "Type", "SetIdentifier"]),
            { HostedZoneId },
          ),
        );

      const submit = Effect.fn("RecordSet.submit")(function* ({
        Host,
        desired,
        Comment,
      }: Effect.Success<ReturnType<typeof prepare>>) {
        const zoneId = yield* resolveZone(Host);

        const address = yield* encodeAddress(zoneId, desired);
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
              recordSetsMatch(desired, actual),
            ),
          ),
          lifecycle.confirmCreated,
        );
      });

      /**
       * Adopt after the previous deployment releases the record. A matching
       * record can be saved directly because adoption sends no DNS changes or
       * pending propagation requests.
       *
       * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (ListResourceRecordSets)
       */
      const adopt = Effect.fn("RecordSet.adopt")(function* ({
        node,
        identity: selected,
      }: Extract<ResourceCommand, { _tag: "Adopt" }>) {
        const expected =
          yield* Schema.decodeUnknownEffect(adoptionIdentity)(selected);
        const { account } = yield* environment.resolve();

        yield* Effect.fail(
          new InvalidRecordSetConfiguration({
            message:
              "The active AWS account does not match the record adoption request.",
          }),
        ).pipe(Effect.when(Effect.succeed(account !== expected.account)));

        const declaration = yield* prepare(node);
        const zone = yield* resolveZone(declaration.Host);
        const desired = declaration.desired;

        const sameAddress = (
          zoneId: string | undefined,
          name: string,
          type: string,
          identifier: string | undefined,
        ) =>
          zoneId !== undefined &&
          bareZone(zoneId) === zone &&
          recordName(name) === desired.Name &&
          type === desired.Type &&
          identifier === desired.SetIdentifier;

        yield* Effect.fail(
          new InvalidRecordSetConfiguration({
            message: "The declared record does not match the adoption address.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              !sameAddress(
                expected.hostedZoneId,
                expected.name,
                expected.type,
                expected.setIdentifier,
              ),
            ),
          ),
        );

        const address = yield* encodeAddress(zone, desired);
        const selectedRecord = yield* Schema.decodeEffect(identity)({
          Id: address,
        });

        const observed = yield* lookup(selectedRecord).pipe(
          Effect.flatMap((record) =>
            Effect.fromOption(
              record,
              () =>
                new InvalidRecordSetConfiguration({
                  message: `Route 53 did not return the selected record ${desired.Name} ${desired.Type}.`,
                }),
            ),
          ),
        );

        yield* Effect.fail(
          new InvalidRecordSetConfiguration({
            message: `Route 53 returned different values for ${desired.Name} ${desired.Type}.`,
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              !Option.exists(
                Option.fromUndefinedOr(observed.Record),
                (actual) => recordSetsMatch(desired, actual),
              ),
            ),
          ),
        );

        const creation = yield* ResourceCommandCreation.pipe(
          Effect.flatMap((submission) =>
            Effect.fromOption(
              submission,
              () =>
                new InvalidRecordSetConfiguration({
                  message:
                    "Adopt records through a stack that can check saved ownership.",
                }),
            ),
          ),
        );

        const matchesClaim = (candidate: ResourceNode) =>
          candidate.schema.provider === "aws" &&
          candidate.schema.service === "route53" &&
          candidate.schema.resource === "recordset" &&
          (Option.exists(decodeSavedAddress(candidate.outputs), ({ Id }) =>
            sameAddress(Id.HostedZoneId, Id.Name, Id.Type, Id.SetIdentifier),
          ) ||
            Option.exists(
              decodeAdoption(candidate.adoption),
              (claim) =>
                claim.account === account &&
                sameAddress(
                  claim.hostedZoneId,
                  claim.name,
                  claim.type,
                  claim.setIdentifier,
                ),
            ) ||
            Option.exists(decodeSavedProps(candidate.props), (props) =>
              sameAddress(
                props.HostedZoneId,
                props.Name,
                props.Type,
                props.SetIdentifier,
              ),
            ));

        const owner = yield* creation.findOwner(matchesClaim);

        yield* Option.match(owner, {
          onNone: () => Effect.void,
          onSome: ({ stack, logicalId }) =>
            Effect.fail(
              new InvalidRecordSetConfiguration({
                message: `Record ${desired.Name} ${desired.Type} already belongs to ${logicalId} in stack ${stack}.`,
              }),
            ),
        });

        const adopted = yield* model.withOutputs(node, selectedRecord);

        return lifecycle.created({ node: adopted });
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
                "A different hosted zone, record name, type, or set identifier requires a separate record set.",
            }),
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              !Equal.equals(next.Host, previous.Host) ||
                next.desired.Name !== recordName(address.Name) ||
                next.desired.Type !== address.Type ||
                next.desired.SetIdentifier !== address.SetIdentifier,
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
              recordSetsMatch(next.desired, actual),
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

      return {
        create,
        adopt,
        read,
        update,
        destroy,
        execute: (command: ResourceCommand) =>
          Match.value(command).pipe(
            Match.tag("Adopt", adopt),
            Match.orElse(execute),
          ),
      };
    }),
  },
) {
  static readonly layer = Layer.effect(
    RecordSetPolicy,
    RecordSetPolicy.make,
  ).pipe(Layer.provide(Route53Changes.layer));
}
