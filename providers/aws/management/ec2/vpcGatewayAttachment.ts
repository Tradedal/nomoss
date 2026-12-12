import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Match,
  Option,
  Schema,
  Stream,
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
import { AWSVPCGatewayAttachmentRequestSchema } from "../../generated/resources/ec2/vpcgatewayattachment.js";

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
 * A stack owns the attachment between its named gateway and VPC. The same VPC
 * can hold separate internet and VPN gateway attachments, and a change or
 * removal applies to the gateway named in the saved declaration.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-vpcgatewayattachment.json (primaryIdentifier and handlers)
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeInternetGateways and DescribeVpnGateways)
 */
export class VpcGatewayAttachmentPolicy extends Context.Service<VpcGatewayAttachmentPolicy>()(
  "@nomoss/aws-provider/management/ec2/vpcGatewayAttachment/VpcGatewayAttachmentPolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const model = yield* ResourceModel;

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

      const internetAttachments = (InternetGatewayId: string) =>
        ec2
          .describeInternetGateways({
            Filters: [
              { Name: "internet-gateway-id", Values: [InternetGatewayId] },
            ],
          })
          .pipe(
            Effect.flatMap(({ InternetGateways }) =>
              Arr.head(InternetGateways ?? []).pipe(
                Option.map((gateway) =>
                  Effect.succeed(gateway).pipe(
                    Effect.filterOrFail(
                      (gateway) =>
                        gateway.InternetGatewayId === InternetGatewayId,
                      (gateway) =>
                        new ResourceIdentityMismatch({
                          property: "InternetGatewayId",
                          expected: InternetGatewayId,
                          actual: gateway.InternetGatewayId ?? null,
                        }),
                    ),
                    Effect.map((gateway) => gateway.Attachments ?? []),
                  ),
                ),
                Effect.transposeOption,
              ),
            ),
            Effect.map(Option.getOrElse(() => [])),
          );

      const vpnAttachments = (VpnGatewayId: string) =>
        ec2
          .describeVpnGateways({
            Filters: [{ Name: "vpn-gateway-id", Values: [VpnGatewayId] }],
          })
          .pipe(
            Effect.flatMap(({ VpnGateways }) =>
              Arr.head(VpnGateways ?? []).pipe(
                Option.map((gateway) =>
                  Effect.succeed(gateway).pipe(
                    Effect.filterOrFail(
                      (gateway) => gateway.VpnGatewayId === VpnGatewayId,
                      (gateway) =>
                        new ResourceIdentityMismatch({
                          property: "VpnGatewayId",
                          expected: VpnGatewayId,
                          actual: gateway.VpnGatewayId ?? null,
                        }),
                    ),
                    Effect.map((gateway) => gateway.VpcAttachments ?? []),
                  ),
                ),
                Effect.transposeOption,
              ),
            ),
            Effect.map(Option.getOrElse(() => [])),
          );

      const readAttachment = ({ saved, target }: Configuration) =>
        Match.value(target).pipe(
          Match.when(
            { InternetGatewayId: Match.string },
            ({ InternetGatewayId }) => internetAttachments(InternetGatewayId),
          ),
          Match.orElse(({ VpnGatewayId }) => vpnAttachments(VpnGatewayId)),
          Effect.map((attachments) =>
            Arr.findFirst(
              attachments,
              ({ VpcId, State }) =>
                VpcId === saved.VpcId && State !== "detached",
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

      const resourceLifecycle = yield* ResourceLifecycle;
      const lifecycle = resourceLifecycle.forResource(
        {
          identity,
          projectOutputs,
          lookup: (owned, node) =>
            prepare(node).pipe(
              Effect.flatMap((configuration) =>
                Effect.forEach(
                  ["AttachmentType", "VpcId"] as const,
                  (property) =>
                    Effect.fail(
                      new ResourceIdentityMismatch({
                        property,
                        expected: owned[property],
                        actual: configuration.saved[property],
                      }),
                    ).pipe(
                      Effect.when(
                        Effect.succeed(
                          owned[property] !== configuration.saved[property],
                        ),
                      ),
                    ),
                  { discard: true },
                ).pipe(Effect.andThen(readAttachment(configuration))),
              ),
            ),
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
          Match.when(
            { InternetGatewayId: Match.string },
            ({ InternetGatewayId }) =>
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

      /**
       * The destroy service method uses the last confirmed gateway. A gateway
       * from an unfinished update can already belong to another stack or to
       * a network managed outside Nomoss.
       *
       * @see ../../../../docs/application/resource-operations.md (Remove a resource)
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DetachInternetGateway and DetachVpnGateway)
       */
      const destroy = lifecycle.remove(({ identity: { VpcId }, node }) =>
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
      );

      /**
       * The update service method releases the previous gateway before attaching a new
       * one. Confirmation uses the requested attachment type because switching
       * between internet and VPN gateways changes the Registry identifier.
       *
       * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-vpcgatewayattachment.json (primaryIdentifier and update handler)
       */
      const update = Effect.fn("VpcGatewayAttachment.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { previous, next } = yield* Effect.all({
          previous: prepare(current),
          next: prepare(node),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        yield* Effect.fail(
          new ResourceUpdateRejected({
            cause: new ResourceIdentityMismatch({
              property: "VpcId",
              expected: previous.saved.VpcId,
              actual: next.saved.VpcId,
            }),
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(previous.saved.VpcId !== next.saved.VpcId),
          ),
        );

        const changed = !Schema.toEquivalence(gateway)(
          previous.target,
          next.target,
        );

        yield* destroy({ node: current }).pipe(
          Effect.when(Effect.succeed(changed)),
        );

        yield* readAttachment(next).pipe(
          Effect.flatMap(
            Option.match({
              onNone: () => attach(next).pipe(Effect.asVoid),
              onSome: () => Effect.void,
            }),
          ),
        );

        const observations = yield* lifecycle.observeUpdate(
          node,
          projectOutputs(next.saved),
        );

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => isReady(outputs)),
          lifecycle.confirmUpdate,
        );
      });

      /**
       * The create service method waits for EC2 to report that the named gateway
       * is attached and ready to route traffic. A retry can use the attachment
       * identity saved after EC2 accepted the request.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (AttachInternetGateway and AttachVpnGateway)
       */
      const create = Effect.fn("VpcGatewayAttachment.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);

        const { observed } = yield* lifecycle.create(node, attach(desired), {
          checkpoint: identity,
          matches: (_, observed) => isReady(observed),
        });

        return lifecycle.created(observed);
      });

      /**
       * The read service method looks for the saved gateway's attachment to the
       * saved VPC. Other attachments in the same VPC remain separate.
       *
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeInternetGateways and DescribeVpnGateways)
       */
      const read = lifecycle.observe;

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
  static readonly layer = Layer.effect(
    VpcGatewayAttachmentPolicy,
    VpcGatewayAttachmentPolicy.make,
  );
}
