import { makeCognitoIdentityClient } from "@nomoss/aws-sdk/cognito-identity";
import {
  CreateIdentityPoolInput,
  GetIdentityPoolRolesResponse,
  IdentityPool,
  IdentityPoolId,
  SetIdentityPoolRolesInput,
} from "@nomoss/aws-sdk/cognito-identity/schemas";
import { makeCognitoSyncClient } from "@nomoss/aws-sdk/cognito-sync";
import {
  SetCognitoEventsRequest,
  SetIdentityPoolConfigurationRequest,
} from "@nomoss/aws-sdk/cognito-sync/schemas";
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
import { AWSIdentityPoolRequestSchema } from "../../generated/resources/cognito/identitypool.js";
import { AWSIdentityPoolRoleAttachmentRequestSchema } from "../../generated/resources/cognito/identitypoolroleattachment.js";
import { AwsResourceEntries } from "../resourceEntries.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";

const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const poolId = IdentityPoolId.pipe(Schema.brand("CognitoIdentityPoolId"));
const poolIdentity = Schema.Struct({ Id: poolId });
const poolSettings = IdentityPool.mapFields((fields) =>
  Struct.assign(fields, {
    AllowClassicFlow: IdentityPool.fields.AllowClassicFlow.schema.pipe(
      Schema.withDecodingDefaultKey(Effect.succeed(false)),
    ),
    SupportedLoginProviders:
      IdentityPool.fields.SupportedLoginProviders.schema.pipe(
        Schema.withDecodingDefaultKey(Effect.succeed({})),
      ),
    OpenIdConnectProviderARNs:
      IdentityPool.fields.OpenIdConnectProviderARNs.schema.pipe(
        Schema.withDecodingDefaultKey(Effect.succeed([])),
      ),
    CognitoIdentityProviders:
      IdentityPool.fields.CognitoIdentityProviders.schema.pipe(
        Schema.withDecodingDefaultKey(Effect.succeed([])),
      ),
    SamlProviderARNs: IdentityPool.fields.SamlProviderARNs.schema.pipe(
      Schema.withDecodingDefaultKey(Effect.succeed([])),
    ),
  }),
);
const poolObservation = Schema.Struct({
  Id: poolId,
  Name: Schema.optionalKey(IdentityPool.fields.IdentityPoolName),
  Pool: Schema.optionalKey(
    poolSettings.mapFields((fields) =>
      Struct.assign(fields, {
        IdentityPoolTags: fields.IdentityPoolTags.schema.pipe(
          Schema.withDecodingDefaultKey(Effect.succeed({})),
        ),
      }),
    ),
  ),
  Sync: Schema.optionalKey(Schema.toType(SetIdentityPoolConfigurationRequest)),
  CognitoEvents: Schema.optionalKey(
    Schema.Struct({
      Events: SetCognitoEventsRequest.fields.Events.pipe(
        Schema.withDecodingDefaultKey(Effect.succeed({})),
      ),
    }),
  ),
});
const roleAssignment = Schema.Struct({
  Roles: GetIdentityPoolRolesResponse.fields.Roles.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed({})),
  ),
  RoleMappings: GetIdentityPoolRolesResponse.fields.RoleMappings.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed({})),
  ),
});
const roleObservation = poolIdentity.pipe(
  Schema.fieldsAssign({ Assignment: Schema.optionalKey(roleAssignment) }),
);
const poolEquivalence = Schema.toEquivalence(
  poolSettings.mapFields(Struct.omit(["IdentityPoolTags"])),
);
const rolesEqual = Schema.toEquivalence(SetIdentityPoolRolesInput);
const syncEqual = Schema.toEquivalence(SetIdentityPoolConfigurationRequest);
const eventsEqual = Schema.toEquivalence(SetCognitoEventsRequest.fields.Events);

