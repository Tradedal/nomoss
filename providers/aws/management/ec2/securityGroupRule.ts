import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  AuthorizeSecurityGroupEgressRequest,
  AuthorizeSecurityGroupIngressRequest,
  SecurityGroupRule,
  SecurityGroupRuleDescription,
  type UserIdGroupPair1,
} from "@nomoss/aws-sdk/ec2/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import {
  type AWSSecurityGroupEgressRequest,
  AWSSecurityGroupEgressRequestSchema,
} from "../../generated/resources/ec2/securitygroupegress.js";
import {
  type AWSSecurityGroupIngressRequest,
  AWSSecurityGroupIngressRequestSchema,
} from "../../generated/resources/ec2/securitygroupingress.js";

const identity = Schema.Struct({
  Id: Schema.requiredKey(
    SecurityGroupRuleDescription.fields.SecurityGroupRuleId,
  )
    .check(Schema.isNonEmpty())
    .pipe(Schema.brand("AwsSecurityGroupRuleId")),
});
const observation = identity.pipe(
  Schema.fieldsAssign({
    rule: Schema.optionalKey(Schema.toType(SecurityGroupRule)),
  }),
);
const decodeRule = (rule: SecurityGroupRule) =>
  Schema.decodeUnknownEffect(observation)({
    Id: rule.SecurityGroupRuleId,
    rule,
  });
const groupId = ({ rule }: typeof observation.Type) =>
  Schema.decodeUnknownEffect(
    AWSSecurityGroupEgressRequestSchema.fields.GroupId,
  )(rule?.GroupId);
const ruleMissing = AwsServiceError.hasCode(
  "InvalidSecurityGroupRuleId.NotFound",
  "InvalidPermission.NotFound",
  "InvalidGroup.NotFound",
);

class InvalidSecurityGroupRulePeer extends Data.TaggedError(
  "InvalidSecurityGroupRulePeer",
)<{ readonly message: string }> {}

const ruleDescription = (Description: string | undefined) =>
  Option.match(Option.fromUndefinedOr(Description), {
    onNone: () => ({}),
    onSome: (Description) => ({ Description }),
  });

/**
 * EC2 can create several rules from one permission request. Each standalone
 * declaration owns one rule ID, so the request must contain exactly one peer
 * before it can be sent.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (IpPermission and AuthorizeSecurityGroupIngressResult)
 */
const singlePermission = Effect.fnUntraced(function* (
  fields:
    | AWSSecurityGroupIngressRequest
    | Omit<AWSSecurityGroupEgressRequest, "GroupId">,
  PrefixListId:
    | AWSSecurityGroupIngressRequest["SourcePrefixListId"]
    | AWSSecurityGroupEgressRequest["DestinationPrefixListId"],
  group: UserIdGroupPair1,
) {
  const description = ruleDescription(fields.Description);

  const peers = Arr.getSomes([
    Option.map(Option.fromUndefinedOr(fields.CidrIp), (CidrIp) => ({
      IpRanges: [{ CidrIp, ...description }],
    })),
    Option.map(Option.fromUndefinedOr(fields.CidrIpv6), (CidrIpv6) => ({
      Ipv6Ranges: [{ CidrIpv6, ...description }],
    })),
    Option.map(Option.fromUndefinedOr(PrefixListId), (PrefixListId) => ({
      PrefixListIds: [{ PrefixListId, ...description }],
    })),
    Option.map(
      Option.liftPredicate(
        group,
        ({ GroupId, GroupName }) =>
          GroupId !== undefined || GroupName !== undefined,
      ),
      ({ GroupId, GroupName, UserId }) => ({
        UserIdGroupPairs: [
          Record.filter(
            { GroupId, GroupName, UserId, Description: fields.Description },
            Predicate.isNotUndefined,
          ),
        ],
      }),
    ),
  ]);

  const peer = yield* Arr.head(peers).pipe(
    Option.filter(() => peers.length === 1),
    Effect.fromOption(
      () =>
        new InvalidSecurityGroupRulePeer({
          message:
            "Specify exactly one CIDR, prefix list, or security group for a security group rule.",
        }),
    ),
  );

  return Struct.assign(
    Struct.pick(fields, ["IpProtocol", "FromPort", "ToPort"]),
    peer,
  );
});

/**
 * Inline rules and standalone rules can identify a source group by its
 * ID or name. The owner ID disambiguates groups in other accounts.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (UserIdGroupPair)
 */
export const ingressPermission = (props: AWSSecurityGroupIngressRequest) =>
  singlePermission(
    props,
    props.SourcePrefixListId,
    Record.filter(
      {
        GroupId: props.SourceSecurityGroupId,
        GroupName: props.SourceSecurityGroupName,
        UserId: props.SourceSecurityGroupOwnerId,
      },
      Predicate.isNotUndefined,
    ),
  );

/**
 * An outbound rule can select a destination before EC2 assigns the ID
 * of the group that will own the rule.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (IpPermission)
 */
export const egressPermission = (
  props: Omit<AWSSecurityGroupEgressRequest, "GroupId">,
) =>
  singlePermission(
    props,
    props.DestinationPrefixListId,
    Record.filter(
      { GroupId: props.DestinationSecurityGroupId },
      Predicate.isNotUndefined,
    ),
  );

