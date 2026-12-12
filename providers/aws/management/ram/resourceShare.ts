import { makeRAMClient } from "@nomoss/aws-sdk/ram";
import {
  CreateResourceShareRequest,
  type ResourceShare,
} from "@nomoss/aws-sdk/ram/schemas";
import {
  AwsArn,
  AwsArnFromString,
  AwsServiceError,
} from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  DateTime,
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
import { ResourceCommandStackName } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import {
  AWSResourceShareOutputsSchema,
  AWSResourceShareRequestSchema,
} from "../../generated/resources/ram/resourceshare.js";
import { AwsResourceTags } from "../resourceTags.js";

const identity = Schema.Struct({
  Arn: AwsArn.pipe(Schema.brand("AwsRamResourceShareArn")),
});
const observation = AWSResourceShareOutputsSchema.mapFields(
  Struct.assign(identity.fields),
);
const missing = AwsServiceError.hasCode("UnknownResourceException");
const associationTypes = ["RESOURCE", "PRINCIPAL", "SOURCE"] as const;

/**
 * The managedAssociationTypes function selects associations the stack owns
 * now or owned before an update. An empty association group needs no provider
 * read.
 *
 * @see ../../../../refs/aws-api-models/models/ram/service/2018-01-04/ram-2018-01-04.json (GetResourceShareAssociationsRequest.associationType)
 */
const managedAssociationTypes = (
  desired: Readonly<
    Record<(typeof associationTypes)[number], readonly string[]>
  >,
  previous?: typeof desired,
) =>
  associationTypes.filter(
    (type) =>
      Arr.isReadonlyArrayNonEmpty(desired[type]) ||
      Arr.isReadonlyArrayNonEmpty(previous?.[type] ?? []),
  );

const tag = Schema.Struct({ key: Schema.String, value: Schema.String });
const tokenSeed = Schema.fromJsonString(
  Schema.Tuple([Schema.String, Schema.String, Schema.Int]),
);

class UnsupportedShareConfiguration extends Data.TaggedError(
  "UnsupportedShareConfiguration",
)<{
  readonly message: string;
}> {}
const formatTime = (seconds: number | undefined) =>
  Option.fromUndefinedOr(seconds).pipe(
    Option.map((value) => DateTime.formatIso(DateTime.fromEpochSeconds(value))),
    Option.getOrUndefined,
  );

const observeShare = (share: ResourceShare | undefined) =>
  Schema.decodeUnknownEffect(observation)(
    Record.filter(
      {
        Arn: share?.resourceShareArn,
        Status: share?.status,
        OwningAccountId: share?.owningAccountId,
        FeatureSet: share?.featureSet,
        CreationTime: formatTime(share?.creationTime),
        LastUpdatedTime: formatTime(share?.lastUpdatedTime),
      },
      Predicate.isNotUndefined,
    ),
  );

/**
 * The ResourceSharePolicy service confirms grants after RAM has associated
 * each declared entity. The share ARN identifies the saved grant even when
 * more than one share has the same name.
 * @see ../../../../refs/aws-api-models/models/ram/service/2018-01-04/ram-2018-01-04.json (CreateResourceShare and GetResourceShareAssociations)
 */