class IdentityPoolOwnershipConflict extends Data.TaggedError(
  "IdentityPoolOwnershipConflict",
)<{ readonly pool: string }> {
  override get message() {
    return `The role assignments for Cognito identity pool ${this.pool} changed outside this stack.`;
  }
}

class IdentityPoolSyncResetUnsupported extends Data.TaggedError(
  "IdentityPoolSyncResetUnsupported",
) {
  override get message() {
    return "Supply the updated Cognito Sync configuration when changing PushSync or CognitoStreams.";
  }
}

const tagEntries = (
  tags: NonNullable<typeof IdentityPool.Type.IdentityPoolTags>,
) => Record.toEntries(tags).map(([Key, Value]) => ({ Key, Value }));

/**
 * Cognito assigns the pool ID before the stack can configure Sync. The
 * stack saves that ID first and calls the Sync APIs only for declared
 * settings. An update preserves the pool used by its role assignment.
 *
 * @see ../../../../refs/aws-api-models/models/cognito-identity/service/2014-06-30/cognito-identity-2014-06-30.json (CreateIdentityPool and UpdateIdentityPool)
 * @see ../../generated/resources/cognito/identitypool.ts (AWSIdentityPoolRequestSchema)
 */
export class IdentityPoolPolicy extends Context.Service<IdentityPoolPolicy>()(
  "@nomoss/aws-provider/management/cognito/identityPool/IdentityPoolPolicy",
  {
    make: Effect.gen(function* () {
      const cognito = yield* makeCognitoIdentityClient;
      const sync = yield* makeCognitoSyncClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const entries = yield* AwsResourceEntries;
      const generateName = yield* makeAwsResourceName;
      const tags = entries.forEntries(
        "IdentityPoolTags",
        ({ Key }: { readonly Key: string; readonly Value: string }) => Key,
        (desired, actual) => desired.Value === actual.Value,
      );

      const lookup = Effect.fn("IdentityPool.lookup")(
        function* ({ Id }: typeof poolIdentity.Type, node: ResourceNode) {
          const props = yield* model.decodeProps(
            node,
            AWSIdentityPoolRequestSchema,
          );
          const Pool = yield* cognito.describeIdentityPool({
            IdentityPoolId: Id,
          });
          const Sync = yield* sync
            .getIdentityPoolConfiguration({ IdentityPoolId: Id })
            .pipe(
              Effect.flatMap((observed) =>
                Schema.decodeEffect(SetIdentityPoolConfigurationRequest)({
                  ...observed,
                  IdentityPoolId: Id,
                }),
              ),
              Effect.when(
                Effect.succeed(
                  props.PushSync !== undefined ||
                    props.CognitoStreams !== undefined,
                ),
              ),
            );
          const events = yield* sync
            .getCognitoEvents({ IdentityPoolId: Id })
            .pipe(
              Effect.when(Effect.succeed(props.CognitoEvents !== undefined)),
            );
          const identity = {
            Id: Pool.IdentityPoolId,
            Name: Pool.IdentityPoolName,
            Pool,
          };
          const configuration = Option.match(Sync, {
            onNone: () => identity,
            onSome: (Sync) => Struct.assign(identity, { Sync }),
          });
          const observed = Option.match(events, {
            onNone: () => configuration,
            onSome: (CognitoEvents) =>
              Struct.assign(configuration, { CognitoEvents }),
          });
          const seen = yield* Schema.decodeEffect(poolObservation)(observed);

          return Option.some(seen);
        },
        Effect.catchIf(missing, () => Effect.succeedNone),
      );
      const outputs = (seen: typeof poolObservation.Type) =>
        Struct.pick(seen, ["Id", "Name"]);
      const lifecycle = resources.forResource(
        { identity: poolIdentity, lookup, projectOutputs: outputs },
        "2 minutes",
      );

      const prepare = Effect.fn("IdentityPool.prepare")(function* (
        node: ResourceNode,
      ) {
        const {
          IdentityPoolTags,
          PushSync,
          CognitoStreams,
          CognitoEvents,
          ...settings
        } = yield* model.decodeProps(node, AWSIdentityPoolRequestSchema);
        const IdentityPoolName = yield* resolveAwsResourceName(
          generateName,
          node,
          settings.IdentityPoolName,
        );

        const indexed = yield* tags.prepare(IdentityPoolTags ?? []);
        const request = yield* Schema.decodeUnknownEffect(
          CreateIdentityPoolInput,
        )({
          ...settings,
          IdentityPoolName,
          ...Option.match(Option.fromNullishOr(IdentityPoolTags), {
            onNone: () => ({}),
            onSome: () => ({
              IdentityPoolTags: Record.map(indexed, ({ Value }) => Value),
            }),
          }),
        });

        return {
          request,
          tags: indexed,
          PushSync,
          CognitoStreams,
          CognitoEvents,
        };
      });

      const configure = Effect.fn("IdentityPool.configure")(function* (
        IdentityPoolId: typeof poolId.Type,
        desired: Effect.Success<ReturnType<typeof prepare>>,
      ) {
        const { PushSync, CognitoStreams, CognitoEvents } = desired;
        const request = Match.value({ PushSync, CognitoStreams }).pipe(
          Match.when(
            { PushSync: Match.defined, CognitoStreams: Match.defined },
            ({ PushSync, CognitoStreams }) => ({
              IdentityPoolId,
              PushSync,
              CognitoStreams,
            }),
          ),
          Match.when({ PushSync: Match.defined }, ({ PushSync }) => ({
            IdentityPoolId,
            PushSync,
          })),
          Match.when(
            { CognitoStreams: Match.defined },
            ({ CognitoStreams }) => ({ IdentityPoolId, CognitoStreams }),
          ),
          Match.orElse(() => ({ IdentityPoolId })),
        );
        const configuration = yield* Schema.decodeEffect(
          SetIdentityPoolConfigurationRequest,
        )(request).pipe(
          Effect.tap(sync.setIdentityPoolConfiguration),
          Effect.when(
            Effect.succeed(
              PushSync !== undefined || CognitoStreams !== undefined,
            ),
          ),
        );
        const events = yield* Option.fromNullishOr(CognitoEvents).pipe(
          Option.map((Events) =>
            Schema.decodeUnknownEffect(SetCognitoEventsRequest)({
              IdentityPoolId,
              Events,
            }).pipe(Effect.tap(sync.setCognitoEvents)),
          ),
          Effect.transposeOption,
        );

        return (seen: typeof poolObservation.Type) =>
          Option.match(configuration, {
            onNone: () => true,
            onSome: (expected) =>
              seen.Sync !== undefined && syncEqual(expected, seen.Sync),
          }) &&
          Option.match(events, {
            onNone: () => true,
            onSome: ({ Events }) =>
              seen.CognitoEvents !== undefined &&
              eventsEqual(Events, seen.CognitoEvents.Events),
          });
      });

      const confirmPool =
        (
          expected: typeof poolSettings.Type,
          owned: Effect.Success<ReturnType<typeof prepare>>["tags"],
          previous: Effect.Success<ReturnType<typeof prepare>>["tags"],
          matchSync: (seen: typeof poolObservation.Type) => boolean,
        ) =>
        (seen: typeof poolObservation.Type) =>
          seen.Pool !== undefined &&
          poolEquivalence(expected, seen.Pool) &&
          tags
            .compare(owned, previous)
            .matches(tagEntries(seen.Pool.IdentityPoolTags)) &&
          matchSync(seen);

      const create = Effect.fn("IdentityPool.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          cognito.createIdentityPool(desired.request).pipe(
            Effect.flatMap((pool) =>
              Schema.decodeEffect(poolObservation)({
                Id: pool.IdentityPoolId,
                Name: pool.IdentityPoolName,
              }),
            ),
          ),
          { checkpoint: poolObservation },
        );
        const IdentityPoolId = observed.outputs.Id;
        const expected = yield* Schema.decodeEffect(poolSettings)({
          ...desired.request,
          IdentityPoolId,
        });
        const matchSync = yield* configure(IdentityPoolId, desired);

        return yield* afterConfiguration.pipe(
          Stream.filter(({ outputs }) =>
            confirmPool(expected, desired.tags, {}, matchSync)(outputs),
          ),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("IdentityPool.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const withdrawsSync =
          (previous.PushSync !== undefined && desired.PushSync === undefined) ||
          (previous.CognitoStreams !== undefined &&
            desired.CognitoStreams === undefined);
        yield* Effect.fail(
          new ResourceUpdateRejected({
            cause: new IdentityPoolSyncResetUnsupported(),
          }),
        ).pipe(Effect.when(Effect.succeed(withdrawsSync)));

        const saved = yield* lifecycle.readForUpdate(current);
        const observedPool = yield* Effect.fromNullishOr(saved.Pool);
        const observedTags = tagEntries(observedPool.IdentityPoolTags);
        const planned = yield* tags
          .compare(desired.tags, previous.tags)
          .planChanges(Effect.succeed(observedTags))
          .pipe(Stream.runHead);
        const IdentityPoolTags = Option.map(planned, ({ replacement }) =>
          Record.fromIterableWith(
            replacement,
            ({ Key, Value }) => [Key, Value] as const,
          ),
        );
        const pool = yield* Schema.decodeEffect(poolSettings)(
          Struct.assign(Struct.omit(desired.request, ["IdentityPoolTags"]), {
            IdentityPoolId: saved.Id,
          }),
        );
        const request: IdentityPool = Option.match(IdentityPoolTags, {
          onNone: () => pool,
          onSome: (IdentityPoolTags) =>
            Struct.assign(pool, { IdentityPoolTags }),
        });
        yield* cognito.updateIdentityPool(request);
        const sync = Match.value({
          previous: previous.CognitoEvents,
          desired: desired.CognitoEvents,
        }).pipe(
          Match.when({ previous: Match.defined, desired: undefined }, () => ({
            ...desired,
            CognitoEvents: {},
          })),
          Match.orElse(() => desired),
        );
        const matchSync = yield* configure(saved.Id, sync);

        const observations = yield* lifecycle.observeUpdate(
          node,
          outputs(saved),
        );
        return yield* observations.pipe(
          Stream.filter(({ outputs }) =>
            confirmPool(pool, desired.tags, previous.tags, matchSync)(outputs),
          ),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity: { Id } }) =>
        cognito.deleteIdentityPool({ IdentityPoolId: Id }).pipe(
          Effect.catchIf(missing, () => Effect.void),
          Effect.asVoid,
        ),
      );
      const execute = Effect.fn("IdentityPool.execute")(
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
    IdentityPoolPolicy,
    IdentityPoolPolicy.make,
  );
}

const attachmentRequest = SetIdentityPoolRolesInput.pipe(
  Schema.fieldsAssign({
    Roles: roleAssignment.fields.Roles,
    RoleMappings: roleAssignment.fields.RoleMappings,
  }),
);

/**
 * A pool has one role assignment. The attachment takes control of an
 * empty assignment and compares its saved roles with Cognito before
 * replacing or clearing them. Removing it leaves the pool available.
 *
 * @see ../../../../refs/aws-api-models/models/cognito-identity/service/2014-06-30/cognito-identity-2014-06-30.json (GetIdentityPoolRoles and SetIdentityPoolRoles)
 */
export class IdentityPoolRoleAttachmentPolicy extends Context.Service<IdentityPoolRoleAttachmentPolicy>()(
  "@nomoss/aws-provider/management/cognito/identityPool/IdentityPoolRoleAttachmentPolicy",
  {
    make: Effect.gen(function* () {
      const cognito = yield* makeCognitoIdentityClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const lookup = ({ Id }: typeof poolIdentity.Type) =>
        cognito.getIdentityPoolRoles({ IdentityPoolId: Id }).pipe(
          Effect.flatMap(({ IdentityPoolId, ...roles }) =>
            Schema.decodeEffect(roleObservation)({
              Id: IdentityPoolId ?? Id,
              Assignment: roles,
            }),
          ),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );
      const lifecycle = resources.forResource(
        {
          identity: poolIdentity,
          lookup,
          projectOutputs: (seen) => Struct.pick(seen, ["Id"]),
        },
        "2 minutes",
      );

      const prepare = Effect.fn("IdentityPoolRoleAttachment.prepare")(
        function* (node: ResourceNode) {
          const props = yield* model.decodeProps(
            node,
            AWSIdentityPoolRoleAttachmentRequestSchema,
          );
          return yield* Schema.decodeUnknownEffect(attachmentRequest)(props);
        },
      );
      const matches = (
        desired: typeof attachmentRequest.Type,
        observed: typeof roleObservation.Type,
      ) =>
        observed.Assignment !== undefined &&
        rolesEqual(desired, {
          IdentityPoolId: observed.Id,
          ...observed.Assignment,
        });
      const empty = (observed: typeof roleObservation.Type) =>
        matches(
          { IdentityPoolId: observed.Id, Roles: {}, RoleMappings: {} },
          observed,
        );
      const conflict = (pool: string) =>
        new IdentityPoolOwnershipConflict({ pool });

      const create = Effect.fn("IdentityPoolRoleAttachment.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const saved = yield* Schema.decodeEffect(roleObservation)({
          Id: desired.IdentityPoolId,
        });
        const { observed } = yield* lifecycle.create(
          node,
          lookup(saved).pipe(
            Effect.flatMap(Effect.fromOption),
            Effect.filterOrFail(empty, () => conflict(saved.Id)),
            Effect.andThen(cognito.setIdentityPoolRoles(desired)),
            Effect.map(() => saved),
          ),
          {
            checkpoint: poolIdentity,
            matches: (_, seen) => matches(desired, seen),
          },
        );
        return lifecycle.created(observed);
      });

      const update = Effect.fn("IdentityPoolRoleAttachment.update")(function* ({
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
        yield* Effect.fail(
          new ResourceUpdateRejected({
            cause: conflict(observed.Id),
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              !matches(desired, observed) && !matches(previous, observed),
            ),
          ),
        );
        yield* cognito
          .setIdentityPoolRoles(desired)
          .pipe(Effect.when(Effect.succeed(!matches(desired, observed))));

        const updates = yield* lifecycle.observeUpdate(node, {
          Id: observed.Id,
        });
        return yield* updates.pipe(
          Stream.filter(({ outputs }) => matches(desired, outputs)),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(
        ({ node, pendingUpdate, identity: { Id }, observed }) =>
          Effect.gen(function* () {
            const previous = yield* prepare(node);
            const pending = yield* Option.fromNullishOr(pendingUpdate).pipe(
              Option.map(prepare),
              Effect.transposeOption,
            );
            const owned =
              matches(previous, observed) ||
              Option.exists(pending, (desired) => matches(desired, observed));
            yield* Effect.fail(conflict(Id)).pipe(
              Effect.when(Effect.succeed(!owned)),
            );

            yield* cognito.setIdentityPoolRoles({
              IdentityPoolId: Id,
              Roles: {},
              RoleMappings: {},
            });
          }).pipe(Effect.catchIf(missing, () => Effect.void)),
        empty,
      );
      const execute = Effect.fn("IdentityPoolRoleAttachment.execute")(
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
    IdentityPoolRoleAttachmentPolicy,
    IdentityPoolRoleAttachmentPolicy.make,
  );
}
