import { makeDynamoDBClient } from "@nomoss/aws-sdk/dynamodb";
import {
  CreateTableInput,
  TableDescription,
  UpdateTableInput,
} from "@nomoss/aws-sdk/dynamodb/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Effect,
  Layer,
  Option,
  Predicate,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSTableRequestSchema } from "../../generated/resources/dynamodb/table.js";

const identity = Schema.Struct({
  TableName: Schema.NonEmptyString.pipe(Schema.brand("AwsDynamoDBTableName")),
});
const observation = identity.mapFields(
  Struct.assign({
    Arn: AwsArn,
    StreamArn: Schema.optionalKey(AwsArn),
    Table: TableDescription,
  }),
);
const absent = AwsServiceError.hasCode("ResourceNotFoundException");
const active = (table: typeof observation.Type) =>
  table.Table.TableStatus === "ACTIVE" &&
  (table.Table.GlobalSecondaryIndexes ?? []).every(
    ({ IndexStatus }) => IndexStatus === "ACTIVE",
  );

export class DynamoDBTablePolicy extends Context.Service<DynamoDBTablePolicy>()(
  "@nomoss/aws-provider/management/dynamodb/table/DynamoDBTablePolicy",
  {
    make: Effect.gen(function* () {
      const dynamodb = yield* makeDynamoDBClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const decode = Schema.decodeUnknownEffect(observation);

      const project = (Table: typeof TableDescription.Type | undefined) =>
        decode(
          Record.filter(
            {
              Table,
              TableName: Table?.TableName,
              Arn: Table?.TableArn,
              StreamArn: Table?.LatestStreamArn,
            },
            Predicate.isNotUndefined,
          ),
        );

      const lookup = (key: typeof identity.Type) =>
        dynamodb.describeTable(key).pipe(
          Effect.flatMap(({ Table }) => project(Table)),
          Effect.asSome,
          Effect.catchIf(absent, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.omit(["Table"]),
        },
        "10 minutes",
      );

      const prepare = (node: ResourceNode) =>
        model.decodeProps(node, AWSTableRequestSchema).pipe(
          Effect.map((props) => ({
            ...props,
            TableName: props.TableName ?? node.key.logicalId,
          })),
        );

      const create = Effect.fn("DynamoDBTable.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const { ResourcePolicy, ...table } = desired;
        const request = yield* Schema.decodeUnknownEffect(CreateTableInput)({
          ...table,
          ...Option.match(Option.fromUndefinedOr(ResourcePolicy), {
            onNone: () => ({}),
            onSome: ({ PolicyDocument }) => ({
              ResourcePolicy: PolicyDocument,
            }),
          }),
        });

        const { observed } = yield* lifecycle.create(
          node,
          dynamodb
            .createTable(request)
            .pipe(
              Effect.flatMap(({ TableDescription }) =>
                project(TableDescription),
              ),
            ),
          { checkpoint: observation, matches: (_, actual) => active(actual) },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("DynamoDBTable.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* prepare(node);
        const saved = yield* lifecycle.readForUpdate(current);
        const request = yield* Schema.decodeUnknownEffect(UpdateTableInput)({
          ...desired,
          TableName: saved.TableName,
        });

        yield* dynamodb.updateTable(request);

        const observations = yield* lifecycle.observeUpdate(node, {
          TableName: saved.TableName,
        });

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => active(outputs)),
          lifecycle.confirmUpdate,
        );
      });

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: lifecycle.remove(({ identity }) =>
              dynamodb
                .deleteTable(identity)
                .pipe(Effect.catchIf(absent, () => Effect.void)),
            ),
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    DynamoDBTablePolicy,
    DynamoDBTablePolicy.make,
  );
}
