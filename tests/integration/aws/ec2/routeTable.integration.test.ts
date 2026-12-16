import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { Array as Arr, Effect, Exit, Layer } from "effect";
import { SecureRandom } from "effect/crypto";
import { KeyValueStore } from "effect/persistence";
import { AWSInternetGateway } from "../../../../providers/aws/generated/resources/ec2/internetgateway.js";
import { AWSRoute } from "../../../../providers/aws/generated/resources/ec2/route.js";
import { AWSRouteTable } from "../../../../providers/aws/generated/resources/ec2/routetable.js";
import { AWSSubnet } from "../../../../providers/aws/generated/resources/ec2/subnet.js";
import { AWSSubnetRouteTableAssociation } from "../../../../providers/aws/generated/resources/ec2/subnetroutetableassociation.js";
import { AWSVPC } from "../../../../providers/aws/generated/resources/ec2/vpc.js";
import { AWSVPCGatewayAttachment } from "../../../../providers/aws/generated/resources/ec2/vpcgatewayattachment.js";
import { awsNativeStackLayer } from "../../../../providers/aws/runtime.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../../../src/core/state/stateSecretService.js";
import { awsIntegrationConfigLayer } from "../../../support/awsResourceIntegrationFixture.js";

const integrationLayer = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(awsNativeStackLayer),
  Layer.provide([
    awsIntegrationConfigLayer,
    KeyValueStore.layerMemory,
    StateSecretServiceDefaultLayer,
  ]),
  Layer.provideMerge([NodeServices.layer, SecureRandom.layerWebCrypto]),
);

/**
 * Both tables remain declared when the subnet switches its explicit
 * association. A change to the association should leave the subnet and
 * both tables in place.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-subnetroutetableassociation.json (replacementStrategy)
 */
const network = Effect.fn("RouteTableIntegration.network")(function* (
  selected: "primary" | "alternate",
) {
  const vpc = yield* AWSVPC({
    logicalId: "Network",
    props: { CidrBlock: "10.81.0.0/16" },
  });

  const subnet = yield* AWSSubnet({
    logicalId: "Subnet",
    props: { VpcId: vpc, CidrBlock: "10.81.1.0/24" },
  });

  const primary = yield* AWSRouteTable({
    logicalId: "PrimaryTable",
    props: { VpcId: vpc, Tags: [{ Key: "Routing", Value: "Primary" }] },
  });
  const alternate = yield* AWSRouteTable({
    logicalId: "AlternateTable",
    props: { VpcId: vpc },
  });

  const tables = { primary, alternate };
  const association = yield* AWSSubnetRouteTableAssociation({
    logicalId: "Routing",
    props: { SubnetId: subnet, RouteTableId: tables[selected] },
  });

  return () => ({
    subnetId: subnet.SubnetId,
    primaryId: primary.RouteTableId,
    alternateId: alternate.RouteTableId,
    associationId: association.Id,
  });
});

it.live(
  "A stack moves a subnet to another declared route table and removes both tables on teardown",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const ec2 = yield* makeEC2Client;
      const random = yield* SecureRandom.SecureRandom;

      const name = `nomoss-routing-${yield* random.uuidV4()}`;
      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* Effect.addFinalizer((exit) =>
        stacks
          .destroy(empty)
          .pipe(
            Effect.when(Effect.succeed(Exit.isFailure(exit))),
            Effect.orDie,
            Effect.asVoid,
          ),
      );

      const initial = yield* stacks.Stack(name, network("primary"));

      const { outputs: original } = yield* stacks.apply(initial);

      const readAssociation = () =>
        ec2
          .describeRouteTables({
            Filters: [
              { Name: "association.subnet-id", Values: [original.subnetId] },
            ],
          })
          .pipe(
            Effect.map(({ RouteTables }) =>
              Arr.flatMap(RouteTables ?? [], ({ RouteTableId, Associations }) =>
                Arr.map(
                  Arr.filter(
                    Associations ?? [],
                    ({ SubnetId }) => SubnetId === original.subnetId,
                  ),
                  ({ RouteTableAssociationId }) => ({
                    RouteTableId,
                    RouteTableAssociationId,
                  }),
                ),
              ),
            ),
          );

      const before = yield* readAssociation();

      assert.deepStrictEqual(before, [
        {
          RouteTableId: original.primaryId,
          RouteTableAssociationId: original.associationId,
        },
      ]);

      const revision = yield* stacks.Stack(name, network("alternate"));

      const { outputs: changed } = yield* stacks.apply(revision);

      const after = yield* readAssociation();

      assert.equal(changed.subnetId, original.subnetId);
      assert.notEqual(changed.associationId, original.associationId);
      assert.deepStrictEqual(after, [
        {
          RouteTableId: original.alternateId,
          RouteTableAssociationId: changed.associationId,
        },
      ]);

      yield* stacks.destroy(empty);

      const { RouteTables } = yield* ec2.describeRouteTables({
        Filters: [
          {
            Name: "route-table-id",
            Values: [original.primaryId, original.alternateId],
          },
        ],
      });

      assert.isEmpty(RouteTables ?? []);
    }).pipe(Effect.scoped, Effect.provide(integrationLayer)),
  180_000,
);

