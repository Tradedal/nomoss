import type { StripePayload } from "@nomoss/stripe-sdk";
import { StripeClient, StripeRequestFilter } from "@nomoss/stripe-sdk";
import {
  Array as Arr,
  Clock,
  Context,
  Data,
  Duration,
  Effect,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  String as Str,
  Stream,
  Struct,
  Tuple,
} from "effect";
import { SecureRandom } from "effect/crypto";
import { ResourceDeletionPolicy } from "nomoss/core";
import {
  ResourceCommand,
  ResourceCommandResult,
  ResourceCommandUnsupported,
  ResourceObservation,
  type ResourceRemoval,
} from "nomoss/core/resource/lifecycle";
import {
  ResourceModel,
  type ResourceNode,
  type ResourceSchemaAnnotation,
  readResourceSchemaAnnotation,
  resourceModelLayer,
} from "nomoss/core/resource/model";
import {
  ResourceCommandCreation,
  ResourceUpdateRejected,
} from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import {
  ResourceRequest,
  resourceRequestLayer,
} from "nomoss/core/resource/resourceRequest";
import { resourceStabilizationLayer } from "nomoss/core/resource/resourceStabilization";
import {
  providerCommandPolicyTag,
  registerResourceCommands,
} from "nomoss/providers/commands";
import type {
  StripeResourceConfiguration,
  StripeResourceOperation,
} from "./resourceConfiguration.js";
import {
  stripeConfirmationReadParameters,
  stripeLifecycleCheckpoint,
  stripeMetadataMatches,
  stripeObservationField,
  stripeReadCandidate,
  stripeRequestedValuesMatch,
  stripeRetirementConfirmed,
  stripeUpdateExpectation,
  stripeUpdateObservation,
} from "./resourceConfirmation.js";

class StripeCreateReplayUnavailable extends Data.TaggedError(
  "StripeCreateReplayUnavailable",
)<{
  readonly logicalId: string;
  readonly reason: "unverified" | "changed" | "expired";
}> {
  override get message() {
    return Match.value(this.reason).pipe(
      Match.when(
        "unverified",
        () =>
          `Cannot establish whether Stripe received the saved create for "${this.logicalId}".`,
      ),
      Match.when(
        "changed",
        () =>
          `The resolved Stripe request or credential changed for "${this.logicalId}".`,
      ),
      Match.when(
        "expired",
        () =>
          `Stripe's idempotency period has elapsed for "${this.logicalId}".`,
      ),
      Match.exhaustive,
    );
  }
}

class StripeUpdateUnobservable extends Data.TaggedError(
  "StripeUpdateUnobservable",
)<{
  readonly operation: string;
  readonly fields: ReadonlyArray<string>;
}> {
  override get message() {
    return `The read for ${this.operation} cannot confirm changes to ${this.fields.join(", ")}.`;
  }
}

/**
 * The stack can need these commands after a Stripe declaration is gone.
 * They use the saved identity and the application's resource model so a read
 * of a different Stripe object cannot replace the owned resource.
 */
