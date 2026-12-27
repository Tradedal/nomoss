import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  type Instance,
  ModifyInstancePlacementRequest,
  type RunInstancesRequest,
  UnlimitedSupportedInstanceFamily1,
} from "@nomoss/aws-sdk/ec2/schemas";
import {
  Data,
  Effect,
  Equal,
  Option,
  Predicate,
  Record,
  Schema,
  Struct,
} from "effect";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { containsSettings } from "../resourceRequest.js";

class InstanceAttributeUpdateRejected extends Data.TaggedError(
  "InstanceAttributeUpdateRejected",
)<{ readonly message: string }> {}

const location = ({ Placement }: RunInstancesRequest) => ({
  HostId: Placement?.HostId,
  Affinity: Placement?.Affinity,
  Tenancy: Placement?.Tenancy,
});

const fixedMappings = (request: RunInstancesRequest) =>
  request.BlockDeviceMappings?.map(({ Ebs, ...entry }) => ({
    ...entry,
    Ebs: Ebs && Struct.omit(Ebs, ["DeleteOnTermination"]),
  }));

/**
 * EC2 changes only the delete flag on existing disk mappings. Kernel, RAM
 * disk and user data writes require a stopped instance. Restarting the same
 * instance keeps its independent EBS attachments and network identity.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (ModifyInstanceAttribute, ModifyInstancePlacement, ResetInstanceAttribute, StartInstances)
 */
