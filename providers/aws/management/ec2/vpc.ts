import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  CreateVpcRequest,
  Tag,
  type Vpc,
  VpcState,
} from "@nomoss/aws-sdk/ec2/schemas";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Predicate,
  Record,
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
import {
  AWSVPCOutputsSchema,
  AWSVPCRequestSchema,
} from "../../generated/resources/ec2/vpc.js";
import { ec2ResourceTags } from "./resourceTags.js";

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

const tenancy = Schema.Literals(["default", "dedicated"]);

/**
 * The vpcObservation schema accepts a pending create response before AWS
 * reports the default network resources. The checkpoint preserves the VPC ID
 * while state, tenancy, and default network resources are still being verified.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (Vpc and VpcAvailable)
 */
const vpcObservation = AWSVPCOutputsSchema.pipe(
  Schema.fieldsAssign({
    VpcId: vpcIdentity.fields.VpcId,
    DefaultNetworkAcl: Schema.optionalKey(Schema.NonEmptyString),
    DefaultSecurityGroup: Schema.optionalKey(Schema.NonEmptyString),
    State: Schema.optionalKey(VpcState),
    InstanceTenancy: Schema.optionalKey(Schema.String),
    Tags: Schema.optionalKey(Schema.Array(Schema.toType(Tag))),
  }),
);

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
 * A pending VPC has an ID the stack can use to resume confirmation or remove
 * it. Dependents receive that ID once EC2 reports the VPC available and the
 * stack has confirmed its configured attributes.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateVpc, VpcAvailable, and DeleteVpc)
 */
