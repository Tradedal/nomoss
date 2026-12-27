import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  AttachVolumeRequest,
  DetachVolumeRequest,
  VolumeAttachment,
} from "@nomoss/aws-sdk/ec2/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Schema,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AWSVolumeAttachmentOutputsSchema } from "../../generated/resources/ec2/volumeattachment.js";

const identity = AWSVolumeAttachmentOutputsSchema.mapFields(
  ({ VolumeId, InstanceId }) => ({
    VolumeId: VolumeId.check(Schema.isNonEmpty()).pipe(
      Schema.brand("AwsVolumeId"),
    ),
    InstanceId: InstanceId.check(Schema.isNonEmpty()).pipe(
      Schema.brand("AwsInstanceId"),
    ),
  }),
);
const observation = identity.pipe(
  Schema.fieldsAssign({
    attachment: Schema.optionalKey(Schema.toType(VolumeAttachment)),
  }),
);
const missing = AwsServiceError.hasCode("InvalidVolume.NotFound");
const decode = Schema.decodeUnknownEffect(observation);

class VolumeAlreadyAttached extends Data.TaggedError("VolumeAlreadyAttached")<
  typeof identity.Type
> {}

export const makeVolumeAttachments = Effect.gen(function* () {
  const ec2 = yield* makeEC2Client;
  const stabilization = yield* ResourceStabilization;

  const find = ({ VolumeId, InstanceId }: typeof identity.Type) =>
    ec2.describeVolumes({ VolumeIds: [VolumeId] }).pipe(
      Effect.map(({ Volumes }) =>
        Arr.findFirst(
          Arr.flatMap(Volumes ?? [], (volume) => volume.Attachments ?? []),
          (attachment) =>
            attachment.InstanceId === InstanceId &&
            attachment.State !== "detached",
        ),
      ),
    );

  const attach = Effect.fnUntraced(function* (request: AttachVolumeRequest) {
    const id = yield* Schema.decodeEffect(identity)(request);

    yield* find(id).pipe(
      Effect.filterOrFail(Option.isNone, () => new VolumeAlreadyAttached(id)),
    );

    return yield* ec2.attachVolume(request).pipe(Effect.flatMap(decode));
  });

  const detach = (request: DetachVolumeRequest) =>
    ec2
      .detachVolume(request)
      .pipe(
        Effect.catchIf(
          AwsServiceError.hasCode(
            "InvalidAttachment.NotFound",
            "InvalidVolume.NotFound",
          ),
          () => Effect.void,
        ),
      );

  const release = Effect.fnUntraced(function* (request: AttachVolumeRequest) {
    const id = yield* Schema.decodeEffect(identity)(request);

    const observed = yield* find(id).pipe(
      Effect.catchIf(missing, () => Effect.succeedNone),
    );
    const current = Option.filter(
      observed,
      (entry) => entry.Device === request.Device,
    );

    yield* Schema.decodeEffect(Schema.toType(DetachVolumeRequest))(
      request,
    ).pipe(
      Effect.flatMap(detach),
      Effect.when(
        Effect.succeed(
          Option.exists(current, (entry) => entry.State !== "detaching"),
        ),
      ),
    );

    yield* find(id).pipe(
      Effect.catchIf(missing, () => Effect.succeedNone),
      stabilization.waitForAbsence("10 minutes"),
      Effect.when(Effect.succeed(Option.isSome(current))),
    );
  });

  return { find, attach, detach, release };
});

/**
 * The VolumeAttachmentPolicy service waits for EC2 to detach a volume before the stack can remove the
 * instance or the disk. A different device name or EBS card indicates a
 * later attachment that the stack must leave in place.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (AttachVolume, DescribeVolumes, DetachVolume)
 */
export class VolumeAttachmentPolicy extends Context.Service<VolumeAttachmentPolicy>()(
  "@nomoss/aws-provider/management/ec2/volumeAttachment/VolumeAttachmentPolicy",
  {
    make: Effect.gen(function* () {
      const attachments = yield* makeVolumeAttachments;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      /**
       * EC2 requires a device name even though the Registry accepts a
       * declaration without one. Validate it before the stack submits a write.
       *
       * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-ec2-volumeattachment.json (required)
       * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (AttachVolumeRequest.Device)
       * @see ../../../../refs/effect/packages/effect/src/Schema.ts (toType)
       */
      const prepare = (node: ResourceNode) =>
        model.decodeProps(node, Schema.toType(AttachVolumeRequest));

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (id, node) =>
            Effect.gen(function* () {
              const props = yield* prepare(node);

              const found = yield* attachments.find(id);

              return yield* found.pipe(
                Option.map(
                  Effect.fnUntraced(function* (attachment) {
                    const expectedCard = props.EbsCardIndex ?? 0;
                    const observedCard = attachment.EbsCardIndex ?? 0;

                    yield* Effect.fail(
                      new ResourceIdentityMismatch({
                        property: "Device",
                        expected: props.Device,
                        actual: attachment.Device ?? null,
                      }),
                    ).pipe(
                      Effect.when(
                        Effect.succeed(props.Device !== attachment.Device),
                      ),
                    );

                    yield* Effect.fail(
                      new ResourceIdentityMismatch({
                        property: "EbsCardIndex",
                        expected: expectedCard,
                        actual: observedCard,
                      }),
                    ).pipe(
                      Effect.when(
                        Effect.succeed(expectedCard !== observedCard),
                      ),
                    );

                    return yield* decode({ ...attachment, attachment });
                  }),
                ),
                Effect.transposeOption,
              );
            }).pipe(Effect.catchIf(missing, () => Effect.succeedNone)),
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ VolumeId }) =>
              new ResourceIdentityMismatch({
                property: "VolumeId",
                expected: VolumeId,
                actual: null,
              }),
          },
          projectOutputs: ({ VolumeId, InstanceId }) => ({
            VolumeId,
            InstanceId,
          }),
        },
        "10 minutes",
      );

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: attachments.attach,
        matches: (_, { attachment }) => attachment?.State === "attached",

        destroy: (id, { attachment }) =>
          Schema.decodeEffect(Schema.toType(DetachVolumeRequest))(
            Struct.assign(attachment ?? {}, id),
          ).pipe(
            Effect.flatMap(attachments.detach),
            Effect.when(Effect.succeed(attachment?.State !== "detaching")),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    VolumeAttachmentPolicy,
    VolumeAttachmentPolicy.make,
  );
}
