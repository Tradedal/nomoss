import { AwsServiceError } from "@nomoss/aws/model";
import { makeRoute53Client } from "@nomoss/aws/route-53";
import { CreateHostedZoneRequest } from "@nomoss/aws/route-53/schemas";
import {
  Array as Arr,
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
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
  resourceGeneration,
} from "nomoss/core/resource/model";
import {
  ResourceCommandStackName,
  ResourceUpdateRejected,
} from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AWSHostedZoneRequestSchema } from "../../generated/resources/route53/hostedzone.js";
import { AwsResourceTags } from "../resourceTags.js";
import {
  absoluteDnsName,
  bareRoute53Id,
  changeId,
  hostedZoneId,
  Route53Changes,
} from "./changes.js";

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
const zoneTags = AWSHostedZoneRequestSchema.fields.HostedZoneTags.schema;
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
  "@nomoss/aws/management/route53/hostedZone/HostedZonePolicy",
  {
    make: Effect.gen(function* () {
      const route53 = yield* makeRoute53Client;
      const model = yield* ResourceModel;
      const resourceLifecycle = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;
      const { waitForSync } = yield* Route53Changes;
      const digest = yield* Digest.Digest;
      const tags = (yield* AwsResourceTags).forResource({
        declared: zoneTags,
        observed: zoneTags,
        key: ({ Key }) => Key,
      });

      const lookup = Effect.fn("HostedZone.lookup")(function* ({
        Id,
      }: typeof identity.Type) {
        const observed = yield* route53.getHostedZone({ Id }).pipe(
          Effect.asSome,
          Effect.catchIf(missingZone, () => Effect.succeedNone),
        );

        return yield* Option.match(observed, {
          onNone: () => Effect.succeedNone,
          onSome: ({ HostedZone, DelegationSet }) => {
            const description = Record.filter(
              {
                Id: bareZone(HostedZone.Id),
                Name: HostedZone.Name,
                Comment: HostedZone.Config?.Comment,
                NameServers: DelegationSet?.NameServers,
              },
              Predicate.isNotUndefined,
            );

            return Schema.decodeUnknownEffect(observation)(description).pipe(
              Effect.asSome,
            );
          },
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
              Effect.retry({
                while: throttled,
                schedule: stabilization.retrySchedule("2 minutes"),
              }),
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
        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const observed = yield* lifecycle.readForUpdate(current);
        const confirms = yield* configure(observed, desired, previous);
        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filterEffect(({ outputs }) => confirms(outputs)),
          lifecycle.confirmUpdate,
        );
      });

      /**
       * A submitted deletion completes after Route 53 confirms it has
       * propagated. Route 53 refuses to delete a zone with additional records.
       *
       * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (DeleteHostedZone and GetChange)
       */
      const destroy = lifecycle.remove(({ identity }) =>
        route53.deleteHostedZone(identity).pipe(
          Effect.flatMap(({ ChangeInfo }) =>
            Schema.decodeEffect(changeId)(ChangeInfo.Id),
          ),
          Effect.flatMap(waitForSync),
          Effect.catchIf(missingZone, () => Effect.void),
        ),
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
    HostedZonePolicy,
    HostedZonePolicy.make,
  ).pipe(Layer.provide(Route53Changes.layer));
}
