import { makeElasticLoadBalancingV2Client } from "@nomoss/aws-sdk/elastic-load-balancing-v2";
import {
  CreateTargetGroupInput,
  ModifyTargetGroupInput,
  TargetDescription,
  TargetGroup,
} from "@nomoss/aws-sdk/elastic-load-balancing-v2/schemas";
import {
  AwsArn,
  AwsArnFromString,
  AwsServiceError,
} from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel } from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSTargetGroupRequestSchema } from "../../generated/resources/elasticloadbalancingv2/targetgroup.js";
import { AwsResourceEntries } from "../resourceEntries.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import {
  ElbSettingRequiresValue,
  makeElbAttributes,
  makeElbTags,
  matchesDeclared,
  requiredAttribute,
  tagList,
} from "./collections.js";

const missing = AwsServiceError.hasCode(
  "TargetGroupNotFound",
  "TargetGroupNotFoundException",
);

const identity = Schema.Struct({
  TargetGroupArn: AwsArn.pipe(Schema.brand("AwsElbTargetGroupArn")),
  TargetGroupFullName: Schema.NonEmptyString,
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    TargetGroupName: TargetGroup.fields.TargetGroupName,
    LoadBalancerArns: Schema.optionalKey(
      Schema.toType(TargetGroup.fields.LoadBalancerArns.schema),
    ),
    Details: Schema.optionalKey(
      Schema.Struct({
        TargetGroup: Schema.toType(TargetGroup),
        Attributes: Schema.Array(requiredAttribute),
        Targets: Schema.Array(TargetDescription),
        Tags: tagList,
      }),
    ),
  }),
);

const mutableFields = Struct.keys(
  Struct.omit(ModifyTargetGroupInput.fields, ["TargetGroupArn"]),
);

const groupSettings = Struct.keys(
  Struct.omit(CreateTargetGroupInput.fields, ["Name", "Tags"]),
);

const encodeAddress = Schema.encodeSync(
  Schema.fromJsonString(TargetDescription),
);

const targetAddress =
  (groupPort: TargetDescription["Port"]) =>
  ({ Id, Port = groupPort }: TargetDescription) =>
    Option.match(Option.fromUndefinedOr(Port), {
      onNone: () => encodeAddress({ Id }),
      onSome: (Port) => encodeAddress({ Id, Port }),
    });

const targetsMatch = (expected: TargetDescription, actual: TargetDescription) =>
  (expected.AvailabilityZone === undefined ||
    expected.AvailabilityZone === actual.AvailabilityZone) &&
  (expected.QuicServerId === undefined ||
    expected.QuicServerId === actual.QuicServerId);

/**
 * Target registrations are independent of health check settings. The stack
 * deregisters targets withdrawn from its previous declaration and preserves
 * targets registered by other owners.
 *
 * @see ../../../../refs/aws-api-models/models/elastic-load-balancing-v2/service/2015-12-01/elastic-load-balancing-v2-2015-12-01.json (ModifyTargetGroup, RegisterTargets and DeregisterTargets)
 */
