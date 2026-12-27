import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  CopyVolumesRequest,
  CreateVolumeRequest,
  ModifyVolumeRequest,
  Volume,
} from "@nomoss/aws-sdk/ec2/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
  Layer,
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
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import {
  AWSVolumeOutputsSchema,
  AWSVolumeRequestSchema,
} from "../../generated/resources/ec2/volume.js";
import { containsSettings } from "../resourceRequest.js";
import { makeEc2CreateAttempt } from "./createAttempt.js";
import { ec2ResourceTags } from "./resourceTags.js";

const identity = AWSVolumeOutputsSchema.mapFields((fields) => ({
  VolumeId: Schema.requiredKey(fields.VolumeId)
    .check(Schema.isNonEmpty())
    .pipe(Schema.brand("AwsVolumeId")),
}));

const observation = identity.pipe(
  Schema.fieldsAssign({
    volume: Schema.optionalKey(Schema.toType(Volume)),
    AutoEnableIO: Schema.optionalKey(Schema.Boolean),
  }),
);
const decode = Schema.decodeUnknownEffect(observation);
const missing = AwsServiceError.hasCode("InvalidVolume.NotFound");

class VolumeChangeRejected extends Data.TaggedError("VolumeChangeRejected")<{
  readonly message: string;
}> {}

/**
 * An attachment needs an available volume. Once attached, the volume can
 * remain in use while EBS applies changes to size or performance.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (CreateVolume, CopyVolumes, ModifyVolume, DescribeVolumes, DeleteVolume)
 */