/**
 * EC2 assigns each rule an ID when it authorizes the permission. The stack
 * uses that ID to update the rule's description and withdraw the permission
 * without changing other rules in the group.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeSecurityGroupRules, UpdateSecurityGroupRuleDescriptionsIngress, and RevokeSecurityGroupEgress)
 */
const makeRulePolicy = Effect.fnUntraced(function* (
  direction: "ingress" | "egress",
) {
  const ec2 = yield* makeEC2Client;
  const model = yield* ResourceModel;
  const resources = yield* ResourceLifecycle;

  const prepareIngress = Effect.fnUntraced(function* (node: ResourceNode) {
    const props = yield* model.decodeProps(
      node,
      AWSSecurityGroupIngressRequestSchema,
    );

    const permission = yield* ingressPermission(props);

    const request = yield* Schema.decodeEffect(
      Schema.toType(AuthorizeSecurityGroupIngressRequest),
    )(
      Struct.assign(Struct.pick(props, ["GroupId", "GroupName"]), {
        IpPermissions: [permission],
      }),
    );

    return {
      Description: props.Description,
      submit: ec2.authorizeSecurityGroupIngress(request),
    };
  });

  const prepareEgress = Effect.fnUntraced(function* (node: ResourceNode) {
    const props = yield* model.decodeProps(
      node,
      AWSSecurityGroupEgressRequestSchema,
    );

    const permission = yield* egressPermission(props);

    const request = yield* Schema.decodeEffect(
      Schema.toType(AuthorizeSecurityGroupEgressRequest),
    )({
      GroupId: props.GroupId,
      IpPermissions: [permission],
    });

    return {
      Description: props.Description,
      submit: ec2.authorizeSecurityGroupEgress(request),
    };
  });

  const operations = Match.value(direction).pipe(
    Match.when("ingress", () => ({
      prepare: prepareIngress,
      describe: ec2.updateSecurityGroupRuleDescriptionsIngress,
      revoke: ec2.revokeSecurityGroupIngress,
    })),
    Match.when("egress", () => ({
      prepare: prepareEgress,
      describe: ec2.updateSecurityGroupRuleDescriptionsEgress,
      revoke: ec2.revokeSecurityGroupEgress,
    })),
    Match.exhaustive,
  );

  const lifecycle = resources.forResource(
    {
      identity,
      lookup: ({ Id }) =>
        ec2.describeSecurityGroupRules({ SecurityGroupRuleIds: [Id] }).pipe(
          Effect.flatMap(({ SecurityGroupRules }) =>
            Arr.head(SecurityGroupRules ?? []).pipe(
              Option.map(decodeRule),
              Effect.transposeOption,
            ),
          ),
          Effect.catchIf(ruleMissing, () => Effect.succeedNone),
        ),
      projectOutputs: ({ Id }) => ({ Id }),
      ownership: {
        matches: (saved, seen) =>
          saved.Id === seen.Id &&
          seen.rule?.IsEgress === (direction === "egress"),
        onMismatch: ({ Id }) =>
          new ResourceIdentityMismatch({
            property: "Id",
            expected: Id,
            actual: null,
          }),
      },
    },
    "3 minutes",
  );

  return lifecycle.direct({
    checkpoint: identity,
    prepare: operations.prepare,
    create: ({ submit }) =>
      submit.pipe(
        Effect.flatMap(({ SecurityGroupRules }) =>
          Effect.fromOption(Arr.head(SecurityGroupRules ?? [])),
        ),
        Effect.flatMap(decodeRule),
      ),
    matches: ({ Description }, actual) =>
      (Description ?? "") === (actual.rule?.Description ?? ""),
    update: Effect.fnUntraced(function* ({ Description }, actual) {
      const GroupId = yield* groupId(actual);

      yield* operations.describe({
        GroupId,
        SecurityGroupRuleDescriptions: [
          Record.filter(
            { SecurityGroupRuleId: actual.Id, Description },
            Predicate.isNotUndefined,
          ),
        ],
      });
    }),
    destroy: Effect.fnUntraced(function* ({ Id }, actual) {
      const GroupId = yield* groupId(actual);

      yield* operations
        .revoke({ GroupId, SecurityGroupRuleIds: [Id] })
        .pipe(Effect.catchIf(ruleMissing, () => Effect.void));
    }),
  });
});

/**
 * An ingress rule's ID lets the stack remove an inbound permission while
 * the security group and its other permissions stay available.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (RevokeSecurityGroupIngress)
 */
export class SecurityGroupIngressPolicy extends Context.Service<SecurityGroupIngressPolicy>()(
  "@nomoss/aws-provider/management/ec2/securityGroupRule/SecurityGroupIngressPolicy",
  { make: makeRulePolicy("ingress") },
) {
  static readonly layer = Layer.effect(
    SecurityGroupIngressPolicy,
    SecurityGroupIngressPolicy.make,
  );
}

/**
 * An egress rule's ID lets the stack remove an outbound permission without
 * replacing its group's separate routes to other destinations.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (RevokeSecurityGroupEgress)
 */
export class SecurityGroupEgressPolicy extends Context.Service<SecurityGroupEgressPolicy>()(
  "@nomoss/aws-provider/management/ec2/securityGroupRule/SecurityGroupEgressPolicy",
  { make: makeRulePolicy("egress") },
) {
  static readonly layer = Layer.effect(
    SecurityGroupEgressPolicy,
    SecurityGroupEgressPolicy.make,
  );
}