export class TargetGroupPolicy extends Context.Service<TargetGroupPolicy>()(
  "@nomoss/aws-provider/management/elasticloadbalancingv2/targetGroup/TargetGroupPolicy",
  {
    make: Effect.gen(function* () {
      const sdk = yield* makeElasticLoadBalancingV2Client;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const generate = yield* makeAwsResourceName;
      const entries = yield* AwsResourceEntries;

      const tags = yield* makeElbTags();
      const attributes = yield* makeElbAttributes();

      const identify = Effect.fnUntraced(function* (
        found: TargetGroup | undefined,
      ) {
        const group = yield* Effect.fromNullishOr(found);

        const arn = yield* Schema.decodeUnknownEffect(AwsArnFromString)(
          group.TargetGroupArn,
        );

        return yield* Schema.decodeUnknownEffect(observation)({
          ...group,
          TargetGroupFullName: arn.resource,
        });
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (saved) =>
            Effect.gen(function* () {
              const { TargetGroupArn } = saved;

              const { TargetGroups } = yield* sdk.describeTargetGroups({
                TargetGroupArns: [TargetGroupArn],
              });

              const group = yield* Effect.fromNullishOr(
                TargetGroups?.find(
                  (item) => item.TargetGroupArn === TargetGroupArn,
                ),
              );

              const identified = yield* identify(group);

              const { Attributes } = yield* sdk.describeTargetGroupAttributes({
                TargetGroupArn,
              });

              const { TargetHealthDescriptions } =
                yield* sdk.describeTargetHealth({ TargetGroupArn });

              const Targets = yield* Effect.forEach(
                (TargetHealthDescriptions ?? []).filter(
                  ({ TargetHealth }) => TargetHealth?.State !== "draining",
                ),
                ({ Target }) =>
                  Schema.decodeUnknownEffect(TargetDescription)(Target),
              );

              const Tags = yield* tags.read(TargetGroupArn);

              const result = yield* Schema.decodeUnknownEffect(observation)({
                ...identified,
                Details: {
                  TargetGroup: group,
                  Attributes: Attributes ?? [],
                  Targets,
                  Tags,
                },
              });

              return Option.some(result);
            }).pipe(Effect.catchIf(missing, () => Effect.succeedNone)),
          projectOutputs: (found) =>
            Struct.pick(found, [
              "TargetGroupArn",
              "TargetGroupFullName",
              "TargetGroupName",
              "LoadBalancerArns",
            ]),
        },
        "2 minutes",
      );

      const prepare = Effect.fn("TargetGroup.prepare")(function* ({
        node,
        previous,
      }: {
        readonly node: ResourceUpdate["node"];
        readonly previous?: ResourceUpdate["current"];
      }) {
        const props = yield* model.decodeProps(
          node,
          AWSTargetGroupRequestSchema,
        );

        const prior = yield* Option.fromUndefinedOr(previous).pipe(
          Option.map((current) =>
            model.decodeProps(current, AWSTargetGroupRequestSchema),
          ),
          Effect.transposeOption,
        );

        const previousProps = Option.getOrUndefined(prior);
        const removed = Arr.findFirst(
          mutableFields,
          (field) =>
            previousProps?.[field] !== undefined && props[field] === undefined,
        );

        yield* Option.match(removed, {
          onNone: () => Effect.void,
          onSome: (property) =>
            Effect.fail(new ElbSettingRequiresValue({ property })),
        });

        const Name = yield* resolveAwsResourceName(generate, node, props.Name);

        const tagPlan = yield* tags.prepare(props, prior);

        const attributePlan = yield* attributes.prepare(
          props.TargetGroupAttributes,
          previousProps?.TargetGroupAttributes,
        );

        const configuration = Struct.omit(props, [
          "Targets",
          "TargetGroupAttributes",
          "Tags",
        ]);

        const request = yield* Schema.decodeUnknownEffect(
          Schema.toType(CreateTargetGroupInput),
        )({ ...configuration, Name, ...tagPlan.request });

        const address = targetAddress(request.Port);
        const targets = entries.forEntries("Targets", address, targetsMatch);

        const decodeTargets = Schema.decodeUnknownEffect(
          Schema.Array(TargetDescription),
        );

        const owned = yield* decodeTargets(props.Targets ?? []).pipe(
          Effect.flatMap(targets.prepare),
        );

        const old = yield* decodeTargets(previousProps?.Targets ?? []).pipe(
          Effect.flatMap(targets.prepare),
        );

        return {
          request,
          tagPlan,
          attributePlan,
          targets: targets.compare(owned, old),
          addedTarget: (live: ReadonlyArray<TargetDescription>) =>
            Arr.findFirst(live, (target) => {
              const key = address(target);

              return Record.has(owned, key) && !Record.has(old, key);
            }),
        };
      });

      const configure = Effect.fnUntraced(function* (
        found: typeof observation.Type,
        desired: Effect.Success<ReturnType<typeof prepare>>,
      ) {
        const live = yield* Effect.fromNullishOr(found.Details);
        const { TargetGroupArn } = found;

        yield* desired.attributePlan
          .planChanges(Effect.succeed(live.Attributes))
          .pipe(
            Stream.runForEach(({ changed }) =>
              sdk.modifyTargetGroupAttributes({
                TargetGroupArn,
                Attributes: changed,
              }),
            ),
          );

        yield* desired.targets.planChanges(Effect.succeed(live.Targets)).pipe(
          Stream.runForEach(({ removed, changed }) =>
            Effect.gen(function* () {
              yield* sdk
                .deregisterTargets({ TargetGroupArn, Targets: removed })
                .pipe(Effect.when(Effect.succeed(removed.length > 0)));

              yield* sdk
                .registerTargets({ TargetGroupArn, Targets: changed })
                .pipe(Effect.when(Effect.succeed(changed.length > 0)));
            }),
          ),
        );

        yield* desired.tagPlan.apply(TargetGroupArn, live.Tags);
      });

      const matches = (
        found: typeof observation.Type,
        desired: Effect.Success<ReturnType<typeof prepare>>,
      ) =>
        found.Details !== undefined &&
        matchesDeclared(
          Struct.pick(desired.request, groupSettings),
          found.Details.TargetGroup,
        ) &&
        desired.targets.matches(found.Details.Targets) &&
        desired.attributePlan.matches(found.Details.Attributes) &&
        desired.tagPlan.matches(found.Details.Tags);

      const create = Effect.fn("TargetGroup.create")(function* ({
        node,
      }: Pick<ResourceUpdate, "node">) {
        const desired = yield* prepare({ node });

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          sdk.describeTargetGroups({ Names: [desired.request.Name] }).pipe(
            Effect.map(
              ({ TargetGroups }) =>
                TargetGroups?.some(
                  ({ TargetGroupName }) =>
                    TargetGroupName === desired.request.Name,
                ) === true,
            ),
            Effect.catchIf(missing, () => Effect.succeed(false)),
            Effect.filterOrFail(
              (exists) => !exists,
              () => new ExistingTargetGroup({ name: desired.request.Name }),
            ),
            Effect.andThen(sdk.createTargetGroup(desired.request)),
            Effect.flatMap(({ TargetGroups }) => identify(TargetGroups?.[0])),
          ),
          { checkpoint: identity },
        );

        yield* configure(observed.outputs, desired);

        return yield* afterConfiguration.pipe(
          Stream.filter(({ outputs }) => matches(outputs, desired)),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("TargetGroup.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* prepare({ node, previous: current }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const found = yield* lifecycle.readForUpdate(current);

        const live = yield* Effect.fromNullishOr(found.Details);

        const conflict = desired.addedTarget(live.Targets);

        yield* Option.match(conflict, {
          onNone: () => Effect.void,
          onSome: ({ Id }) => {
            const cause = new TargetRegistrationConflict({ target: Id });

            return Effect.fail(new ResourceUpdateRejected({ cause }));
          },
        });

        const fields = Struct.pick(desired.request, mutableFields);

        const request = yield* Schema.decodeEffect(
          Schema.toType(ModifyTargetGroupInput),
        )(Struct.assign(fields, { TargetGroupArn: found.TargetGroupArn }));

        const healthChanged = !matchesDeclared(fields, live.TargetGroup);

        yield* sdk
          .modifyTargetGroup(request)
          .pipe(Effect.when(Effect.succeed(healthChanged)));

        yield* configure(found, desired);

        const outputs = Struct.pick(found, [
          "TargetGroupArn",
          "TargetGroupFullName",
          "TargetGroupName",
          "LoadBalancerArns",
        ]);

        const updates = yield* lifecycle.observeUpdate(node, outputs);

        return yield* updates.pipe(
          Stream.filter(({ outputs }) => matches(outputs, desired)),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity }) =>
        sdk.deleteTargetGroup({ TargetGroupArn: identity.TargetGroupArn }).pipe(
          Effect.catchIf(missing, () => Effect.void),
          Effect.asVoid,
        ),
      );

      const execute = Effect.fn("TargetGroup.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    TargetGroupPolicy,
    TargetGroupPolicy.make,
  );
}

class TargetRegistrationConflict extends Data.TaggedError(
  "TargetRegistrationConflict",
)<{
  readonly target: string;
}> {
  override get message() {
    return `Target ${this.target} is registered outside this stack.`;
  }
}

class ExistingTargetGroup extends Data.TaggedError("ExistingTargetGroup")<{
  readonly name: string;
}> {
  override get message() {
    return `Target group ${this.name} already exists outside this stack.`;
  }
}