export class VolumePolicy extends Context.Service<VolumePolicy>()(
  "@nomoss/aws-provider/management/ec2/volume/VolumePolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const tags = yield* ec2ResourceTags("volume");
      const attempt = yield* makeEc2CreateAttempt;

      const observe = Effect.fnUntraced(function* (volume: Volume) {
        const { VolumeId } =
          yield* Schema.decodeUnknownEffect(identity)(volume);

        const autoEnableIO = yield* ec2
          .describeVolumeAttribute({ VolumeId, Attribute: "autoEnableIO" })
          .pipe(
            Effect.map(({ AutoEnableIO }) => AutoEnableIO?.Value),
            Effect.when(Effect.succeed(volume.State !== "deleting")),
          );

        return yield* decode(
          Record.filter(
            {
              VolumeId,
              volume,
              AutoEnableIO: Option.getOrUndefined(autoEnableIO),
            },
            Predicate.isNotUndefined,
          ),
        );
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ VolumeId }) =>
            ec2.describeVolumes({ VolumeIds: [VolumeId] }).pipe(
              Effect.map(({ Volumes }) =>
                Arr.head(Volumes ?? []).pipe(
                  Option.filter((volume) => volume.State !== "deleted"),
                ),
              ),
              Effect.flatMap((found) =>
                found.pipe(Option.map(observe), Effect.transposeOption),
              ),
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ VolumeId }) =>
              new ResourceIdentityMismatch({
                property: "VolumeId",
                expected: VolumeId,
                actual: null,
              }),
          },
          projectOutputs: ({ VolumeId }) => ({ VolumeId }),
        },
        "15 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const { Tags, AutoEnableIO, ...settings } = yield* model.decodeProps(
          node,
          AWSVolumeRequestSchema,
        );

        const owned = yield* tags.prepare(Tags ?? []);
        const input = { ...settings, ...tags.specifications(owned) };

        /**
         * ModifyVolume can change only the settings that its request schema
         * shares with the declaration. The other inputs describe the source
         * and location of a disk whose data the stack must preserve.
         *
         * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (ModifyVolumeRequest)
         * @see ../../../../refs/effect/packages/effect/src/Array.ts (intersection)
         */
        const mutable = Arr.intersection(
          Struct.keys(settings),
          Struct.keys(ModifyVolumeRequest.fields),
        );

        const request = yield* Schema.decodeUnknownEffect(
          Schema.toType(CreateVolumeRequest),
        )(input);

        const copy = yield* Schema.decodeUnknownEffect(
          Schema.toType(CopyVolumesRequest),
        )(input).pipe(
          Effect.when(Effect.succeed(settings.SourceVolumeId !== undefined)),
        );

        return {
          node,
          owned,
          AutoEnableIO,
          request,
          copy,
          settings: Struct.pick(request, mutable),
          fixed: Struct.omit(settings, mutable),
        };
      });

      const prepareChange = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const desired = yield* prepare(node);

        const previous = yield* update.pipe(
          Option.map(({ current }) => prepare(current)),
          Effect.transposeOption,
        );

        const prior = Option.getOrUndefined(previous);

        const changesDisk =
          prior !== undefined && !Equal.equals(prior.fixed, desired.fixed);
        const dropsSetting =
          prior !== undefined &&
          Struct.keys(prior.settings).some(
            (key) => desired.settings[key] === undefined,
          );

        yield* Effect.fail(
          new VolumeChangeRejected({
            message:
              "Create a separate volume to change its location, encryption or source.",
          }),
        ).pipe(Effect.when(Effect.succeed(changesDisk)));

        yield* Effect.fail(
          new VolumeChangeRejected({
            message:
              "Specify the new value for each volume setting. EC2 retains omitted settings.",
          }),
        ).pipe(Effect.when(Effect.succeed(dropsSetting)));

        const managesIO =
          desired.AutoEnableIO !== undefined ||
          prior?.AutoEnableIO !== undefined;
        const autoEnableIO = desired.AutoEnableIO ?? false;
        const matchesIO = (observed: boolean | undefined) =>
          !managesIO || autoEnableIO === observed;

        const tagChanges = (VolumeId: typeof identity.Type.VolumeId) =>
          tags.reconcile(VolumeId, desired.owned, prior?.owned);

        return { ...desired, autoEnableIO, matchesIO, tagChanges };
      });

      const configure = Effect.fnUntraced(function* (
        desired: Effect.Success<ReturnType<typeof prepareChange>>,
        { VolumeId, volume, AutoEnableIO }: typeof observation.Type,
      ) {
        yield* ec2
          .modifyVolumeAttribute({
            VolumeId,
            AutoEnableIO: { Value: desired.autoEnableIO },
          })
          .pipe(Effect.when(Effect.succeed(!desired.matchesIO(AutoEnableIO))));

        yield* desired.tagChanges(VolumeId).apply(volume ?? {});
      });

      const copyVolume = (request: CopyVolumesRequest) =>
        ec2
          .copyVolumes(request)
          .pipe(
            Effect.flatMap(({ Volumes }) =>
              Effect.fromOption(Arr.head(Volumes ?? [])),
            ),
          );

      return lifecycle.direct({
        checkpoint: identity,
        prepare: prepareChange,
        create: ({ node, request, copy }) =>
          Effect.gen(function* () {
            const token = yield* attempt(
              node,
              Option.getOrElse(copy, () => request),
            );

            yield* token.record;

            const submit = Option.match(copy, {
              onNone: () =>
                ec2.createVolume({ ...request, ClientToken: token.token }),
              onSome: (input) =>
                copyVolume({ ...input, ClientToken: token.token }),
            });

            return yield* submit.pipe(Effect.flatMap(decode));
          }),
        configureAfterCreate: configure,
        update: Effect.fnUntraced(function* (desired, seen) {
          const { VolumeId, volume } = seen;
          const resize = !containsSettings(desired.settings, volume);

          yield* ec2
            .modifyVolume({ VolumeId, ...desired.settings })
            .pipe(Effect.when(Effect.succeed(resize)));

          yield* configure(desired, seen);
        }),
        matches: (desired, { VolumeId, volume, AutoEnableIO }) => {
          const available =
            volume?.State === "available" || volume?.State === "in-use";

          return (
            available &&
            containsSettings(desired.settings, volume) &&
            desired.matchesIO(AutoEnableIO) &&
            desired.tagChanges(VolumeId).matches(volume)
          );
        },

        destroy: ({ VolumeId }, { volume }) =>
          ec2.deleteVolume({ VolumeId }).pipe(
            Effect.catchIf(missing, () => Effect.void),
            Effect.when(Effect.succeed(volume?.State !== "deleting")),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(VolumePolicy, VolumePolicy.make);
}