export class StripeResourcePolicy extends Context.Service<StripeResourcePolicy>()(
  "@nomoss/stripe-provider/management/resourcePolicy/StripeResourcePolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* StripeClient;
      const model = yield* ResourceModel;
      const resourceLifecycle = yield* ResourceLifecycle;
      const requests = yield* ResourceRequest;
      const random = yield* SecureRandom.SecureRandom;

      const invoke = Effect.fn("StripeResourcePolicy.invoke")(function* <
        State extends StripePayload,
        E = never,
      >(
        operation: StripeResourceOperation<State>,
        input: object,
        prepareIdempotencyKey?: (
          fingerprint: string,
        ) => Effect.Effect<string, E>,
      ) {
        const observed: State = yield* Schema.decodeUnknownEffect(
          operation.input,
        )(input).pipe(
          Effect.flatMap((validated) =>
            client.invoke(operation, validated, prepareIdempotencyKey),
          ),
        );

        return observed;
      });

      /**
       * If Stripe accepted a create and its response was lost, a later apply
       * can recover the same object by sending the original idempotency key.
       * The policy only supplies it while Stripe can still replay the request
       * and the prepared request matches the saved fingerprint.
       *
       * @see ../../../../refs/effect/packages/effect/src/crypto/SecureRandom.ts (uuidV4)
       * @see https://docs.stripe.com/api/idempotent_requests
       * @see https://docs.stripe.com/api-v2-overview#idempotency
       */
      const prepareCreate = Effect.fn("StripeResourcePolicy.prepareCreate")(
        function* (node: ResourceNode, operation: StripeResourceOperation) {
          const creation = yield* ResourceCommandCreation;
          const logicalId = node.key.logicalId;

          const replayPeriod = Duration.toMillis(
            Match.value(Str.startsWith("/v2/")(operation.path)).pipe(
              Match.when(true, () => Duration.days(30)),
              Match.orElse(() => Duration.hours(24)),
            ),
          );

          return Option.map(creation, ({ attempt, canSubmit, recordAttempt }) =>
            Effect.fnUntraced(function* (fingerprint: string) {
              const startedAt = yield* Clock.currentTimeMillis;
              const unavailable = (
                reason: StripeCreateReplayUnavailable["reason"],
              ) => new StripeCreateReplayUnavailable({ logicalId, reason });

              const refusal: Option.Option<
                StripeCreateReplayUnavailable["reason"]
              > = Option.match(attempt, {
                onNone: () =>
                  Option.liftPredicate("unverified" as const, () => !canSubmit),
                onSome: (saved) =>
                  Match.value(saved).pipe(
                    Match.when(
                      (entry) => entry.fingerprint !== fingerprint,
                      () => Option.some("changed" as const),
                    ),
                    Match.when(
                      (entry) =>
                        startedAt < entry.startedAt ||
                        startedAt - entry.startedAt >= replayPeriod,
                      () => Option.some("expired" as const),
                    ),
                    Match.orElse(() => Option.none()),
                  ),
              });

              yield* refusal.pipe(
                Option.map((reason) => Effect.fail(unavailable(reason))),
                Effect.transposeOption,
              );

              const token = yield* Option.match(attempt, {
                onNone: () => random.uuidV4(),
                onSome: ({ token }) => Effect.succeed(token),
              });

              yield* recordAttempt({ token, fingerprint, startedAt }).pipe(
                Effect.when(Effect.succeed(Option.isNone(attempt))),
              );

              return token;
            }),
          );
        },
      );

      /**
       * An identity supplied by a create parameter may be absent from later
       * Stripe reads. After it has been saved, keep that value even if the
       * current declaration supplies a different parameter.
       */
      const projectOutputs = Effect.fn("StripeResourcePolicy.projectOutputs")(
        function* <
          Props extends object,
          Outputs extends StripePayload,
          State extends StripePayload,
        >(
          definition: StripeResourceConfiguration<Props, Outputs, State>,
          node: ResourceNode,
          state: State,
          previous?: Outputs,
        ) {
          yield* Effect.forEach(
            Option.toArray(Option.fromUndefinedOr(definition.responseSchema)),
            (schema) =>
              Schema.decodeUnknownEffect(Schema.toType(schema))(state),
          );

          const values = yield* Effect.forEach(
            Record.toEntries(definition.inputOutputs ?? {}),
            ([output, parameter]) =>
              requests.properties(node.props, definition.request).pipe(
                Effect.map((props) =>
                  Record.get(previous ?? {}, output).pipe(
                    Option.orElse(() =>
                      Record.get<string, Schema.Json>(props, parameter),
                    ),
                    Option.map((value) => Tuple.make(output, value)),
                    Option.toArray,
                  ),
                ),
              ),
          );

          const projected = definition.projectOutputs(state, previous);
          const identity = Record.fromEntries(Arr.flatten(values));
          const outputs: StripePayload = { ...projected, ...identity };

          return outputs;
        },
      );

      /**
       * The stack may release ownership on a Stripe 404 or a supported
       * deletion response for the saved ID. Authorization, transport, and
       * validation failures leave the record available for a retry.
       *
       * @see ../../../../docs/design/resource-operations.md (Read a saved resource)
       */
      const readOwned = Effect.fn("StripeResourcePolicy.readOwned")(function* <
        Props extends object,
        Outputs extends StripePayload,
        State extends StripePayload,
      >(
        definition: StripeResourceConfiguration<Props, Outputs, State>,
        node: ResourceNode,
        parameters: StripePayload = {},
      ) {
        const outputs = yield* model.decodeOutputs(
          node,
          definition.outputsSchema,
        );

        const input = Struct.assign(parameters, definition.identify(outputs));

        const observed: Option.Option<State> = yield* client
          .invoke(definition.operations.read, input)
          .pipe(
            Effect.asSome,
            Effect.catchTag("StripeApiError", (failure) =>
              Match.value(failure).pipe(
                Match.when({ statusCode: 404 }, () => Effect.succeedNone),
                Match.orElse((failure) => Effect.fail(failure)),
              ),
            ),
          );

        const owned: Option.Option<{
          node: ResourceNode;
          observed: State;
          outputs: StripePayload;
        }> = yield* Option.match(observed, {
          onNone: () => Effect.succeedNone,
          onSome: (state) =>
            Effect.gen(function* () {
              const projected = yield* projectOutputs(
                definition,
                node,
                state,
                outputs,
              );

              const hydrated = yield* model.withObservedOutputs(
                node,
                projected,
              );

              const deleted =
                definition.deletedResponseMeansMissing &&
                Option.contains(Record.get(state, "deleted"), true);

              return Option.some({
                node: hydrated,
                observed: state,
                outputs: projected,
              }).pipe(Option.filter(() => !deleted));
            }),
        });

        return owned;
      });

      const read = Effect.fn("StripeResourcePolicy.read")(function* <
        Props extends object,
        Outputs extends StripePayload,
        State extends StripePayload,
      >(
        definition: StripeResourceConfiguration<Props, Outputs, State>,
        node: ResourceNode,
      ) {
        const observed = yield* readOwned(definition, node);

        const observation = Option.match(observed, {
          onNone: () => ResourceObservation.Missing({ node }),
          onSome: ({ node, observed }) =>
            ResourceObservation.Present({ node, observed }),
        });

        const result: ResourceCommandResult = ResourceCommandResult.Observed({
          observation,
        });

        return result;
      });

      /**
       * A webhook's signing secret arrives with the create response. Include
       * it in the result so the stack can save it before confirmation,
       * since the confirmation read cannot recover it.
       *
       * @see ../../../../refs/stripe-openapi/latest/openapi.spec3.json (webhook_endpoint.secret)
       */
      const submitCreate = Effect.fn("StripeResourcePolicy.submitCreate")(
        function* <
          Props extends object,
          Outputs extends StripePayload,
          State extends StripePayload,
        >(
          definition: StripeResourceConfiguration<Props, Outputs, State>,
          node: ResourceNode,
        ) {
          const props = yield* model.decodeProps(node, definition.propsSchema);

          const properties = yield* requests.properties(
            props,
            definition.request,
          );

          const input = yield* requests.prepare(properties, definition.request);

          const { create } = definition.operations;
          const idempotency = yield* prepareCreate(node, create);

          const created = yield* invoke(
            create,
            input,
            Option.getOrUndefined(idempotency),
          );

          return yield* projectOutputs(definition, node, created);
        },
      );

      /**
       * An update must target the saved Stripe ID. If a declaration drops
       * a saved property, the stack rejects the revision before sending it:
       * this operation has no reset value to send in the property's place.
       *
       * @see ../../../../tools/stripe/README.md (Execute resource commands)
       */
      const prepareUpdate = Effect.fn("StripeResourcePolicy.prepareUpdate")(
        function* <
          Props extends object,
          Outputs extends StripePayload,
          State extends StripePayload,
        >(
          definition: StripeResourceConfiguration<Props, Outputs, State>,
          { node, current, command }: ResourceUpdate,
        ) {
          const unsupported = () =>
            new ResourceUpdateRejected({
              cause: new ResourceCommandUnsupported({ command }),
            });

          const operation = yield* Effect.fromOption(
            Option.fromUndefinedOr(definition.operations.update),
            unsupported,
          );

          const props = yield* model.decodeProps(node, definition.propsSchema);

          const previous = yield* model.decodeOutputs(
            current,
            definition.outputsSchema,
          );

          const properties = yield* requests.properties(
            props,
            definition.request,
          );

          const input = Struct.assign(
            properties,
            definition.identify(previous),
          );

          const desiredProps = yield* requests.properties(
            node.props,
            definition.request,
          );
          const currentProps = yield* requests.properties(
            current.props,
            definition.request,
          );

          const equivalent = Schema.toEquivalence(Schema.Json);
          const changes = Record.filter(
            desiredProps,
            (value: Schema.Json, key: string) =>
              !Record.has<string, Schema.Json>(currentProps, key) ||
              !equivalent(value, currentProps[key]),
          );

          const validated = yield* Schema.decodeEffect(operation.input)(
            input,
          ).pipe(
            Effect.filterOrFail(
              (request) =>
                Record.isSubrecordBy(equivalent)(changes, request) &&
                Record.every(currentProps, (_: Schema.Json, key: string) =>
                  Record.has<string, Schema.Json>(desiredProps, key),
                ),
              unsupported,
            ),
          );

          const prepared: StripePayload = yield* requests.prepare(
            validated,
            definition.request,
          );

          const requested = Record.filter(prepared, (_, key) =>
            Record.has(changes, key),
          );

          return { operation, prepared, requested, previous };
        },
      );

      /**
       * The stack needs a Price's active status to confirm retirement even
       * when the declaration exports no such value. Keep confirmation fields
       * available to the lifecycle while limiting persistence to the declared
       * outputs.
       *
       * @see ../../../../docs/development/effect-native-development.md (Establish the resource lifecycle)
       * @see ../../../../refs/stripe-openapi/latest/openapi.spec3.json (webhook_endpoint.secret)
       */
      const makeResourceCommands = Effect.fn(
        "StripeResourcePolicy.makeResourceCommands",
      )(function* <
        Props extends object,
        Outputs extends StripePayload,
        State extends StripePayload,
      >(
        schema: ResourceSchemaAnnotation,
        definition: StripeResourceConfiguration<Props, Outputs, State>,
      ) {
        yield* Effect.annotateCurrentSpan(
          "nomoss.resource.type",
          schema.resource,
        );

        yield* model.registerOutputsSchema(schema, definition.outputsSchema);

        const readOperation = definition.operations.read;
        const parameters = stripeConfirmationReadParameters(readOperation.name);

        const lifecycle = resourceLifecycle.forResource(
          {
            identity: definition.outputsSchema,
            lookup: (_, node) =>
              readOwned(definition, node, parameters).pipe(
                Effect.map(
                  Option.map(({ observed, outputs }) => {
                    const observation: typeof stripeLifecycleCheckpoint.Type = {
                      ...outputs,
                      [stripeObservationField]: observed,
                    };
                    return observation;
                  }),
                ),
              ),
            projectOutputs: Record.remove(stripeObservationField),
          },
          "30 seconds",
        );

        const create = Effect.fn("StripeResourcePolicy.create")(function* ({
          node,
        }: {
          readonly node: ResourceNode;
        }) {
          const { observed } = yield* lifecycle.create(
            node,
            submitCreate(definition, node).pipe(
              Effect.flatMap(
                Schema.decodeUnknownEffect(stripeLifecycleCheckpoint),
              ),
            ),
            { checkpoint: stripeLifecycleCheckpoint },
          );

          return lifecycle.created(observed);
        });

        const update = Effect.fnUntraced(function* (action: ResourceUpdate) {
          const { node, current } = action;
          const { operation, prepared, requested, previous } =
            yield* prepareUpdate(definition, action);

          const expected = stripeUpdateExpectation(
            operation.name,
            requested,
            prepared,
          );

          const unavailable = (fields: ReadonlyArray<string>) =>
            new ResourceUpdateRejected({
              cause: new StripeUpdateUnobservable({
                operation: operation.name,
                fields,
              }),
            });

          const observedFields = Arr.appendAll(
            Record.keys(expected),
            Option.fromUndefinedOr(requested.metadata).pipe(
              Option.map(() => "metadata"),
              Option.toArray,
            ),
          );
          const unsupportedFields = Arr.filter(
            observedFields,
            (field) => !Arr.contains(definition.observedProperties, field),
          );
          const transferWithoutTarget =
            operation.name === "PostPricesPrice" &&
            requested.transfer_lookup_key === true &&
            expected.lookup_key === "";
          const blocked = Arr.appendAll(
            unsupportedFields,
            Match.value(transferWithoutTarget).pipe(
              Match.when(true, () => ["transfer_lookup_key"]),
              Match.orElse(() => []),
            ),
          );

          yield* Effect.fail(unavailable(blocked)).pipe(
            Effect.when(Effect.succeed(blocked.length > 0)),
          );

          const before = yield* lifecycle.readForUpdate(current);
          const observed = before[stripeObservationField] ?? {};

          const confirmsProperties = (state: StripePayload) =>
            stripeRequestedValuesMatch(
              expected,
              stripeUpdateObservation(operation.name, state),
            );
          yield* Schema.decodeUnknownEffect(
            Schema.toType(readOperation.output),
          )(stripeReadCandidate(observed, expected)).pipe(
            Effect.mapError(() => unavailable(observedFields)),
            Effect.filterOrFail(confirmsProperties, () =>
              unavailable(observedFields),
            ),
          );

          const changed = yield* invoke(operation, prepared);

          const outputs = yield* projectOutputs(
            definition,
            current,
            changed,
            previous,
          );
          yield* model.withObservedOutputs(current, outputs);

          const observations = yield* lifecycle.observeUpdate(
            node,
            current.outputs,
          );

          return yield* observations.pipe(
            Stream.filter(({ outputs }) => {
              const observed = outputs[stripeObservationField] ?? {};
              return (
                confirmsProperties(observed) &&
                stripeMetadataMatches(requested.metadata, observed.metadata)
              );
            }),
            lifecycle.confirmUpdate,
          );
        });

        const destroy = Effect.fnUntraced(function* (removal: ResourceRemoval) {
          const operation = yield* Effect.fromOption(
            Option.fromUndefinedOr(definition.operations.remove),
            () =>
              new ResourceCommandUnsupported({
                command: ResourceCommand.Destroy(removal),
              }),
          );

          const remove = lifecycle.remove(
            ({ identity }) =>
              invoke(
                operation,
                Struct.assign(
                  definition.removalValues,
                  definition.identify(identity),
                ),
              ).pipe(Effect.asVoid),
            (state) =>
              stripeRetirementConfirmed(
                operation.name,
                state[stripeObservationField] ?? {},
              ),
          );

          return yield* remove(removal);
        });

        const execute = Effect.fn("ResourceLifecycle.execute")(
          ResourceLifecycle.commandAction,
          Effect.flatMap(
            ResourceLifecycle.commands({
              Read: ({ node }) => read(definition, node),
              Create: create,
              Update: update,
              Destroy: destroy,
            }),
          ),
        );

        return {
          execute: (command: ResourceCommand) =>
            Match.value(command).pipe(
              Match.tag("Delete", () =>
                Effect.fail(new ResourceCommandUnsupported({ command })),
              ),
              Match.orElse(execute),
            ),
        };
      });

      return {
        makeResourceCommands,
      };
    }),
  },
) {}

