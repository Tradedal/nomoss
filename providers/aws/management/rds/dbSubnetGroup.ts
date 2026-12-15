import { makeRDSClient } from "@nomoss/aws-sdk/rds";
import {
  CreateDBSubnetGroupMessage,
  DBSubnetGroup,
} from "@nomoss/aws-sdk/rds/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Order,
  Record,
  Schema,
  String as Str,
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
import { AWSDBSubnetGroupRequestSchema } from "../../generated/resources/rds/dbsubnetgroup.js";
import { makeAwsResourceName } from "../resourceName.js";
import { AwsResourceTags } from "../resourceTags.js";

const identity = Schema.Struct({
  DBSubnetGroupName: CreateDBSubnetGroupMessage.fields.DBSubnetGroupName.check(
    Schema.isNonEmpty(),
  ).pipe(Schema.brand("AwsDBSubnetGroupName")),
});
const tag = AWSDBSubnetGroupRequestSchema.fields.Tags.schema.value.mapFields(
  ({ Key, Value }) => ({
    Key,
    Value: Schema.toType(Value).pipe(
      Schema.withDecodingDefaultKey(Effect.succeed("")),
    ),
  }),
);
const tagsSchema = Schema.Array(tag);
const observation = identity.pipe(
  Schema.fieldsAssign({
    DBSubnetGroupArn: Schema.optionalKey(AwsArn),
    DBSubnetGroupDescription: DBSubnetGroup.fields.DBSubnetGroupDescription,
    Subnets: Schema.toType(DBSubnetGroup.fields.Subnets),
    Tags: Schema.optionalKey(Schema.toType(tagsSchema)),
  }),
);
const readObservation = Schema.decodeUnknownEffect(observation);
const missing = AwsServiceError.hasCode(
  "DBSubnetGroupNotFoundFault",
  "DBSubnetGroupNotFound",
);
const subnetIds = (ids: ReadonlyArray<string>) =>
  Arr.sort(Arr.dedupe(ids), Order.String);

/**
 * A database can keep its subnet group when the stack changes that group's
 * subnet selection. RDS requires subnets in at least two Availability Zones
 * and refuses to delete a group that a database still uses.
 *
 * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (ModifyDBSubnetGroup and DeleteDBSubnetGroup)
 */
export class RdsDbSubnetGroupPolicy extends Context.Service<RdsDbSubnetGroupPolicy>()(
  "@nomoss/aws-provider/management/rds/dbSubnetGroup/RdsDbSubnetGroupPolicy",
  {
    make: Effect.gen(function* () {
      const rds = yield* makeRDSClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const nameFor = yield* makeAwsResourceName;
      const tagPolicies = yield* AwsResourceTags;
      const tags = tagPolicies.forResource({
        declared: tagsSchema,
        observed: tagsSchema,
        key: ({ Key }) => Key,
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ DBSubnetGroupName }) =>
            rds.describeDBSubnetGroups({ DBSubnetGroupName }).pipe(
              Effect.flatMap(({ DBSubnetGroups }) =>
                Effect.transposeOption(
                  Arr.head(DBSubnetGroups ?? []).pipe(
                    Option.map(
                      Effect.fnUntraced(function* (group) {
                        const Arn = yield* Schema.decodeUnknownEffect(AwsArn)(
                          group.DBSubnetGroupArn,
                        );
                        const { TagList } = yield* rds.listTagsForResource({
                          ResourceName: Arn,
                        });

                        return yield* readObservation(
                          Struct.assign(group, { Tags: TagList ?? [] }),
                        );
                      }),
                    ),
                  ),
                ),
              ),
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: ({ DBSubnetGroupName }) => ({ DBSubnetGroupName }),
          ownership: {
            matches: (saved, seen) =>
              saved.DBSubnetGroupName === seen.DBSubnetGroupName,
            onMismatch: ({ DBSubnetGroupName }) =>
              new ResourceIdentityMismatch({
                property: "DBSubnetGroupName",
                expected: DBSubnetGroupName,
                actual: null,
              }),
          },
        },
        "5 minutes",
      );

      const prepare = Effect.fn("RdsDbSubnetGroupPolicy.prepare")(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const { DBSubnetGroupName, DBSubnetGroupDescription, SubnetIds, Tags } =
          yield* model.decodeProps(node, AWSDBSubnetGroupRequestSchema);
        const name = yield* Option.fromUndefinedOr(DBSubnetGroupName).pipe(
          Option.match({ onNone: () => nameFor(node), onSome: Effect.succeed }),
          Effect.map(Str.toLowerCase),
        );
        const desired = yield* tags.prepare(Tags ?? []);
        const previous = yield* update.pipe(
          Option.map(({ current }) =>
            model
              .decodeProps(current, AWSDBSubnetGroupRequestSchema)
              .pipe(Effect.flatMap(({ Tags }) => tags.prepare(Tags ?? []))),
          ),
          Effect.transposeOption,
        );

        return {
          DBSubnetGroupName: name,
          DBSubnetGroupDescription,
          SubnetIds: subnetIds(SubnetIds),
          Tags: Record.values(desired),
          tags: tags.reconcile(desired, Option.getOrUndefined(previous)),
        };
      });
      const settingsMatch = (
        desired: Effect.Success<ReturnType<typeof prepare>>,
        seen: typeof observation.Type,
      ) =>
        desired.DBSubnetGroupDescription === seen.DBSubnetGroupDescription &&
        Equal.equals(
          desired.SubnetIds,
          subnetIds(
            Arr.getSomes(
              Arr.map(seen.Subnets ?? [], ({ SubnetIdentifier }) =>
                Option.fromUndefinedOr(SubnetIdentifier),
              ),
            ),
          ),
        );

      return lifecycle.direct({
        checkpoint: observation,
        prepare,
        create: ({ tags: _, ...request }) =>
          rds
            .createDBSubnetGroup(request)
            .pipe(
              Effect.flatMap(({ DBSubnetGroup }) =>
                readObservation(DBSubnetGroup),
              ),
            ),
        matches: (desired, seen) =>
          settingsMatch(desired, seen) && desired.tags.matches(seen.Tags ?? []),
        update: Effect.fnUntraced(function* (desired, saved) {
          const ResourceName = yield* Effect.fromNullishOr(
            saved.DBSubnetGroupArn,
          );
          const settingsChanged = !settingsMatch(desired, saved);
          yield* rds
            .modifyDBSubnetGroup({
              DBSubnetGroupName: saved.DBSubnetGroupName,
              DBSubnetGroupDescription: desired.DBSubnetGroupDescription,
              SubnetIds: desired.SubnetIds,
            })
            .pipe(Effect.when(Effect.succeed(settingsChanged)));

          yield* Effect.succeed(saved.Tags ?? []).pipe(
            desired.tags.planWrites.incremental,
            Stream.runForEach((write) =>
              Match.value(write).pipe(
                Match.tagsExhaustive({
                  RemoveTags: ({ tags }) =>
                    rds.removeTagsFromResource({
                      ResourceName,
                      TagKeys: Arr.map(tags, ({ Key }) => Key),
                    }),
                  UpsertTags: ({ tags }) =>
                    rds.addTagsToResource({ ResourceName, Tags: tags }),
                }),
              ),
            ),
          );
        }),
        destroy: (key) =>
          rds
            .deleteDBSubnetGroup(key)
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    RdsDbSubnetGroupPolicy,
    RdsDbSubnetGroupPolicy.make,
  );
}
