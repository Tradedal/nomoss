import { makeEC2Client } from "@nomoss/aws/ec2";
import {
  CreateSubnetRequest,
  HostnameType,
  type ModifySubnetAttributeRequest,
  Subnet,
} from "@nomoss/aws/ec2/schemas";
import {
  Array as Arr,
  Effect,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  Struct,
} from "effect";
import {
  ResourceModel,
  type ResourceNode,
} from "../../../../src/core/resource/model.js";
import {
  prepareResourceEntries,
  reconcileResourceEntries,
} from "../../../../src/core/resource/resourceEntries.js";
import { ResourceLifecycle } from "../../../../src/core/resource/resourceLifecycle.js";
import { ResourceStabilization } from "../../../../src/core/resource/resourceStabilization.js";
import {
  AWSSubnetOutputsSchema,
  AWSSubnetRequestSchema,
  AWSSubnetResourceSchema,
} from "../../generated/resources/ec2/subnet.js";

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

const tag = AWSSubnetRequestSchema.fields.Tags.schema.value;
const tagKey = ({ Key }: typeof tag.Type) => Key;
const sameTag = Schema.toEquivalence(tag);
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

/** EC2 requires resource names for hostnames in IPv6-only subnets. */
const defaultHostname = (subnet: Subnet): HostnameType =>
  Match.value(subnet.Ipv6Native).pipe(
    Match.when(true, () => "resource-name" as const),
    Match.orElse(() => "ip-name" as const),
  );

/**
 * A subnet can consume its parent's VPC ID during apply and retain its
 * own EC2 ID for teardown after both declarations are removed.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-subnet.json (primaryIdentifier and createOnlyProperties)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (create and remove)
 */
