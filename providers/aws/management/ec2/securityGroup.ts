import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  CreateSecurityGroupRequest,
  IpPermission,
  SecurityGroup,
} from "@nomoss/aws-sdk/ec2/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Option,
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
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import {
  AWSSecurityGroupOutputsSchema,
  AWSSecurityGroupRequestSchema,
} from "../../generated/resources/ec2/securitygroup.js";
import { AwsResourceEntries } from "../resourceEntries.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { containsSettings } from "../resourceRequest.js";
import { ec2ResourceTags } from "./resourceTags.js";
import { egressPermission, ingressPermission } from "./securityGroupRule.js";

const identity = AWSSecurityGroupOutputsSchema.mapFields((fields) => ({
  Id: Schema.requiredKey(fields.Id)
    .check(Schema.isNonEmpty())
    .pipe(Schema.brand("AwsSecurityGroupId")),
}));

const observation = identity.pipe(
  Schema.fieldsAssign({
    group: Schema.optionalKey(Schema.toType(SecurityGroup)),
  }),
);
const decode = Schema.decodeUnknownEffect(observation);
const missing = AwsServiceError.hasCode("InvalidGroup.NotFound");

/**
 * EC2 can grant unrestricted outbound traffic before the stack authorizes
 * individual destinations. The VPC determines whether the new group also
 * has an IPv6 rule. Revoke only the defaults present on the new group.
 *
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-ec2/lib/security-group.ts (addDefaultEgressRule)
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (RevokeSecurityGroupEgress)
 */
const initialEgress: ReadonlyArray<IpPermission> = [
  { IpProtocol: "-1", IpRanges: [{ CidrIp: "0.0.0.0/0" }] },
  { IpProtocol: "-1", Ipv6Ranges: [{ CidrIpv6: "::/0" }] },
];

/**
 * EC2 groups peers that share a protocol and port range. An inline
 * declaration owns one peer. A withdrawal must preserve the others,
 * including any rules declared separately on the same group.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (IpPermission and DescribeSecurityGroups)
 */
const hasPermission = (
  declared: IpPermission,
  observed: ReadonlyArray<IpPermission>,
) => {
  const protocol = Struct.pick(declared, ["IpProtocol", "FromPort", "ToPort"]);
  const peerTypes = [
    "IpRanges",
    "Ipv6Ranges",
    "PrefixListIds",
    "UserIdGroupPairs",
  ] as const;

  return Arr.some(observed, (actual) => {
    const samePorts = containsSettings(protocol, actual);
    const samePeer = Arr.every(peerTypes, (key) =>
      (declared[key] ?? []).every((peer) =>
        (actual[key] ?? []).some(
          (value) =>
            containsSettings(peer, value) &&
            (peer.Description ?? "") === (value.Description ?? ""),
        ),
      ),
    );

    return samePorts && samePeer;
  });
};

const permission = Schema.toType(IpPermission);
const permissionKey = Schema.encodeSync(Schema.fromJsonString(permission));

/**
 * Standalone rules receive the group ID only after the initial permissions
 * match the declaration. Later updates withdraw only the inline permissions
 * that the stack previously declared.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateSecurityGroup, DescribeSecurityGroups, DeleteSecurityGroup)
 */
