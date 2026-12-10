import { Array as Arr, Effect, Match, Option, Ref, Struct } from "effect";

type Vpc = {
  readonly id: string;
  readonly cidr: string;
  readonly active: boolean;
};

type Subnet = Vpc & { readonly vpcId: string };
type RouteTable = Pick<Subnet, "id" | "vpcId" | "active">;

type LambdaInterface = {
  readonly id: string;
  readonly subnetId: string;
  readonly groupId: string;
};

type Network = {
  readonly vpcs: ReadonlyArray<Vpc>;
  readonly subnets: ReadonlyArray<Subnet>;
  readonly routeTables: ReadonlyArray<RouteTable>;
  readonly lambdaInterface?: LambdaInterface;
  readonly subnetConflict?: { readonly vpcId: string; readonly cidr: string };
};

const version = "2016-11-15";
const xml = (body: string, status = 200) =>
  new Response(body, { status, headers: { "content-type": "text/xml" } });

const response = (action: string, body: string) =>
  xml(
    `<${action}Response xmlns="http://ec2.amazonaws.com/doc/${version}">${body}</${action}Response>`,
  );

const rejection = (code: string, message: string) =>
  xml(
    `<Response><Errors><Error><Code>${code}</Code><Message>${message}</Message></Error></Errors></Response>`,
    400,
  );

const xmlText = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

const vpcXml = ({ id, cidr }: Vpc) =>
  `<vpcId>${id}</vpcId><cidrBlock>${xmlText(cidr)}</cidrBlock><state>available</state><instanceTenancy>default</instanceTenancy>`;

const subnetXml = ({ id, vpcId, cidr }: Subnet) =>
  `<subnetId>${id}</subnetId><vpcId>${vpcId}</vpcId><cidrBlock>${xmlText(cidr)}</cidrBlock><state>available</state>`;

const routeTableXml = ({ id, vpcId }: RouteTable) =>
  `<routeTableId>${id}</routeTableId><vpcId>${vpcId}</vpcId>`;

const lambdaInterfaceXml = ({ id, subnetId, groupId }: LambdaInterface) =>
  `<item><networkInterfaceId>${id}</networkInterfaceId><subnetId>${subnetId}</subnetId><interfaceType>lambda</interfaceType><status>in-use</status><groupSet><item><groupId>${groupId}</groupId></item></groupSet></item>`;

const ec2Id = (kind: "vpc" | "subnet" | "rtb", index: number) =>
  `${kind}-${(index + 1).toString(16).padStart(17, "0")}`;

const matchesFields = (
  form: URLSearchParams,
  ...names: ReadonlyArray<string>
) =>
  form.size === names.length + 2 &&
  names.every((name) => {
    const values = form.getAll(name);

    return values.length === 1 && values[0] !== "";
  });

const matchesDefaultFilter = (
  form: URLSearchParams,
  name: string,
  value: string,
) =>
  matchesFields(
    form,
    "Filter.1.Name",
    "Filter.1.Value.1",
    "Filter.2.Name",
    "Filter.2.Value.1",
  ) &&
  form.get("Filter.1.Name") === "vpc-id" &&
  form.get("Filter.2.Name") === name &&
  form.get("Filter.2.Value.1") === value;

/**
 * A failed replacement must leave the predecessor available for subsequent
 * requests. Retaining its assigned ID after deletion lets Describe distinguish
 * a removed resource from an ID that never came from this fixture.
 *
 * @see ../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateSubnet, DeleteVpc, DescribeSubnets, and DescribeVpcs)
 * @see ../../refs/smithy/docs/source-2.0/aws/protocols/aws-ec2-query-protocol.rst (Operation requests and responses)
 */
