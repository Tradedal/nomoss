import { makeEC2Client } from "@nomoss/aws/ec2";
import { RouteTableAssociationStateCode } from "@nomoss/aws/ec2/schemas";
import {
  Array as Arr,
  Effect,
  Option,
  Predicate,
  Record,
  Schema,
} from "effect";
import {
  ResourceModel,
  type ResourceNode,
} from "../../../../src/core/resource/model.js";
import { ResourceLifecycle } from "../../../../src/core/resource/resourceLifecycle.js";
import {
  AWSSubnetRouteTableAssociationOutputsSchema,
  AWSSubnetRouteTableAssociationRequestSchema,
  AWSSubnetRouteTableAssociationResourceSchema,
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
 * A subnet has one explicit route table assignment. The Registry requires
 * replacement when either end changes. Removing the saved assignment lets
 * AWS fall back to the VPC's main table until a new assignment is made.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-subnetroutetableassociation.json (replacementStrategy)
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DisassociateRouteTable)
 */
export const makeSubnetRouteTableAssociationManagement = Effect.gen(
  function* () {
    const ec2 = yield* makeEC2Client;
    const model = yield* ResourceModel;

    yield* model.registerOutputsSchema(
      AWSSubnetRouteTableAssociationResourceSchema,
      AWSSubnetRouteTableAssociationOutputsSchema,
    );

    /**
     * The lookup helper selects the saved association from the matching table.
     * The response can also contain other subnets assigned to that table.
     *
     * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeRouteTablesRequest)
     */
    const lookup = ({ Id }: typeof identity.Type) =>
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
                ({ Associations }) => Associations ?? [],
              ),
              ({ RouteTableAssociationId, AssociationState }) =>
                RouteTableAssociationId === Id &&
                AssociationState?.State !== "disassociated",
            ),
          ),
          Effect.flatMap((found) =>
            Option.map(found, ({ AssociationState }) =>
              Schema.decodeUnknownEffect(observation)(
                Record.filter(
                  { Id, State: AssociationState?.State },
                  Predicate.isNotUndefined,
                ),
              ),
            ).pipe(Effect.transposeOption),
          ),
        );

    const lifecycle = yield* ResourceLifecycle.make(
      {
        identity,
        lookup,
        projectOutputs: ({ Id }) => ({ Id }),
      },
      "2 minutes",
    );

    /** The submit helper saves the explicit association ID before waiting for it to become active. */
    const submit = (node: ResourceNode) =>
      model.decodeProps(node, AWSSubnetRouteTableAssociationRequestSchema).pipe(
        Effect.flatMap(ec2.associateRouteTable),
        Effect.flatMap(({ AssociationId }) =>
          Schema.decodeUnknownEffect(observation)({ Id: AssociationId }),
        ),
      );

    return ResourceLifecycle.execute(
      ResourceLifecycle.commands({
        Create: lifecycle.create(submit, {
          checkpoint: observation,
          matches: (_, { State }) => State === "associated",
        }),
        Read: (command) => lifecycle.observe(command),
        Update: ResourceLifecycle.unsupported,
        Destroy: lifecycle.remove(({ Id }) =>
          ec2
            .disassociateRouteTable({ AssociationId: Id })
            .pipe(Effect.catchIf(missingAssociation, () => Effect.void)),
        ),
      }),
    );
  },
);