/**
 * The publicNetwork declaration gives a subnet a default route through its VPC
 * gateway. The route uses the gateway ID and waits for the separate attachment.
 *
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-ec2/lib/vpc.ts (addDefaultInternetRoute)
 */
const publicNetwork = Effect.fn("RouteTableIntegration.publicNetwork")(
  function* (cidr: string, assignPublicIp = false) {
    const stacks = yield* ResourceStackOperations;

    const vpc = yield* AWSVPC({
      logicalId: "Vpc",
      props: {
        CidrBlock: cidr,
        Tags: [{ Key: "PublicIp", Value: String(assignPublicIp) }],
      },
    });

    const subnet = yield* AWSSubnet({
      logicalId: "Subnet",
      props: {
        VpcId: vpc,
        CidrBlock: "10.82.1.0/24",
        MapPublicIpOnLaunch: assignPublicIp,
      },
    });
    const table = yield* AWSRouteTable({
      logicalId: "PublicTable",
      props: { VpcId: vpc },
    });
    yield* AWSSubnetRouteTableAssociation({
      logicalId: "Association",
      props: { SubnetId: subnet, RouteTableId: table },
    });

    const gateway = yield* AWSInternetGateway({
      logicalId: "Gateway",
      props: {},
    });
    const attachment = yield* AWSVPCGatewayAttachment({
      logicalId: "Attachment",
      props: { VpcId: vpc, InternetGatewayId: gateway },
    });

    const route = yield* AWSRoute({
      logicalId: "DefaultRoute",
      props: {
        RouteTableId: table,
        DestinationCidrBlock: "0.0.0.42/0",
        GatewayId: gateway,
      },
    });

    yield* stacks.requireBefore(
      attachment.key,
      route.key,
      "The default route needs an attached gateway",
    );

    return () => ({
      tableId: table.RouteTableId,
      gatewayId: gateway.InternetGatewayId,
      subnetId: subnet.SubnetId,
      destination: route.CidrBlock,
    });
  },
);

it.live(
  "A public subnet regains its active default route after its VPC is replaced",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const ec2 = yield* makeEC2Client;
      const random = yield* SecureRandom.SecureRandom;

      const name = `nomoss-public-routing-${yield* random.uuidV4()}`;
      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* Effect.addFinalizer((exit) =>
        stacks
          .destroy(empty)
          .pipe(
            Effect.when(Effect.succeed(Exit.isFailure(exit))),
            Effect.orDie,
            Effect.asVoid,
          ),
      );

      const initial = yield* stacks.Stack(name, publicNetwork("10.82.0.0/16"));
      const { outputs: original } = yield* stacks.apply(initial);

      const revised = yield* stacks.Stack(name, publicNetwork("10.82.0.0/17"));
      const { outputs: current } = yield* stacks.apply(revised);

      const { RouteTables } = yield* ec2.describeRouteTables({
        Filters: [
          {
            Name: "route-table-id",
            Values: [original.tableId, current.tableId],
          },
        ],
      });
      const table = RouteTables?.[0];

      assert.equal(current.gatewayId, original.gatewayId);
      assert.notEqual(current.subnetId, original.subnetId);
      assert.equal(current.destination, "0.0.0.0/0");

      assert.deepEqual(
        RouteTables?.map(({ RouteTableId }) => RouteTableId),
        [current.tableId],
      );
      assert.isTrue(
        table?.Associations?.some(
          ({ SubnetId }) => SubnetId === current.subnetId,
        ),
      );
      assert.include(
        table?.Routes?.find(
          ({ DestinationCidrBlock }) =>
            DestinationCidrBlock === current.destination,
        ),
        { GatewayId: current.gatewayId, State: "active" },
      );

      const configured = yield* stacks.Stack(
        name,
        publicNetwork("10.82.0.0/17", true),
      );
      const { outputs: updated } = yield* stacks.apply(configured);

      const { Subnets } = yield* ec2.describeSubnets({
        SubnetIds: [current.subnetId],
      });

      assert.equal(updated.subnetId, current.subnetId);
      assert.isTrue(Subnets?.[0]?.MapPublicIpOnLaunch);

      yield* stacks.destroy(empty);

      const { InternetGateways } = yield* ec2.describeInternetGateways({
        Filters: [{ Name: "internet-gateway-id", Values: [current.gatewayId] }],
      });

      assert.isEmpty(InternetGateways ?? []);
    }).pipe(Effect.scoped, Effect.provide(integrationLayer)),
  180_000,
);
