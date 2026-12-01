import { makeEC2Client } from "@nomoss/aws/ec2";
import { CreateVpcRequest, VpcState } from "@nomoss/aws/ec2/schemas";
import {
  Array as Arr,
  Data,
  Effect,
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
import {
  AWSVPCOutputsSchema,
  AWSVPCRequestSchema,
  AWSVPCResourceSchema,
} from "../../generated/resources/ec2/vpc.js";

/**
 * The vpcIdentity schema carries the AWS-assigned ID across stack runs.
 * A network range can belong to several VPCs, so it cannot identify the
 * resource the stack may remove.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-vpc.json (primaryIdentifier)
 */
const vpcIdentity = Schema.Struct({
  VpcId: Schema.NonEmptyString.pipe(Schema.brand("AwsVpcId")),
});

/**
 * The vpcObservation schema accepts a pending create response before AWS
 * reports the default network resources. The policy uses the state and
 * tenancy for confirmation and saves only the Registry outputs.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (Vpc and VpcAvailable)
 */
const vpcObservation = AWSVPCOutputsSchema.pipe(
  Schema.fieldsAssign({
    VpcId: vpcIdentity.fields.VpcId,
    State: Schema.optionalKey(VpcState),
    InstanceTenancy: Schema.optionalKey(Schema.String),
  }),
);

const tenancy = Schema.Literals(["default", "dedicated"]);
const vpcTag = Schema.Struct({
  Key: Schema.NonEmptyString,
  Value: Schema.String,
});
const tagKey = ({ Key }: typeof vpcTag.Type) => Key;
const sameTag = Schema.toEquivalence(vpcTag);
const missingVpc = Schema.is(
  Schema.TaggedStruct("AwsServiceError", {
    code: Schema.Literal("InvalidVpcID.NotFound"),
  }),
);

class InvalidVpcConfiguration extends Data.TaggedError(
  "InvalidVpcConfiguration",
)<{
  readonly message: string;
}> {}

/**
 * The makeVpcManagement policy keeps the AWS-assigned VPC ID for retries
 * and teardown after the declaration disappears. A pending VPC retains
 * that identity, and apply waits for EC2 to report it available.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateVpc, VpcAvailable, and DeleteVpc)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (create and remove)
 */
export const makeVpcManagement = Effect.gen(function* () {
  const ec2 = yield* makeEC2Client;
  const model = yield* ResourceModel;

  yield* model.registerOutputsSchema(AWSVPCResourceSchema, AWSVPCOutputsSchema);

  /**
   * The readVpc helper treats only EC2's missing ID response or an empty
   * result as absence. A denial leaves the stack's saved identity intact.
   *
   * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeVpcs and VpcExists)
   */
  const readVpc = ({ VpcId }: typeof vpcIdentity.Type) =>
    ec2.describeVpcs({ VpcIds: [VpcId] }).pipe(
      Effect.map(({ Vpcs }) => Arr.head(Vpcs ?? [])),
      Effect.catchIf(missingVpc, () => Effect.succeedNone),
    );

  /**
   * The readDefaultNetwork helper identifies the default ACL and security
   * group for the selected VPC. Other resources of either type can share
   * its VPC ID, so each read also selects the default.
   *
   * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-vpc.json (read permissions and readOnlyProperties)
   * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeNetworkAcls and DescribeSecurityGroups)
   */
  const readDefaultNetwork = Effect.fn("Vpc.readDefaultNetwork")(
    ({ VpcId }: typeof vpcIdentity.Type) =>
      Effect.all(
        {
          DefaultNetworkAcl: ec2
            .describeNetworkAcls({
              Filters: [
                { Name: "vpc-id", Values: [VpcId] },
                { Name: "default", Values: ["true"] },
              ],
            })
            .pipe(
              Effect.map(({ NetworkAcls }) => NetworkAcls?.[0]?.NetworkAclId),
            ),
          DefaultSecurityGroup: ec2
            .describeSecurityGroups({
              Filters: [
                { Name: "vpc-id", Values: [VpcId] },
                { Name: "group-name", Values: ["default"] },
              ],
            })
            .pipe(
              Effect.map(({ SecurityGroups }) => SecurityGroups?.[0]?.GroupId),
            ),
        },
        { concurrency: 2 },
      ),
  );

  /**
   * The lookup helper returns a pending VPC's identity so teardown can
   * still find it. When EC2 reports the VPC as available, the observation
   * also includes any default network resources found by the lookup. The
   * shared lifecycle repeats the observation during apply until EC2
   * reports the VPC as available.
   *
   * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (VpcAvailable)
   * @see ../../../../src/core/resource/resourceLifecycle.ts (create and confirm)
   */
  const lookup = (identity: typeof vpcIdentity.Type) =>
    readVpc(identity).pipe(
      Effect.flatMap((found) =>
        Option.map(found, (vpc) =>
          readDefaultNetwork(identity).pipe(
            Effect.when(
              Effect.succeed(
                vpc.State === "available" && vpc.VpcId === identity.VpcId,
              ),
            ),
            Effect.flatMap((observed) => {
              const defaults = Option.getOrUndefined(observed);

              return Schema.decodeUnknownEffect(vpcObservation)(
                Record.filter(
                  {
                    VpcId: vpc.VpcId,
                    State: vpc.State,
                    InstanceTenancy: vpc.InstanceTenancy,
                    CidrBlockAssociations: Arr.getSomes(
                      Arr.map(
                        vpc.CidrBlockAssociationSet ?? [],
                        ({ AssociationId }) =>
                          Option.fromUndefinedOr(AssociationId),
                      ),
                    ),
                    Ipv6CidrBlocks: Arr.getSomes(
                      Arr.map(
                        vpc.Ipv6CidrBlockAssociationSet ?? [],
                        ({ Ipv6CidrBlock }) =>
                          Option.fromUndefinedOr(Ipv6CidrBlock),
                      ),
                    ),
                    DefaultNetworkAcl: defaults?.DefaultNetworkAcl,
                    DefaultSecurityGroup: defaults?.DefaultSecurityGroup,
                  },
                  Predicate.isNotUndefined,
                ),
              );
            }),
          ),
        ).pipe(Effect.transposeOption),
      ),
    );

  const lifecycle = yield* ResourceLifecycle.make(
    {
      identity: vpcIdentity,
      lookup,
      ownership: {
        matches: (saved, observed) => saved.VpcId === observed.VpcId,
        onMismatch: ({ VpcId }) =>
          new InvalidVpcConfiguration({
            message: `EC2 returned the wrong VPC for ${VpcId}`,
          }),
      },
      projectOutputs: Struct.omit(["State", "InstanceTenancy"]),
    },
    "2 minutes",
  );

  /**
   * The prepare helper validates settings that must agree before a write.
   * A nondefault VPC needs either an IPv4 CIDR or an IPAM allocation.
   * EC2 allows DNS hostnames only while DNS support is enabled.
   *
   * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-vpc.json (CidrBlock and EnableDnsHostnames)
   */
  const prepare = Effect.fn("Vpc.prepare")(function* (node: ResourceNode) {
    const props = yield* model.decodeProps(node, AWSVPCRequestSchema);
    const {
      InstanceTenancy,
      EnableDnsSupport,
      EnableDnsHostnames,
      Tags = [],
    } = props;

    const resolvedTenancy = yield* Schema.decodeUnknownEffect(tenancy)(
      InstanceTenancy ?? "default",
    );
    const tags = yield* prepareResourceEntries("Tags", Tags, tagKey, sameTag);
    const support = EnableDnsSupport ?? true;
    const hostnames = EnableDnsHostnames ?? false;

    yield* Effect.fail(
      new InvalidVpcConfiguration({
        message: "A VPC needs an IPv4 CIDR block or an IPv4 IPAM pool.",
      }),
    ).pipe(
      Effect.when(
        Effect.succeed(
          props.CidrBlock === undefined && props.Ipv4IpamPoolId === undefined,
        ),
      ),
    );

    yield* Effect.fail(
      new InvalidVpcConfiguration({
        message:
          "EC2 requires DNS support before DNS hostnames can be enabled.",
      }),
    ).pipe(Effect.when(Effect.succeed(hostnames && !support)));

    return {
      CidrBlock: props.CidrBlock,
      Ipv4IpamPoolId: props.Ipv4IpamPoolId,
      Ipv4NetmaskLength: props.Ipv4NetmaskLength,
      tenancy: resolvedTenancy,
      support,
      hostnames,
      tags,
      manageDns:
        EnableDnsSupport !== undefined || EnableDnsHostnames !== undefined,
    };
  });

  type Configuration = Effect.Success<ReturnType<typeof prepare>>;

  /**
   * The readDns helper reads both settings because EC2 returns only the
   * requested attribute. An omitted value cannot confirm a setting.
   *
   * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeVpcAttribute)
   */
  const readDns = Effect.fn("Vpc.readDns")(
    (VpcId: typeof vpcIdentity.Type.VpcId) =>
      Effect.all(
        {
          support: ec2
            .describeVpcAttribute({ VpcId, Attribute: "enableDnsSupport" })
            .pipe(
              Effect.map(({ EnableDnsSupport }) => EnableDnsSupport?.Value),
            ),
          hostnames: ec2
            .describeVpcAttribute({ VpcId, Attribute: "enableDnsHostnames" })
            .pipe(
              Effect.map(({ EnableDnsHostnames }) => EnableDnsHostnames?.Value),
            ),
        },
        { concurrency: 2 },
      ),
  );

  /**
   * The configureDns helper keeps both settings valid while applying a
   * change. EC2 requires separate requests. Support must be enabled before
   * enabling hostnames, and hostnames must be disabled before support.
   *
   * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (ModifyVpcAttribute)
   */
  const configureDns = Effect.fn("Vpc.configureDns")(function* (
    VpcId: typeof vpcIdentity.Type.VpcId,
    desired: Configuration,
  ) {
    const { support, hostnames } = yield* readDns(VpcId);

    yield* ec2
      .modifyVpcAttribute({ VpcId, EnableDnsSupport: { Value: true } })
      .pipe(Effect.when(Effect.succeed(desired.support && support !== true)));

    yield* ec2
      .modifyVpcAttribute({
        VpcId,
        EnableDnsHostnames: { Value: desired.hostnames },
      })
      .pipe(Effect.when(Effect.succeed(hostnames !== desired.hostnames)));

    yield* ec2
      .modifyVpcAttribute({ VpcId, EnableDnsSupport: { Value: false } })
      .pipe(Effect.when(Effect.succeed(!desired.support && support !== false)));
  });

  /**
   * The configureTenancy helper permits EC2's in-place move to default
   * tenancy. A move to dedicated tenancy needs a replacement plan and fails
   * before apply sends any configuration writes.
   *
   * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-vpc.json (InstanceTenancy)
   * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (ModifyVpcTenancy)
   */
  const configureTenancy = Effect.fn("Vpc.configureTenancy")(function* (
    { VpcId, InstanceTenancy }: typeof vpcObservation.Type,
    desired: Configuration["tenancy"],
  ) {
    yield* Effect.fail(
      new InvalidVpcConfiguration({
        message:
          "EC2 requires replacement to change a VPC from default to dedicated tenancy.",
      }),
    ).pipe(
      Effect.when(
        Effect.succeed(
          desired === "dedicated" && InstanceTenancy === "default",
        ),
      ),
    );

    yield* ec2
      .modifyVpcTenancy({ VpcId, InstanceTenancy: "default" })
      .pipe(
        Effect.when(
          Effect.succeed(
            desired === "default" && InstanceTenancy === "dedicated",
          ),
        ),
      );
  });

  /**
   * The configureTags helper removes only tags the previous declaration
   * owned. Confirmation reads EC2 again to check that writes are visible.
   *
   * @see ../../../../src/core/resource/resourceEntries.ts (reconcileResourceEntries)
   * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateTags and DeleteTags)
   */
  const configureTags = (
    { VpcId }: typeof vpcIdentity.Type,
    desired: Configuration["tags"],
    previous: Configuration["tags"],
  ) =>
    reconcileResourceEntries(desired, previous, {
      key: tagKey,
      equivalent: sameTag,
      read: readVpc({ VpcId }).pipe(
        Effect.flatMap(Effect.fromOption),
        Effect.flatMap(({ Tags }) =>
          Schema.decodeUnknownEffect(Schema.Array(vpcTag))(Tags ?? []),
        ),
      ),
      write: Effect.fnUntraced(function* (changed, removed) {
        yield* ec2
          .deleteTags({ Resources: [VpcId], Tags: removed })
          .pipe(
            Effect.when(Effect.succeed(Arr.isReadonlyArrayNonEmpty(removed))),
          );

        yield* ec2
          .createTags({ Resources: [VpcId], Tags: changed })
          .pipe(
            Effect.when(Effect.succeed(Arr.isReadonlyArrayNonEmpty(changed))),
          );
      }),
    });

  /**
   * The configure helper gives the lifecycle one confirmation for the
   * settings it owns. DNS remains managed when the declaration drops a
   * previously supplied attribute, allowing the policy to restore its default.
   *
   * @see ../../../../src/core/resource/resourceLifecycle.ts (create and update confirmation)
   * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-vpc.json (EnableDnsSupport and EnableDnsHostnames)
   */
  const configure = Effect.fn("Vpc.configure")(function* (
    observed: typeof vpcObservation.Type,
    desired: Configuration,
    previous?: Configuration,
  ) {
    const { VpcId } = observed;
    const manageDns = desired.manageDns || previous?.manageDns === true;

    yield* configureTenancy(observed, desired.tenancy);

    yield* configureDns(VpcId, desired).pipe(
      Effect.when(Effect.succeed(manageDns)),
    );

    const tagsMatch = yield* configureTags(
      observed,
      desired.tags,
      previous?.tags ?? {},
    );

    return (actual: typeof vpcObservation.Type) =>
      Effect.all(
        [
          tagsMatch(),
          readDns(VpcId).pipe(
            Effect.when(Effect.succeed(manageDns)),
            Effect.map(
              Option.match({
                onNone: () => true,
                onSome: ({ support, hostnames }) =>
                  support === desired.support &&
                  hostnames === desired.hostnames,
              }),
            ),
          ),
        ],
        { concurrency: 2 },
      ).pipe(
        Effect.map(
          ([tags, dns]) =>
            actual.State === "available" &&
            actual.InstanceTenancy === desired.tenancy &&
            tags &&
            dns,
        ),
      );
  });

  /**
   * The submit helper sends tags with the VPC creation request. It returns
   * the assigned identity even if EC2 has yet to make the VPC available,
   * so a retry can resume confirmation from the saved create response.
   *
   * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateVpcRequest and CreateVpcResult)
   * @see ../../../../src/core/resource/resourceLifecycle.ts (create checkpoint)
   */
  const submit = Effect.fn("Vpc.submit")(function* (node: ResourceNode) {
    const desired = yield* prepare(node);

    const tags = Record.values(desired.tags);
    const request = yield* Schema.decodeEffect(Schema.toType(CreateVpcRequest))(
      Record.filter(
        {
          CidrBlock: desired.CidrBlock,
          Ipv4IpamPoolId: desired.Ipv4IpamPoolId,
          Ipv4NetmaskLength: desired.Ipv4NetmaskLength,
          InstanceTenancy: desired.tenancy,
          TagSpecifications: Option.liftPredicate(
            tags,
            Arr.isReadonlyArrayNonEmpty,
          ).pipe(
            Option.map((Tags) => [{ ResourceType: "vpc", Tags }]),
            Option.getOrUndefined,
          ),
        },
        Predicate.isNotUndefined,
      ),
    );

    const { Vpc } = yield* ec2.createVpc(request);

    return yield* Schema.decodeUnknownEffect(vpcObservation)(Vpc);
  });

  return ResourceLifecycle.execute(
    ResourceLifecycle.commands({
      Create: lifecycle.create(submit, {
        checkpoint: vpcObservation,
        matches: (_, observed) => observed.State === "available",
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
          .deleteVpc(identity)
          .pipe(Effect.catchIf(missingVpc, () => Effect.void)),
      ),
    }),
  );
});