export const makeSubnetManagement = Effect.gen(function* () {
  const ec2 = yield* makeEC2Client;
  const model = yield* ResourceModel;
  const stabilization = yield* ResourceStabilization;

  yield* model.registerOutputsSchema(
    AWSSubnetResourceSchema,
    AWSSubnetOutputsSchema,
  );

  /** The readSubnet helper treats EC2's missing ID reply as confirmed absence. */
  const readSubnet = ({ SubnetId }: typeof subnetIdentity.Type) =>
    ec2.describeSubnets({ SubnetIds: [SubnetId] }).pipe(
      Effect.map(({ Subnets }) => Arr.head(Subnets ?? [])),
      Effect.catchIf(missingSubnet, () =>
        Effect.succeed(Option.none<Subnet>()),
      ),
    );

  /**
   * The readAclAssociation helper locates the current assignment. The
   * association can belong to a custom ACL and has an ID of its own.
   *
   * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeNetworkAclsRequest and NetworkAclAssociation)
   */
  const readAclAssociation = ({ SubnetId }: typeof subnetIdentity.Type) =>
    ec2
      .describeNetworkAcls({
        Filters: [{ Name: "association.subnet-id", Values: [SubnetId] }],
      })
      .pipe(
        Effect.map(({ NetworkAcls }) =>
          Arr.findFirst(
            Arr.flatMap(
              NetworkAcls ?? [],
              ({ Associations }) => Associations ?? [],
            ),
            (association) => association.SubnetId === SubnetId,
          ).pipe(
            Option.flatMap(({ NetworkAclAssociationId }) =>
              Option.fromUndefinedOr(NetworkAclAssociationId),
            ),
          ),
        ),
      );

  /** The lookup helper preserves the ID even while EC2 prepares the subnet and its ACL association. */
  const lookup = (identity: typeof subnetIdentity.Type) =>
    readSubnet(identity).pipe(
      Effect.flatMap((found) =>
        Option.map(found, (subnet) =>
          readAclAssociation(identity).pipe(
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

  const lifecycle = yield* ResourceLifecycle.make(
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
                ({ Ipv6CidrBlock }) => Option.fromUndefinedOr(Ipv6CidrBlock),
              ),
            ),
          },
          Predicate.isNotUndefined,
        ),
    },
    timeout,
  );

  /** The prepare helper validates all caller settings before either lifecycle writes or tag changes. */
  const prepare = Effect.fn("Subnet.prepare")(function* (node: ResourceNode) {
    const props = yield* model.decodeProps(node, AWSSubnetRequestSchema);
    const tags = yield* prepareResourceEntries(
      "Tags",
      props.Tags ?? [],
      tagKey,
      sameTag,
    );

    const hostname = props.PrivateDnsNameOptionsOnLaunch?.HostnameType;
    const hostnameType = yield* Schema.decodeUnknownEffect(
      Schema.UndefinedOr(HostnameType),
    )(hostname);

    return { props, tags, hostnameType };
  });

  type Configuration = Effect.Success<ReturnType<typeof prepare>>;

  /**
   * The submit helper validates the creation contract separately from
   * attributes EC2 accepts only once it has assigned the subnet an ID.
   *
   * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateSubnetRequest and ModifySubnetAttributeRequest)
   */
  const submit = Effect.fn("Subnet.submit")(function* (node: ResourceNode) {
    const { props, tags } = yield* prepare(node);
    const values = Record.values(tags);
    const specifications = Arr.match(values, {
      onEmpty: () => ({}),
      onNonEmpty: (Tags) => ({
        TagSpecifications: [{ ResourceType: "subnet" as const, Tags }],
      }),
    });
    const request = yield* Schema.decodeEffect(
      Schema.toType(CreateSubnetRequest),
    )(Struct.assign(props, specifications));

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
          Arr.findFirst(
            activeIpv6(actual),
            ({ Ipv6CidrBlock }) => Ipv6CidrBlock === block,
          ),
        ),
      );
    const old = find(subnet, prior);
    const target = find(subnet, cidr);

    yield* old.pipe(
      Option.filter(() => prior !== cidr),
      Option.map(({ AssociationId, Ipv6CidrBlockState }) =>
        Schema.decodeUnknownEffect(Schema.NonEmptyString)(AssociationId).pipe(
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
              Effect.map(
                Option.filter((actual) => Option.isNone(find(actual, prior))),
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
    const ipv6Matches = yield* Option.match(Option.fromUndefinedOr(previous), {
      onNone: () => {
        const allocated =
          desired.props.Ipv6CidrBlock !== undefined ||
          desired.props.Ipv6IpamPoolId !== undefined;
        return Effect.succeed(
          (actual: Subnet) =>
            !allocated ||
            Arr.some(
              activeIpv6(actual),
              ({ Ipv6CidrBlockState }) =>
                Ipv6CidrBlockState?.State === "associated",
            ),
        );
      },
      onSome: (prior) =>
        configureIpv6(
          observed,
          desired.props.Ipv6CidrBlock,
          prior.props.Ipv6CidrBlock,
        ),
    });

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

    const tagsMatch = yield* reconcileResourceEntries(
      desired.tags,
      previous?.tags ?? {},
      {
        key: tagKey,
        equivalent: sameTag,
        read: readSubnet(observed).pipe(
          Effect.flatMap(Effect.fromOption),
          Effect.flatMap(({ Tags }) =>
            Schema.decodeUnknownEffect(Schema.Array(tag))(Tags ?? []),
          ),
        ),
        write: (changed, removed) =>
          ec2
            .deleteTags({ Resources: [SubnetId], Tags: removed })
            .pipe(
              Effect.when(Effect.succeed(Arr.isReadonlyArrayNonEmpty(removed))),
              Effect.andThen(
                ec2
                  .createTags({ Resources: [SubnetId], Tags: changed })
                  .pipe(
                    Effect.when(
                      Effect.succeed(Arr.isReadonlyArrayNonEmpty(changed)),
                    ),
                  ),
              ),
            ),
      },
    );

    return ({ subnet }: typeof observation.Type) =>
      tagsMatch().pipe(
        Effect.map(
          (tags) =>
            tags &&
            subnet.State === "available" &&
            ipv6Matches(subnet) &&
            attributesMatch(subnet),
        ),
      );
  });

  return ResourceLifecycle.execute(
    ResourceLifecycle.commands({
      Create: lifecycle.create(submit, {
        checkpoint: observation,
        definitiveRejection: subnetCidrConflict,
        matches: (_, { subnet }) => subnet.State === "available",
        configure: (node, observed) =>
          prepare(node).pipe(
            Effect.flatMap((desired) => configure(observed, desired)),
          ),
      }),
      Read: (command) => lifecycle.observe(command),
      Update: lifecycle.update(
        lifecycle.observedUpdate(
          (node, current) =>
            Effect.all({ desired: prepare(node), previous: prepare(current) }),
          (observed, { desired, previous }) =>
            configure(observed, desired, previous),
        ),
      ),
      Destroy: lifecycle.remove((identity) =>
        ec2
          .deleteSubnet(identity)
          .pipe(Effect.catchIf(missingSubnet, () => Effect.void)),
      ),
    }),
  );
});