const stripeResourcePolicyLayer = Layer.effect(
  StripeResourcePolicy,
  StripeResourcePolicy.make,
).pipe(
  Layer.provide([
    resourceModelLayer,
    resourceRequestLayer,
    ResourceLifecycle.layer.pipe(
      Layer.provide([resourceModelLayer, resourceStabilizationLayer]),
    ),
    SecureRandom.layerWebCrypto,
  ]),
);

/**
 * Use the annotation from the generated declaration schema so the stack
 * can locate this definition by its saved type after the declaration is gone.
 *
 * @see ../../../../docs/development/effect-native-development.md (Resolve management by resource type)
 */
export const stripeResourcePolicyDefinition = <
  Props extends object,
  Outputs extends StripePayload,
  State extends StripePayload,
>(
  definition: StripeResourceConfiguration<Props, Outputs, State>,
) => ({
  annotation: readResourceSchemaAnnotation(definition.propsSchema),
  removal: Option.fromUndefinedOr(definition.operations.remove).pipe(
    Option.map((operation) => ({
      name: operation.name,
      values: definition.removalValues,
      matches: (node: ResourceNode, payload: StripePayload) =>
        Schema.is(definition.outputsSchema)(node.outputs) &&
        Record.isSubrecord(definition.identify(node.outputs), payload),
    })),
  ),
  make: (schema: ResourceSchemaAnnotation) =>
    StripeResourcePolicy.use((policy) =>
      policy.makeResourceCommands(schema, definition),
    ),
});

