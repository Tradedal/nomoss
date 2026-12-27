import {
  makeDescribeSecurityGroups,
  makeDescribeSubnets,
} from "@nomoss/aws-sdk/ec2";
import { makeEFSClient } from "@nomoss/aws-sdk/efs";
import {
  CreateMountTargetRequest,
  DescribeMountTargetSecurityGroupsResponseContent,
  MountTargetDescription,
} from "@nomoss/aws-sdk/efs/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Array as Arr, Context, Effect, Layer, Option, Schema } from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSMountTargetRequestSchema } from "../../generated/resources/efs/mounttarget.js";

const identity = Schema.Struct({
  Id: MountTargetDescription.fields.MountTargetId.pipe(
    Schema.brand("AwsEfsMountTargetId"),
  ),
});

const groups =
  DescribeMountTargetSecurityGroupsResponseContent.fields.SecurityGroups;
const observation = identity.pipe(
  Schema.fieldsAssign({
    target: Schema.optionalKey(Schema.toType(MountTargetDescription)),
    SecurityGroups: Schema.optionalKey(groups),
  }),
);
const missing = AwsServiceError.hasCode("MountTargetNotFound");

const sameGroups = (expected: readonly string[], actual: readonly string[]) =>
  expected.length === actual.length &&
  Arr.difference(expected, actual).length === 0;

/**
 * The EfsMountTargetPolicy service waits for the network interface before
 * it confirms the security groups. EFS permits one target per file system
 * in each Availability Zone, so a replacement must release that slot first.
 *
 * @see ../../../../refs/aws-api-models/models/efs/service/2015-02-01/efs-2015-02-01.json (CreateMountTarget, DescribeMountTargetSecurityGroups, ModifyMountTargetSecurityGroups)
 */
export class EfsMountTargetPolicy extends Context.Service<EfsMountTargetPolicy>()(
  "@nomoss/aws-provider/management/efs/mountTarget/EfsMountTargetPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeEFSClient;
      const describeSubnets = yield* makeDescribeSubnets();
      const describeGroups = yield* makeDescribeSecurityGroups();
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const readTarget = Effect.fnUntraced(function* (
        target: MountTargetDescription,
      ) {
        const Id = target.MountTargetId;
        const assigned = yield* client
          .describeMountTargetSecurityGroups({ MountTargetId: Id })
          .pipe(
            Effect.when(Effect.succeed(target.LifeCycleState === "available")),
          );

        const membership = Option.getOrElse(assigned, () => ({}));

        return yield* Schema.decodeEffect(observation)({
          Id,
          target,
          ...membership,
        });
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Id }) =>
            client.describeMountTargets({ MountTargetId: Id }).pipe(
              Effect.flatMap(({ MountTargets }) =>
                Arr.head(MountTargets ?? []).pipe(
                  Option.filter(
                    (target) => target.LifeCycleState !== "deleted",
                  ),
                  Option.map(readTarget),
                  Effect.transposeOption,
                ),
              ),
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: (key, seen) => key.Id === seen.Id,
            onMismatch: ({ Id }) =>
              new ResourceIdentityMismatch({
                property: "Id",
                expected: Id,
                actual: null,
              }),
          },
          projectOutputs: ({ Id }) => ({ Id }),
        },
        "10 minutes",
      );

      // An empty list selects the VPC default on creation. EFS replaces
      // the complete set on update, so it needs the default group's ID
      // when a stack withdraws its last group.
      // See refs/aws-api-models/models/efs/service/2015-02-01/efs-2015-02-01.json (CreateMountTargetRequest.SecurityGroups).
      const defaultGroups = Effect.fnUntraced(function* (subnet: string) {
        const { Subnets } = yield* describeSubnets({ SubnetIds: [subnet] });
        const vpc = yield* Effect.fromNullishOr(Subnets?.[0]?.VpcId);

        const { SecurityGroups } = yield* describeGroups({
          Filters: [
            { Name: "vpc-id", Values: [vpc] },
            { Name: "group-name", Values: ["default"] },
          ],
        });

        return yield* Schema.decodeUnknownEffect(groups)([
          SecurityGroups?.[0]?.GroupId,
        ]);
      });

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(
          node,
          AWSMountTargetRequestSchema,
        );

        const SecurityGroups = yield* defaultGroups(props.SubnetId).pipe(
          Effect.when(
            Effect.succeed(Arr.isReadonlyArrayEmpty(props.SecurityGroups)),
          ),
          Effect.map(Option.getOrElse(() => props.SecurityGroups)),
        );

        const request = yield* Schema.decodeEffect(
          Schema.toType(CreateMountTargetRequest),
        )({
          ...props,
          SecurityGroups,
        });

        return { request, SecurityGroups };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ request }) =>
          client
            .createMountTarget(request)
            .pipe(
              Effect.flatMap(({ MountTargetId }) =>
                Schema.decodeEffect(identity)({ Id: MountTargetId }),
              ),
            ),
        update: ({ SecurityGroups }, seen) =>
          client
            .modifyMountTargetSecurityGroups({
              MountTargetId: seen.Id,
              SecurityGroups,
            })
            .pipe(
              Effect.when(
                Effect.succeed(
                  !sameGroups(SecurityGroups, seen.SecurityGroups ?? []),
                ),
              ),
            ),
        matches: (
          { request, SecurityGroups },
          { target, SecurityGroups: actual },
        ) =>
          target?.LifeCycleState === "available" &&
          target.FileSystemId === request.FileSystemId &&
          target.SubnetId === request.SubnetId &&
          (request.IpAddress === undefined ||
            target.IpAddress === request.IpAddress) &&
          (request.Ipv6Address === undefined ||
            target.Ipv6Address === request.Ipv6Address) &&
          sameGroups(SecurityGroups, actual ?? []),
        destroy: ({ Id }, { target }) =>
          client.deleteMountTarget({ MountTargetId: Id }).pipe(
            Effect.catchIf(missing, () => Effect.void),
            Effect.when(Effect.succeed(target?.LifeCycleState !== "deleting")),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    EfsMountTargetPolicy,
    EfsMountTargetPolicy.make,
  );
}
