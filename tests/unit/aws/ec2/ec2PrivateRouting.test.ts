import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { awsClientConfigLayerFromProvider } from "@nomoss/aws-credentials";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  AwsCredentials,
  AwsRegion,
  awsCredentialProviderLayer,
} from "@nomoss/aws-sdk-core/config";
import { AwsRegionName } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Effect,
  Layer,
  Match,
  Option,
  Ref,
  Schema,
  Struct,
} from "effect";
import { SecureRandom } from "effect/crypto";
import { HttpClient, HttpClientResponse } from "effect/http";
import { KeyValueStore } from "effect/persistence";
import { AWSEIP } from "../../../../providers/aws/generated/resources/ec2/eip.js";
import { AWSInternetGateway } from "../../../../providers/aws/generated/resources/ec2/internetgateway.js";
import { AWSNatGateway } from "../../../../providers/aws/generated/resources/ec2/natgateway.js";
import { AWSRoute } from "../../../../providers/aws/generated/resources/ec2/route.js";
import { AWSRouteTable } from "../../../../providers/aws/generated/resources/ec2/routetable.js";
import { AWSSubnetRouteTableAssociation } from "../../../../providers/aws/generated/resources/ec2/subnetroutetableassociation.js";
import { AWSVPCGatewayAttachment } from "../../../../providers/aws/generated/resources/ec2/vpcgatewayattachment.js";
import { awsNativeStackLayer } from "../../../../providers/aws/runtime.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../../../src/core/state/stateSecretService.js";

const vpcId = "vpc-routing";
const publicSubnetId = "subnet-public";
const allocationId = "eipalloc-private-routing";
const publicIp = "203.0.113.24";
const natId = "nat-private-routing";
const gatewayId = "igw-private-routing";

interface Table {
  readonly id: string;
  association?: { readonly id: string; readonly subnet: string };
  target?: {
    readonly member: "gatewayId" | "natGatewayId";
    readonly id: string;
  };
}

const item = (xml: string) => `<item>${xml}</item>`;
const xmlSet = (name: string, items: ReadonlyArray<string>) =>
  `<${name}>${items.map(item).join("")}</${name}>`;

const tableXml = ({ id, association, target }: Table) => {
  const local =
    "<destinationCidrBlock>10.81.0.0/16</destinationCidrBlock><gatewayId>local</gatewayId><origin>CreateRouteTable</origin><state>active</state>";
  const routes = Option.match(Option.fromUndefinedOr(target), {
    onNone: () => [local],
    onSome: ({ member, id }) => [
      local,
      `<destinationCidrBlock>0.0.0.0/0</destinationCidrBlock><${member}>${id}</${member}><origin>CreateRoute</origin><state>active</state>`,
    ],
  });
  const associations = Option.toArray(
    Option.map(
      Option.fromUndefinedOr(association),
      ({ id, subnet }) =>
        `<routeTableAssociationId>${id}</routeTableAssociationId><subnetId>${subnet}</subnetId><associationState><state>associated</state></associationState>`,
    ),
  );

  return `<routeTableId>${id}</routeTableId><vpcId>${vpcId}</vpcId>${xmlSet("routeSet", routes)}${xmlSet("associationSet", associations)}`;
};

interface Fixture {
  readonly tables: ReadonlyArray<Table>;
  readonly allocations: ReadonlyArray<{
    readonly id: string;
    readonly ip: string;
    readonly key: string;
    readonly value: string;
  }>;
  readonly hideAllocation: boolean;
  readonly hasGateway: boolean;
  readonly attached: boolean;
  readonly nat: "absent" | "pending" | "available" | "deleting" | "deleted";
}

/**
 * The fixture Layer keeps the allocation after EC2 loses its response.
 * It also rejects release while a NAT gateway holds the address, so
 * teardown must wait until EC2 finishes deleting the gateway.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateNatGateway, DeleteNatGateway, and ReleaseAddress)
 */
