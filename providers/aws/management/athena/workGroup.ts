import { makeAthenaClient } from "@nomoss/aws-sdk/athena";
import {
  CreateWorkGroupInput,
  ResultConfiguration,
  Tag,
  UpdateWorkGroupInput,
  WorkGroup,
  WorkGroupConfiguration,
} from "@nomoss/aws-sdk/athena/schemas";
import {
  Context,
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
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import {
  type AWSWorkGroupRequest,
  AWSWorkGroupRequestSchema,
} from "../../generated/resources/athena/workgroup.js";
import { containsSettings } from "../resourceRequest.js";
import { AwsResourceTags } from "../resourceTags.js";

const tags = Schema.Array(
  Schema.Struct({
    Key: Schema.requiredKey(Tag.fields.Key),
    Value: Schema.requiredKey(Tag.fields.Value),
  }),
);

const identity = Schema.Struct({
  Name: AWSWorkGroupRequestSchema.fields.Name.pipe(
    Schema.brand("AwsAthenaWorkGroupName"),
  ),
  CreationTime: Schema.optionalKey(Schema.String),
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    group: Schema.optionalKey(Schema.toType(WorkGroup)),
    Tags: Schema.optionalKey(tags),
    RecursiveDeleteOption: Schema.optionalKey(Schema.Boolean),
  }),
);

// Athena keeps omitted settings. The Remove flags apply when the stack
// withdraws a value it previously set or explicitly requests its removal.
// The next read must confirm that those fields disappeared.
// See refs/aws-api-models/models/athena/service/2017-05-18/athena-2017-05-18.json
// (WorkGroupConfigurationUpdates and ResultConfigurationUpdates)
// and refs/effect/packages/effect/src/Record.ts (filter, mapKeys, every).
const removal = (
  flags: Readonly<Record<string, boolean | undefined>>,
  desired: Schema.JsonObject,
  previous: Schema.JsonObject,
) => {
  const cleared = Record.filter(
    flags,
    (explicit, key) =>
      explicit === true ||
      (Predicate.hasProperty(previous, key) &&
        !Predicate.hasProperty(desired, key)),
  );

  return {
    active: Record.filter(desired, (_, key) => !Record.has(cleared, key)),
    updates: Record.mapKeys(
      Record.map(cleared, () => true),
      (key) => `Remove${key}`,
    ),
    confirmed: (actual: Schema.JsonObject) =>
      Record.every(cleared, (_, key) => !Predicate.hasProperty(actual, key)),
  };
};

