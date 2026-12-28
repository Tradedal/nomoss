import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import {
  Instance,
  ModifyInstanceAttributeRequest,
  ModifyPrivateDnsNameOptionsRequest,
  Placement1,
  RunInstancesRequest,
} from "@nomoss/aws-sdk/ec2/schemas";
import { makeSSMClient } from "@nomoss/aws-sdk/ssm";
import {
  AssociationId,
  DocumentARN,
  Parameters,
} from "@nomoss/aws-sdk/ssm/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Predicate,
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
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import {
  AWSInstanceOutputsSchema,
  type AWSInstanceRequest,
  AWSInstanceRequestSchema,
} from "../../generated/resources/ec2/instance.js";
import { AwsResourceEntries } from "../resourceEntries.js";
import { containsSettings } from "../resourceRequest.js";
import { makeEc2CreateAttempt } from "./createAttempt.js";
import { makeInstanceAttributes } from "./instanceAttributes.js";
import { ec2ResourceTags } from "./resourceTags.js";
import { makeVolumeAttachments } from "./volumeAttachment.js";

type DataDisk = NonNullable<AWSInstanceRequest["Volumes"]>[number];

const identity = AWSInstanceOutputsSchema.mapFields((fields) => ({
  InstanceId: Schema.requiredKey(fields.InstanceId)
    .check(Schema.isNonEmpty())
    .pipe(Schema.brand("AwsInstanceId")),
}));

const placementRequest = Placement1.pipe(
  Schema.encodeKeys({ GroupName: "PlacementGroupName" }),
);
const dnsRequest = ModifyPrivateDnsNameOptionsRequest.pipe(
  Schema.encodeKeys({ PrivateDnsHostnameType: "HostnameType" }),
);

const associationEntry = Schema.Struct({
  Name: DocumentARN,
  Parameters: Schema.optionalKey(Parameters),
  AssociationId: Schema.optionalKey(
    AssociationId.pipe(Schema.brand("AwsAssociationId")),
  ),
});

const association = associationEntry.mapFields((fields) => ({
  ...fields,
  AssociationId: Schema.requiredKey(fields.AssociationId),
}));

const observation = identity.pipe(
  Schema.fieldsAssign({
    instance: Schema.optionalKey(Schema.toType(Instance)),
    associations: Schema.optionalKey(Schema.Array(association)),
  }),
);
const decode = Schema.decodeUnknownEffect(observation);
const missing = AwsServiceError.hasCode("InvalidInstanceID.NotFound");

class InstanceConfigurationUnsupported extends Data.TaggedError(
  "InstanceConfigurationUnsupported",
)<{ readonly message: string }> {}

