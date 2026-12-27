import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  CreateSubnetRequest,
  HostnameType,
  type ModifySubnetAttributeRequest,
  Subnet,
} from "@nomoss/aws-sdk/ec2/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Result,
  Schema,
  Stream,
  Struct,
} from "effect";
import { IpInterface, IpNetwork } from "effect/net";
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
import {
  AWSSubnetOutputsSchema,
  AWSSubnetRequestSchema,
} from "../../generated/resources/ec2/subnet.js";
import { ec2ResourceTags } from "./resourceTags.js";

/** The subnetIdentity schema keeps the EC2 ID for teardown after the declaration is gone. */
const subnetIdentity = Schema.Struct({
  SubnetId: Schema.NonEmptyString.pipe(Schema.brand("AwsSubnetId")),
});

/**
 * The observation schema retains provider attributes for confirmation. A
 * resumed create can start with just the saved outputs and read the
 * attributes again before deciding what still needs to change.
 *
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (withDecodingDefaultKey)
 */
const observation = Schema.Struct({
  SubnetId: subnetIdentity.fields.SubnetId,
  subnet: Schema.toType(Subnet).pipe(
    Schema.withDecodingDefaultKey(Effect.succeed({})),
  ),
  NetworkAclAssociationId:
    AWSSubnetOutputsSchema.fields.NetworkAclAssociationId,
});

const missingSubnet = Schema.is(
  Schema.TaggedStruct("AwsServiceError", {
    code: Schema.Literal("InvalidSubnetID.NotFound"),
  }),
);

/**
 * EC2 rejects an overlapping CIDR before it assigns a subnet ID. That
 * request can be replaced with a corrected CIDR after the rejection.
 */
const subnetCidrConflict = Schema.is(
  Schema.TaggedStruct("AwsServiceError", {
    operation: Schema.Literal("CreateSubnet"),
    code: Schema.Literal("InvalidSubnet.Conflict"),
  }),
);
const timeout = "2 minutes";

/** The activeIpv6 helper leaves released associations out of subnet outputs and update decisions. */
const activeIpv6 = (subnet: Subnet) =>
  Arr.filter(
    subnet.Ipv6CidrBlockAssociationSet ?? [],
    ({ Ipv6CidrBlockState }) =>
      Ipv6CidrBlockState?.State === "associated" ||
      Ipv6CidrBlockState?.State === "associating" ||
      Ipv6CidrBlockState?.State === "disassociating",
  );

/**
 * The normalizeIpv6 helper compares network addresses across representations.
 * EC2 canonicalizes the requested CIDR when it assigns a subnet's prefix.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-subnet.json (propertyTransform for Ipv6CidrBlock)
 * @see ../../../../refs/effect/packages/effect/src/net/IpNetwork.ts (fromInterface and format)
 */
const normalizeIpv6 = (cidr: string) =>
  IpInterface.ipv6FromString(cidr, { prefix: "required" }).pipe(
    Result.map((address) => IpNetwork.format(IpNetwork.fromInterface(address))),
  );

const matchesIpv6 = (observed: string | undefined, expected: string) =>
  Option.fromUndefinedOr(observed).pipe(
    Option.exists(
      (cidr) => Result.getOrUndefined(normalizeIpv6(cidr)) === expected,
    ),
  );

/** EC2 requires resource names for hostnames in IPv6-only subnets. */
const defaultHostname = (subnet: Subnet): HostnameType =>
  Match.value(subnet.Ipv6Native).pipe(
    Match.when(true, () => "resource-name" as const),
    Match.orElse(() => "ip-name" as const),
  );

/**
 * A subnet can use its VPC's ID when the stack applies both resources. If
 * EC2 rejects a conflicting CIDR before assigning a subnet ID, the stack
 * can accept a corrected range and retain the subnet it already owns.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-subnet.json (primaryIdentifier and createOnlyProperties)
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateSubnet)
 */