const workGroupSettings = Effect.fnUntraced(function* (
  props: AWSWorkGroupRequest,
  previous: AWSWorkGroupRequest | undefined,
) {
  const desired = props.WorkGroupConfiguration ?? {};
  const changes = props.WorkGroupConfigurationUpdates ?? {};
  const request = changes.ResultConfigurationUpdates ?? {};
  const before = previous?.WorkGroupConfiguration;
  const priorUpdates = previous?.WorkGroupConfigurationUpdates;

  // Athena allows queries against Requester Pays buckets until the workgroup
  // disables access. Restore the default only when the stack managed it.
  // See refs/aws-api-models/models/athena/service/2017-05-18/athena-2017-05-18.json
  // (WorkGroupConfigurationUpdates.RequesterPaysEnabled) and refs/effect/packages/effect/src/Option.ts (map).
  const requesterPaysDefault = Option.fromUndefinedOr(
    priorUpdates?.RequesterPaysEnabled ?? before?.RequesterPaysEnabled,
  ).pipe(
    Option.map(() => false),
    Option.getOrUndefined,
  );

  const fields = removal(
    {
      BytesScannedCutoffPerQuery: changes.RemoveBytesScannedCutoffPerQuery,
      CustomerContentEncryptionConfiguration:
        changes.RemoveCustomerContentEncryptionConfiguration,
    },
    { ...desired, ...changes },
    { ...before, ...priorUpdates },
  );

  const results = removal(
    {
      OutputLocation: request.RemoveOutputLocation,
      EncryptionConfiguration: request.RemoveEncryptionConfiguration,
      ExpectedBucketOwner: request.RemoveExpectedBucketOwner,
      AclConfiguration: request.RemoveAclConfiguration,
    },
    { ...desired.ResultConfiguration, ...request },
    {
      ...before?.ResultConfiguration,
      ...priorUpdates?.ResultConfigurationUpdates,
    },
  );

  const result = yield* Schema.decodeEffect(ResultConfiguration)(
    results.active,
  );
  const create = yield* Schema.decodeEffect(WorkGroupConfiguration)(
    Record.filter(
      {
        RequesterPaysEnabled: requesterPaysDefault,
        ...fields.active,
        ResultConfiguration: Option.getOrUndefined(
          Option.liftPredicate(
            result,
            (value) => Struct.keys(value).length > 0,
          ),
        ),
      },
      Predicate.isNotUndefined,
    ),
  );

  const settings = Struct.renameKeys(
    Struct.omit(create, ["ResultConfiguration"]),
    {
      ManagedQueryResultsConfiguration:
        "ManagedQueryResultsConfigurationUpdates",
    },
  );
  const resultUpdate = { ...result, ...results.updates };
  const resultSettings = Option.liftPredicate(
    resultUpdate,
    (value) => Struct.keys(value).length > 0,
  ).pipe(
    Option.map((ResultConfigurationUpdates) => ({
      ResultConfigurationUpdates,
    })),
    Option.getOrElse(() => ({})),
  );
  const update = { ...settings, ...fields.updates, ...resultSettings };

  const matches = (actual: WorkGroupConfiguration | undefined) =>
    containsSettings(create, actual ?? {}) &&
    fields.confirmed(actual ?? {}) &&
    results.confirmed(actual?.ResultConfiguration ?? {});

  return { create, update, matches };
});

/**
 * The AthenaWorkGroupPolicy service checks creation time before it changes
 * or deletes a workgroup. An operator can reuse a name after deletion.
 * Recursive deletion also removes contents outside the stack, so it
 * requires an explicit choice in the saved declaration.
 *
 * @see ../../../../refs/aws-api-models/models/athena/service/2017-05-18/athena-2017-05-18.json (GetWorkGroup, ListTagsForResource, UpdateWorkGroup, DeleteWorkGroup)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (runCollect, runHead, runForEach)
 */