const instanceAssociations = Effect.fnUntraced(function* () {
  const ssm = yield* makeSSMClient;
  const stabilization = yield* ResourceStabilization;
  const documents = (yield* AwsResourceEntries).forEntries(
    "SsmAssociations",
    (entry: typeof associationEntry.Type) => entry.Name,
    (left, right) =>
      Equal.equals(left.Parameters ?? {}, right.Parameters ?? {}),
  );

  const prepare = (props: AWSInstanceRequest) =>
    documents.prepare(
      (props.SsmAssociations ?? []).map(
        ({ DocumentName, AssociationParameters }) => ({
          Name: DocumentName,
          Parameters: Record.fromEntries(
            (AssociationParameters ?? []).map(
              ({ Key, Value }) => [Key, Value] as const,
            ),
          ),
        }),
      ),
    );

  const targets = (InstanceId: string) => [
    { Key: "InstanceIds", Values: [InstanceId] },
  ];
  const owner = (InstanceId: string) => `nomoss-${InstanceId}`;

  const read = (
    InstanceId: string,
    declared: AWSInstanceRequest["SsmAssociations"],
  ) =>
    ssm
      .listAssociationsPages({
        AssociationFilterList: [
          { key: "AssociationName", value: owner(InstanceId) },
        ],
      })
      .pipe(
        Stream.flatMap(({ Associations }) =>
          Stream.fromIterable(Associations ?? []),
        ),
        Stream.filter(
          (entry) =>
            entry.AssociationName === owner(InstanceId) &&
            declared?.some((item) => item.DocumentName === entry.Name) ===
              true &&
            Equal.equals(entry.Targets, targets(InstanceId)),
        ),
        Stream.mapEffect(({ AssociationId }) =>
          Effect.fromNullishOr(AssociationId).pipe(
            Effect.flatMap((AssociationId) =>
              ssm.describeAssociation({ AssociationId }),
            ),
          ),
        ),
        Stream.mapEffect(({ AssociationDescription }) =>
          Schema.decodeUnknownEffect(association)(AssociationDescription),
        ),
        Stream.runCollect,
      );

  const absent = AwsServiceError.hasCode("AssociationDoesNotExist");
  const remove = Effect.fnUntraced(function* (
    entry: typeof associationEntry.Type,
  ) {
    const AssociationId = yield* Effect.fromNullishOr(entry.AssociationId);

    yield* ssm
      .deleteAssociation({ AssociationId })
      .pipe(Effect.catchIf(absent, () => Effect.void));

    yield* ssm.describeAssociation({ AssociationId }).pipe(
      Effect.asSome,
      Effect.catchIf(absent, () => Effect.succeedNone),
      stabilization.waitForAbsence("3 minutes"),
    );
  });

  const changes = (
    desired: Effect.Success<ReturnType<typeof prepare>>,
    previous: Effect.Success<ReturnType<typeof prepare>> = {},
  ) => {
    const plan = documents.compare(desired, previous);

    const apply = ({
      InstanceId,
      associations = [],
    }: typeof observation.Type) =>
      Effect.succeed(associations).pipe(
        plan.planChanges,
        Stream.runForEach(({ removed, changed }) =>
          Effect.gen(function* () {
            yield* Effect.forEach(removed, remove, { discard: true });

            yield* Effect.forEach(
              changed,
              ({ Name, Parameters }) => {
                const current = Arr.findFirst(
                  associations,
                  (item) => item.Name === Name,
                );

                const request = {
                  Name,
                  Parameters,
                  Targets: targets(InstanceId),
                  AssociationName: owner(InstanceId),
                };

                return Option.match(current, {
                  onNone: () =>
                    ssm.createAssociation(request).pipe(Effect.asVoid),
                  onSome: ({ AssociationId }) =>
                    ssm
                      .updateAssociation({ ...request, AssociationId })
                      .pipe(Effect.asVoid),
                });
              },
              { discard: true },
            );
          }),
        ),
      );

    return { apply, matches: plan.matches };
  };

  return { prepare, read, changes, remove };
});

/**
 * An attached disk needs the ID of a running instance. Termination can take
 * several minutes, during which EC2 still lists the instance as shutting down.
 *
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (RunInstances, DescribeInstances, ModifyInstanceAttribute, TerminateInstances)
 */
