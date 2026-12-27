import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Schema,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSSubnetNetworkAclAssociationRequestSchema } from "../../generated/resources/ec2/subnetnetworkaclassociation.js";
import { ec2NetworkAcls } from "./networkAcl.js";

const identity = Schema.Struct({
  AssociationId: Schema.NonEmptyString.pipe(
    Schema.brand("AwsNetworkAclAssociationId"),
  ),
});

const observation = identity.pipe(
  Schema.fieldsAssign({ VpcId: Schema.optionalKey(Schema.NonEmptyString) }),
);

class NetworkAclAssociationConflict extends Data.TaggedError(
  "NetworkAclAssociationConflict",
)<{
  readonly message: string;
}> {}

/**
 * Every subnet starts on its VPC's default ACL. A stack can replace that
 * assignment with a custom ACL. EC2 issues a new association ID on every
 * change, so teardown restores the default only while the saved ID still
 * identifies the subnet's assignment.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (ReplaceNetworkAclAssociation, DescribeNetworkAclsRequest.Filters)
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-subnetnetworkaclassociation.json (replacementStrategy)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class SubnetNetworkAclAssociationPolicy extends Context.Service<SubnetNetworkAclAssociationPolicy>()(
  "@nomoss/aws-provider/management/ec2/subnetNetworkAclAssociation/SubnetNetworkAclAssociationPolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const resources = yield* ResourceLifecycle;
      const model = yield* ResourceModel;
      const acls = yield* ec2NetworkAcls;

      const declared = (node: ResourceNode) =>
        model.decodeProps(node, AWSSubnetNetworkAclAssociationRequestSchema);

      const defaultAcl = (vpc: string) =>
        acls
          .find([
            { Name: "vpc-id", Values: [vpc] },
            { Name: "default", Values: ["true"] },
          ])
          .pipe(
            Effect.flatMap((found) =>
              found.pipe(
                Option.filter(
                  (acl) => acl.IsDefault === true && acl.VpcId === vpc,
                ),
                Effect.fromOption(
                  () =>
                    new NetworkAclAssociationConflict({
                      message:
                        "EC2 did not identify the VPC's default ACL for this subnet.",
                    }),
                ),
              ),
            ),
          );

      const lookup = Effect.fnUntraced(function* (
        { AssociationId }: typeof identity.Type,
        node: ResourceNode,
      ) {
        const { SubnetId, NetworkAclId } = yield* declared(node);
        const current = yield* acls.byId(NetworkAclId);

        return yield* current.pipe(
          Option.filter(
            (acl) =>
              acl.Associations?.some(
                (link) =>
                  link.SubnetId === SubnetId &&
                  link.NetworkAclAssociationId === AssociationId,
              ) ?? false,
          ),
          Option.map((acl) =>
            Schema.decodeEffect(observation)({
              AssociationId,
              VpcId: acl.VpcId,
            }),
          ),
          Effect.transposeOption,
        );
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: ({ AssociationId }) => ({ AssociationId }),
        },
        "2 minutes",
      );

      return lifecycle.direct({
        checkpoint: identity,
        prepare: declared,
        create: Effect.fnUntraced(function* ({ SubnetId, NetworkAclId }) {
          const target = yield* acls.byId(NetworkAclId);
          const vpc = yield* target.pipe(
            Option.filter((acl) => acl.IsDefault === false),
            Option.flatMap((acl) => Option.fromUndefinedOr(acl.VpcId)),
            Effect.fromOption(
              () =>
                new NetworkAclAssociationConflict({
                  message: "The assignment must target a custom network ACL.",
                }),
            ),
          );
          const source = yield* defaultAcl(vpc);
          const AssociationId = yield* Arr.findFirst(
            source.Associations ?? [],
            (link) => link.SubnetId === SubnetId,
          ).pipe(
            Option.flatMap((link) =>
              Option.fromUndefinedOr(link.NetworkAclAssociationId),
            ),
            Effect.fromOption(
              () =>
                new NetworkAclAssociationConflict({
                  message:
                    "A subnet assignment requires the VPC default ACL as its source and a custom ACL as its target.",
                }),
            ),
          );
          const { NewAssociationId } = yield* ec2.replaceNetworkAclAssociation({
            AssociationId,
            NetworkAclId,
          });

          return yield* Schema.decodeUnknownEffect(identity)({
            AssociationId: NewAssociationId,
          });
        }),
        matches: (_, seen) => seen.VpcId !== undefined,
        destroy: Effect.fnUntraced(function* ({ AssociationId }, seen) {
          const vpc = yield* Effect.fromNullishOr(seen.VpcId);
          const fallback = yield* defaultAcl(vpc);
          const NetworkAclId = yield* Effect.fromNullishOr(
            fallback.NetworkAclId,
          );

          yield* ec2.replaceNetworkAclAssociation({
            AssociationId,
            NetworkAclId,
          });
        }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    SubnetNetworkAclAssociationPolicy,
    SubnetNetworkAclAssociationPolicy.make,
  );
}
