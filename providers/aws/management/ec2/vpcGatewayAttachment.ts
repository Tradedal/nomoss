import { makeEC2Client } from "@nomoss/aws/ec2";
import { Array as Arr, Effect, Match, Option, Schema, Struct } from "effect";
import {
  ResourceModel,
  type ResourceNode,
} from "../../../../src/core/resource/model.js";
import { ResourceLifecycle } from "../../../../src/core/resource/resourceLifecycle.js";
import {
  AWSVPCGatewayAttachmentOutputsSchema,
  AWSVPCGatewayAttachmentRequestSchema,
  AWSVPCGatewayAttachmentResourceSchema,
} from "../../generated/resources/ec2/vpcgatewayattachment.js";

/** The gateway schema requires one gateway because EC2 attaches internet and VPN gateways through different operations. */
const gateway = Schema.Union([
  Schema.Struct({
    InternetGatewayId: Schema.NonEmptyString.pipe(
      Schema.brand("AwsInternetGatewayId"),
    ),
    VpnGatewayId: Schema.optionalKey(Schema.Never),
  }),
  Schema.Struct({
    InternetGatewayId: Schema.optionalKey(Schema.Never),
    VpnGatewayId: Schema.NonEmptyString.pipe(Schema.brand("AwsVpnGatewayId")),
  }),
]);

/** The identity schema distinguishes the two attachment types that can occupy the same VPC. */
const identity = Schema.Struct({
  AttachmentType: Schema.Literals(["InternetGateway", "VpnGateway"]),
  VpcId: Schema.NonEmptyString.pipe(Schema.brand("AwsVpcId")),
});

type Attachment = typeof identity.Type;
type AttachmentObservation = Attachment & { readonly ready?: boolean };

const projectOutputs = ({ AttachmentType, VpcId }: Attachment) => ({
  AttachmentType,
  VpcId,
});
const isReady = ({ ready }: AttachmentObservation) => ready === true;

/**
 * The makeVpcGatewayAttachmentManagement policy confirms that the named
 * gateway is attached to the requested VPC. The VPC's other attachments
 * remain outside the stack's ownership.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-vpcgatewayattachment.json (primaryIdentifier and handlers)
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeInternetGateways and DescribeVpnGateways)
 */