const respond = (
  form: URLSearchParams,
  network: Network,
): readonly [Response | undefined, Network] => {
  const query = {
    action: form.get("Action"),
    valid:
      form.getAll("Action").length === 1 &&
      form.getAll("Version").length === 1 &&
      form.get("Version") === version,
  };

  const cidr = Option.fromNullOr(form.get("CidrBlock"));
  const findVpc = (field: string) =>
    Arr.findFirst(network.vpcs, ({ id }) => id === form.get(field));
  const findSubnet = (field: string) =>
    Arr.findFirst(network.subnets, ({ id }) => id === form.get(field));
  const findRouteTable = (field: string) =>
    Arr.findFirst(network.routeTables, ({ id }) => id === form.get(field));
  const unexpected = [undefined, network] as const;

  return Match.value(query).pipe(
    Match.when(
      { valid: true, action: "DescribeNetworkInterfaces" },
      ({ action }) => {
        const eni = Option.fromUndefinedOr(network.lambdaInterface).pipe(
          Option.filter(
            ({ id, subnetId }) =>
              (form.get("Filter.1.Name") === "network-interface-id" &&
                form.get("Filter.1.Value.1") === id) ||
              (form.get("Filter.1.Name") === "interface-type" &&
                form.get("Filter.1.Value.1") === "lambda" &&
                form.get("Filter.2.Name") === "subnet-id" &&
                form.get("Filter.2.Value.1") === subnetId),
          ),
          Option.map(lambdaInterfaceXml),
          Option.getOrElse(() => ""),
        );

        return [
          response(action, `<networkInterfaceSet>${eni}</networkInterfaceSet>`),
          network,
        ] as const;
      },
    ),
    Match.when({ valid: true, action: "CreateRouteTable" }, ({ action }) =>
      Option.fromNullOr(form.get("VpcId")).pipe(
        Option.filter(() => matchesFields(form, "VpcId", "ClientToken")),
        Option.match({
          onNone: () => unexpected,
          onSome: (vpcId) => {
            const table = {
              id: ec2Id("rtb", network.routeTables.length),
              vpcId,
              active: true,
            };

            return [
              response(
                action,
                `<routeTable>${routeTableXml(table)}</routeTable>`,
              ),
              Struct.evolve(network, {
                routeTables: (tables) => Arr.append(tables, table),
              }),
            ] as const;
          },
        }),
      ),
    ),
    Match.when({ valid: true, action: "DescribeRouteTables" }, ({ action }) =>
      findRouteTable("RouteTableId.1").pipe(
        Option.filter(() => matchesFields(form, "RouteTableId.1")),
        Option.match({
          onNone: () => unexpected,
          onSome: (table) =>
            [
              Match.value(table.active).pipe(
                Match.when(true, () =>
                  response(
                    action,
                    `<routeTableSet><item>${routeTableXml(table)}</item></routeTableSet>`,
                  ),
                ),
                Match.orElse(() =>
                  rejection(
                    "InvalidRouteTableID.NotFound",
                    "The route table was removed.",
                  ),
                ),
              ),
              network,
            ] as const,
        }),
      ),
    ),
    Match.when({ valid: true, action: "DeleteRouteTable" }, ({ action }) =>
      findRouteTable("RouteTableId").pipe(
        Option.filter(
          ({ active }) => active && matchesFields(form, "RouteTableId"),
        ),
        Option.match({
          onNone: () => unexpected,
          onSome: (table) =>
            [
              response(action, "<return>true</return>"),
              Struct.evolve(network, {
                routeTables: Arr.map((current) =>
                  Match.value(current.id === table.id).pipe(
                    Match.when(true, () =>
                      Struct.assign(current, { active: false }),
                    ),
                    Match.orElse(() => current),
                  ),
                ),
              }),
            ] as const,
        }),
      ),
    ),
    Match.when({ valid: true, action: "CreateVpc" }, ({ action }) =>
      cidr.pipe(
        Option.filter(
          () =>
            matchesFields(form, "CidrBlock", "InstanceTenancy") &&
            form.get("InstanceTenancy") === "default",
        ),
        Option.match({
          onNone: () => unexpected,
          onSome: (cidr) => {
            const vpc = {
              id: ec2Id("vpc", network.vpcs.length),
              cidr,
              active: true,
            };

            return [
              response(action, `<vpc>${vpcXml(vpc)}</vpc>`),
              { ...network, vpcs: Arr.append(network.vpcs, vpc) },
            ] as const;
          },
        }),
      ),
    ),
    Match.when({ valid: true, action: "CreateSubnet" }, ({ action }) =>
      Option.all({
        cidr,
        vpc: findVpc("VpcId").pipe(Option.filter(({ active }) => active)),
      }).pipe(
        Option.filter(() => matchesFields(form, "VpcId", "CidrBlock")),
        Option.match({
          onNone: () => unexpected,
          onSome: ({ cidr, vpc }) =>
            Match.value(
              network.subnetConflict?.vpcId === vpc.id &&
                network.subnetConflict.cidr === cidr,
            ).pipe(
              Match.when(
                true,
                () =>
                  [
                    rejection(
                      "InvalidSubnet.Conflict",
                      "The CIDR conflicts with a subnet in this VPC.",
                    ),
                    network,
                  ] as const,
              ),
              Match.orElse(() => {
                const subnet = {
                  id: ec2Id("subnet", network.subnets.length),
                  vpcId: vpc.id,
                  cidr,
                  active: true,
                };

                return [
                  response(action, `<subnet>${subnetXml(subnet)}</subnet>`),
                  { ...network, subnets: Arr.append(network.subnets, subnet) },
                ] as const;
              }),
            ),
        }),
      ),
    ),
    Match.when({ valid: true, action: "DescribeVpcs" }, ({ action }) =>
      findVpc("VpcId.1").pipe(
        Option.filter(() => matchesFields(form, "VpcId.1")),
        Option.match({
          onNone: () => unexpected,
          onSome: (vpc) =>
            [
              Match.value(vpc.active).pipe(
                Match.when(true, () =>
                  response(
                    action,
                    `<vpcSet><item>${vpcXml(vpc)}</item></vpcSet>`,
                  ),
                ),
                Match.orElse(() =>
                  rejection("InvalidVpcID.NotFound", "The VPC was removed."),
                ),
              ),
              network,
            ] as const,
        }),
      ),
    ),
    Match.when({ valid: true, action: "DescribeSubnets" }, ({ action }) =>
      findSubnet("SubnetId.1").pipe(
        Option.filter(() => matchesFields(form, "SubnetId.1")),
        Option.match({
          onNone: () => unexpected,
          onSome: (subnet) =>
            [
              Match.value(subnet.active).pipe(
                Match.when(true, () =>
                  response(
                    action,
                    `<subnetSet><item>${subnetXml(subnet)}</item></subnetSet>`,
                  ),
                ),
                Match.orElse(() =>
                  rejection(
                    "InvalidSubnetID.NotFound",
                    "The subnet was removed.",
                  ),
                ),
              ),
              network,
            ] as const,
        }),
      ),
    ),
    Match.when({ valid: true, action: "DeleteSubnet" }, ({ action }) =>
      findSubnet("SubnetId").pipe(
        Option.filter(
          ({ active }) => active && matchesFields(form, "SubnetId"),
        ),
        Option.match({
          onNone: () => unexpected,
          onSome: ({ id }) =>
            Match.value(network.lambdaInterface?.subnetId === id).pipe(
              Match.when(
                true,
                () =>
                  [
                    rejection(
                      "DependencyViolation",
                      "A Lambda interface still uses the subnet.",
                    ),
                    network,
                  ] as const,
              ),
              Match.orElse(
                () =>
                  [
                    response(action, "<return>true</return>"),
                    {
                      ...network,
                      subnets: network.subnets.map((subnet) =>
                        Match.value(subnet.id === id).pipe(
                          Match.when(true, () => ({
                            ...subnet,
                            active: false,
                          })),
                          Match.orElse(() => subnet),
                        ),
                      ),
                    },
                  ] as const,
              ),
            ),
        }),
      ),
    ),
    Match.when({ valid: true, action: "DeleteVpc" }, ({ action }) =>
      findVpc("VpcId").pipe(
        Option.filter(({ active }) => active && matchesFields(form, "VpcId")),
        Option.match({
          onNone: () => unexpected,
          onSome: ({ id }) =>
            Match.value(
              network.subnets.some(
                ({ active, vpcId }) => active && vpcId === id,
              ),
            ).pipe(
              Match.when(
                true,
                () =>
                  [
                    rejection(
                      "DependencyViolation",
                      "The VPC still contains a subnet.",
                    ),
                    network,
                  ] as const,
              ),
              Match.orElse(
                () =>
                  [
                    response(action, "<return>true</return>"),
                    {
                      ...network,
                      vpcs: network.vpcs.map((vpc) =>
                        Match.value(vpc.id === id).pipe(
                          Match.when(true, () => ({ ...vpc, active: false })),
                          Match.orElse(() => vpc),
                        ),
                      ),
                    },
                  ] as const,
              ),
            ),
        }),
      ),
    ),
    Match.when({ valid: true, action: "DescribeNetworkAcls" }, ({ action }) => {
      const association = findSubnet("Filter.1.Value.1").pipe(
        Option.filter(
          ({ active }) =>
            active &&
            form.get("Filter.1.Name") === "association.subnet-id" &&
            matchesFields(form, "Filter.1.Name", "Filter.1.Value.1"),
        ),
        Option.map(({ id, vpcId }) => {
          const aclId = vpcId.replace("vpc-", "acl-");
          const associationId = id.replace("subnet-", "aclassoc-");

          return `<networkAclId>${aclId}</networkAclId><vpcId>${vpcId}</vpcId><default>true</default><associationSet><item><networkAclAssociationId>${associationId}</networkAclAssociationId><networkAclId>${aclId}</networkAclId><subnetId>${id}</subnetId></item></associationSet>`;
        }),
      );

      return association.pipe(
        Option.orElse(() =>
          findVpc("Filter.1.Value.1").pipe(
            Option.filter(
              ({ active }) =>
                active && matchesDefaultFilter(form, "default", "true"),
            ),
            Option.map(
              ({ id }) =>
                `<networkAclId>${id.replace("vpc-", "acl-")}</networkAclId><vpcId>${id}</vpcId><default>true</default>`,
            ),
          ),
        ),
        Option.match({
          onNone: () => unexpected,
          onSome: (body) =>
            [
              response(
                action,
                `<networkAclSet><item>${body}</item></networkAclSet>`,
              ),
              network,
            ] as const,
        }),
      );
    }),
    Match.when(
      { valid: true, action: "DescribeSecurityGroups" },
      ({ action }) =>
        findVpc("Filter.1.Value.1").pipe(
          Option.filter(
            ({ active }) =>
              active && matchesDefaultFilter(form, "group-name", "default"),
          ),
          Option.match({
            onNone: () => unexpected,
            onSome: ({ id }) =>
              [
                response(
                  action,
                  `<securityGroupInfo><item><groupId>${id.replace("vpc-", "sg-")}</groupId><groupName>default</groupName><vpcId>${id}</vpcId></item></securityGroupInfo>`,
                ),
                network,
              ] as const,
          }),
        ),
    ),
    Match.orElse(() => unexpected),
  );
};

/**
 * An EC2 workflow can submit a rejected subnet CIDR and retry against the
 * original network. Ref.modify keeps each response and its state change
 * together when the stack issues concurrent requests.
 *
 * @see ../../refs/effect/packages/effect/src/Ref.ts (modify)
 */
export const makeAwsEc2ResponseFixture = Effect.gen(function* () {
  const network = yield* Ref.make<Network>({
    vpcs: [],
    subnets: [],
    routeTables: [],
  });

  const rejectSubnetCidr = (vpcId: string, cidr: string) =>
    Ref.update(network, Struct.assign({ subnetConflict: { vpcId, cidr } }));

  const setLambdaInterface = (lambdaInterface: LambdaInterface | undefined) =>
    Ref.update(network, Struct.assign({ lambdaInterface }));

  const request = (form: URLSearchParams) =>
    Ref.modify(network, (current) => respond(form, current));

  return { rejectSubnetCidr, setLambdaInterface, request };
});