export class AthenaWorkGroupPolicy extends Context.Service<AthenaWorkGroupPolicy>()(
  "@nomoss/aws-provider/management/athena/workGroup/AthenaWorkGroupPolicy",
  {
    make: Effect.gen(function* () {
      const athena = yield* makeAthenaClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const environment = yield* AwsEnvironment;
      const aws = yield* environment.resolve();
      const entries = (yield* AwsResourceTags).forResource({
        declared: tags,
        observed: tags,
        key: ({ Key }) => Key,
      });

      const declared = (node: ResourceNode) =>
        model.decodeProps(node, AWSWorkGroupRequestSchema);
      const workGroupArn = (name: string) =>
        environment.formatArn(aws, {
          service: "athena",
          resource: `workgroup/${name}`,
        });

      // GetWorkGroup can report InvalidRequestException for unrelated
      // failures. A complete list can establish absence for this name.
      // See refs/aws-api-models/models/athena/service/2017-05-18/athena-2017-05-18.json (ListWorkGroups).
      const lookup = ({ Name }: typeof identity.Type, node: ResourceNode) =>
        athena.listWorkGroupsPages({}).pipe(
          Stream.flatMap(({ WorkGroups }) =>
            Stream.fromIterable(WorkGroups ?? []),
          ),
          Stream.filter((group) => group.Name === Name),
          Stream.mapEffect(
            Effect.fnUntraced(function* () {
              const { RecursiveDeleteOption } = yield* declared(node);
              const { WorkGroup } = yield* athena.getWorkGroup({
                WorkGroup: Name,
              });
              const group = yield* Effect.fromNullishOr(WorkGroup);
              const ResourceARN = yield* workGroupArn(Name);
              const Tags = yield* athena
                .listTagsForResourcePages({ ResourceARN })
                .pipe(
                  Stream.flatMap((page) =>
                    Stream.fromIterable(page.Tags ?? []),
                  ),
                  Stream.runCollect,
                );
              const creation = yield* Effect.fromNullishOr(group.CreationTime);

              return yield* Schema.decodeUnknownEffect(observation)({
                Name: group.Name,
                CreationTime: DateTime.formatIso(
                  DateTime.fromEpochSeconds(creation),
                ),
                RecursiveDeleteOption: RecursiveDeleteOption ?? false,
                group,
                Tags,
              });
            }),
          ),
          Stream.runHead,
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          ownership: {
            matches: (saved, seen) =>
              saved.Name === seen.Name &&
              (saved.CreationTime === undefined ||
                saved.CreationTime === seen.CreationTime),
            onMismatch: ({ Name }) =>
              new ResourceIdentityMismatch({
                property: "Name",
                expected: Name,
                actual: null,
              }),
          },
          projectOutputs: (seen) => Struct.pick(seen, ["Name", "CreationTime"]),
        },
        "3 minutes",
      );

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        change: Option.Option<ResourceUpdate>,
      ) {
        const props = yield* declared(node);
        const previous = yield* change.pipe(
          Option.map(({ current }) => declared(current)),
          Effect.transposeOption,
          Effect.map(Option.getOrUndefined),
        );
        const desired = yield* entries.prepare(props.Tags ?? []);
        const saved = yield* entries.prepare(previous?.Tags ?? []);
        const changes = entries.reconcile(desired, saved);
        const ResourceARN = yield* workGroupArn(props.Name);

        const applyTags = (observed: typeof observation.Type) =>
          Effect.succeed(observed.Tags ?? []).pipe(
            changes.planWrites.incremental,
            Stream.runForEach((write) =>
              Match.value(write).pipe(
                Match.tagsExhaustive({
                  UpsertTags: ({ tags: Tags }) =>
                    athena.tagResource({ ResourceARN, Tags }),
                  RemoveTags: ({ tags }) =>
                    athena.untagResource({
                      ResourceARN,
                      TagKeys: tags.map(({ Key }) => Key),
                    }),
                }),
              ),
            ),
          );

        const configuration = yield* workGroupSettings(props, previous);

        const create = yield* Schema.decodeEffect(CreateWorkGroupInput)({
          Name: props.Name,
          Description: props.Description ?? "",
          Configuration: configuration.create,
          Tags: Record.values(desired),
        });

        const update = yield* Schema.decodeEffect(UpdateWorkGroupInput)({
          WorkGroup: props.Name,
          Description: props.Description ?? "",
          State: props.State ?? "ENABLED",
          ConfigurationUpdates: configuration.update,
        });

        return {
          create,
          update,
          applyTags,
          tagsMatch: changes.matches,
          matches: configuration.matches,
        };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ create }) =>
          athena
            .createWorkGroup(create)
            .pipe(
              Effect.andThen(
                Schema.decodeEffect(identity)({ Name: create.Name }),
              ),
            ),
        configureAfterCreate: ({ update }, { group }) =>
          athena
            .updateWorkGroup(Struct.pick(update, ["WorkGroup", "State"]))
            .pipe(Effect.when(Effect.succeed(group?.State !== update.State))),
        update: ({ update, applyTags }, seen) =>
          athena
            .updateWorkGroup(update)
            .pipe(Effect.andThen(() => applyTags(seen))),
        matches: ({ create, update, tagsMatch, matches }, { group, Tags }) =>
          group?.Name === create.Name &&
          group.State === update.State &&
          (group.Description ?? "") === create.Description &&
          tagsMatch(Tags ?? []) &&
          matches(group.Configuration),
        destroy: ({ Name }, { RecursiveDeleteOption }) =>
          athena.deleteWorkGroup({
            WorkGroup: Name,
            RecursiveDeleteOption: RecursiveDeleteOption ?? false,
          }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AthenaWorkGroupPolicy,
    AthenaWorkGroupPolicy.make,
  );
}