export const makeVpcGatewayAttachmentManagement = Effect.gen(function* () {
  const ec2 = yield* makeEC2Client;
  const model = yield* ResourceModel;
  yield* model.registerOutputsSchema(
    AWSVPCGatewayAttachmentResourceSchema,
    AWSVPCGatewayAttachmentOutputsSchema,
  );

  const prepare = Effect.fn("VpcGatewayAttachment.prepare")(function* (
    node: ResourceNode,
  ) {
    const declared = yield* model.decodeProps(
      node,
      AWSVPCGatewayAttachmentRequestSchema,
    );
    const target = yield* Schema.decodeUnknownEffect(gateway)(declared);
    const AttachmentType = Match.value(target).pipe(
      Match.when(
        { InternetGatewayId: Match.string },
        () => "InternetGateway" as const,
      ),
      Match.orElse(() => "VpnGateway" as const),
    );
    const saved = yield* Schema.decodeEffect(identity)({
      VpcId: declared.VpcId,
      AttachmentType,
    });

    return { target, saved };
  });

  type Configuration = Effect.Success<ReturnType<typeof prepare>>;

  const internetAttachments = (id: string) =>
    ec2
      .describeInternetGateways({
        Filters: [{ Name: "internet-gateway-id", Values: [id] }],
      })
      .pipe(
        Effect.map(({ InternetGateways }) =>
          Arr.flatMap(
            InternetGateways ?? [],
            ({ Attachments }) => Attachments ?? [],
          ),
        ),
      );

  const vpnAttachments = (id: string) =>
    ec2
      .describeVpnGateways({
        Filters: [{ Name: "vpn-gateway-id", Values: [id] }],
      })
      .pipe(
        Effect.map(({ VpnGateways }) =>
          Arr.flatMap(
            VpnGateways ?? [],
            ({ VpcAttachments }) => VpcAttachments ?? [],
          ),
        ),
      );

  const read = ({ saved, target }: Configuration) =>
    Match.value(target).pipe(
      Match.when({ InternetGatewayId: Match.string }, ({ InternetGatewayId }) =>
        internetAttachments(InternetGatewayId),
      ),
      Match.orElse(({ VpnGatewayId }) => vpnAttachments(VpnGatewayId)),
      Effect.map((attachments) =>
        Arr.findFirst(
          attachments,
          ({ VpcId, State }) => VpcId === saved.VpcId && State !== "detached",
        ).pipe(
          Option.map(
            ({ State }): AttachmentObservation => ({
              ...saved,
              ready: State === "attached" || State === "available",
            }),
          ),
        ),
      ),
    );

  const lifecycle = yield* ResourceLifecycle.make(
    {
      identity,
      projectOutputs,
      lookup: (_, node) => prepare(node).pipe(Effect.flatMap(read)),
    },
    "2 minutes",
  );

  /**
   * The attach helper submits the request for the declared gateway type.
   * A saved create checkpoint lets the stack resume confirmation after AWS
   * accepts the request.
   *
   * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (AttachInternetGateway and AttachVpnGateway)
   */
  const attach = ({ target, saved }: Configuration) =>
    Match.value(target).pipe(
      Match.when({ InternetGatewayId: Match.string }, ({ InternetGatewayId }) =>
        ec2.attachInternetGateway({
          InternetGatewayId,
          VpcId: saved.VpcId,
        }),
      ),
      Match.orElse(({ VpnGatewayId }) =>
        ec2
          .attachVpnGateway({
            VpnGatewayId,
            VpcId: saved.VpcId,
          })
          .pipe(Effect.asVoid),
      ),
      Effect.map(() => saved),
    );

  const remove = lifecycle.remove(
    ({ VpcId }, node) =>
      prepare(node).pipe(
        Effect.flatMap(({ target }) =>
          Match.value(target).pipe(
            Match.when(
              { InternetGatewayId: Match.string },
              ({ InternetGatewayId }) =>
                ec2.detachInternetGateway({ InternetGatewayId, VpcId }),
            ),
            Match.orElse(({ VpnGatewayId }) =>
              ec2.detachVpnGateway({ VpnGatewayId, VpcId }),
            ),
          ),
        ),
      ),
    {},
  );

  const confirmUpdate = lifecycle.update(() => Effect.succeed(isReady));

  /**
   * The update helper releases the previous gateway before attaching a new
   * one. Confirmation uses the requested attachment type because switching
   * between internet and VPN gateways changes the Registry identifier.
   *
   * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-vpcgatewayattachment.json (primaryIdentifier and update handler)
   */
  const update = Effect.fn("VpcGatewayAttachment.update")(function* (
    command: Parameters<typeof confirmUpdate>[0],
  ) {
    const { node, current } = command;
    const previous = yield* prepare(current);
    const next = yield* prepare(node);
    const changed = !Schema.toEquivalence(gateway)(
      previous.target,
      next.target,
    );

    yield* remove({ node: current }).pipe(Effect.when(Effect.succeed(changed)));
    yield* read(next).pipe(
      Effect.flatMap(
        Option.match({
          onNone: () => attach(next).pipe(Effect.asVoid),
          onSome: () => Effect.void,
        }),
      ),
    );
    const expected = yield* model.withOutputs(
      current,
      projectOutputs(next.saved),
    );

    return yield* confirmUpdate(Struct.assign(command, { current: expected }));
  });

  return ResourceLifecycle.execute(
    ResourceLifecycle.commands({
      Create: lifecycle.create(
        (node) => prepare(node).pipe(Effect.flatMap(attach)),
        {
          checkpoint: identity,
          matches: (_, observed) => isReady(observed),
        },
      ),
      Read: (command) => lifecycle.observe(command),
      Update: update,
      Destroy: remove,
    }),
  );
});
