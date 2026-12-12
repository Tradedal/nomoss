import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { CreateRouteTableRequest, Tag } from "@nomoss/aws-sdk/ec2/schemas";
import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Option,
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
import { AWSRouteTableRequestSchema } from "../../generated/resources/ec2/routetable.js";
import { ec2ResourceTags } from "./resourceTags.js";

/** The route table ID remains available for reads and deletion after its declaration disappears. */
const identity = Schema.Struct({
  RouteTableId: Schema.NonEmptyString.pipe(Schema.brand("AwsRouteTableId")),
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    Tags: Schema.optionalKey(Schema.Array(Schema.toType(Tag))),
  }),
);

const missingRouteTable = Schema.is(
  Schema.TaggedStruct("AwsServiceError", {
    code: Schema.Literal("InvalidRouteTableID.NotFound"),
  }),
);

/**
 * A subnet can reference this route table before EC2 assigns its ID. The stack
 * confirms the table and its tags before it releases that ID to dependents.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-routetable.json (VpcId, Tags, and primaryIdentifier)
 */
export class RouteTablePolicy extends Context.Service<RouteTablePolicy>()(
  "@nomoss/aws-provider/management/ec2/routeTable/RouteTablePolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const model = yield* ResourceModel;
      const tagPolicy = yield* ec2ResourceTags("route-table");

      /** The read helper leaves ownership intact if AWS denies the request. */
      const readRouteTable = ({ RouteTableId }: typeof identity.Type) =>
        ec2.describeRouteTables({ RouteTableIds: [RouteTableId] }).pipe(
          Effect.map(({ RouteTables }) => Arr.head(RouteTables ?? [])),
          Effect.flatMap((found) =>
            found.pipe(
              Option.map((table) =>
                Effect.succeed(table).pipe(
                  Effect.filterOrFail(
                    (table) => table.RouteTableId === RouteTableId,
                    (table) =>
                      new ResourceIdentityMismatch({
                        property: "RouteTableId",
                        expected: RouteTableId,
                        actual: table.RouteTableId ?? null,
                      }),
                  ),
                ),
              ),
              Effect.transposeOption,
            ),
          ),
          Effect.catchIf(missingRouteTable, () => Effect.succeedNone),
        );

      const resourceLifecycle = yield* ResourceLifecycle;
      const lifecycle = resourceLifecycle.forResource(
        {
          identity,
          lookup: (id) =>
            readRouteTable(id).pipe(
              Effect.flatMap((table) =>
                Option.map(table, Schema.decodeUnknownEffect(observation)).pipe(
                  Effect.transposeOption,
                ),
              ),
            ),
          projectOutputs: ({ RouteTableId }) => ({ RouteTableId }),
        },
        "2 minutes",
      );

      const prepare = (node: ResourceNode) =>
        model
          .decodeProps(node, AWSRouteTableRequestSchema)
          .pipe(
            Effect.flatMap(({ VpcId, Tags }) =>
              tagPolicy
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
      const submit = Effect.fn("RouteTable.submit")(function* ({
        VpcId,
        tags,
      }: Effect.Success<ReturnType<typeof prepare>>) {
        const request = yield* Schema.decodeEffect(
          Schema.toType(CreateRouteTableRequest),
        )(Struct.assign({ VpcId }, tagPolicy.specifications(tags)));
        const { RouteTable } = yield* ec2.createRouteTable(request);

        return yield* Schema.decodeUnknownEffect(identity)(RouteTable);
      });

      /**
       * The create service method saves the route table ID when EC2 accepts
       * creation. The stack can resume from that ID if it has yet to confirm
       * the declared tags.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateRouteTable)
       * @see ../../../../src/core/resource/resourceLifecycle.ts (create and confirmCreated)
       */
      const create = Effect.fn("RouteTable.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          submit(desired),
          {
            checkpoint: identity,
          },
        );

        const tags = tagPolicy.reconcile(
          observed.outputs.RouteTableId,
          desired.tags,
        );

        yield* tags.apply(observed.outputs);

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) => tags.confirmed(outputs)),
          lifecycle.confirmCreated,
        );
      });

      /**
       * The read service method reports a different ID as a provider failure.
       * The stack retains ownership of the saved route table after a failed read.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeRouteTables)
       */
      const read = lifecycle.observe;

      /**
       * The update service method changes the tags owned by this stack on the
       * saved route table. EC2 retains tags added outside this stack.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateTags and DeleteTags)
       */
      const update = Effect.fn("RouteTable.update")(function* ({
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

        const tags = tagPolicy.reconcile(
          observed.RouteTableId,
          desired.tags,
          previous.tags,
        );

        yield* tags.apply(observed);

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filterEffect(({ outputs }) => tags.confirmed(outputs)),
          lifecycle.confirmUpdate,
        );
      });

      /**
       * EC2 requires subnet associations to be removed before deleting a route
       * table and keeps the main VPC table. If the table disappears between the
       * lookup and the delete request, the lifecycle still confirms absence
       * before the stack releases the saved identity.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DeleteRouteTable)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (catchIf)
       */
      const destroy = lifecycle.remove(({ identity: { RouteTableId } }) =>
        ec2
          .deleteRouteTable({ RouteTableId })
          .pipe(Effect.catchIf(missingRouteTable, () => Effect.void)),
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

      return { create, read, update, destroy, execute };
    }),
  },
) {
  static readonly layer = Layer.effect(RouteTablePolicy, RouteTablePolicy.make);
}
