import { makeEC2Client } from "@nomoss/aws/ec2";
import {
  CreateRouteTableRequest,
  type RouteTable,
} from "@nomoss/aws/ec2/schemas";
import { Array as Arr, Effect, Option, Schema, Struct } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { reconcileResourceEntries } from "nomoss/core/resource/resourceEntries";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import {
  AWSRouteTableOutputsSchema,
  AWSRouteTableRequestSchema,
  AWSRouteTableResourceSchema,
} from "../../generated/resources/ec2/routetable.js";
import { ec2ResourceTags, ec2TagSpecifications } from "./resourceTags.js";

/** The route table ID remains available for reads and deletion after its declaration disappears. */
const identity = Schema.Struct({
  RouteTableId: Schema.NonEmptyString.pipe(Schema.brand("AwsRouteTableId")),
});

const missingRouteTable = Schema.is(
  Schema.TaggedStruct("AwsServiceError", {
    code: Schema.Literal("InvalidRouteTableID.NotFound"),
  }),
);

/**
 * A route table can be referenced by a subnet before EC2 assigns its ID.
 * The stack confirms the table and its tags before exposing that ID.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-routetable.json (VpcId, Tags, and primaryIdentifier)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (create, observedUpdate, and remove)
 */
export const makeRouteTableManagement = Effect.gen(function* () {
  const ec2 = yield* makeEC2Client;
  const model = yield* ResourceModel;
  const tags = ec2ResourceTags(
    ec2,
    AWSRouteTableRequestSchema.fields.Tags.schema.value,
  );

  yield* model.registerOutputsSchema(
    AWSRouteTableResourceSchema,
    AWSRouteTableOutputsSchema,
  );

  /** The read helper leaves ownership intact if AWS denies the request. */
  const read = ({ RouteTableId }: typeof identity.Type) =>
    ec2.describeRouteTables({ RouteTableIds: [RouteTableId] }).pipe(
      Effect.map(({ RouteTables }) => Arr.head(RouteTables ?? [])),
      Effect.catchIf(missingRouteTable, () =>
        Effect.succeed(Option.none<RouteTable>()),
      ),
    );

  const lifecycle = yield* ResourceLifecycle.make(
    {
      identity,
      lookup: (id) =>
        read(id).pipe(
          Effect.flatMap((table) =>
            Option.map(table, Schema.decodeUnknownEffect(identity)).pipe(
              Effect.transposeOption,
            ),
          ),
        ),
    },
    "2 minutes",
  );

  const prepare = (node: ResourceNode) =>
    model
      .decodeProps(node, AWSRouteTableRequestSchema)
      .pipe(
        Effect.flatMap(({ VpcId, Tags }) =>
          tags
            .prepare(Tags ?? [])
            .pipe(Effect.map((tags) => ({ VpcId, tags }))),
        ),
      );

  /**
   * The submit helper sends owned tags with the route table. The create
   * response supplies the ID the stack can use to resume confirmation.
   *
   * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateRouteTable)
   */
  const submit = Effect.fn("RouteTable.submit")(function* (node: ResourceNode) {
    const { VpcId, tags } = yield* prepare(node);
    const request = yield* Schema.decodeEffect(
      Schema.toType(CreateRouteTableRequest),
    )(Struct.assign({ VpcId }, ec2TagSpecifications("route-table", tags)));
    const { RouteTable } = yield* ec2.createRouteTable(request);

    return yield* Schema.decodeUnknownEffect(identity)(RouteTable);
  });

  const tagPolicy = (id: typeof identity.Type) =>
    Struct.assign(tags.forResource(id.RouteTableId), {
      read: read(id).pipe(tags.readTags),
    });

  return ResourceLifecycle.execute(
    ResourceLifecycle.commands({
      Create: lifecycle.create(submit, {
        checkpoint: identity,
        configure: (node, id) =>
          prepare(node).pipe(
            Effect.flatMap(({ tags: desired }) =>
              reconcileResourceEntries(desired, {}, tagPolicy(id)),
            ),
          ),
      }),
      Read: (command) => lifecycle.observe(command),
      Update: Effect.fnUntraced(function* ({ node, current }: ResourceUpdate) {
        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        });

        const observed = yield* lifecycle.readForUpdate(current);

        const accepts = yield* reconcileResourceEntries(
          desired.tags,
          previous.tags,
          tagPolicy(observed),
        );

        return yield* lifecycle.confirmUpdate(node, current.outputs, accepts);
      }),
      Destroy: lifecycle.remove(({ identity: id }) =>
        ec2
          .deleteRouteTable(id)
          .pipe(Effect.catchIf(missingRouteTable, () => Effect.void)),
      ),
    }),
  );
});