export class SecurityGroupPolicy extends Context.Service<SecurityGroupPolicy>()(
  "@nomoss/aws-provider/management/ec2/securityGroup/SecurityGroupPolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const generate = yield* makeAwsResourceName;
      const tags = yield* ec2ResourceTags("security-group");

      const entries = (yield* AwsResourceEntries).forEntries(
        "Security group permissions",
        permissionKey,
        Schema.toEquivalence(permission),
      );
      const defaults = yield* entries.prepare(initialEgress);

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Id }) =>
            ec2.describeSecurityGroups({ GroupIds: [Id] }).pipe(
              Effect.flatMap(({ SecurityGroups }) =>
                Arr.head(SecurityGroups ?? []).pipe(
                  Option.map((group) => decode({ Id: group.GroupId, group })),
                  Effect.transposeOption,
                ),
              ),
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ Id }) =>
              new ResourceIdentityMismatch({
                property: "Id",
                expected: Id,
                actual: null,
              }),
          },
          projectOutputs: ({ Id }) => ({ Id, GroupId: Id }),
        },
        "3 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(
          node,
          AWSSecurityGroupRequestSchema,
        );

        const GroupName = yield* resolveAwsResourceName(
          generate,
          node,
          props.GroupName,
        );

        const owned = yield* tags.prepare(props.Tags ?? []);
        const specifications = tags.specifications(owned);

        const request = yield* Schema.decodeEffect(
          Schema.toType(CreateSecurityGroupRequest),
        )({
          ...props,
          GroupName,
          Description: props.GroupDescription,
          ...specifications,
        });

        const ingress = yield* Effect.forEach(
          props.SecurityGroupIngress ?? [],
          ingressPermission,
        ).pipe(Effect.flatMap(entries.prepare));

        const egress = yield* Effect.forEach(
          props.SecurityGroupEgress ?? [],
          egressPermission,
        ).pipe(Effect.flatMap(entries.prepare));

        return { request, owned, ingress, egress };
      });

      const prepareChange = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const next = yield* prepare(node);

        const prior = yield* update.pipe(
          Option.map(({ current }) => prepare(current)),
          Effect.transposeOption,
        );
        const previous = Option.getOrUndefined(prior);

        const compare = (
          desired: typeof next.ingress,
          applied: typeof next.ingress,
        ) => {
          const change = entries.compare(desired, applied);
          const managed = Record.values({ ...applied, ...desired });

          return (observed: ReadonlyArray<IpPermission> = []) => {
            const live = Arr.filter(managed, (entry) =>
              hasPermission(entry, observed),
            );

            return {
              confirmed: change.matches(live),
              writes: change.planChanges(Effect.succeed(live)),
            };
          };
        };

        const ingress = compare(next.ingress, previous?.ingress ?? {});
        const egress = compare(next.egress, previous?.egress ?? defaults);

        const tagChange = (id: typeof identity.Type.Id) =>
          tags.reconcile(id, next.owned, previous?.owned);

        return { request: next.request, ingress, egress, tagChange };
      });

      const apply = Effect.fnUntraced(function* (
        desired: Effect.Success<ReturnType<typeof prepareChange>>,
        { Id: GroupId, group }: typeof observation.Type,
      ) {
        const ingress = desired.ingress(group?.IpPermissions);
        const egress = desired.egress(group?.IpPermissionsEgress);

        const directions = [
          {
            writes: egress.writes,
            revoke: ec2.revokeSecurityGroupEgress,
            authorize: ec2.authorizeSecurityGroupEgress,
          },
          {
            writes: ingress.writes,
            revoke: ec2.revokeSecurityGroupIngress,
            authorize: ec2.authorizeSecurityGroupIngress,
          },
        ];

        yield* Effect.forEach(
          directions,
          ({ writes, revoke, authorize }) =>
            Stream.runForEach(writes, ({ removed, changed }) =>
              Effect.gen(function* () {
                yield* revoke({ GroupId, IpPermissions: removed }).pipe(
                  Effect.when(Effect.succeed(removed.length > 0)),
                );

                yield* authorize({ GroupId, IpPermissions: changed }).pipe(
                  Effect.when(Effect.succeed(changed.length > 0)),
                );
              }),
            ),
          { discard: true },
        );

        yield* desired.tagChange(GroupId).apply(group ?? {});
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare: prepareChange,
        create: ({ request }) =>
          ec2
            .createSecurityGroup(request)
            .pipe(Effect.flatMap(({ GroupId }) => decode({ Id: GroupId }))),
        matches: (desired, { Id, group }) => {
          const ingress = desired.ingress(group?.IpPermissions);
          const egress = desired.egress(group?.IpPermissionsEgress);

          return (
            ingress.confirmed &&
            egress.confirmed &&
            desired.tagChange(Id).matches(group ?? {})
          );
        },
        configureAfterCreate: apply,
        update: apply,
        destroy: ({ Id }) =>
          ec2
            .deleteSecurityGroup({ GroupId: Id })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    SecurityGroupPolicy,
    SecurityGroupPolicy.make,
  );
}
