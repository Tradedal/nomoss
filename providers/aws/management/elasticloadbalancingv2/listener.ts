import { makeElasticLoadBalancingV2Client } from "@nomoss/aws-sdk/elastic-load-balancing-v2";
import {
  CreateListenerInput,
  Listener,
  ModifyListenerInput,
} from "@nomoss/aws-sdk/elastic-load-balancing-v2/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Match,
  Option,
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
import { AWSListenerRequestSchema } from "../../generated/resources/elasticloadbalancingv2/listener.js";
import {
  ElbSettingRequiresValue,
  makeElbAttributes,
  makeElbTags,
  matchesDeclared,
  requiredAttribute,
  tagList,
} from "./collections.js";

const missing = AwsServiceError.hasCode(
  "ListenerNotFound",
  "ListenerNotFoundException",
);

const identity = Schema.Struct({
  ListenerArn: AwsArn.pipe(Schema.brand("AwsElbListenerArn")),
});

const listenerDetails = Schema.Struct({
  Listener: Schema.toType(Listener),
  Attributes: Schema.Array(requiredAttribute),
  Tags: tagList,
});

const observation = identity.pipe(
  Schema.fieldsAssign({ Details: Schema.optionalKey(listenerDetails) }),
);

const decodeCreate = Schema.decodeUnknownEffect(
  Schema.toType(CreateListenerInput),
);

const decodeModify = Schema.decodeUnknownEffect(
  Schema.toType(ModifyListenerInput),
);

const mutable = Struct.keys(
  Struct.omit(ModifyListenerInput.fields, ["ListenerArn"]),
);

/** @see ../../../../refs/aws-api-models/models/elastic-load-balancing-v2/service/2015-12-01/elastic-load-balancing-v2-2015-12-01.json (ModifyListener and ModifyListenerAttributes) */
export class ListenerPolicy extends Context.Service<ListenerPolicy>()(
  "@nomoss/aws-provider/management/elasticloadbalancingv2/listener/ListenerPolicy",
  {
    make: Effect.gen(function* () {
      const sdk = yield* makeElasticLoadBalancingV2Client;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const tags = yield* makeElbTags();
      const attributes = yield* makeElbAttributes();

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ ListenerArn }) =>
            Effect.gen(function* () {
              const { Listeners } = yield* sdk.describeListeners({
                ListenerArns: [ListenerArn],
              });

              const Listener = yield* Effect.fromNullishOr(
                Listeners?.find((item) => item.ListenerArn === ListenerArn),
              );

              const tagsFound = yield* tags.read(ListenerArn);

              const { Attributes } = yield* sdk.describeListenerAttributes({
                ListenerArn,
              });

              const result = yield* Schema.decodeUnknownEffect(observation)({
                ListenerArn,
                Details: {
                  Listener,
                  Attributes: Attributes ?? [],
                  Tags: tagsFound,
                },
              });

              return Option.some(result);
            }).pipe(Effect.catchIf(missing, () => Effect.succeedNone)),
          projectOutputs: (found) => Struct.pick(found, ["ListenerArn"]),
        },
        "2 minutes",
      );

      const prepare = Effect.fn("Listener.prepare")(function* ({
        node,
        previous,
      }: {
        readonly node: ResourceUpdate["node"];
        readonly previous?: ResourceUpdate["current"];
      }) {
        const props = yield* model.decodeProps(node, AWSListenerRequestSchema);

        const prior = yield* Option.fromUndefinedOr(previous).pipe(
          Option.map((current) =>
            model.decodeProps(current, AWSListenerRequestSchema),
          ),
          Effect.transposeOption,
        );

        const retained = Option.toArray(prior).flatMap((old) => {
          const switchingOffTls =
            (old.Protocol === "HTTPS" && props.Protocol === "HTTP") ||
            (old.Protocol === "TLS" && props.Protocol === "TCP");

          const settings = Struct.pick(old, mutable);

          return Match.value(switchingOffTls).pipe(
            Match.when(true, () =>
              Struct.keys(Struct.omit(settings, ["SslPolicy", "Certificates"])),
            ),
            Match.orElse(() => Struct.keys(settings)),
          );
        });

        const removed = Arr.difference(retained, Struct.keys(props));

        yield* Effect.forEach(removed, (property) =>
          Effect.fail(new ElbSettingRequiresValue({ property })),
        );

        const tagPlan = yield* tags.prepare(props, prior);

        const attributePlan = yield* attributes.prepare(
          props.ListenerAttributes,
          Option.getOrUndefined(prior)?.ListenerAttributes,
        );

        const request = yield* decodeCreate(
          Struct.assign(
            Struct.omit(props, ["Tags", "ListenerAttributes"]),
            tagPlan.request,
          ),
        );

        return { request, tagPlan, attributePlan };
      });

      const configure = Effect.fnUntraced(function* (
        found: typeof observation.Type,
        { attributePlan, tagPlan }: Effect.Success<ReturnType<typeof prepare>>,
      ) {
        const live = yield* Effect.fromNullishOr(found.Details);
        const { ListenerArn } = found;

        yield* attributePlan.planChanges(Effect.succeed(live.Attributes)).pipe(
          Stream.runForEach(({ changed }) =>
            sdk.modifyListenerAttributes({
              ListenerArn,
              Attributes: changed,
            }),
          ),
        );

        yield* tagPlan.apply(ListenerArn, live.Tags);
      });

      const matches = (
        found: typeof observation.Type,
        {
          request,
          tagPlan,
          attributePlan,
        }: Effect.Success<ReturnType<typeof prepare>>,
      ) =>
        found.Details !== undefined &&
        matchesDeclared(
          Struct.pick(request, mutable),
          found.Details.Listener,
        ) &&
        tagPlan.matches(found.Details.Tags) &&
        attributePlan.matches(found.Details.Attributes);

      const create = Effect.fn("Listener.create")(function* ({
        node,
      }: Pick<ResourceUpdate, "node">) {
        const desired = yield* prepare({ node });

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          sdk
            .createListener(desired.request)
            .pipe(
              Effect.flatMap(({ Listeners }) =>
                Schema.decodeUnknownEffect(identity)(Listeners?.[0]),
              ),
            ),
          { checkpoint: identity },
        );

        yield* configure(observed.outputs, desired);

        return yield* afterConfiguration.pipe(
          Stream.filter(({ outputs }) => matches(outputs, desired)),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("Listener.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* prepare({ node, previous: current }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const found = yield* lifecycle.readForUpdate(current);

        const request = yield* decodeModify(
          Struct.assign(Struct.pick(desired.request, mutable), {
            ListenerArn: found.ListenerArn,
          }),
        );

        yield* sdk.modifyListener(request);

        yield* configure(found, desired);

        const updates = yield* lifecycle.observeUpdate(node, {
          ListenerArn: found.ListenerArn,
        });

        return yield* updates.pipe(
          Stream.filter(({ outputs }) => matches(outputs, desired)),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove((value) =>
        sdk.deleteListener(value.identity).pipe(
          Effect.catchIf(missing, () => Effect.void),
          Effect.asVoid,
        ),
      );

      const execute = Effect.fn("Listener.execute")(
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
  static readonly layer = Layer.effect(ListenerPolicy, ListenerPolicy.make);
}