export const makeInstanceAttributes = Effect.gen(function* () {
  const ec2 = yield* makeEC2Client;
  const stabilization = yield* ResourceStabilization;
  const confirmed = stabilization.waitFor(
    (matches: boolean) => matches,
    "3 minutes",
  );

  const readInstance = (InstanceId: string) =>
    ec2
      .describeInstances({ InstanceIds: [InstanceId] })
      .pipe(
        Effect.map(({ Reservations }) => Reservations?.[0]?.Instances?.[0]),
      );

  const prepare = Effect.fnUntraced(function* (
    desired: RunInstancesRequest,
    previous: RunInstancesRequest,
  ) {
    const changed = (key: keyof RunInstancesRequest) =>
      !Equal.equals(desired[key], previous[key]);
    const moved = !Equal.equals(location(desired), location(previous));

    yield* Effect.fail(
      new InstanceAttributeUpdateRejected({
        message:
          "EC2 requires a new instance type when changing the launch type.",
      }),
    ).pipe(
      Effect.when(
        Effect.succeed(
          changed("InstanceType") && desired.InstanceType === undefined,
        ),
      ),
    );

    yield* Effect.fail(
      new InstanceAttributeUpdateRejected({
        message:
          "Only DeleteOnTermination can change on an existing instance block device mapping.",
      }),
    ).pipe(
      Effect.when(
        Effect.succeed(
          !Equal.equals(fixedMappings(desired), fixedMappings(previous)),
        ),
      ),
    );

    const stopped =
      moved ||
      changed("InstanceType") ||
      changed("UserData") ||
      changed("EbsOptimized") ||
      changed("KernelId") ||
      changed("RamdiskId");

    const placement = Record.filter(
      {
        HostId: desired.Placement?.HostId,
        Affinity:
          desired.Placement?.Affinity ??
          (previous.Placement?.Affinity && "default"),
        Tenancy:
          desired.Placement?.Tenancy ??
          (previous.Placement?.Tenancy && "default"),
      },
      Predicate.isNotUndefined,
    );

    const applyStopped = Effect.fnUntraced(function* (
      InstanceId: string,
      instance: Instance,
    ) {
      const InstanceIds = [InstanceId];

      const resetsImageSettings =
        (changed("KernelId") && desired.KernelId === undefined) ||
        (changed("RamdiskId") && desired.RamdiskId === undefined);

      const defaults = yield* Schema.decodeUnknownEffect(Schema.String)(
        instance.ImageId,
      ).pipe(
        Effect.flatMap((ImageId) =>
          ec2.describeImages({ ImageIds: [ImageId] }),
        ),
        Effect.flatMap((result) => Effect.fromNullishOr(result.Images?.[0])),
        Effect.when(Effect.succeed(resetsImageSettings)),
        Effect.map(Option.getOrUndefined),
      );

      yield* ec2
        .stopInstances({ InstanceIds })
        .pipe(Effect.when(Effect.succeed(instance.State?.Name === "running")));

      yield* readInstance(InstanceId).pipe(
        stabilization.waitFor(
          (seen: Instance | undefined) => seen?.State?.Name === "stopped",
          "15 minutes",
        ),
      );

      yield* Schema.decodeEffect(ModifyInstancePlacementRequest)({
        InstanceId,
        ...placement,
      }).pipe(
        Effect.flatMap(ec2.modifyInstancePlacement),
        Effect.when(Effect.succeed(moved)),
      );

      yield* Option.fromUndefinedOr(desired.InstanceType).pipe(
        Option.filter(
          (type) => changed("InstanceType") && instance.InstanceType !== type,
        ),
        Option.map((Value) =>
          ec2.modifyInstanceAttribute({ InstanceId, InstanceType: { Value } }),
        ),
        Effect.transposeOption,
      );

      yield* ec2
        .modifyInstanceAttribute({
          InstanceId,
          EbsOptimized: { Value: desired.EbsOptimized ?? false },
        })
        .pipe(Effect.when(Effect.succeed(changed("EbsOptimized"))));

      yield* Option.match(Option.fromUndefinedOr(desired.KernelId), {
        onNone: () =>
          ec2.resetInstanceAttribute({ InstanceId, Attribute: "kernel" }),
        onSome: (Value) =>
          ec2.modifyInstanceAttribute({ InstanceId, Kernel: { Value } }),
      }).pipe(Effect.when(Effect.succeed(changed("KernelId"))));

      yield* Option.match(Option.fromUndefinedOr(desired.RamdiskId), {
        onNone: () =>
          ec2.resetInstanceAttribute({ InstanceId, Attribute: "ramdisk" }),
        onSome: (Value) =>
          ec2.modifyInstanceAttribute({ InstanceId, Ramdisk: { Value } }),
      }).pipe(Effect.when(Effect.succeed(changed("RamdiskId"))));

      yield* ec2
        .modifyInstanceAttribute({
          InstanceId,
          UserData: { Value: desired.UserData ?? "" },
        })
        .pipe(Effect.when(Effect.succeed(changed("UserData"))));

      yield* ec2.startInstances({ InstanceIds });

      yield* readInstance(InstanceId).pipe(
        stabilization.waitFor(
          (seen: Instance | undefined) =>
            seen?.State?.Name === "running" &&
            (!moved || containsSettings(placement, seen.Placement)) &&
            (!changed("EbsOptimized") ||
              seen.EbsOptimized === (desired.EbsOptimized ?? false)) &&
            (!changed("KernelId") ||
              seen.KernelId === (desired.KernelId ?? defaults?.KernelId)) &&
            (!changed("RamdiskId") ||
              seen.RamdiskId === (desired.RamdiskId ?? defaults?.RamdiskId)),
          "15 minutes",
        ),
      );

      yield* ec2
        .describeInstanceAttribute({ InstanceId, Attribute: "userData" })
        .pipe(
          Effect.map(
            ({ UserData }) =>
              (UserData?.Value ?? "") === (desired.UserData ?? ""),
          ),
          confirmed,
          Effect.when(Effect.succeed(changed("UserData"))),
        );
    });

    const apply = Effect.fnUntraced(function* (
      InstanceId: string,
      instance: Instance,
    ) {
      yield* applyStopped(InstanceId, instance).pipe(
        Effect.when(Effect.succeed(stopped)),
      );

      const shutdown = desired.InstanceInitiatedShutdownBehavior ?? "stop";

      yield* ec2
        .modifyInstanceAttribute({
          InstanceId,
          InstanceInitiatedShutdownBehavior: { Value: shutdown },
        })
        .pipe(
          Effect.andThen(
            ec2
              .describeInstanceAttribute({
                InstanceId,
                Attribute: "instanceInitiatedShutdownBehavior",
              })
              .pipe(
                Effect.map(
                  (result) =>
                    result.InstanceInitiatedShutdownBehavior?.Value ===
                    shutdown,
                ),
                confirmed,
              ),
          ),
          Effect.when(
            Effect.succeed(changed("InstanceInitiatedShutdownBehavior")),
          ),
        );

      const protectedFromTermination = desired.DisableApiTermination ?? false;

      yield* ec2
        .modifyInstanceAttribute({
          InstanceId,
          DisableApiTermination: { Value: protectedFromTermination },
        })
        .pipe(
          Effect.andThen(
            ec2
              .describeInstanceAttribute({
                InstanceId,
                Attribute: "disableApiTermination",
              })
              .pipe(
                Effect.map(
                  (result) =>
                    result.DisableApiTermination?.Value ===
                    protectedFromTermination,
                ),
                confirmed,
              ),
          ),
          Effect.when(Effect.succeed(changed("DisableApiTermination"))),
        );

      const BlockDeviceMappings = (desired.BlockDeviceMappings ?? [])
        .filter(
          ({ Ebs }, index) =>
            Ebs?.DeleteOnTermination !==
            previous.BlockDeviceMappings?.[index]?.Ebs?.DeleteOnTermination,
        )
        .map(({ DeviceName, Ebs }) => ({
          DeviceName,
          Ebs: { DeleteOnTermination: Ebs?.DeleteOnTermination ?? false },
        }));

      yield* ec2
        .modifyInstanceAttribute({ InstanceId, BlockDeviceMappings })
        .pipe(
          Effect.andThen(
            readInstance(InstanceId).pipe(
              Effect.map((seen) => seen?.BlockDeviceMappings),
              Effect.map((mappings) =>
                BlockDeviceMappings.every(({ DeviceName, Ebs }) =>
                  mappings?.some(
                    (mapping) =>
                      mapping.DeviceName === DeviceName &&
                      mapping.Ebs?.DeleteOnTermination ===
                        Ebs.DeleteOnTermination,
                  ),
                ),
              ),
              confirmed,
            ),
          ),
          Effect.when(Effect.succeed(BlockDeviceMappings.length > 0)),
        );

      yield* Effect.gen(function* () {
        const defaultCredits = Effect.fnUntraced(function* () {
          const InstanceFamily = yield* Schema.decodeUnknownEffect(
            UnlimitedSupportedInstanceFamily1,
          )(instance.InstanceType?.split(".")[0]);

          const result = yield* ec2.getDefaultCreditSpecification({
            InstanceFamily,
          });

          return yield* Schema.decodeUnknownEffect(Schema.String)(
            result.InstanceFamilyCreditSpecification?.CpuCredits,
          );
        });

        const CpuCredits = yield* Option.fromUndefinedOr(
          desired.CreditSpecification?.CpuCredits,
        ).pipe(
          Option.match({
            onSome: Effect.succeed,
            onNone: defaultCredits,
          }),
        );

        const result = yield* ec2.modifyInstanceCreditSpecification({
          InstanceCreditSpecifications: [{ InstanceId, CpuCredits }],
        });

        yield* Effect.fail(
          new InstanceAttributeUpdateRejected({
            message:
              result.UnsuccessfulInstanceCreditSpecifications?.[0]?.Error
                ?.Message ?? "EC2 rejected the credit specification.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              Boolean(result.UnsuccessfulInstanceCreditSpecifications?.length),
            ),
          ),
        );

        yield* ec2
          .describeInstanceCreditSpecifications({ InstanceIds: [InstanceId] })
          .pipe(
            Effect.map(
              ({ InstanceCreditSpecifications }) =>
                InstanceCreditSpecifications?.some(
                  (value) =>
                    value.InstanceId === InstanceId &&
                    value.CpuCredits === CpuCredits,
                ) === true,
            ),
            confirmed,
          );
      }).pipe(Effect.when(Effect.succeed(changed("CreditSpecification"))));

      yield* Effect.gen(function* () {
        const { IamInstanceProfile } = desired;
        const associations = yield* ec2.describeIamInstanceProfileAssociations({
          Filters: [
            { Name: "instance-id", Values: [InstanceId] },
            { Name: "state", Values: ["associated"] },
          ],
        });
        const current = associations.IamInstanceProfileAssociations?.[0];

        const profile = current?.IamInstanceProfile?.Arn?.split("/").at(-1);
        yield* Effect.fail(
          new InstanceAttributeUpdateRejected({
            message: "The instance profile changed outside the stack.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              profile !== previous.IamInstanceProfile?.Name &&
                profile !== IamInstanceProfile?.Name,
            ),
          ),
        );

        yield* Option.match(Option.fromUndefinedOr(current?.AssociationId), {
          onNone: () =>
            Option.fromUndefinedOr(IamInstanceProfile).pipe(
              Option.map((IamInstanceProfile) =>
                ec2.associateIamInstanceProfile({
                  InstanceId,
                  IamInstanceProfile,
                }),
              ),
              Effect.transposeOption,
              Effect.asVoid,
            ),
          onSome: (AssociationId) =>
            Option.match(Option.fromUndefinedOr(IamInstanceProfile), {
              onNone: () =>
                ec2.disassociateIamInstanceProfile({ AssociationId }),
              onSome: (IamInstanceProfile) =>
                ec2.replaceIamInstanceProfileAssociation({
                  AssociationId,
                  IamInstanceProfile,
                }),
            }).pipe(Effect.asVoid),
        }).pipe(
          Effect.when(Effect.succeed(profile !== IamInstanceProfile?.Name)),
        );
      }).pipe(Effect.when(Effect.succeed(changed("IamInstanceProfile"))));
    });

    return apply;
  });

  return { prepare };
});