const fixture = Layer.effect(
  HttpClient.HttpClient,
  Effect.gen(function* () {
    const state = yield* Ref.make<Fixture>({
      tables: [],
      allocations: [],
      hideAllocation: true,
      hasGateway: false,
      attached: false,
      nat: "absent",
    });

    const allocation = (id: string, ip: string) =>
      `<allocationId>${id}</allocationId><publicIp>${ip}</publicIp>`;
    const natXml = (state: Fixture["nat"]) =>
      `<natGatewayId>${natId}</natGatewayId><state>${state}</state><natGatewayAddressSet><item><allocationId>${allocationId}</allocationId><networkInterfaceId>eni-routing</networkInterfaceId><isPrimary>true</isPrimary></item></natGatewayAddressSet>`;
    const internetGatewayXml = (attached: boolean) => {
      const attachments = Option.toArray(
        Option.liftPredicate(attached, Boolean).pipe(
          Option.map(() => `<vpcId>${vpcId}</vpcId><state>available</state>`),
        ),
      );

      return `<internetGatewayId>${gatewayId}</internetGatewayId>${xmlSet("attachmentSet", attachments)}`;
    };

    return HttpClient.make((request) =>
      Ref.modify(state, (current) => {
        const { tables, allocations, attached, nat } = current;
        const body = Match.value(request.body).pipe(
          Match.tag("Uint8Array", ({ body }) => new TextDecoder().decode(body)),
          Match.orElse(() => ""),
        );
        const form = new URLSearchParams(body);
        const action = form.get("Action") ?? "";
        const tableId = form.get("RouteTableId");
        const table = Arr.findFirst(tables, ({ id }) => id === tableId);
        const reply = (xml = "", change: Partial<Fixture> = {}) =>
          [
            new Response(`<${action}Response>${xml}</${action}Response>`),
            { ...current, ...change },
          ] as const;
        const reject = (
          code: string,
          status = 400,
          change: Partial<Fixture> = {},
        ) =>
          [
            new Response(
              `<Response><Errors><Error><Code>${code}</Code><Message>${code}</Message></Error></Errors></Response>`,
              { status },
            ),
            { ...current, ...change },
          ] as const;
        const updateTable = (next: Table) =>
          Arr.map(tables, (table) =>
            Match.value(table.id === next.id).pipe(
              Match.when(true, () => next),
              Match.orElse(() => table),
            ),
          );

        return Match.value(action).pipe(
          Match.when("GetCallerIdentity", () =>
            reply(
              "<GetCallerIdentityResult><Arn>arn:aws:iam::123456789012:user/routing-fixture</Arn><Account>123456789012</Account><UserId>AIDAROUTING</UserId></GetCallerIdentityResult>",
            ),
          ),
          Match.when("AllocateAddress", () => {
            const id = Match.value(allocations.length).pipe(
              Match.when(0, () => allocationId),
              Match.orElse((count) => `${allocationId}-${count}`),
            );
            const ip = `203.0.113.${24 + allocations.length}`;
            const change = {
              allocations: Arr.append(allocations, {
                id,
                ip,
                key: form.get("TagSpecification.1.Tag.1.Key") ?? "",
                value: form.get("TagSpecification.1.Tag.1.Value") ?? "",
              }),
            };

            return Match.value(allocations.length).pipe(
              Match.when(0, () => reject("InternalError", 500, change)),
              Match.orElse(() => reply(allocation(id, ip), change)),
            );
          }),
          Match.when("DescribeAddresses", () => {
            const filter = form.get("Filter.1.Name") ?? "";
            const value = form.get("Filter.1.Value.1");
            const tagLookup = filter.startsWith("tag:");
            const hidden = tagLookup && current.hideAllocation;
            const addresses = Arr.filter(
              allocations,
              ({ id, key, value: tag }) =>
                !hidden &&
                (filter === "" ||
                  (filter === "allocation-id" && value === id) ||
                  (filter === `tag:${key}` && value === tag)),
            ).map(({ id, ip, key, value }) => {
              const association = Option.liftPredicate(
                nat,
                (state) =>
                  id === allocationId &&
                  (state === "available" || state === "pending"),
              ).pipe(
                Option.map(() => "<associationId>eipassoc-nat</associationId>"),
                Option.getOrElse(() => ""),
              );

              return (
                allocation(id, ip) +
                association +
                xmlSet("tagSet", [`<key>${key}</key><value>${value}</value>`])
              );
            });

            return reply(xmlSet("addressesSet", addresses), {
              hideAllocation: current.hideAllocation && !tagLookup,
            });
          }),
          Match.when("ReleaseAddress", () =>
            Match.value(nat).pipe(
              Match.when(Match.is("absent", "deleted"), () =>
                reply("", {
                  allocations: Arr.filter(
                    allocations,
                    ({ id }) => id !== form.get("AllocationId"),
                  ),
                }),
              ),
              Match.orElse(() => reject("InvalidIPAddress.InUse")),
            ),
          ),
          Match.when("CreateInternetGateway", () =>
            reply(
              `<internetGateway>${internetGatewayXml(attached)}</internetGateway>`,
              { hasGateway: true },
            ),
          ),
          Match.when("DescribeInternetGateways", () =>
            reply(
              xmlSet(
                "internetGatewaySet",
                Option.toArray(
                  Option.liftPredicate(current.hasGateway, Boolean).pipe(
                    Option.map(() => internetGatewayXml(attached)),
                  ),
                ),
              ),
            ),
          ),
          Match.when("AttachInternetGateway", () =>
            reply("", { attached: true }),
          ),
          Match.when("DetachInternetGateway", () =>
            reply("", { attached: false }),
          ),
          Match.when("DeleteInternetGateway", () =>
            reply("", { hasGateway: false }),
          ),
          Match.when("CreateRouteTable", () => {
            const table = { id: `rtb-${tables.length + 1}` };

            return reply(`<routeTable>${tableXml(table)}</routeTable>`, {
              tables: Arr.append(tables, table),
            });
          }),
          Match.when("DescribeRouteTables", () => {
            const selected = form.get("RouteTableId.1");
            const association = form.get("Filter.1.Value.1");
            const matches = Arr.filter(
              tables,
              (table) =>
                (selected === null || selected === table.id) &&
                (association === null || association === table.association?.id),
            );

            return reply(xmlSet("routeTableSet", matches.map(tableXml)));
          }),
          Match.when("AssociateRouteTable", () =>
            Option.match(table, {
              onNone: () => reject("InvalidRouteTableID.NotFound"),
              onSome: (table) => {
                const id = `rtbassoc-${table.id}`;

                return reply(`<associationId>${id}</associationId>`, {
                  tables: updateTable({
                    ...table,
                    association: { id, subnet: form.get("SubnetId") ?? "" },
                  }),
                });
              },
            }),
          ),
          Match.when("DisassociateRouteTable", () =>
            reply("", {
              tables: Arr.map(tables, (table) =>
                Match.value(
                  table.association?.id === form.get("AssociationId"),
                ).pipe(
                  Match.when(true, () => Struct.omit(table, ["association"])),
                  Match.orElse(() => table),
                ),
              ),
            }),
          ),
          Match.when("CreateRoute", () =>
            Option.match(table, {
              onNone: () => reject("InvalidRouteTableID.NotFound"),
              onSome: (table) => {
                const target = Option.match(
                  Option.fromNullOr(form.get("NatGatewayId")),
                  {
                    onNone: (): NonNullable<Table["target"]> => ({
                      member: "gatewayId",
                      id: form.get("GatewayId") ?? "",
                    }),
                    onSome: (id): NonNullable<Table["target"]> => ({
                      member: "natGatewayId",
                      id,
                    }),
                  },
                );

                return Match.value(target.member).pipe(
                  Match.when(
                    (member) => member === "gatewayId" && !attached,
                    () => reject("Gateway.NotAttached"),
                  ),
                  Match.when(
                    (member) =>
                      member === "natGatewayId" && nat !== "available",
                    () => reject("NatGatewayNotFound"),
                  ),
                  Match.orElse(() =>
                    reply("<return>true</return>", {
                      tables: updateTable({ ...table, target }),
                    }),
                  ),
                );
              },
            }),
          ),
          Match.when("DeleteRoute", () =>
            Option.match(table, {
              onNone: () => reject("InvalidRouteTableID.NotFound"),
              onSome: (table) =>
                reply("", {
                  tables: updateTable(Struct.omit(table, ["target"])),
                }),
            }),
          ),
          Match.when("DeleteRouteTable", () =>
            reply("", {
              tables: Arr.filter(tables, ({ id }) => id !== tableId),
            }),
          ),
          Match.when("CreateNatGateway", () => {
            const publicTable = Arr.findFirst(
              tables,
              ({ association }) => association?.subnet === publicSubnetId,
            );

            return Match.value(nat).pipe(
              Match.when(
                () =>
                  !Option.exists(
                    publicTable,
                    ({ target }) => target?.id === gatewayId,
                  ),
                () => reject("Gateway.NotAttached"),
              ),
              Match.when(
                () =>
                  !Arr.some(
                    allocations,
                    ({ id }) => id === form.get("AllocationId"),
                  ),
                () => reject("InvalidAllocationID.NotFound"),
              ),
              Match.when("available", () =>
                reject("Resource.AlreadyAssociated"),
              ),
              Match.orElse(() =>
                reply(`<natGateway>${natXml("pending")}</natGateway>`, {
                  nat: "pending",
                }),
              ),
            );
          }),
          Match.when("DescribeNatGateways", () => {
            const items = Option.toArray(
              Option.liftPredicate(nat, (state) => state !== "absent").pipe(
                Option.map(natXml),
              ),
            );
            const next = Match.value(nat).pipe(
              Match.when("pending", () => "available" as const),
              Match.when("deleting", () => "deleted" as const),
              Match.orElse((state) => state),
            );

            return reply(xmlSet("natGatewaySet", items), { nat: next });
          }),
          Match.when("DeleteNatGateway", () =>
            reply(`<natGatewayId>${natId}</natGatewayId>`, { nat: "deleting" }),
          ),
          Match.orElse(() => reject("UnsupportedOperation")),
        );
      }).pipe(
        Effect.map((response) => HttpClientResponse.fromWeb(request, response)),
      ),
    );
  }),
);
const network = Effect.fn("PrivateRouting.network")(function* (
  privateIp = "10.81.1.10",
) {
  const stacks = yield* ResourceStackOperations;
  const gateway = yield* AWSInternetGateway({
    logicalId: "Gateway",
    props: {},
  });
  const attachment = yield* AWSVPCGatewayAttachment({
    logicalId: "AttachGateway",
    props: { VpcId: vpcId, InternetGatewayId: gateway },
  });

  const publicTable = yield* AWSRouteTable({
    logicalId: "PublicTable",
    props: { VpcId: vpcId },
  });
  const publicAssociation = yield* AWSSubnetRouteTableAssociation({
    logicalId: "PublicAssociation",
    props: { SubnetId: publicSubnetId, RouteTableId: publicTable },
  });
  const publicRoute = yield* AWSRoute({
    logicalId: "PublicRoute",
    props: {
      RouteTableId: publicTable,
      DestinationCidrBlock: "0.0.0.0/0",
      GatewayId: gateway,
    },
  });
  yield* stacks.requireBefore(
    attachment.key,
    publicRoute.key,
    "The public route needs an attached gateway",
  );

  const address = yield* AWSEIP({
    logicalId: "ElasticIp",
    props: { Domain: "vpc" },
  });
  const nat = yield* AWSNatGateway({
    logicalId: "NatGateway",
    props: {
      SubnetId: publicSubnetId,
      AllocationId: address,
      PrivateIpAddress: privateIp,
    },
  });
  yield* stacks.requireBefore(
    publicAssociation.key,
    nat.key,
    "The NAT subnet must use the public table",
  );
  yield* stacks.requireBefore(
    publicRoute.key,
    nat.key,
    "The NAT subnet needs a route to the internet gateway",
  );

  const privateTable = yield* AWSRouteTable({
    logicalId: "PrivateTable",
    props: { VpcId: vpcId },
  });
  yield* AWSSubnetRouteTableAssociation({
    logicalId: "PrivateAssociation",
    props: { SubnetId: "subnet-private", RouteTableId: privateTable },
  });
  yield* AWSRoute({
    logicalId: "PrivateRoute",
    props: {
      RouteTableId: privateTable,
      DestinationCidrBlock: "0.0.0.0/0",
      NatGatewayId: nat,
    },
  });

  const isolatedTable = yield* AWSRouteTable({
    logicalId: "IsolatedTable",
    props: { VpcId: vpcId },
  });
  yield* AWSSubnetRouteTableAssociation({
    logicalId: "IsolatedAssociation",
    props: { SubnetId: "subnet-isolated", RouteTableId: isolatedTable },
  });

  return () => ({
    allocationId: address.AllocationId,
    publicIp: address.PublicIp,
    natId: nat.NatGatewayId,
    eniId: nat.EniId,
    privateTable: privateTable.RouteTableId,
    isolatedTable: isolatedTable.RouteTableId,
  });
});

