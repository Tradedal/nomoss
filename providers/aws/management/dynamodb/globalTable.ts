import { makeDynamoDBClient } from "@nomoss/aws-sdk/dynamodb";
import {
  CreateTableInput,
  type ListTagsOfResourceInput,
  SSESpecification,
  TableDescription,
  type Tag,
} from "@nomoss/aws-sdk/dynamodb/schemas";
import {
  AwsArn,
  AwsRegionName,
  AwsServiceError,
} from "@nomoss/aws-sdk-core/model";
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
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AwsEnvironment } from "../../awsEnvironment.js";
import {
  type AWSGlobalTableRequest,
  AWSGlobalTableRequestSchema,
} from "../../generated/resources/dynamodb/globaltable.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";

const identity = Schema.Struct({
  TableName: CreateTableInput.fields.TableName,
  Arn: AwsArn,
  TableId: Schema.NonEmptyString,
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    StreamArn: Schema.optionalKey(AwsArn),
    table: Schema.optionalKey(TableDescription),
  }),
);

const projectOutputs = (seen: typeof observation.Type) =>
  Struct.omit(seen, ["table"]);

const decode = Schema.decodeUnknownEffect(observation);
const decodeCreate = Schema.decodeUnknownEffect(
  CreateTableInput.pipe(
    Schema.fieldsAssign({
      AttributeDefinitions: Schema.requiredKey(
        CreateTableInput.fields.AttributeDefinitions,
      ),
      KeySchema: Schema.requiredKey(CreateTableInput.fields.KeySchema),
      SSESpecification: Schema.optionalKey(
        SSESpecification.pipe(Schema.encodeKeys({ Enabled: "SSEEnabled" })),
      ),
    }),
  ),
  { onExcessProperty: "error" },
);

const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const timeout = "10 minutes";

class GlobalTableConfigurationRejected extends Data.TaggedError(
  "GlobalTableConfigurationRejected",
)<{ readonly message: string }> {}

const reject = (message: string) =>
  new GlobalTableConfigurationRejected({ message });

const present = <A>(values: Readonly<Record<string, A | undefined>>) =>
  Record.filter(values, Predicate.isNotUndefined);

const active = (table: TableDescription | undefined) =>
  table?.TableStatus === "ACTIVE" &&
  (table.GlobalSecondaryIndexes ?? []).every(
    ({ IndexStatus }) => IndexStatus === "ACTIVE",
  ) &&
  (table.Replicas ?? []).every(
    ({ ReplicaStatus }) => ReplicaStatus === "ACTIVE",
  );

const regionSet = Schema.Array(AwsRegionName).check(Schema.isUnique());

const creationSettings = AWSGlobalTableRequestSchema.mapFields((fields) =>
  Struct.omit(fields, ["Replicas"]),
);

const sameCreation = Schema.toEquivalence(creationSettings);

const replicaKey = (region: string) => `nomoss:creation-id:${region}`;

/**
 * The deployment region owns the primary table. Each other declared region
 * joins it through UpdateTable after the primary is active. Teardown removes
 * only replicas declared by this stack and refuses to delete a table with
 * additional replicas.
 *
 * @see ../../../../refs/aws-api-models/models/dynamodb/service/2012-08-10/dynamodb-2012-08-10.json (CreateTable, UpdateTable, and ReplicationGroupUpdate)
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-dynamodb/README.md (TableV2 replicas)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (runForEach)
 */
