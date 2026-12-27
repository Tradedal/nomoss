import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  CreateNetworkAclEntryRequest,
  DeleteNetworkAclEntryRequest,
  NetworkAclEntry,
} from "@nomoss/aws-sdk/ec2/schemas";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Result,
  Schema,
  Struct,
} from "effect";
import { IpInterface, IpNetwork } from "effect/net";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import {
  type AWSNetworkAclEntryRequest,
  AWSNetworkAclEntryRequestSchema,
} from "../../generated/resources/ec2/networkaclentry.js";
import { containsSettings } from "../resourceRequest.js";
import { ec2NetworkAcls } from "./networkAcl.js";

// EC2 returns no ID after creation. Its deletion key distinguishes the
// two directions even when both rules have the same number.
// See refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json
// (DeleteNetworkAclEntryRequest) and refs/effect/packages/effect/src/Schema.ts (fromJsonString).
const key = Schema.fromJsonString(Schema.toType(DeleteNetworkAclEntryRequest));
const identity = Schema.Struct({
  Id: Schema.NonEmptyString.pipe(Schema.brand("AwsNetworkAclEntryId")),
});
const observation = identity.pipe(
  Schema.fieldsAssign({
    entry: Schema.optionalKey(Schema.toType(NetworkAclEntry)),
  }),
);

class InvalidNetworkAclEntry extends Data.TaggedError(
  "InvalidNetworkAclEntry",
)<{
  readonly message: string;
}> {}

// EC2 reserves positions above 32766. A rule must occupy a whole position
// because its number and direction identify it on later writes.
// See refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json
// (CreateNetworkAclEntryRequest.RuleNumber) and refs/effect/packages/effect/src/Schema.ts (Int and isBetween).
const validRuleNumber = Schema.is(
  Schema.Int.check(Schema.isBetween({ minimum: 1, maximum: 32766 })),
);

// EC2 reports the network prefix even when the caller includes host bits.
// See refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json
// (CreateNetworkAclEntryRequest.CidrBlock) and refs/effect/packages/effect/src/net/IpNetwork.ts (fromInterface).
const network = ({ CidrBlock, Ipv6CidrBlock }: AWSNetworkAclEntryRequest) =>
  Match.value({ CidrBlock, Ipv6CidrBlock }).pipe(
    Match.when(
      { CidrBlock: Match.string, Ipv6CidrBlock: undefined },
      ({ CidrBlock }) =>
        IpInterface.ipv4FromString(CidrBlock, { prefix: "required" }).pipe(
          Result.map((address) => ({
            CidrBlock: IpNetwork.format(IpNetwork.fromInterface(address)),
          })),
        ),
    ),
    Match.when(
      { CidrBlock: undefined, Ipv6CidrBlock: Match.string },
      ({ Ipv6CidrBlock }) =>
        IpInterface.ipv6FromString(Ipv6CidrBlock, { prefix: "required" }).pipe(
          Result.map((address) => ({
            Ipv6CidrBlock: IpNetwork.format(IpNetwork.fromInterface(address)),
          })),
        ),
    ),
    Match.orElse(() =>
      Result.fail(
        new InvalidNetworkAclEntry({
          message: "Specify exactly one IPv4 or IPv6 network for the ACL rule.",
        }),
      ),
    ),
    Effect.fromResult,
  );

/**
 * EC2 replaces a rule in its existing position when the action or packet
 * filter changes. A change of ACL, direction or number needs a new entry
 * before the old one can be removed.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-networkaclentry.json (createOnlyProperties)
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateNetworkAclEntryRequest and ReplaceNetworkAclEntry)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class NetworkAclEntryPolicy extends Context.Service<NetworkAclEntryPolicy>()(
  "@nomoss/aws-provider/management/ec2/networkAclEntry/NetworkAclEntryPolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const resources = yield* ResourceLifecycle;
      const model = yield* ResourceModel;
      const acls = yield* ec2NetworkAcls;

      const lookup = Effect.fnUntraced(function* ({
        Id,
      }: typeof identity.Type) {
        const { NetworkAclId, Egress, RuleNumber } =
          yield* Schema.decodeEffect(key)(Id);
        const acl = yield* acls.byId(NetworkAclId);

        return yield* acl.pipe(
          Option.flatMap(({ Entries }) =>
            Arr.findFirst(
              Entries ?? [],
              (entry) =>
                entry.RuleNumber === RuleNumber && entry.Egress === Egress,
            ),
          ),
          Option.map((entry) =>
            Schema.decodeEffect(observation)({ Id, entry }),
          ),
          Effect.transposeOption,
        );
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: ({ Id }) => ({ Id }),
        },
        "2 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(
          node,
          AWSNetworkAclEntryRequestSchema,
        );
        const cidr = yield* network(props);
        const { Protocol, Icmp, PortRange, RuleNumber, ...settings } = props;
        const ports = Protocol === 6 || Protocol === 17;
        const icmp =
          Protocol === 1 ||
          (Protocol === 58 && props.Ipv6CidrBlock !== undefined);

        yield* Effect.fail(
          new InvalidNetworkAclEntry({
            message:
              "Choose an integer from 1 through 32766 for the ACL rule number.",
          }),
        ).pipe(Effect.when(Effect.succeed(!validRuleNumber(RuleNumber))));

        yield* Effect.fail(
          new InvalidNetworkAclEntry({
            message:
              "Specify the TCP or UDP port range or the ICMP type and code for this protocol.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              (ports &&
                (PortRange?.From === undefined ||
                  PortRange.To === undefined)) ||
                (icmp && (Icmp?.Type === undefined || Icmp.Code === undefined)),
            ),
          ),
        );

        const filter = Match.value({ ports, icmp }).pipe(
          Match.when({ ports: true }, () => ({ PortRange })),
          Match.when({ icmp: true }, () => ({ Icmp })),
          Match.orElse(() => ({})),
        );
        const request = yield* Schema.decodeUnknownEffect(
          CreateNetworkAclEntryRequest,
        )({
          ...settings,
          ...cidr,
          ...filter,
          RuleNumber,
          Egress: props.Egress ?? false,
          Protocol: String(Protocol),
        });
        const Id = yield* Schema.encodeEffect(key)(
          Struct.pick(request, ["NetworkAclId", "Egress", "RuleNumber"]),
        );
        const saved = yield* Schema.decodeEffect(identity)({ Id });

        return {
          request,
          saved,
          expected: Struct.omit(request, ["NetworkAclId"]),
        };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ request, saved }) =>
          ec2.createNetworkAclEntry(request).pipe(Effect.map(() => saved)),
        update: ({ request }) => ec2.replaceNetworkAclEntry(request),
        matches: ({ expected }, { entry }) => containsSettings(expected, entry),
        destroy: ({ Id }) =>
          Schema.decodeEffect(key)(Id).pipe(
            Effect.flatMap((request) => ec2.deleteNetworkAclEntry(request)),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    NetworkAclEntryPolicy,
    NetworkAclEntryPolicy.make,
  );
}