export class ResourceSharePolicy extends Context.Service<ResourceSharePolicy>()(
  "@nomoss/aws-provider/management/ram/resourceShare/ResourceSharePolicy",
  {
    make: Effect.gen(function* () {
      const ram = yield* makeRAMClient;
      const environment = yield* AwsEnvironment;
      const resolve = yield* Effect.cached(environment.resolve());
      const model = yield* ResourceModel;
      const rl = yield* ResourceLifecycle;
      const digest = yield* Digest.Digest;
      const tags = (yield* AwsResourceTags).forResource({
        declared: Schema.Array(tag),
        observed: Schema.Array(tag),
        key: ({ key }) => key,
      });

      const readShare = Effect.fn("ResourceSharePolicy.readShare")(function* (
        Arn: typeof identity.Type.Arn,
      ) {
        const target = yield* Schema.decodeEffect(AwsArnFromString)(Arn);
        const active = yield* resolve;
        yield* Effect.fail(
          new ResourceIdentityMismatch({
            property: "Arn",
            expected: Arn,
            actual: null,
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              target.account !== active.account ||
                target.region !== active.region ||
                target.partition !== active.partition ||
                target.service !== "ram",
            ),
          ),
        );

        return yield* ram
          .getResourceSharesPages({
            resourceOwner: "SELF",
            resourceShareArns: [Arn],
          })
          .pipe(
            Stream.flatMap(({ resourceShares }) =>
              Stream.fromIterable(resourceShares ?? []),
            ),
            Stream.runHead,
            Effect.catchIf(missing, () => Effect.succeedNone),
          );
      });

      const lifecycle = rl.forResource(
        {
          identity,
          lookup: ({ Arn }) =>
            readShare(Arn).pipe(
              Effect.flatMap((share) =>
                share.pipe(Option.map(observeShare), Effect.transposeOption),
              ),
            ),
          ownership: {
            matches: (saved, read) => saved.Arn === read.Arn,
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
        },
        "3 minutes",
      );

      const prepare = Effect.fn("ResourceSharePolicy.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model.decodeProps(
          node,
          AWSResourceShareRequestSchema,
        );
        yield* Effect.fail(
          new UnsupportedShareConfiguration({
            message:
              "The native RAM API does not model ResourceShareConfiguration.ExclusiveAccountAccess.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              props.ResourceShareConfiguration?.ExclusiveAccountAccess !==
                undefined,
            ),
          ),
        );
        const ownedTags = yield* tags.prepare(
          (props.Tags ?? []).map(({ Key, Value }) => ({
            key: Key,
            value: Value,
          })),
        );
        return {
          props,
          ownedTags,
          members: {
            RESOURCE: props.ResourceArns ?? [],
            PRINCIPAL: props.Principals ?? [],
            SOURCE: props.Sources ?? [],
          },
          permissions: props.PermissionArns ?? [],
        };
      });

      // RAM reports source IDs separately from resource and principal associations.
      // See ListSourceAssociations and GetResourceShareAssociations in the RAM Smithy model.
      const memberships = (
        Arn: string,
        associationType: (typeof associationTypes)[number],
      ) =>
        Match.value(associationType).pipe(
          Match.when("SOURCE", () =>
            ram.listSourceAssociationsPages({ resourceShareArns: [Arn] }).pipe(
              Stream.flatMap(({ sourceAssociations }) =>
                Stream.fromIterable(sourceAssociations ?? []),
              ),
              Stream.map(({ sourceId, status }) => ({
                associatedEntity: sourceId,
                status,
              })),
            ),
          ),
          Match.orElse((associationType) =>
            ram
              .getResourceShareAssociationsPages({
                associationType,
                resourceShareArns: [Arn],
              })
              .pipe(
                Stream.flatMap(({ resourceShareAssociations }) =>
                  Stream.fromIterable(resourceShareAssociations ?? []),
                ),
                Stream.map(({ associatedEntity, status }) => ({
                  associatedEntity,
                  status,
                })),
              ),
          ),
          Stream.runCollect,
        );

      const permissionArns = (Arn: string) =>
        ram.listResourceSharePermissionsPages({ resourceShareArn: Arn }).pipe(
          Stream.flatMap(({ permissions }) =>
            Stream.fromIterable(permissions ?? []),
          ),
          Stream.flatMap(({ arn }) =>
            Stream.fromIterable(Option.toArray(Option.fromUndefinedOr(arn))),
          ),
          Stream.runCollect,
        );

      const confirms = Effect.fn("ResourceSharePolicy.confirms")(function* (
        Arn: typeof identity.Type.Arn,
        desired: Effect.Success<ReturnType<typeof prepare>>,
        previous: Effect.Success<ReturnType<typeof prepare>> | undefined,
      ) {
        const share = yield* readShare(Arn);
        const current = Option.getOrUndefined(share);
        const { props, members, permissions, ownedTags } = desired;
        const tagChanges = tags.reconcile(ownedTags, previous?.ownedTags ?? {});
        const retainOnLeave =
          props.ResourceShareConfiguration
            ?.RetainSharingOnAccountLeaveOrganization;
        const active =
          current?.status === "ACTIVE" &&
          current.name === props.Name &&
          (current.allowExternalPrincipals ?? true) ===
            (props.AllowExternalPrincipals ?? true);
        const matchingConfiguration =
          retainOnLeave === undefined ||
          (current?.resourceShareConfiguration
            ?.retainSharingOnAccountLeaveOrganization ?? false) ===
            retainOnLeave;
        const matchingTags = yield* tagChanges.confirm(
          Effect.succeed(current?.tags ?? []),
        );
        const matchingMembers = yield* Effect.forEach(
          managedAssociationTypes(members, previous?.members),
          (type) =>
            memberships(Arn, type).pipe(
              Effect.map(
                (observed) =>
                  members[type].every((member) =>
                    observed.some(
                      ({ status, associatedEntity }) =>
                        associatedEntity === member && status === "ASSOCIATED",
                    ),
                  ) &&
                  (previous?.members[type] ?? [])
                    .filter((member) => !members[type].includes(member))
                    .every((member) =>
                      observed.every(
                        ({ status, associatedEntity }) =>
                          associatedEntity !== member ||
                          status === "DISASSOCIATED",
                      ),
                    ),
              ),
            ),
        );
        const actualPermissions = yield* permissionArns(Arn);
        return (
          active &&
          matchingConfiguration &&
          matchingTags &&
          matchingMembers.every(Boolean) &&
          permissions.every((permission) =>
            actualPermissions.includes(permission),
          )
        );
      });

      const create = Effect.fn("ResourceSharePolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const { props, ownedTags } = desired;
        const stack = yield* ResourceCommandStackName.pipe(
          Effect.flatMap(Effect.fromOption),
        );
        // RAM retries CreateResourceShare by client token. Reuse the token for
        // this stack generation until its returned ARN has been saved.
        const seed = yield* Schema.encodeEffect(tokenSeed)([
          stack,
          node.key.logicalId,
          resourceGeneration(node),
        ]);
        const clientToken = yield* digest.digestHex(
          Digest.sha256,
          new TextEncoder().encode(seed),
        );
        const request = yield* Schema.decodeUnknownEffect(
          CreateResourceShareRequest,
        )(
          Record.filter(
            {
              clientToken,
              name: props.Name,
              allowExternalPrincipals: props.AllowExternalPrincipals,
              principals: props.Principals,
              resourceArns: props.ResourceArns,
              sources: props.Sources,
              permissionArns: props.PermissionArns,
              tags: Record.values(ownedTags),
              resourceShareConfiguration: Option.map(
                Option.fromUndefinedOr(props.ResourceShareConfiguration),
                (configuration) =>
                  Record.filter(
                    {
                      retainSharingOnAccountLeaveOrganization:
                        configuration.RetainSharingOnAccountLeaveOrganization,
                    },
                    Predicate.isNotUndefined,
                  ),
              ).pipe(Option.getOrUndefined),
            },
            Predicate.isNotUndefined,
          ),
        );
        const { afterConfiguration } = yield* lifecycle.create(
          node,
          ram
            .createResourceShare(request)
            .pipe(
              Effect.flatMap(({ resourceShare }) =>
                observeShare(resourceShare),
              ),
            ),
          { checkpoint: observation },
        );
        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) =>
            confirms(outputs.Arn, desired, undefined),
          ),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("ResourceSharePolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { Arn } = yield* lifecycle.readForUpdate(current);
        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        });
        const readTags = () =>
          readShare(Arn).pipe(
            Effect.map((share) =>
              Option.match(share, {
                onNone: () => [],
                onSome: ({ tags }) => tags ?? [],
              }),
            ),
          );
        const changes = tags.reconcile(desired.ownedTags, previous.ownedTags);

        yield* ram.updateResourceShare({
          resourceShareArn: Arn,
          name: desired.props.Name,
          allowExternalPrincipals:
            desired.props.AllowExternalPrincipals ?? true,
        });
        yield* Effect.forEach(
          managedAssociationTypes(desired.members, previous.members),
          (type) =>
            Effect.gen(function* () {
              const observed = yield* memberships(Arn, type);
              const active = observed.filter(
                ({ status }) =>
                  status === "ASSOCIATING" || status === "ASSOCIATED",
              );
              const include = desired.members[type].filter(
                (id) =>
                  !active.some(
                    ({ associatedEntity }) => associatedEntity === id,
                  ),
              );
              const exclude = previous.members[type].filter(
                (id) =>
                  !desired.members[type].includes(id) &&
                  active.some(
                    ({ associatedEntity }) => associatedEntity === id,
                  ),
              );
              const field = {
                PRINCIPAL: "principals",
                RESOURCE: "resourceArns",
                SOURCE: "sources",
              }[type];
              yield* ram
                .disassociateResourceShare({
                  resourceShareArn: Arn,
                  [field]: exclude,
                })
                .pipe(
                  Effect.when(
                    Effect.succeed(Arr.isReadonlyArrayNonEmpty(exclude)),
                  ),
                );
              yield* ram
                .associateResourceShare({
                  resourceShareArn: Arn,
                  [field]: include,
                })
                .pipe(
                  Effect.when(
                    Effect.succeed(Arr.isReadonlyArrayNonEmpty(include)),
                  ),
                );
            }),
          { discard: true },
        );
        const actualPermissions = yield* permissionArns(Arn);
        yield* Effect.forEach(
          desired.permissions.filter((arn) => !actualPermissions.includes(arn)),
          (permissionArn) =>
            ram.associateResourceSharePermission({
              resourceShareArn: Arn,
              permissionArn,
              replace: true,
            }),
          { discard: true },
        );
        const afterAdd = yield* permissionArns(Arn);
        yield* Effect.forEach(
          previous.permissions.filter(
            (arn) =>
              !desired.permissions.includes(arn) && afterAdd.includes(arn),
          ),
          (permissionArn) =>
            ram.disassociateResourceSharePermission({
              resourceShareArn: Arn,
              permissionArn,
            }),
          { discard: true },
        );
        yield* readTags().pipe(
          changes.planWrites.incremental,
          Stream.runForEach((change) =>
            Match.value(change).pipe(
              Match.tagsExhaustive({
                RemoveTags: ({ tags }) =>
                  ram.untagResource({
                    resourceShareArn: Arn,
                    tagKeys: tags.map(({ key }) => key),
                  }),
                UpsertTags: ({ tags }) =>
                  ram.tagResource({ resourceShareArn: Arn, tags }),
              }),
            ),
          ),
        );

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );
        return yield* observations.pipe(
          Stream.filterEffect(({ outputs }) =>
            confirms(outputs.Arn, desired, previous),
          ),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(
        ({ identity: { Arn }, observed }) =>
          ram.deleteResourceShare({ resourceShareArn: Arn }).pipe(
            Effect.asVoid,
            Effect.catchIf(missing, () => Effect.void),
            Effect.when(Effect.succeed(observed.Status !== "DELETING")),
          ),
        ({ Status }) => Status === "DELETED",
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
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
    ResourceSharePolicy,
    ResourceSharePolicy.make,
  );
}