type StripePolicyDefinition = ReturnType<typeof stripeResourcePolicyDefinition>;

/**
 * A stack can include the whole catalog without preparing policies for types
 * it never manages. Each type uses the application's resource model when
 * its first command prepares the policy, and later commands reuse it.
 *
 * @see ../../../../docs/development/effect-native-development.md (Resolve management by resource type)
 * @see ../../../../refs/effect/packages/effect/src/Effect.ts (cached and provideService)
 */
export const stripeResourcePoliciesLayer = (
  definitions: ReadonlyArray<StripePolicyDefinition>,
) =>
  Layer.effectContext(
    Effect.gen(function* () {
      const policyService = yield* StripeResourcePolicy;

      const registrations = yield* Effect.forEach(
        definitions,
        Effect.fnUntraced(function* ({ annotation, make }) {
          const schema = yield* annotation.pipe(Effect.fromOption);
          const policy = yield* make(schema).pipe(
            Effect.provideService(StripeResourcePolicy, policyService),
            Effect.cached,
          );

          return registerResourceCommands(
            (command) =>
              policy.pipe(Effect.flatMap(({ execute }) => execute(command))),
            providerCommandPolicyTag(schema),
          );
        }),
      );

      const removals = Arr.getSomes(
        Arr.map(definitions, ({ annotation, removal }) =>
          Option.product(annotation, removal),
        ),
      );
      return Context.mergeAll(...registrations).pipe(
        Context.add(StripeRequestFilter, ({ operation, payload }) => {
          const candidates = Arr.filter(
            removals,
            ([, rule]) =>
              rule.name === operation.name &&
              Record.isSubrecord(rule.values, payload),
          );
          return ResourceDeletionPolicy.checkRequest(
            Option.liftPredicate(
              candidates,
              (rules) =>
                operation.method === "DELETE" ||
                Arr.isReadonlyArrayNonEmpty(rules),
            ).pipe(
              Option.map(
                (rules) => (node: ResourceNode) =>
                  Arr.some(
                    rules,
                    ([schema, rule]) =>
                      schema.provider === node.schema.provider &&
                      schema.service === node.schema.service &&
                      schema.resource === node.schema.resource &&
                      rule.matches(node, payload),
                  ),
              ),
            ),
          );
        }),
      );
    }),
  ).pipe(Layer.provide(stripeResourcePolicyLayer));