export class VpcPolicy extends Context.Service<VpcPolicy>()(
  "@nomoss/aws-provider/management/ec2/vpc/VpcPolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const model = yield* ResourceModel;
      const tagPolicy = yield* ec2ResourceTags("vpc");

      /**
       * The readVpc helper treats only EC2's missing ID response or an empty
       * result as absence. A denial leaves the stack's saved identity intact.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeVpcs and VpcExists)
       */
      const readVpc = ({ VpcId }: typeof vpcIdentity.Type) =>
        ec2.describeVpcs({ VpcIds: [VpcId] }).pipe(
          Effect.map(({ Vpcs }) => Arr.head(Vpcs ?? [])),
          Effect.flatMap((found) =>
            found.pipe(
              Option.map((vpc) =>
                Effect.succeed(vpc).pipe(
                  Effect.filterOrFail(
                    (vpc) => vpc.VpcId === VpcId,
                    (vpc) =>
                      new ResourceIdentityMismatch({
                        property: "VpcId",
                        expected: VpcId,
                        actual: vpc.VpcId ?? null,
                      }),
                  ),
                ),
              ),
              Effect.transposeOption,
            ),
          ),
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
                  Effect.map(({ NetworkAcls }) =>
                    Arr.findFirst(
                      NetworkAcls ?? [],
                      (acl) => acl.VpcId === VpcId && acl.IsDefault === true,
                    ).pipe(
                      Option.map(({ NetworkAclId }) => NetworkAclId),
                      Option.getOrUndefined,
                    ),
                  ),
                ),
              DefaultSecurityGroup: ec2
                .describeSecurityGroups({
                  Filters: [
                    { Name: "vpc-id", Values: [VpcId] },
                    { Name: "group-name", Values: ["default"] },
                  ],
                })
                .pipe(
                  Effect.map(({ SecurityGroups }) =>
                    Arr.findFirst(
                      SecurityGroups ?? [],
                      (group) =>
                        group.VpcId === VpcId && group.GroupName === "default",
                    ).pipe(
                      Option.map(({ GroupId }) => GroupId),
                      Option.getOrUndefined,
                    ),
                  ),
                ),
            },
            { concurrency: 2 },
          ),
      );

      const projectObservation = (
        vpc: Vpc,
        defaults?: Effect.Success<ReturnType<typeof readDefaultNetwork>>,
      ) =>
        Schema.decodeUnknownEffect(vpcObservation)(
          Record.filter(
            {
              VpcId: vpc.VpcId,
              State: vpc.State,
              InstanceTenancy: vpc.InstanceTenancy,
              Tags: vpc.Tags,
              CidrBlockAssociations: Arr.getSomes(
                Arr.map(
                  vpc.CidrBlockAssociationSet ?? [],
                  ({ AssociationId }) => Option.fromUndefinedOr(AssociationId),
                ),
              ),
              Ipv6CidrBlocks: Arr.getSomes(
                Arr.map(
                  vpc.Ipv6CidrBlockAssociationSet ?? [],
                  ({ Ipv6CidrBlock }) => Option.fromUndefinedOr(Ipv6CidrBlock),
                ),
              ),
              DefaultNetworkAcl: defaults?.DefaultNetworkAcl,
              DefaultSecurityGroup: defaults?.DefaultSecurityGroup,
            },
            Predicate.isNotUndefined,
          ),
        );

      /**
       * The lookup helper can report a pending VPC. Once the VPC is available,
       * the lookup also reads the default network resources that dependents can
       * reference after apply.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (VpcAvailable)
       */
      const lookup = Effect.fn("Vpc.lookup")(function* (
        identity: typeof vpcIdentity.Type,
      ) {
        const found = yield* readVpc(identity);

        return yield* Option.match(found, {
          onNone: () => Effect.succeedNone,
          onSome: (vpc) =>
            Effect.gen(function* () {
              const defaults = yield* readDefaultNetwork(identity).pipe(
                Effect.when(Effect.succeed(vpc.State === "available")),
              );

              const observed = yield* projectObservation(
                vpc,
                Option.getOrUndefined(defaults),
              );

              return Option.some(observed);
            }),
        });
      });

      const lookupForRemoval = (identity: typeof vpcIdentity.Type) =>
        readVpc(identity).pipe(
          Effect.flatMap((found) =>
            found.pipe(
              Option.map(Schema.decodeUnknownEffect(vpcIdentity)),
              Effect.transposeOption,
            ),
          ),
        );

      const resourceLifecycle = yield* ResourceLifecycle;
      const lifecycle = resourceLifecycle.forResource(
        {
          identity: vpcIdentity,
          lookup,
          projectOutputs: Struct.omit(["State", "InstanceTenancy", "Tags"]),
        },
        "2 minutes",
      );
      const deletion = resourceLifecycle.forResource(
        { identity: vpcIdentity, lookup: lookupForRemoval },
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
        const tags = yield* tagPolicy.prepare(Tags);
        const support = EnableDnsSupport ?? true;
        const hostnames = EnableDnsHostnames ?? false;

        yield* Effect.fail(
          new InvalidVpcConfiguration({
            message: "A VPC needs an IPv4 CIDR block or an IPv4 IPAM pool.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              props.CidrBlock === undefined &&
                props.Ipv4IpamPoolId === undefined,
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
                .describeVpcAttribute({
                  VpcId,
                  Attribute: "enableDnsHostnames",
                })
                .pipe(
                  Effect.map(
                    ({ EnableDnsHostnames }) => EnableDnsHostnames?.Value,
                  ),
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
          .pipe(
            Effect.when(Effect.succeed(desired.support && support !== true)),
          );

        yield* ec2
          .modifyVpcAttribute({
            VpcId,
            EnableDnsHostnames: { Value: desired.hostnames },
          })
          .pipe(Effect.when(Effect.succeed(hostnames !== desired.hostnames)));

        yield* ec2
          .modifyVpcAttribute({ VpcId, EnableDnsSupport: { Value: false } })
          .pipe(
            Effect.when(Effect.succeed(!desired.support && support !== false)),
          );
      });

      /**
       * The validateTenancyChange helper rejects dedicated tenancy for a VPC that
       * already has default tenancy, before an update can change DNS or tags.
       *
       * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-vpc.json (InstanceTenancy)
       */
      const validateTenancyChange = (
        { InstanceTenancy }: typeof vpcObservation.Type,
        desired: Configuration["tenancy"],
      ) =>
        Effect.fail(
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

      /**
       * The configureTenancy helper changes the tenancy for future instances
       * launched into the VPC. EC2 preserves the tenancy of existing instances.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (ModifyVpcTenancy)
       */
      const configureTenancy = (
        { VpcId, InstanceTenancy }: typeof vpcObservation.Type,
        desired: Configuration["tenancy"],
      ) =>
        ec2
          .modifyVpcTenancy({ VpcId, InstanceTenancy: "default" })
          .pipe(
            Effect.when(
              Effect.succeed(
                desired === "default" && InstanceTenancy === "dedicated",
              ),
            ),
          );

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

        const tags = tagPolicy.reconcile(VpcId, desired.tags, previous?.tags);

        yield* tags.apply(observed);

        return (actual: typeof vpcObservation.Type) =>
          Effect.all(
            [
              tags.confirmed(actual),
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
                actual.DefaultNetworkAcl !== undefined &&
                actual.DefaultSecurityGroup !== undefined &&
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
      const submit = Effect.fn("Vpc.submit")(function* (
        desired: Configuration,
      ) {
        const request = yield* Schema.decodeEffect(
          Schema.toType(CreateVpcRequest),
        )(
          Struct.assign(
            Record.filter(
              {
                CidrBlock: desired.CidrBlock,
                Ipv4IpamPoolId: desired.Ipv4IpamPoolId,
                Ipv4NetmaskLength: desired.Ipv4NetmaskLength,
                InstanceTenancy: desired.tenancy,
              },
              Predicate.isNotUndefined,
            ),
            tagPolicy.specifications(desired.tags),
          ),
        );

        const { Vpc } = yield* ec2.createVpc(request);

        return yield* Schema.decodeUnknownEffect(vpcObservation)(Vpc);
      });

      /**
       * The create service method keeps the ID once EC2 accepts creation. The
       * completed command supplies the default ACL and security group IDs along
       * with the VPC ID, so dependent declarations can use those resources.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateVpc and VpcAvailable)
       * @see ../../../../src/core/resource/resourceLifecycle.ts (create and confirmCreated)
       */
      const create = Effect.fn("Vpc.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          submit(desired),
          {
            checkpoint: vpcObservation,
            matches: (_, observed) => observed.State === "available",
          },
        );

        const accepts = yield* configure(observed.outputs, desired);

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) => accepts(outputs)),
          lifecycle.confirmCreated,
        );
      });

      /**
       * The read service method reads the VPC by its saved ID. EC2 can report
       * the VPC while its default ACL and security group are still unavailable.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeVpcs and VpcExists)
       */
      const read = lifecycle.observe;

      /**
       * The update service method keeps the same VPC when changing tenancy to
       * default or changing DNS and tags. A rejected configuration leaves the
       * prior VPC available for a corrected update.
       *
       * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-vpc.json (InstanceTenancy and update permissions)
       * @see ../../../../src/core/resource/resourceCommandPolicy.ts (ResourceUpdateRejected)
       */
      const update = Effect.fn("Vpc.update")(function* ({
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

        yield* validateTenancyChange(observed, desired.tenancy).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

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
       * The destroy service method can delete a VPC as soon as the stack has its
       * saved ID. A missing default ACL or security group cannot delay teardown.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DeleteVpc and DescribeVpcs)
       */
      const destroy = deletion.remove(({ identity }) =>
        ec2
          .deleteVpc(identity)
          .pipe(Effect.catchIf(missingVpc, () => Effect.void)),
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
  static readonly layer = Layer.effect(VpcPolicy, VpcPolicy.make);
}