const runtime = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(awsNativeStackLayer),
  Layer.provide([
    fixture,
    awsClientConfigLayerFromProvider.pipe(
      Layer.provide([
        awsCredentialProviderLayer(() =>
          Effect.succeed(
            Schema.decodeSync(AwsCredentials)({
              accessKeyId: "AKIDROUTING",
              secretAccessKey: "routing-fixture-secret",
            }),
          ),
        ),
        Layer.succeed(AwsRegion, Option.some(AwsRegionName.make("us-east-1"))),
      ]),
    ),
    KeyValueStore.layerMemory,
    StateSecretServiceDefaultLayer,
  ]),
  Layer.provideMerge([NodeServices.layer, SecureRandom.layerWebCrypto]),
);

/**
 * This workflow checks that an interrupted apply can recover a single
 * allocated address and make it usable for private subnet egress. The
 * isolated subnet must keep its own table with only its local route.
 */
it.live(
  "A resumed apply gives the private subnet a NAT route and keeps the isolated subnet local",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const ec2 = yield* makeEC2Client;
      const name = "private-routing";
      const initial = yield* stacks.Stack(name, network());

      const lostReply = yield* stacks.apply(initial).pipe(Effect.flip);
      assert.nestedPropertyVal(lostReply, "cause.code", "InternalError");
      const unknown = yield* stacks.apply(initial).pipe(Effect.flip);
      assert.nestedPropertyVal(
        unknown,
        "cause._tag",
        "ElasticIpAllocationUnconfirmed",
      );

      const blockedTeardown = yield* stacks.destroy(initial).pipe(Effect.flip);
      assert.include(blockedTeardown, {
        _tag: "ResourceOperationInProgress",
        logicalId: "ElasticIp",
      });

      const { outputs } = yield* stacks.apply(initial);
      assert.include(outputs, {
        allocationId,
        publicIp,
        natId,
        eniId: "eni-routing",
      });

      const { RouteTables } = yield* ec2.describeRouteTables({});
      const { Addresses: allocated } = yield* ec2.describeAddresses({});
      assert.deepEqual(
        allocated?.map(({ AllocationId }) => AllocationId),
        [allocationId],
      );
      const privateTable = RouteTables?.find(
        ({ RouteTableId }) => RouteTableId === outputs.privateTable,
      );
      const isolatedTable = RouteTables?.find(
        ({ RouteTableId }) => RouteTableId === outputs.isolatedTable,
      );
      assert.deepEqual(
        privateTable?.Associations?.map(({ SubnetId }) => SubnetId),
        ["subnet-private"],
      );
      assert.deepEqual(
        isolatedTable?.Associations?.map(({ SubnetId }) => SubnetId),
        ["subnet-isolated"],
      );
      const privateDefaultRoute = {
        DestinationCidrBlock: "0.0.0.0/0",
        NatGatewayId: natId,
        Origin: "CreateRoute",
        State: "active",
      } as const;
      assert.deepEqual(
        privateTable?.Routes?.find(
          ({ DestinationCidrBlock }) =>
            DestinationCidrBlock === privateDefaultRoute.DestinationCidrBlock,
        ),
        privateDefaultRoute,
      );
      assert.deepEqual(isolatedTable?.Routes, [
        {
          DestinationCidrBlock: "10.81.0.0/16",
          GatewayId: "local",
          Origin: "CreateRouteTable",
          State: "active",
        },
      ]);

      const revision = yield* stacks.Stack(name, network("10.81.1.20"));
      const reuse = yield* stacks.apply(revision).pipe(Effect.flip);
      assert.nestedPropertyVal(
        reuse,
        "cause._tag",
        "NatGatewayAllocationInUse",
      );

      const { RouteTables: unchanged } = yield* ec2.describeRouteTables({
        RouteTableIds: [outputs.privateTable],
      });
      assert.deepEqual(
        unchanged?.[0]?.Routes?.find(
          ({ DestinationCidrBlock }) =>
            DestinationCidrBlock === privateDefaultRoute.DestinationCidrBlock,
        ),
        privateDefaultRoute,
      );

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => ({})),
      );
      yield* stacks.destroy(empty);
      const { Addresses } = yield* ec2.describeAddresses({});
      const { NatGateways } = yield* ec2.describeNatGateways({});
      assert.isEmpty(Addresses ?? []);
      assert.strictEqual(NatGateways?.[0]?.State, "deleted");
    }).pipe(Effect.provide(runtime)),
  20_000,
);
