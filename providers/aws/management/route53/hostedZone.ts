import { makeRoute53Client } from "@nomoss/aws-sdk/route-53";
import { CreateHostedZoneRequest } from "@nomoss/aws-sdk/route-53/schemas";
import { AwsAccountId, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Clock,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import type {
  ResourceCommand,
  ResourceRemoval,
} from "nomoss/core/resource/lifecycle";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
  resourceGeneration,
} from "nomoss/core/resource/model";
import {
  ResourceCommandCreation,
  ResourceCommandStackName,
  ResourceUpdateRejected,
} from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSHostedZoneRequestSchema } from "../../generated/resources/route53/hostedzone.js";
import { AwsResourceTags } from "../resourceTags.js";
import {
  absoluteDnsName,
  bareRoute53Id,
  changeId,
  hostedZoneId,
  Route53Changes,
} from "./changes.js";
import {
  DomainRegistrations,
  domainSelection,
  sameDelegation,
} from "./domains.js";

const identity = Schema.Struct({ Id: hostedZoneId });

// Keep the create change ID until GetChange reports INSYNC. A normal
// GetHostedZone observation has no change ID and supplies the public outputs.
// See refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json.
const observation = identity.pipe(
  Schema.fieldsAssign({
    NameServers: Schema.NonEmptyArray(Schema.NonEmptyString),
    Name: Schema.optionalKey(Schema.String),
    Comment: Schema.optionalKey(Schema.String),
    ChangeId: Schema.optionalKey(changeId),
  }),
);

const missingZone = AwsServiceError.hasCode("NoSuchHostedZone");
const throttled = AwsServiceError.hasCode("Throttling");
const bareZone = bareRoute53Id("/hostedzone/");
const bareDelegationSet = bareRoute53Id("/delegationset/");
const zoneTags = AWSHostedZoneRequestSchema.fields.HostedZoneTags.schema;
const adoptionIdentity = Schema.Struct({
  account: AwsAccountId,
  hostedZoneId: Schema.NonEmptyString,
  delegationSetId: Schema.optionalKey(Schema.NonEmptyString),
  domainName: Schema.optionalKey(domainSelection.fields.domainName),
  registrationOperationId: Schema.optionalKey(Schema.NonEmptyString),
});
const decodeSelection = Schema.decodeUnknownOption(adoptionIdentity);
const isRegistrarZone = (node: ResourceNode) =>
  Option.exists(
    decodeSelection(node.adoption),
    ({ domainName }) => domainName !== undefined,
  );
const ownerKeys = Schema.is(
  Schema.Literals(["nomoss:stack", "nomoss:logical-id"]),
);
const zoneSeed = Schema.fromJsonString(
  Schema.Tuple([Schema.String, Schema.String, Schema.Int, Schema.String]),
);

class InvalidHostedZoneConfiguration extends Data.TaggedError(
  "InvalidHostedZoneConfiguration",
)<{ readonly message: string }> {}

/**
 * Comment and tag changes preserve the public zone ID and name servers.
 * A zone containing unrelated records retains its saved ownership when
 * Route 53 rejects deletion.
 *
 * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (CreateHostedZone, UpdateHostedZoneComment, and DeleteHostedZone)
 */
