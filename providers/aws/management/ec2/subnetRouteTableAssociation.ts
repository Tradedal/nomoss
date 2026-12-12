import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { RouteTableAssociationStateCode } from "@nomoss/aws-sdk/ec2/schemas";
import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Option,
  Predicate,
  Record,
  Schema,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import {
  type AWSSubnetRouteTableAssociationRequest,
  AWSSubnetRouteTableAssociationRequestSchema,
} from "../../generated/resources/ec2/subnetroutetableassociation.js";

/** The ID identifies the explicit association, so teardown cannot remove the main table assignment. */
const identity = Schema.Struct({
  Id: Schema.NonEmptyString.pipe(Schema.brand("AwsRouteTableAssociationId")),
});

/** A submitted association can be saved before EC2 reports it ready for traffic. */
const observation = identity.pipe(
  Schema.fieldsAssign({
    State: Schema.optionalKey(RouteTableAssociationStateCode),
  }),
);

const missingAssociation = Schema.is(
  Schema.TaggedStruct("AwsServiceError", {
    code: Schema.Literal("InvalidAssociationID.NotFound"),
  }),
);

/**
 * A subnet has one explicit route table assignment. An association must be
 * replaced when the subnet or table changes. After removal, AWS uses the
 * VPC's main table until a new assignment is made.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-subnetroutetableassociation.json (replacementStrategy)
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DisassociateRouteTable)
 */
export class SubnetRouteTableAssociationPolicy extends Context.Service<SubnetRouteTableAssociationPolicy>()(
  "@nomoss/aws-provider/management/ec2/subnetRouteTableAssociation/SubnetRouteTableAssociationPolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const model = yield* ResourceModel;

      /**
       * The lookup helper selects the saved association from the matching table.
       * The response can also contain other subnets assigned to that table.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeRouteTablesRequest)
       */
      const lookup = ({ Id }: typeof identity.Type, node: ResourceNode) =>
        ec2
          .describeRouteTables({
            Filters: [
              { Name: "association.route-table-association-id", Values: [Id] },
            ],
          })
          .pipe(
            Effect.map(({ RouteTables }) =>
              Arr.findFirst(
                Arr.flatMap(
                  RouteTables ?? [],
                  ({ RouteTableId, Associations }) =>
                    Arr.map(Associations ?? [], (association) => ({
                      RouteTableId,
                      association,
                    })),
                ),
                ({ association }) =>
                  association.RouteTableAssociationId === Id &&
                  association.AssociationState?.State !== "disassociated",
              ),
            ),
            Effect.flatMap((found) =>
              Option.map(found, ({ RouteTableId, association }) =>
                Effect.gen(function* () {
                  const expected = yield* model.decodeProps(
                    node,
                    AWSSubnetRouteTableAssociationRequestSchema,
                  );
                  const actual = {
                    RouteTableId,
                    SubnetId: association.SubnetId,
                  };

                  yield* Effect.forEach(
                    ["RouteTableId", "SubnetId"] as const,
                    (property) =>
                      Effect.fail(
                        new ResourceIdentityMismatch({
                          property,
                          expected: expected[property],
                          actual: actual[property] ?? null,
                        }),
                      ).pipe(
                        Effect.when(
                          Effect.succeed(
                            actual[property] !== expected[property],
                          ),
                        ),
                      ),
                    { discard: true },
                  );

                  return yield* Schema.decodeUnknownEffect(observation)(
                    Record.filter(
                      { Id, State: association.AssociationState?.State },
                      Predicate.isNotUndefined,
                    ),
                  );
                }),
              ).pipe(Effect.transposeOption),
            ),
            Effect.catchIf(missingAssociation, () => Effect.succeedNone),
          );

      const resourceLifecycle = yield* ResourceLifecycle;
      const lifecycle = resourceLifecycle.forResource(
        {
          identity,
          lookup,
          projectOutputs: ({ Id }) => ({ Id }),
        },
        "2 minutes",
      );

      const submit = (request: AWSSubnetRouteTableAssociationRequest) =>
        ec2
          .associateRouteTable(request)
          .pipe(
            Effect.flatMap(({ AssociationId }) =>
              Schema.decodeUnknownEffect(observation)({ Id: AssociationId }),
            ),
          );

      /**
       * The create service method saves the explicit association ID first.
       * Dependents receive it once EC2 reports the assignment as associated.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (AssociateRouteTable and RouteTableAssociationState)
       */
      const create = Effect.fn("SubnetRouteTableAssociation.create")(
        function* ({ node }: { readonly node: ResourceNode }) {
          const request = yield* model.decodeProps(
            node,
            AWSSubnetRouteTableAssociationRequestSchema,
          );

          const { observed } = yield* lifecycle.create(node, submit(request), {
            checkpoint: observation,
            matches: (_, { State }) => State === "associated",
          });

          return lifecycle.created(observed);
        },
      );

      /**
       * The read service method identifies the association by its saved ID and
       * confirms that it belongs to the declared subnet and route table.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeRouteTablesRequest and RouteTableAssociation)
       */
      const read = lifecycle.observe;

      /**
       * The destroy service method gives EC2 the ID of the explicit assignment.
       * The subnet returns to the VPC's main route table after removal.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DisassociateRouteTable)
       */
      const destroy = lifecycle.remove(({ identity: { Id } }) =>
        ec2
          .disassociateRouteTable({ AssociationId: Id })
          .pipe(Effect.catchIf(missingAssociation, () => Effect.void)),
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: read,
            Update: ResourceLifecycle.unsupported,
            Destroy: destroy,
          }),
        ),
      );

      return { create, read, destroy, execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    SubnetRouteTableAssociationPolicy,
    SubnetRouteTableAssociationPolicy.make,
  );
}