export class DynamoDBGlobalTablePolicy extends Context.Service<DynamoDBGlobalTablePolicy>()(
  "@nomoss/aws-provider/management/dynamodb/globalTable/DynamoDBGlobalTablePolicy",
  {
    make: Effect.gen(function* () {
      const dynamodb = yield* makeDynamoDBClient;
      const environment = yield* AwsEnvironment;
      const resources = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;
      const model = yield* ResourceModel;
      const nameFor = yield* makeAwsResourceName;

      const project = (table: TableDescription | undefined) =>
        decode(
          present({
            TableName: table?.TableName,
            Arn: table?.TableArn,
            TableId: table?.TableId,
            StreamArn: table?.LatestStreamArn,
            table,
          }),
        );

      const lookup = ({ TableName }: typeof identity.Type) =>
        dynamodb.describeTable({ TableName }).pipe(
          Effect.flatMap(({ Table }) => project(Table)),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs,

          ownership: {
            matches: (saved, seen) =>
              saved.Arn === seen.Arn && saved.TableId === seen.TableId,
            onMismatch: ({ TableId }) =>
              new ResourceIdentityMismatch({
                property: "TableId",
                expected: TableId,
                actual: null,
              }),
          },
        },
        timeout,
      );

      const propsOf = (node: ResourceNode) =>
        model.decodeProps(node, AWSGlobalTableRequestSchema);

      const replicasOf = (
        props: AWSGlobalTableRequest,
        primaryRegion: typeof AwsRegionName.Type,
      ) =>
        Schema.decodeEffect(regionSet)(
          props.Replicas.map(({ Region }) => Region),
        ).pipe(
          Effect.filterOrFail(
            (regions) => regions.includes(primaryRegion),
            () => reject("Declare a replica in the stack's AWS region."),
          ),
          Effect.map((regions) =>
            regions.filter((region) => region !== primaryRegion),
          ),
        );

      const waitFor = (
        key: typeof identity.Type,
        accepts: (table: TableDescription) => boolean,
      ) =>
        lookup(key).pipe(
          stabilization.waitFor(
            (next: Option.Option<typeof observation.Type>) =>
              Option.exists(
                next,
                ({ TableId, table }) =>
                  TableId !== key.TableId ||
                  (table !== undefined && accepts(table)),
              ),
            timeout,
          ),
          Effect.flatMap(Effect.fromOption),
          Effect.filterOrFail(
            ({ TableId }) => TableId === key.TableId,
            (seen) =>
              new ResourceIdentityMismatch({
                property: "TableId",
                expected: key.TableId,
                actual: seen.TableId,
              }),
          ),
        );

      const currentReplicaRegions = (
        table: TableDescription | undefined,
        primaryRegion: string,
      ) =>
        Schema.decodeUnknownEffect(regionSet)(
          (table?.Replicas ?? []).map(({ RegionName }) => RegionName),
        ).pipe(
          Effect.map((regions) =>
            regions.filter((region) => region !== primaryRegion),
          ),
        );

      const listTags = (ResourceArn: string) =>
        Stream.paginate({ ResourceArn }, (request: ListTagsOfResourceInput) =>
          dynamodb
            .listTagsOfResource(request)
            .pipe(
              Effect.map(
                ({ Tags = [], NextToken }) =>
                  [
                    Tags,
                    Option.map(
                      Option.fromUndefinedOr(NextToken),
                      (NextToken) => ({ ResourceArn, NextToken }),
                    ),
                  ] as const,
              ),
            ),
        ).pipe(Stream.runCollect);

      /**
       * Replica creation has no client token. A region tag on the primary
       * records the stack generation before the write so an interrupted update
       * can distinguish its own addition from a pre-existing replica.
       *
       * @see ../../../../refs/aws-api-models/models/dynamodb/service/2012-08-10/dynamodb-2012-08-10.json (TagResource, ListTagsOfResource and UpdateTable)
       * @see ../../../../refs/effect/packages/effect/src/Stream.ts (paginate)
       */
      const changeReplicas = Effect.fn(
        "DynamoDBGlobalTablePolicy.changeReplicas",
      )(function* (
        node: ResourceNode,
        key: typeof identity.Type,
        current: ReadonlyArray<string>,
        desired: ReadonlyArray<string>,
        previous: ReadonlyArray<string>,
      ) {
        const ResourceArn = key.Arn;
        const owner = yield* nameFor(node);

        const tags = yield* listTags(ResourceArn);

        const values = Record.fromIterableBy(tags, ({ Key }) => Key);

        const add = Arr.difference(desired, current);
        const remove = Arr.difference(
          Arr.intersection(previous, current),
          desired,
        );

        const conflicts = [...desired, ...remove].some((region) => {
          const marker = values[replicaKey(region)];

          return (
            (current.includes(region) || marker !== undefined) &&
            marker?.Value !== owner
          );
        });

        yield* Effect.fail(
          reject(
            "The replica or its ownership tag belongs to another resource.",
          ),
        ).pipe(Effect.when(Effect.succeed(conflicts)));

        yield* Effect.forEach(
          add,
          Effect.fnUntraced(function* (RegionName) {
            const Key = replicaKey(RegionName);

            yield* dynamodb
              .tagResource({ ResourceArn, Tags: [{ Key, Value: owner }] })
              .pipe(Effect.when(Effect.succeed(!Record.has(values, Key))));

            yield* listTags(ResourceArn).pipe(
              stabilization.waitFor(
                (live: ReadonlyArray<Tag>) =>
                  live.some((tag) => tag.Key === Key && tag.Value === owner),
                timeout,
              ),
            );

            yield* dynamodb
              .updateTable({
                TableName: key.TableName,
                ReplicaUpdates: [{ Create: { RegionName } }],
              })
              .pipe(
                Effect.andThen(
                  waitFor(
                    key,
                    (table) =>
                      active(table) &&
                      table.Replicas?.some(
                        (replica) => replica.RegionName === RegionName,
                      ) === true,
                  ),
                ),
              );
          }),
        );

        yield* Effect.forEach(remove, (RegionName) =>
          dynamodb
            .updateTable({
              TableName: key.TableName,
              ReplicaUpdates: [{ Delete: { RegionName } }],
            })
            .pipe(
              Effect.andThen(
                waitFor(
                  key,
                  (table) =>
                    active(table) &&
                    table.Replicas?.some(
                      (replica) => replica.RegionName === RegionName,
                    ) !== true,
                ),
              ),
            ),
        );

        const TagKeys = Arr.difference(previous, desired)
          .map(replicaKey)
          .filter((key) => values[key]?.Value === owner);

        yield* dynamodb
          .untagResource({ ResourceArn, TagKeys })
          .pipe(Effect.when(Effect.succeed(TagKeys.length > 0)));
      });

      const prepare = Effect.fn("DynamoDBGlobalTablePolicy.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* propsOf(node);

        const unsupported =
          props.BillingMode !== "PAY_PER_REQUEST" ||
          props.GlobalTableSourceArn !== undefined ||
          props.MultiRegionConsistency === "STRONG" ||
          props.Replicas.some((replica) =>
            Struct.keys(replica).some((key) => key !== "Region"),
          );

        yield* Effect.fail(
          reject(
            "Native management accepts same-account, eventually consistent, on-demand global tables with region-only replicas. Remove unsupported settings before applying.",
          ),
        ).pipe(Effect.when(Effect.succeed(unsupported)));

        const { region } = yield* environment.resolve();

        const replicas = yield* replicasOf(props, region);

        const TableName = yield* resolveAwsResourceName(
          nameFor,
          node,
          props.TableName,
        );

        const {
          Replicas,
          MultiRegionConsistency,
          StreamSpecification = { StreamViewType: "NEW_AND_OLD_IMAGES" },
          WriteOnDemandThroughputSettings,
          ReadOnDemandThroughputSettings,
          ...configuration
        } = props;

        const throughput = {
          ...ReadOnDemandThroughputSettings,
          ...WriteOnDemandThroughputSettings,
        };

        const limits = Match.value(
          Arr.isArrayEmpty(Struct.keys(throughput)),
        ).pipe(
          Match.when(true, () => ({})),
          Match.orElse(() => ({ OnDemandThroughput: throughput })),
        );

        const request = yield* decodeCreate({
          ...configuration,
          ...limits,
          TableName,
          StreamSpecification: { ...StreamSpecification, StreamEnabled: true },
        });

        return { props, request, replicas, region };
      });

      const create = Effect.fn("DynamoDBGlobalTablePolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const { request, region, replicas } = yield* prepare(node);

        const { observed } = yield* lifecycle.create(
          node,
          dynamodb
            .createTable(request)
            .pipe(
              Effect.flatMap(({ TableDescription }) =>
                project(TableDescription),
              ),
            ),
          {
            checkpoint: observation,
            definitiveRejection: AwsServiceError.hasCode(
              "ResourceInUseException",
              "ValidationException",
            ),
            matches: (_, seen) => active(seen.table),
          },
        );

        const current = yield* currentReplicaRegions(
          observed.outputs.table,
          region,
        );

        yield* changeReplicas(node, observed.outputs, current, replicas, []);

        return lifecycle.created(observed);
      });

      const update = Effect.fn("DynamoDBGlobalTablePolicy.update")(function* (
        update: ResourceUpdate,
      ) {
        const { node, current } = update;

        const { region, replicas, previous } = yield* Effect.gen(function* () {
          const desired = yield* prepare(node);

          const old = yield* propsOf(current);
          const previous = yield* replicasOf(old, desired.region);

          yield* Effect.fail(
            reject(
              "Only replica membership can change on an existing global table.",
            ),
          ).pipe(
            Effect.when(Effect.succeed(!sameCreation(desired.props, old))),
          );

          return { ...desired, previous };
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const saved = yield* lifecycle.readForUpdate(current);

        const ready = yield* waitFor(saved, active);
        const actual = yield* currentReplicaRegions(ready.table, region);

        yield* changeReplicas(node, saved, actual, replicas, previous);

        const observed = yield* lifecycle.observeUpdate(
          node,
          projectOutputs(saved),
        );

        return yield* observed.pipe(
          Stream.filter(({ outputs }) => active(outputs.table)),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(
        ({ identity: key, observed, node, pendingUpdate }) =>
          Effect.gen(function* () {
            const [{ region }, props] = yield* Effect.zip(
              environment.resolve(),
              propsOf(node),
            );

            const previous = yield* replicasOf(props, region);

            const pending = yield* Option.fromUndefinedOr(pendingUpdate).pipe(
              Option.map((next) =>
                propsOf(next).pipe(
                  Effect.flatMap((props) => replicasOf(props, region)),
                ),
              ),
              Effect.transposeOption,
            );

            const owned = Arr.union(
              previous,
              Option.getOrElse(pending, () => []),
            );
            const ready = yield* waitFor(key, active);
            const current = yield* currentReplicaRegions(ready.table, region);

            yield* Effect.fail(
              reject(
                "Remove replicas outside the stack's declared replica set before deleting the table.",
              ),
            ).pipe(
              Effect.when(
                Effect.succeed(
                  current.some((region) => !owned.includes(region)),
                ),
              ),
            );

            yield* changeReplicas(node, key, current, [], owned);

            return yield* dynamodb.deleteTable({ TableName: key.TableName });
          }).pipe(
            Effect.catchIf(missing, () => Effect.void),
            Effect.when(
              Effect.succeed(observed.table?.TableStatus !== "DELETING"),
            ),
          ),
      );

      const execute = Effect.fn("DynamoDBGlobalTablePolicy.execute")(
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
    DynamoDBGlobalTablePolicy,
    DynamoDBGlobalTablePolicy.make,
  );
}