export class HostedZonePolicy extends Context.Service<HostedZonePolicy>()(
  "@nomoss/aws-provider/management/route53/hostedZone/HostedZonePolicy",
  {
    make: Effect.gen(function* () {
      const route53 = yield* makeRoute53Client;
      const model = yield* ResourceModel;
      const resourceLifecycle = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;
      const zoneThrottlingSchedule = stabilization.retrySchedule(
        throttled,
        "2 minutes",
      );
      const environment = yield* AwsEnvironment;
      const registrations = yield* DomainRegistrations;
      const { waitForSync } = yield* Route53Changes;
      const digest = yield* Digest.Digest;
      const tags = (yield* AwsResourceTags).forResource({
        declared: zoneTags,
        observed: zoneTags,
        key: ({ Key }) => Key,
      });

      const lookup = Effect.fn("HostedZone.lookup")(function* (
        { Id }: typeof identity.Type,
        node: ResourceNode,
      ) {
        const observed = yield* route53.getHostedZone({ Id }).pipe(
          Effect.asSome,
          Effect.catchIf(missingZone, () => Effect.succeedNone),
        );

        return yield* Option.match(observed, {
          onNone: () => Effect.succeedNone,
          onSome: Effect.fnUntraced(function* ({ HostedZone, DelegationSet }) {
            const description = Record.filter(
              {
                Id: bareZone(HostedZone.Id),
                Name: HostedZone.Name,
                Comment: HostedZone.Config?.Comment,
                NameServers: DelegationSet?.NameServers,
              },
              Predicate.isNotUndefined,
            );

            yield* Effect.gen(function* () {
              const expected = yield* ownershipTags(node);
              const actual = yield* readTags(Id);
              yield* Effect.fail(
                new InvalidHostedZoneConfiguration({
                  message: `Hosted zone ${Id} no longer carries this stack's adoption claim.`,
                }),
              ).pipe(
                Effect.when(Effect.succeed(!hasOwnership(expected, actual))),
              );
            }).pipe(Effect.when(Effect.succeed(node.adoption !== undefined)));

            return yield* Schema.decodeUnknownEffect(observation)(
              description,
            ).pipe(Effect.asSome);
          }),
        });
      });

      const lifecycle = resourceLifecycle.forResource(
        {
          identity,
          lookup,
          ownership: {
            matches: (saved, actual) => saved.Id === actual.Id,
            onMismatch: ({ Id }) =>
              new InvalidHostedZoneConfiguration({
                message: `AWS returned a different hosted zone when reading ${Id}.`,
              }),
          },
          projectOutputs: Struct.omit(["Name", "Comment"]),
        },
        "2 minutes",
      );

      const prepare = Effect.fn("HostedZone.prepare")(function* (
        node: ResourceNode,
      ) {
        const {
          Name,
          HostedZoneConfig,
          HostedZoneTags = [],
          HostedZoneFeatures,
          QueryLoggingConfig,
          VPCs = [],
        } = yield* model.decodeProps(node, AWSHostedZoneRequestSchema);

        yield* Effect.fail(
          new InvalidHostedZoneConfiguration({
            message:
              "This hosted zone policy supports public zones without query logging or feature changes.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              Arr.isReadonlyArrayNonEmpty(VPCs) ||
                QueryLoggingConfig !== undefined ||
                HostedZoneFeatures !== undefined,
            ),
          ),
        );

        const name = yield* Schema.decodeUnknownEffect(Schema.NonEmptyString)(
          Name,
        );
        const ownedTags = yield* tags.prepare(HostedZoneTags);
        yield* Effect.fail(
          new InvalidHostedZoneConfiguration({
            message:
              "The stack manages Nomoss ownership tags. Remove them from HostedZoneTags.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(Arr.some(Record.keys(ownedTags), ownerKeys)),
          ),
        );

        return {
          name: absoluteDnsName(name),
          comment: HostedZoneConfig?.Comment,
          ownedTags,
        };
      });

      type Configuration = Effect.Success<ReturnType<typeof prepare>>;

      const readTags = Effect.fn("HostedZone.readTags")(
        (Id: typeof hostedZoneId.Type) =>
          route53
            .listTagsForResource({
              ResourceId: Id,
              ResourceType: "hostedzone",
            })
            .pipe(
              Effect.map(({ ResourceTagSet }) => ResourceTagSet),
              Effect.filterOrFail(
                ({ ResourceId }) =>
                  ResourceId !== undefined && bareZone(ResourceId) === Id,
                ({ ResourceId }) =>
                  new ResourceIdentityMismatch({
                    property: "ResourceId",
                    expected: Id,
                    actual: ResourceId ?? null,
                  }),
              ),
              Effect.map(({ Tags }) => Tags ?? []),
            ),
      );

      const ownershipTags = Effect.fn("HostedZone.ownershipTags")(function* (
        node: ResourceNode,
      ) {
        const stack = yield* ResourceCommandStackName.pipe(
          Effect.flatMap(Effect.fromOption),
        );
        return [
          { Key: "nomoss:stack", Value: stack },
          { Key: "nomoss:logical-id", Value: node.key.logicalId },
        ];
      });

      const hasOwnership = (
        expected: ReadonlyArray<{
          readonly Key: string;
          readonly Value: string;
        }>,
        actual: ReadonlyArray<{
          readonly Key?: string;
          readonly Value?: string;
        }>,
      ) =>
        Arr.every(expected, ({ Key, Value }) =>
          Arr.some(actual, (tag) => tag.Key === Key && tag.Value === Value),
        );

      /**
       * A public zone keeps its current delegation when a stack adopts it.
       * Route 53 adds the ownership tags without rewriting records or
       * unrelated tags. The stack saves its request before claiming the zone.
       * A registrar selection must still identify the same delegated zone
       * when the stack claims it.
       *
       * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (GetHostedZone and ChangeTagsForResource)
       */
      const adopt = Effect.fn("HostedZone.adopt")(function* ({
        node,
        identity: selected,
      }: Extract<ResourceCommand, { _tag: "Adopt" }>) {
        const expected =
          yield* Schema.decodeUnknownEffect(adoptionIdentity)(selected);
        const { account } = yield* environment.resolve();
        const desired = yield* prepare(node);
        const Id = yield* Schema.decodeEffect(hostedZoneId)(
          bareZone(expected.hostedZoneId),
        );
        const refuse = Effect.fnUntraced(function* (message: string) {
          return yield* new InvalidHostedZoneConfiguration({ message });
        });

        yield* refuse(
          "The active AWS account does not match the hosted zone adoption request.",
        ).pipe(Effect.when(Effect.succeed(account !== expected.account)));
        yield* refuse(
          "Registrar zone adoption requires a retained zone with the registered domain name.",
        ).pipe(
          Effect.when(
            Effect.succeed(
              expected.domainName !== undefined &&
                (node.retainOnDelete !== true ||
                  desired.name !== absoluteDnsName(expected.domainName)),
            ),
          ),
        );

        const creation = yield* ResourceCommandCreation.pipe(
          Effect.flatMap((submission) =>
            Effect.fromOption(
              submission,
              () =>
                new InvalidHostedZoneConfiguration({
                  message:
                    "Adopt a hosted zone through a stack so Nomoss can record the claim.",
                }),
            ),
          ),
        );

        const decodeOutputs = Schema.decodeUnknownOption(identity);
        const owner = yield* creation.findOwner(
          (candidate) =>
            candidate.schema.provider === "aws" &&
            candidate.schema.service === "route53" &&
            candidate.schema.resource === "hostedzone" &&
            (Option.exists(
              decodeOutputs(candidate.outputs),
              (saved) => saved.Id === Id,
            ) ||
              Option.exists(
                decodeSelection(candidate.adoption),
                (saved) =>
                  saved.account === account &&
                  bareZone(saved.hostedZoneId) === Id,
              )),
        );
        yield* refuse(
          `Hosted zone ${Id} already belongs to another stack resource.`,
        ).pipe(Effect.when(Effect.succeed(Option.isSome(owner))));

        const claim = yield* ownershipTags(node);
        const submit = Effect.fnUntraced(function* () {
          const registration = yield* Option.fromUndefinedOr(
            expected.domainName,
          ).pipe(
            Option.map((domainName) =>
              registrations.waitForHostedZone({
                account,
                domainName,
                operationId: expected.registrationOperationId,
              }),
            ),
            Effect.transposeOption,
          );

          const { HostedZone, DelegationSet } = yield* route53.getHostedZone({
            Id,
          });
          yield* refuse(
            `Hosted zone ${Id} does not match the declared public zone.`,
          ).pipe(
            Effect.when(
              Effect.succeed(
                bareZone(HostedZone.Id) !== Id ||
                  HostedZone.Config?.PrivateZone === true ||
                  absoluteDnsName(HostedZone.Name) !== desired.name ||
                  Option.exists(
                    registration,
                    (observed) =>
                      Id !== observed.hostedZoneId ||
                      HostedZone.Config?.PrivateZone !== false ||
                      !sameDelegation(
                        observed.nameServers,
                        DelegationSet?.NameServers ?? [],
                      ),
                  ) ||
                  (expected.delegationSetId !== undefined &&
                    bareDelegationSet(DelegationSet?.Id ?? "") !==
                      bareDelegationSet(expected.delegationSetId)),
              ),
            ),
          );
          const outputs = yield* Schema.decodeUnknownEffect(observation)({
            Id,
            NameServers: DelegationSet?.NameServers,
          });
          const currentTags = yield* readTags(Id);
          const hasClaim = hasOwnership(claim, currentTags);
          yield* refuse(
            `Hosted zone ${Id} already carries another Nomoss ownership claim.`,
          ).pipe(
            Effect.when(
              Effect.succeed(
                !hasClaim && Arr.some(currentTags, ({ Key }) => ownerKeys(Key)),
              ),
            ),
          );
          yield* refuse(
            `Hosted zone ${Id} does not match the declared comment or tags.`,
          ).pipe(
            Effect.when(
              Effect.succeed(
                (desired.comment !== undefined &&
                  desired.comment !== (HostedZone.Config?.Comment ?? "")) ||
                  !hasOwnership(Record.values(desired.ownedTags), currentTags),
              ),
            ),
          );

          const { canSubmit, recordAttempt } = creation;
          yield* Clock.currentTimeMillis.pipe(
            Effect.flatMap((startedAt) =>
              recordAttempt({ token: Id, fingerprint: account, startedAt }),
            ),
            Effect.when(Effect.succeed(canSubmit)),
          );
          yield* route53
            .changeTagsForResource({
              ResourceType: "hostedzone",
              ResourceId: Id,
              AddTags: claim,
            })
            .pipe(Effect.when(Effect.succeed(!hasClaim)));
          yield* readTags(Id).pipe(
            Effect.map((observed) =>
              Option.liftPredicate(observed, (tags) =>
                hasOwnership(claim, tags),
              ),
            ),
            stabilization.waitForPresence("2 minutes"),
          );

          return outputs;
        });

        const { observed } = yield* lifecycle.create(node, submit(), {
          checkpoint: observation,
        });
        return lifecycle.created(observed);
      });

      const configureTags = Effect.fn("HostedZone.configureTags")(function* (
        Id: typeof hostedZoneId.Type,
        desired: Configuration,
        previous?: Configuration,
      ) {
        const target = { ResourceId: Id, ResourceType: "hostedzone" as const };
        const reconciliation = tags.reconcile(
          desired.ownedTags,
          previous?.ownedTags,
        );

        // ChangeTagsForResource accepts up to ten additions or removals
        // in each request. Send each group before moving to the next one.
        // See refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (ChangeTagsForResourceRequest).
        yield* readTags(Id).pipe(
          reconciliation.planWrites.incremental,
          Stream.runForEach((write) =>
            Effect.forEach(
              Arr.chunksOf(write.tags, 10),
              (chunk) =>
                Match.value(write._tag).pipe(
                  Match.when("RemoveTags", () =>
                    route53.changeTagsForResource({
                      ...target,
                      RemoveTagKeys: Arr.map(chunk, ({ Key }) => Key),
                    }),
                  ),
                  Match.orElse(() =>
                    route53.changeTagsForResource({
                      ...target,
                      AddTags: chunk,
                    }),
                  ),
                ),
              { discard: true },
            ),
          ),
        );

        return { confirmed: reconciliation.confirm(readTags(Id)) };
      });

      const configure = Effect.fn("HostedZone.configure")(function* (
        { Id, Comment }: typeof observation.Type,
        desired: Configuration,
        previous?: Configuration,
      ) {
        const manageComment =
          desired.comment !== undefined || previous?.comment !== undefined;
        const comment = desired.comment ?? "";

        yield* route53
          .updateHostedZoneComment({ Id, Comment: comment })
          .pipe(
            Effect.when(
              Effect.succeed(manageComment && (Comment ?? "") !== comment),
            ),
          );

        const tagResult = yield* configureTags(Id, desired, previous);

        return (actual: typeof observation.Type) =>
          tagResult.confirmed.pipe(
            Effect.map(
              (match) =>
                match && (!manageComment || (actual.Comment ?? "") === comment),
            ),
          );
      });

      /**
       * The saved create response carries the AWS change ID. The caller
       * receives the zone and its name servers after Route 53 reports that
       * the original change has propagated.
       *
       * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (CreateHostedZone and GetChange)
       */
      const create = Effect.fn("HostedZone.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        yield* Effect.fail(
          new InvalidHostedZoneConfiguration({
            message:
              "A registrar hosted zone must be adopted from its existing delegation.",
          }),
        ).pipe(Effect.when(Effect.succeed(isRegistrarZone(node))));

        const desired = yield* prepare(node);

        const stack = yield* ResourceCommandStackName;
        const seed = yield* Schema.encodeEffect(zoneSeed)([
          Option.getOrElse(stack, () => ""),
          node.key.logicalId,
          resourceGeneration(node),
          desired.name,
        ]);
        const CallerReference = yield* digest.digestHex(
          Digest.sha256,
          new TextEncoder().encode(seed),
        );
        const configuration = Option.fromUndefinedOr(desired.comment).pipe(
          Option.match({
            onNone: () => ({}),
            onSome: (Comment) => ({ HostedZoneConfig: { Comment } }),
          }),
        );
        const request = yield* Schema.decodeEffect(
          Schema.toType(CreateHostedZoneRequest),
        )({
          Name: desired.name,
          CallerReference,
          ...configuration,
        });

        const { identified, observed, afterConfiguration } =
          yield* lifecycle.create(
            node,
            route53.createHostedZone(request).pipe(
              // Retrying an AWS throttling rejection keeps the same
              // CallerReference so Route 53 cannot create a second zone.
              // See refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (CreateHostedZoneRequest.CallerReference).
              Effect.retry(zoneThrottlingSchedule),
              Effect.flatMap(({ HostedZone, DelegationSet, ChangeInfo }) =>
                Schema.decodeUnknownEffect(observation)({
                  Id: bareZone(HostedZone.Id),
                  NameServers: DelegationSet.NameServers,
                  ChangeId: ChangeInfo.Id,
                }),
              ),
            ),
            { checkpoint: observation },
          );

        const { ChangeId } = yield* model.decodeOutputs(
          identified,
          Schema.Struct({ ChangeId: changeId }),
        );
        yield* waitForSync(ChangeId);

        const confirmsTagsAndComment = yield* configure(
          observed.outputs,
          desired,
        );

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) => confirmsTagsAndComment(outputs)),
          lifecycle.confirmCreated,
        );
      });

      /**
       * Only a Route 53 missing-zone reply establishes absence. Other
       * provider failures leave the saved zone ID available for retry.
       *
       * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (GetHostedZone)
       */
      const read = lifecycle.observe;

      /**
       * Removing a declared tag withdraws that key and leaves unrelated
       * tags attached. The caller receives the same zone ID and name servers.
       *
       * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (UpdateHostedZoneComment and ChangeTagsForResource)
       */
      const update = Effect.fn("HostedZone.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        yield* Effect.fail(
          new ResourceUpdateRejected({
            cause: new InvalidHostedZoneConfiguration({
              message:
                "Keep retainOnDelete enabled for a registrar hosted zone.",
            }),
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              isRegistrarZone(current) && node.retainOnDelete !== true,
            ),
          ),
        );

        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const observed = yield* lifecycle.readForUpdate(current);
        const confirms = yield* configure(observed, desired, previous);
        const observations = yield* lifecycle.observeUpdate(
          { ...node, ...Struct.pick(current, ["adoption"]) },
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filterEffect(({ outputs }) => confirms(outputs)),
          lifecycle.confirmUpdate,
        );
      });

      const remove = lifecycle.remove(({ identity }) =>
        route53.deleteHostedZone(identity).pipe(
          Effect.flatMap(({ ChangeInfo }) =>
            Schema.decodeEffect(changeId)(ChangeInfo.Id),
          ),
          Effect.flatMap(waitForSync),
          Effect.catchIf(missingZone, () => Effect.void),
        ),
      );

      /**
       * A registrar zone uses the stack's retention path, which keeps the
       * name servers and records in AWS. A direct removal request for that
       * zone fails before any AWS write. Other zones wait for Route 53 to
       * confirm propagation of a successful deletion.
       *
       * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (DeleteHostedZone and GetChange)
       */
      const destroy = Effect.fn("HostedZone.destroy")(
        (resource: ResourceRemoval) =>
          Match.value(isRegistrarZone(resource.node)).pipe(
            Match.when(true, () =>
              Effect.fail(
                new InvalidHostedZoneConfiguration({
                  message:
                    "Restore retainOnDelete before removing a registrar hosted zone from the stack.",
                }),
              ),
            ),
            Match.orElse(() => remove(resource)),
          ),
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: read,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return {
        create,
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
    HostedZonePolicy,
    HostedZonePolicy.make,
  ).pipe(
    Layer.provide(Layer.merge(Route53Changes.layer, DomainRegistrations.layer)),
  );
}