export class InstancePolicy extends Context.Service<InstancePolicy>()(
  "@nomoss/aws-provider/management/ec2/instance/InstancePolicy",
  {
    make: Effect.gen(function* () {
      const ec2 = yield* makeEC2Client;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;
      const associations = yield* instanceAssociations();
      const attributes = yield* makeInstanceAttributes;

      const attachments = yield* makeVolumeAttachments;
      const disks = (yield* AwsResourceEntries).forEntries(
        "Volumes",
        (disk: DataDisk) => disk.VolumeId,
        (expected, actual) => expected.Device === actual.Device,
      );

      const attempt = yield* makeEc2CreateAttempt;
      const tags = yield* ec2ResourceTags("instance");

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ InstanceId }, node) =>
            ec2.describeInstances({ InstanceIds: [InstanceId] }).pipe(
              Effect.flatMap(({ Reservations }) =>
                Arr.head(
                  Arr.flatMap(Reservations ?? [], (r) => r.Instances ?? []),
                ).pipe(
                  Option.filter(
                    (instance) => instance.State?.Name !== "terminated",
                  ),
                  Option.map(
                    Effect.fnUntraced(function* (instance) {
                      const props = yield* model.decodeProps(
                        node,
                        AWSInstanceRequestSchema,
                      );
                      const attached = yield* associations
                        .read(InstanceId, props.SsmAssociations)
                        .pipe(
                          Effect.when(
                            Effect.succeed(
                              Boolean(props.SsmAssociations?.length),
                            ),
                          ),
                        );

                      return yield* decode({
                        InstanceId: instance.InstanceId,
                        instance,
                        associations: Option.getOrElse(attached, () => []),
                      });
                    }),
                  ),
                  Effect.transposeOption,
                ),
              ),
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ InstanceId }) =>
              new ResourceIdentityMismatch({
                property: "InstanceId",
                expected: InstanceId,
                actual: null,
              }),
          },
          projectOutputs: ({ InstanceId, instance }) =>
            Record.filter(
              {
                InstanceId,
                PrivateIp: instance?.PrivateIpAddress,
                PublicIp: instance?.PublicIpAddress,
                PrivateDnsName: instance?.PrivateDnsName,
                PublicDnsName: instance?.PublicDnsName,
                VpcId: instance?.VpcId,
                State:
                  instance?.State &&
                  Record.filter(
                    {
                      Name: instance.State.Name,
                      Code: instance.State.Code?.toString(),
                    },
                    Predicate.isNotUndefined,
                  ),
              },
              Predicate.isNotUndefined,
            ),
        },
        "15 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(node, AWSInstanceRequestSchema);
        const documents = yield* associations.prepare(props);
        const owned = yield* tags.prepare(props.Tags ?? []);
        const volumes = yield* disks.prepare(props.Volumes ?? []);

        const placement =
          yield* Schema.decodeUnknownEffect(placementRequest)(props);
        const Placement = Option.getOrUndefined(
          Option.liftPredicate(
            placement,
            (value) => Struct.keys(value).length > 0,
          ),
        );

        const specs = tags.specifications(owned).TagSpecifications ?? [];
        const TagSpecifications = Option.match(
          Option.liftPredicate(
            specs,
            () =>
              props.PropagateTagsToVolumeOnCreation === true &&
              specs.length > 0,
          ),
          {
            onNone: () => specs,
            onSome: (specs) => [
              ...specs,
              { ResourceType: "volume", Tags: props.Tags },
            ],
          },
        );

        const Monitoring = Option.fromUndefinedOr(props.Monitoring).pipe(
          Option.map((Enabled) => ({ Enabled })),
          Option.getOrUndefined,
        );

        const request = yield* Schema.decodeUnknownEffect(
          Schema.toType(RunInstancesRequest),
        )(
          Struct.assign(
            props,
            Record.filter(
              {
                MinCount: 1,
                MaxCount: 1,
                Placement,
                TagSpecifications,
                Monitoring,
                IamInstanceProfile: props.IamInstanceProfile && {
                  Name: props.IamInstanceProfile,
                },
                CreditSpecification: props.CreditSpecification && {
                  CpuCredits: props.CreditSpecification.CPUCredits,
                },
                ElasticGpuSpecification: props.ElasticGpuSpecifications,
                NetworkInterfaces: props.NetworkInterfaces?.map(
                  ({ DeviceIndex, GroupSet, ...eni }) =>
                    Struct.assign(
                      eni,
                      Record.filter(
                        {
                          DeviceIndex: Number(DeviceIndex),
                          Groups: GroupSet,
                        },
                        Predicate.isNotUndefined,
                      ),
                    ),
                ),
                BlockDeviceMappings: props.BlockDeviceMappings?.map(
                  ({ NoDevice, ...entry }) =>
                    Option.match(Option.fromUndefinedOr(NoDevice), {
                      onNone: () => entry,
                      onSome: () => ({ ...entry, NoDevice: "" }),
                    }),
                ),
              },
              Predicate.isNotUndefined,
            ),
          ),
        );

        return { node, owned, volumes, documents, request, props };
      });

      const groupsMatch = (
        ids: RunInstancesRequest["SecurityGroupIds"],
        previous: RunInstancesRequest["SecurityGroupIds"],
        instance: Instance | undefined,
      ) =>
        Option.match(Option.fromUndefinedOr(ids), {
          onNone: () =>
            previous === undefined ||
            (instance?.SecurityGroups?.length === 1 &&
              instance.SecurityGroups[0]?.GroupName === "default"),
          onSome: (groups) =>
            instance?.SecurityGroups?.length === groups.length &&
            groups.every((id) =>
              instance.SecurityGroups?.some((group) => group.GroupId === id),
            ),
        });

      const defaultGroup = Effect.fnUntraced(function* (
        instance: Instance | undefined,
      ) {
        const vpc = yield* Schema.decodeUnknownEffect(Schema.String)(
          instance?.VpcId,
        );

        const { SecurityGroups } = yield* ec2.describeSecurityGroups({
          Filters: [
            { Name: "vpc-id", Values: [vpc] },
            { Name: "group-name", Values: ["default"] },
          ],
        });

        return yield* Schema.decodeUnknownEffect(
          Schema.requiredKey(ModifyInstanceAttributeRequest.to.fields.Groups),
        )([SecurityGroups?.[0]?.GroupId]);
      });

      const monitoringState = (enabled: boolean) =>
        Match.value(enabled).pipe(
          Match.when(true, () => "enabled"),
          Match.orElse(() => "disabled"),
        );

      const updateSettings = Effect.fnUntraced(function* (
        desired: RunInstancesRequest,
        previous: RunInstancesRequest,
        { InstanceId, instance }: typeof observation.Type,
      ) {
        const { MetadataOptions, PrivateDnsNameOptions } = desired;
        const monitors = desired.Monitoring ?? previous.Monitoring;
        const enabled = desired.Monitoring?.Enabled ?? false;

        yield* Match.value(enabled).pipe(
          Match.when(true, () =>
            ec2.monitorInstances({ InstanceIds: [InstanceId] }),
          ),
          Match.orElse(() =>
            ec2.unmonitorInstances({ InstanceIds: [InstanceId] }),
          ),
          Effect.when(
            Effect.succeed(
              monitors !== undefined &&
                instance?.Monitoring?.State !== monitoringState(enabled),
            ),
          ),
        );

        yield* ec2
          .modifyInstanceMetadataOptions({ InstanceId, ...MetadataOptions })
          .pipe(
            Effect.when(
              Effect.succeed(
                MetadataOptions !== undefined &&
                  !containsSettings(MetadataOptions, instance?.MetadataOptions),
              ),
            ),
          );

        yield* Schema.decodeEffect(dnsRequest)({
          InstanceId,
          ...PrivateDnsNameOptions,
        }).pipe(
          Effect.flatMap(ec2.modifyPrivateDnsNameOptions),
          Effect.when(
            Effect.succeed(
              PrivateDnsNameOptions !== undefined &&
                !containsSettings(
                  PrivateDnsNameOptions,
                  instance?.PrivateDnsNameOptions,
                ),
            ),
          ),
        );
      });

      const volumeChanges = (
        next: Effect.Success<ReturnType<typeof prepare>>,
        previous: Effect.Success<ReturnType<typeof prepare>> | undefined,
      ) => {
        const plan = disks.compare(next.volumes, previous?.volumes ?? {});

        const live = (instance: Instance | undefined) =>
          Arr.flatMap(
            instance?.BlockDeviceMappings ?? [],
            ({ DeviceName, Ebs }) =>
              Option.toArray(
                Option.all({
                  VolumeId: Option.fromUndefinedOr(Ebs?.VolumeId),
                  Device: Option.fromUndefinedOr(DeviceName),
                }),
              ),
          );

        const apply = Effect.fnUntraced(function* ({
          InstanceId,
          instance,
        }: typeof observation.Type) {
          const current = yield* ec2
            .describeInstances({ InstanceIds: [InstanceId] })
            .pipe(
              Effect.map(
                ({ Reservations }) => Reservations?.[0]?.Instances?.[0],
              ),
              stabilization.waitFor(
                (server: Instance | undefined) =>
                  server?.State?.Name === "running",
                "15 minutes",
              ),
              Effect.when(Effect.succeed(instance?.State?.Name !== "running")),
            );

          const observed = live(Option.getOrElse(current, () => instance));

          yield* Effect.succeed(observed).pipe(
            plan.planChanges,
            Stream.runForEach(({ changed }) =>
              Effect.gen(function* () {
                const withdrawn = Record.values(previous?.volumes ?? {}).filter(
                  (disk) => next.volumes[disk.VolumeId]?.Device !== disk.Device,
                );

                yield* Effect.forEach(withdrawn, (disk) =>
                  attachments.release({ InstanceId, ...disk }),
                );

                yield* Effect.forEach(changed, (disk) =>
                  attachments.attach({ InstanceId, ...disk }),
                );
              }),
            ),
          );
        });

        const matches = (instance: Instance) =>
          plan.matches(live(instance)) &&
          (next.props.Volumes ?? []).every((disk) =>
            instance.BlockDeviceMappings?.some(
              ({ Ebs }) =>
                Ebs?.VolumeId === disk.VolumeId && Ebs.Status === "attached",
            ),
          );

        return { apply, matches, managed: plan.managed };
      };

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

        const removedMetadata = Arr.difference(
          Struct.keys(previous?.request.MetadataOptions ?? {}),
          Struct.keys(next.request.MetadataOptions ?? {}),
        );
        const removedDns = Arr.difference(
          Struct.keys(previous?.request.PrivateDnsNameOptions ?? {}),
          Struct.keys(next.request.PrivateDnsNameOptions ?? {}),
        );

        const removesSettings = removedMetadata.length + removedDns.length > 0;

        yield* Effect.fail(
          new InstanceConfigurationUnsupported({
            message:
              "Supply the new values for metadata and private DNS settings. EC2 retains omitted settings.",
          }),
        ).pipe(Effect.when(Effect.succeed(removesSettings)));

        const applyAttributes = yield* prior.pipe(
          Option.map(({ request }) =>
            attributes.prepare(next.request, request),
          ),
          Effect.transposeOption,
        );

        const volumes = volumeChanges(next, previous);
        const documents = associations.changes(
          next.documents,
          previous?.documents,
        );

        return { next, previous, volumes, documents, applyAttributes };
      });

      const configure = Effect.fnUntraced(function* (
        {
          next,
          previous,
          volumes,
          documents,
        }: Effect.Success<ReturnType<typeof prepareChange>>,
        observed: typeof observation.Type,
      ) {
        const { InstanceId, instance } = observed;

        yield* volumes
          .apply({ InstanceId, instance })
          .pipe(Effect.when(Effect.succeed(volumes.managed)));

        yield* documents.apply(observed);

        const { SecurityGroupIds, SourceDestCheck } = next.props;

        yield* ec2
          .modifyInstanceAttribute({
            InstanceId,
            SourceDestCheck: { Value: SourceDestCheck ?? true },
          })
          .pipe(
            Effect.when(
              Effect.succeed(
                (SourceDestCheck !== undefined ||
                  previous?.props.SourceDestCheck !== undefined) &&
                  instance?.SourceDestCheck !== (SourceDestCheck ?? true),
              ),
            ),
          );

        yield* Option.match(Option.fromUndefinedOr(SecurityGroupIds), {
          onNone: () => defaultGroup(instance),
          onSome: Effect.succeed,
        }).pipe(
          Effect.flatMap((Groups) =>
            ec2.modifyInstanceAttribute({ InstanceId, Groups }),
          ),
          Effect.when(
            Effect.succeed(
              !groupsMatch(
                SecurityGroupIds,
                previous?.props.SecurityGroupIds,
                instance,
              ),
            ),
          ),
        );

        yield* tags
          .reconcile(InstanceId, next.owned, previous?.owned)
          .apply(instance ?? {});
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare: prepareChange,
        create: Effect.fnUntraced(function* ({ next: { node, request } }) {
          const token = yield* attempt(node, request);

          yield* token.record;

          const { Instances } = yield* ec2.runInstances({
            ...request,
            ClientToken: token.token,
          });

          return yield* decode(Instances?.[0]);
        }),
        configureAfterCreate: configure,
        update: Effect.fnUntraced(function* (desired, observed) {
          yield* Option.zipWith(
            desired.applyAttributes,
            Option.fromUndefinedOr(observed.instance),
            (apply, instance) => apply(observed.InstanceId, instance),
          ).pipe(Effect.transposeOption);

          yield* Option.fromUndefinedOr(desired.previous).pipe(
            Option.map((previous) =>
              updateSettings(desired.next.request, previous.request, observed),
            ),
            Effect.transposeOption,
          );

          yield* configure(desired, observed);
        }),
        matches: (
          { next, previous, volumes, documents },
          { InstanceId, instance, associations },
        ) =>
          instance?.State?.Name === "running" &&
          (next.request.InstanceType === undefined ||
            instance.InstanceType === next.request.InstanceType) &&
          ((next.request.IamInstanceProfile === undefined &&
            previous?.request.IamInstanceProfile === undefined) ||
            instance.IamInstanceProfile?.Arn?.split("/").at(-1) ===
              next.request.IamInstanceProfile?.Name) &&
          documents.matches(associations ?? []) &&
          volumes.matches(instance) &&
          ((next.request.Monitoring === undefined &&
            previous?.request.Monitoring === undefined) ||
            instance.Monitoring?.State ===
              monitoringState(next.request.Monitoring?.Enabled ?? false)) &&
          (next.request.MetadataOptions === undefined ||
            (instance.MetadataOptions?.State === "applied" &&
              containsSettings(
                next.request.MetadataOptions,
                instance.MetadataOptions,
              ))) &&
          (next.request.PrivateDnsNameOptions === undefined ||
            containsSettings(
              next.request.PrivateDnsNameOptions,
              instance.PrivateDnsNameOptions,
            )) &&
          ((next.props.SourceDestCheck === undefined &&
            previous?.props.SourceDestCheck === undefined) ||
            instance.SourceDestCheck ===
              (next.props.SourceDestCheck ?? true)) &&
          groupsMatch(
            next.props.SecurityGroupIds,
            previous?.props.SecurityGroupIds,
            instance,
          ) &&
          tags
            .reconcile(InstanceId, next.owned, previous?.owned)
            .matches(instance),
        destroy: Effect.fnUntraced(function* (
          { InstanceId },
          { instance, associations: attached },
        ) {
          yield* Effect.forEach(attached ?? [], associations.remove, {
            discard: true,
          });

          yield* ec2.terminateInstances({ InstanceIds: [InstanceId] }).pipe(
            Effect.catchIf(missing, () => Effect.void),
            Effect.when(
              Effect.succeed(instance?.State?.Name !== "shutting-down"),
            ),
          );
        }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(InstancePolicy, InstancePolicy.make);
}