export class SubnetPolicy extends Context.Service<SubnetPolicy>()(
  "@nomoss/aws-provider/management/ec2/subnet/SubnetPolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const model = yield* ResourceModel;
      const stabilization = yield* ResourceStabilization;
      const tagPolicy = yield* ec2ResourceTags("subnet");

      /** The readSubnet helper treats EC2's missing ID reply as confirmed absence. */
      const readSubnet = ({ SubnetId }: typeof subnetIdentity.Type) =>
        ec2.describeSubnets({ SubnetIds: [SubnetId] }).pipe(
          Effect.map(({ Subnets }) => Arr.head(Subnets ?? [])),
          Effect.flatMap((found) =>
            found.pipe(
              Option.map((subnet) =>
                Effect.succeed(subnet).pipe(
                  Effect.filterOrFail(
                    (subnet) => subnet.SubnetId === SubnetId,
                    (subnet) =>
                      new ResourceIdentityMismatch({
                        property: "SubnetId",
                        expected: SubnetId,
                        actual: subnet.SubnetId ?? null,
                      }),
                  ),
                ),
              ),
              Effect.transposeOption,
            ),
          ),
          Effect.catchIf(missingSubnet, () => Effect.succeedNone),
        );

      /**
       * EC2 can return a subnet's previous association when filtered by
       * subnet ID. Reconciliation must report the assignment on the VPC's
       * current ACLs after a stack moves the subnet to another ACL.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeNetworkAclsRequest.Filters and NetworkAclAssociation)
       * @see ../../../../refs/effect/packages/effect/src/Stream.ts (flatMap and runHead)
       */
      const readAclAssociation = Effect.fnUntraced(function* (subnet: Subnet) {
        const vpc = yield* Effect.fromNullishOr(subnet.VpcId);

        return yield* ec2
          .describeNetworkAclsPages({
            Filters: [{ Name: "vpc-id", Values: [vpc] }],
          })
          .pipe(
            Stream.flatMap(({ NetworkAcls }) =>
              Stream.fromIterable(NetworkAcls ?? []),
            ),
            Stream.flatMap(({ Associations }) =>
              Stream.fromIterable(Associations ?? []),
            ),
            Stream.filter(({ SubnetId }) => SubnetId === subnet.SubnetId),
            Stream.mapEffect(({ NetworkAclAssociationId }) =>
              Effect.fromNullishOr(NetworkAclAssociationId),
            ),
            Stream.runHead,
          );
      });

      /** The lookup helper preserves the ID even while EC2 prepares the subnet and its ACL association. */
      const lookup = (identity: typeof subnetIdentity.Type) =>
        readSubnet(identity).pipe(
          Effect.flatMap((found) =>
            Option.map(found, (subnet) =>
              readAclAssociation(subnet).pipe(
                Effect.when(Effect.succeed(subnet.State === "available")),
                Effect.flatMap((associated) =>
                  Schema.decodeUnknownEffect(observation)(
                    Record.filter(
                      {
                        SubnetId: subnet.SubnetId,
                        subnet,
                        NetworkAclAssociationId: Option.getOrUndefined(
                          Option.flatten(associated),
                        ),
                      },
                      Predicate.isNotUndefined,
                    ),
                  ),
                ),
              ),
            ).pipe(Effect.transposeOption),
          ),
        );

      const resourceLifecycle = yield* ResourceLifecycle;
      const lifecycle = resourceLifecycle.forResource(
        {
          identity: subnetIdentity,
          lookup,
          projectOutputs: ({ SubnetId, subnet, NetworkAclAssociationId }) =>
            Record.filter(
              {
                SubnetId,
                NetworkAclAssociationId,
                BlockPublicAccessStates: subnet.BlockPublicAccessStates,
                Ipv6CidrBlocks: Arr.getSomes(
                  Arr.map(
                    Arr.filter(
                      activeIpv6(subnet),
                      ({ Ipv6CidrBlockState }) =>
                        Ipv6CidrBlockState?.State === "associated",
                    ),
                    ({ Ipv6CidrBlock }) =>
                      Option.fromUndefinedOr(Ipv6CidrBlock),
                  ),
                ),
              },
              Predicate.isNotUndefined,
            ),
        },
        timeout,
      );
      const lookupForRemoval = (identity: typeof subnetIdentity.Type) =>
        readSubnet(identity).pipe(
          Effect.flatMap((subnet) =>
            Option.map(subnet, Schema.decodeUnknownEffect(subnetIdentity)).pipe(
              Effect.transposeOption,
            ),
          ),
        );
      const deletion = resourceLifecycle.forResource(
        { identity: subnetIdentity, lookup: lookupForRemoval },
        timeout,
      );

      const prepare = Effect.fn("Subnet.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model.decodeProps(node, AWSSubnetRequestSchema);
        const tags = yield* tagPolicy.prepare(props.Tags ?? []);

        const hostname = props.PrivateDnsNameOptionsOnLaunch?.HostnameType;
        const hostnameType = yield* Schema.decodeUnknownEffect(
          Schema.UndefinedOr(HostnameType),
        )(hostname);
        const ipv6Cidr = yield* Option.fromUndefinedOr(
          props.Ipv6CidrBlock,
        ).pipe(
          Option.map((cidr) => Effect.fromResult(normalizeIpv6(cidr))),
          Effect.transposeOption,
          Effect.map(Option.getOrUndefined),
        );

        return { props, tags, hostnameType, ipv6Cidr };
      });

      type Configuration = Effect.Success<ReturnType<typeof prepare>>;

      /**
       * The submit helper validates the creation contract separately from
       * attributes EC2 accepts only once it has assigned the subnet an ID.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateSubnetRequest and ModifySubnetAttributeRequest)
       */
      const submit = Effect.fn("Subnet.submit")(function* ({
        props,
        tags,
      }: Configuration) {
        const request = yield* Schema.decodeEffect(
          Schema.toType(CreateSubnetRequest),
        )(Struct.assign(props, tagPolicy.specifications(tags)));

        const { Subnet: subnet } = yield* ec2.createSubnet(request);

        return yield* Schema.decodeUnknownEffect(observation)({
          SubnetId: subnet?.SubnetId,
          subnet,
        });
      });

      /**
       * The configureIpv6 helper removes only the previously declared CIDR.
       * EC2 must release that association before assigning a replacement.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (AssociateSubnetCidrBlock and DisassociateSubnetCidrBlock)
       * @see ../../../../src/core/resource/resourceStabilization.ts (waitForPresence)
       */
      const configureIpv6 = Effect.fn("Subnet.configureIpv6")(function* (
        { SubnetId, subnet }: typeof observation.Type,
        cidr: string | undefined,
        prior: string | undefined,
      ) {
        const find = (actual: Subnet, block: string | undefined) =>
          Option.fromUndefinedOr(block).pipe(
            Option.flatMap((block) =>
              Arr.findFirst(activeIpv6(actual), ({ Ipv6CidrBlock }) =>
                matchesIpv6(Ipv6CidrBlock, block),
              ),
            ),
          );
        const old = find(subnet, prior);
        const target = find(subnet, cidr);

        yield* old.pipe(
          Option.filter(() => prior !== cidr),
          Option.map(({ AssociationId, Ipv6CidrBlockState }) =>
            Schema.decodeUnknownEffect(Schema.NonEmptyString)(
              AssociationId,
            ).pipe(
              Effect.flatMap((AssociationId) =>
                ec2
                  .disassociateSubnetCidrBlock({ AssociationId })
                  .pipe(
                    Effect.when(
                      Effect.succeed(
                        Ipv6CidrBlockState?.State !== "disassociating",
                      ),
                    ),
                  ),
              ),
              Effect.andThen(
                readSubnet({ SubnetId }).pipe(
                  Effect.map((found) =>
                    Option.filter(found, (actual) =>
                      Option.isNone(find(actual, prior)),
                    ),
                  ),
                  stabilization.waitForPresence(timeout),
                ),
              ),
            ),
          ),
          Effect.transposeOption,
        );

        yield* Option.match(Option.fromUndefinedOr(cidr), {
          onNone: () => Effect.void,
          onSome: (Ipv6CidrBlock) =>
            ec2
              .associateSubnetCidrBlock({ SubnetId, Ipv6CidrBlock })
              .pipe(Effect.when(Effect.succeed(Option.isNone(target)))),
        });

        return (actual: Subnet) =>
          (cidr === undefined ||
            Option.exists(
              find(actual, cidr),
              ({ Ipv6CidrBlockState }) =>
                Ipv6CidrBlockState?.State === "associated",
            )) &&
          (prior === cidr || Option.isNone(find(actual, prior)));
      });

      /**
       * The configureAttributes helper gives EC2 one change per request.
       * Dropping a managed attribute restores the subnet default.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (ModifySubnetAttribute and PrivateDnsNameOptionsOnLaunch)
       */
      const configureAttributes = Effect.fn("Subnet.configureAttributes")(
        function* (
          { SubnetId, subnet }: typeof observation.Type,
          { props, hostnameType }: Configuration,
          previous?: Configuration,
        ) {
          const dns = props.PrivateDnsNameOptionsOnLaunch;
          const prior = previous?.props;
          const priorDns = prior?.PrivateDnsNameOptionsOnLaunch;
          const change = <A>(
            value: A | undefined,
            old: A | undefined,
            fallback: A,
            read: (subnet: Subnet) => A,
            request: (value: A) => ModifySubnetAttributeRequest,
          ) => {
            const managed = value !== undefined || old !== undefined;
            const expected = value ?? fallback;
            const accepts = (current: Subnet) =>
              !managed || read(current) === expected;

            return {
              accepts,
              request: ec2.modifySubnetAttribute(request(expected)),
            };
          };
          const changes = [
            change(
              props.AssignIpv6AddressOnCreation,
              prior?.AssignIpv6AddressOnCreation,
              false,
              (actual) => actual.AssignIpv6AddressOnCreation ?? false,
              (Value) => ({ SubnetId, AssignIpv6AddressOnCreation: { Value } }),
            ),
            change(
              props.MapPublicIpOnLaunch,
              prior?.MapPublicIpOnLaunch,
              false,
              (actual) => actual.MapPublicIpOnLaunch ?? false,
              (Value) => ({ SubnetId, MapPublicIpOnLaunch: { Value } }),
            ),
            change(
              props.EnableDns64,
              prior?.EnableDns64,
              false,
              (actual) => actual.EnableDns64 ?? false,
              (Value) => ({ SubnetId, EnableDns64: { Value } }),
            ),
            change(
              dns?.EnableResourceNameDnsARecord,
              priorDns?.EnableResourceNameDnsARecord,
              false,
              (actual) =>
                actual.PrivateDnsNameOptionsOnLaunch
                  ?.EnableResourceNameDnsARecord ?? false,
              (Value) => ({
                SubnetId,
                EnableResourceNameDnsARecordOnLaunch: { Value },
              }),
            ),
            change(
              dns?.EnableResourceNameDnsAAAARecord,
              priorDns?.EnableResourceNameDnsAAAARecord,
              false,
              (actual) =>
                actual.PrivateDnsNameOptionsOnLaunch
                  ?.EnableResourceNameDnsAAAARecord ?? false,
              (Value) => ({
                SubnetId,
                EnableResourceNameDnsAAAARecordOnLaunch: { Value },
              }),
            ),
            change(
              hostnameType,
              previous?.hostnameType,
              defaultHostname(subnet),
              (actual) =>
                actual.PrivateDnsNameOptionsOnLaunch?.HostnameType ??
                defaultHostname(actual),
              (PrivateDnsHostnameTypeOnLaunch) => ({
                SubnetId,
                PrivateDnsHostnameTypeOnLaunch,
              }),
            ),
            change(
              props.EnableLniAtDeviceIndex,
              prior?.EnableLniAtDeviceIndex,
              undefined,
              (actual) => actual.EnableLniAtDeviceIndex,
              (index) =>
                Match.value(index).pipe(
                  Match.when(undefined, () => ({
                    SubnetId,
                    DisableLniAtDeviceIndex: { Value: true },
                  })),
                  Match.orElse((EnableLniAtDeviceIndex) => ({
                    SubnetId,
                    EnableLniAtDeviceIndex,
                  })),
                ),
            ),
          ];

          yield* Effect.forEach(
            changes,
            ({ accepts, request }) =>
              request.pipe(Effect.when(Effect.succeed(!accepts(subnet)))),
            { discard: true },
          );

          return (actual: Subnet) =>
            Arr.every(changes, ({ accepts }) => accepts(actual));
        },
      );

      /** The configure helper confirms each changed setting against the observed subnet before saving outputs. */
      const configure = Effect.fn("Subnet.configure")(function* (
        observed: typeof observation.Type,
        desired: Configuration,
        previous?: Configuration,
      ) {
        const { SubnetId, subnet } = observed;
        const ipv6Matches = yield* Option.match(
          Option.fromUndefinedOr(previous),
          {
            onNone: () => {
              const { ipv6Cidr } = desired;
              const allocated =
                ipv6Cidr !== undefined ||
                desired.props.Ipv6IpamPoolId !== undefined;

              return Effect.succeed(
                (actual: Subnet) =>
                  !allocated ||
                  Arr.some(
                    activeIpv6(actual),
                    ({ Ipv6CidrBlock, Ipv6CidrBlockState }) =>
                      Ipv6CidrBlockState?.State === "associated" &&
                      (ipv6Cidr === undefined ||
                        matchesIpv6(Ipv6CidrBlock, ipv6Cidr)),
                  ),
              );
            },
            onSome: (prior) =>
              configureIpv6(observed, desired.ipv6Cidr, prior.ipv6Cidr),
          },
        );

        const ready = yield* readSubnet(observed).pipe(
          Effect.map(Option.filter(ipv6Matches)),
          stabilization.waitForPresence(timeout),
          Effect.when(Effect.succeed(!ipv6Matches(subnet))),
        );
        const current = Option.getOrElse(ready, () => subnet);
        const attributesMatch = yield* configureAttributes(
          Struct.assign(observed, { subnet: current }),
          desired,
          previous,
        );

        const tags = tagPolicy.reconcile(
          SubnetId,
          desired.tags,
          previous?.tags,
        );

        yield* tags.apply(current);

        return ({ subnet, NetworkAclAssociationId }: typeof observation.Type) =>
          tags
            .confirmed(subnet)
            .pipe(
              Effect.map(
                (tagsMatch) =>
                  tagsMatch &&
                  subnet.State === "available" &&
                  NetworkAclAssociationId !== undefined &&
                  ipv6Matches(subnet) &&
                  attributesMatch(subnet),
              ),
            );
      });

      /**
       * The create service method saves the subnet ID before waiting for EC2
       * to apply its addresses, launch attributes, and tags. The completed
       * command includes the subnet's ACL association ID. A rejected CIDR
       * conflict leaves the stack free to try a different range.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateSubnet)
       * @see ../../../../src/core/resource/resourceLifecycle.ts (create and confirmCreated)
       */
      const create = Effect.fn("Subnet.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          submit(desired),
          {
            checkpoint: observation,
            definitiveRejection: subnetCidrConflict,
            matches: (_, { subnet }) => subnet.State === "available",
          },
        );

        const accepts = yield* configure(observed.outputs, desired);

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) => accepts(outputs)),
          lifecycle.confirmCreated,
        );
      });

      /**
       * The read service method can report a pending subnet while EC2 is
       * preparing its ACL assignment. The association ID becomes available
       * after EC2 assigns the subnet to an ACL.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeSubnets and DescribeNetworkAcls)
       */
      const read = lifecycle.observe;

      /**
       * The update service method applies the mutable launch settings and IPv6
       * configuration to the saved subnet. Omitted settings previously managed
       * by the stack return to their defaults.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (ModifySubnetAttribute and AssociateSubnetCidrBlock)
       */
      const update = Effect.fn("Subnet.update")(function* ({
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

        const accepts = yield* configure(observed, desired, previous);

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filterEffect(({ outputs }) => accepts(outputs)),
          lifecycle.confirmUpdate,
        );
      });

      /**
       * EC2 refuses to delete a subnet while network interfaces remain.
       * A deleted load balancer can disappear from its service before EC2
       * releases those interfaces, so leave time for EC2 to finish cleanup.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DeleteSubnet)
       * @see ../../../../src/core/resource/resourceStabilization.ts (retrySchedule)
       */
      const subnetRemovalRetries = stabilization.retrySchedule(
        AwsServiceError.hasCode("DependencyViolation"),
        timeout,
      );
      const destroy = deletion.remove(({ identity }) =>
        ec2.deleteSubnet(identity).pipe(
          Effect.retry(subnetRemovalRetries),
          Effect.catchIf(missingSubnet, () => Effect.void),
        ),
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
  static readonly layer = Layer.effect(SubnetPolicy, SubnetPolicy.make);
}
