import { NodeFileSystem, NodePath } from "@effect/platform-node";
import { assert, describe, it } from "@effect/vitest";
import { AWSUserResourceSchema } from "@nomoss/aws-provider/resources/iam/user";
import { AWSRecordSet } from "@nomoss/aws-provider/resources/route53/recordset";
import {
  AWSQueue,
  AWSQueueOutputsSchema,
  AWSQueueResourceSchema,
} from "@nomoss/aws-provider/resources/sqs/queue";
import {
  Array as Arr,
  ConfigProvider,
  Context,
  Deferred,
  Effect,
  Exit,
  Fiber,
  Layer,
  Match,
  Option,
  Record,
  Redacted,
  Ref,
  Schema,
  Scope,
  Sink,
  Stream,
  Struct,
  Terminal,
} from "effect";
import { TerminalCapabilities } from "effect/cli";
import {
  Headers,
  HttpClient,
  HttpClientError,
  type HttpClientRequest,
  HttpClientResponse,
} from "effect/http";
import { KeyValueStore } from "effect/persistence";
import { ChildProcessSpawner } from "effect/process";
import { TestClock, TestConsole } from "effect/testing";
import {
  ResourceCommand,
  ResourceCommandResult,
  ResourceCommandUnsupported,
} from "../../../../src/core/resource/lifecycle.js";
import {
  ResourceCommandExecutionFailed,
  ResourceCommandPolicy,
} from "../../../../src/core/resource/resourceCommandPolicy.js";
import { ResourceGraphStore } from "../../../../src/core/resource/resourceGraphStore.js";
import { resourceStackRuntimeLayer } from "../../../../src/core/runtime/stackRuntimeLayer.js";
import { displayPropertyDiff } from "../../../../src/core/stack/resourceDisplay.js";
import {
  ResourceActionResultExpected,
  ResourceOperationInProgress,
} from "../../../../src/core/stack/resourceStackLifecycle.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStackProgress } from "../../../../src/core/stack/resourceStackProgress.js";
import {
  type ResourceState,
  ResourceStateSchema,
} from "../../../../src/core/state/resourceState.js";
import {
  MacOSKeychainStateSecretServiceLayer,
  StateSecretService,
  StateSecretServiceDefaultLayer,
} from "../../../../src/core/state/stateSecretService.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import type { StripeProductPropsEntity } from "../../../../src/providers/stripe/generated/resourceInputs/StripeProductPropsEntitySchema.js";
import { StripeResources } from "../../../../src/providers/stripe/management/resources.js";
import { providers as stripeProviders } from "../../../../src/providers/stripe/runtime.js";

const webhook = {
  id: "we_recovery",
  object: "webhook_endpoint",
  created: 1,
  enabled_events: ["payment_intent.succeeded"],
  livemode: false,
  metadata: {},
  status: "enabled",
  url: "https://example.test/stripe",
} as const;

const webhookSigningSecret = "whsec_creation_only";
const webhookCollection = "/v1/webhook_endpoints";
const webhookItem = `${webhookCollection}/${webhook.id}`;

const stripeErrorResponse = (type: string, message: string, status: number) =>
  Response.json({ error: { type, message } }, { status });

const webhookDeclaration = Effect.fnUntraced(function* (
  url: string = webhook.url,
) {
  const stripe = yield* StripeResources;

  const declared = yield* stripe.WebhookEndpoint({
    logicalId: "Webhook",
    props: {
      enabled_events: webhook.enabled_events,
      url,
    },
  });

  return () => ({
    id: declared.WebhookEndpointId,
    secret: declared.WebhookSigningSecret,
  });
});

const stripeStackRuntime = (
  transport: HttpClient.HttpClient,
  state: KeyValueStore.KeyValueStore,
  secrets: Layer.Layer<StateSecretService>,
  apiKey = "sk_test_webhook_recovery",
) =>
  resourceStackOperationsLayer.pipe(
    Layer.provideMerge(resourceStackRuntimeLayer),
    Layer.provideMerge(
      stripeProviders({
        clientConfig: { apiKey: Redacted.make(apiKey) },
        httpClient: transport,
      }),
    ),
    Layer.provide([
      Layer.succeed(KeyValueStore.KeyValueStore, state),
      secrets,
      NodeFileSystem.layer,
      NodePath.layer,
      ConfigProvider.layer(ConfigProvider.fromUnknown({})),
      TestConsole.layer,
    ]),
  );

const withReopenedStripeStack = <A, E, R>(
  runtime: ReturnType<typeof stripeStackRuntime>,
  operation: Effect.Effect<A, E, R>,
) => operation.pipe(Effect.provide(Layer.fresh(runtime)), Effect.scoped);

const applyStripe = Effect.fnUntraced(function* <Output, Failure, Services>(
  stackName: string,
  declaration: Effect.Effect<() => Output, Failure, Services>,
) {
  const operations = yield* ResourceStackOperations;
  const stack = yield* operations.Stack(stackName, declaration);

  return yield* operations.apply(stack);
});

const emptyOutput = () => undefined;

const appliedResources = Effect.fnUntraced(function* (stackName: string) {
  const state = yield* ResourceStateStore;

  return yield* state.loadResources(stackName);
});

it.effect(
  "Replacing an adopted Route 53 record saves the new record ID",
  () => {
    const recordProvider = Layer.succeed(ResourceCommandPolicy, {
      execute: (command) =>
        Match.value(command).pipe(
          Match.tag("Adopt", ({ node }) =>
            Effect.succeed(
              ResourceCommandResult.Created({
                node: { ...node, outputs: { Id: "retained-record" } },
              }),
            ),
          ),
          Match.when(
            { _tag: "Apply", decision: { _tag: "Create" } },
            ({ decision: { node } }) =>
              Effect.succeed(
                ResourceCommandResult.Created({
                  node: { ...node, outputs: { Id: "replacement-record" } },
                }),
              ),
          ),
          Match.when(
            { _tag: "Apply", decision: { _tag: "Destroy" } },
            ({ decision: { node } }) =>
              Effect.succeed(ResourceCommandResult.Destroyed({ node })),
          ),
          Match.orElse((command) =>
            Effect.fail(
              new ResourceCommandExecutionFailed({
                command,
                cause: new ResourceCommandUnsupported({ command }),
              }),
            ),
          ),
        ),
    });
    const runtime = resourceStackOperationsLayer.pipe(
      Layer.provideMerge(resourceStackRuntimeLayer),
      Layer.provide([
        recordProvider,
        KeyValueStore.layerMemory,
        StateSecretServiceDefaultLayer,
        NodeFileSystem.layer,
        NodePath.layer,
      ]),
    );

    return Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const stackName = "mail-routing";
      const hostedZoneId = "Z1234567890";
      const name = "mail.example.test.";
      const declare = (SetIdentifier: string) =>
        stacks.Stack(
          stackName,
          Effect.gen(function* () {
            const mail = yield* AWSRecordSet({
              logicalId: "Mail",
              props: {
                HostedZoneId: hostedZoneId,
                Name: name,
                Type: "MX",
                SetIdentifier,
                Weight: 1,
                TTL: "60",
                ResourceRecords: ["10 exchanger.example.test."],
              },
            });

            yield* stacks.requireAdoption(mail.key, {
              account: "111122223333",
              hostedZoneId,
              name,
              type: "MX",
              setIdentifier: "primary",
            });

            return () => mail.Id;
          }),
        );

      const initial = yield* stacks.apply(yield* declare("primary"));
      const replacement = yield* stacks.apply(yield* declare("blue"));
      const saved = yield* appliedResources(stackName);
      const next = yield* stacks.planPrepared(yield* declare("blue"));

      assert.strictEqual(initial.outputs, "retained-record");
      assert.strictEqual(replacement.outputs, "replacement-record");
      assert.deepStrictEqual(
        saved.map(({ outputs }) => outputs),
        [{ Id: "replacement-record" }],
      );
      assert.deepStrictEqual(next.plan.createOrUpdate, []);
    }).pipe(Effect.provide(runtime));
  },
);

const deleteSavedWebhook = Effect.fnUntraced(function* (stackName: string) {
  const provider = yield* ResourceCommandPolicy;

  const node = yield* appliedResources(stackName).pipe(
    Effect.flatMap((nodes) => Arr.head(nodes).pipe(Effect.fromOption)),
  );

  return yield* provider
    .execute(ResourceCommand.Delete({ node }))
    .pipe(Effect.flip);
});

const keychainHandle = (value: Option.Option<string>) => {
  const code = ChildProcessSpawner.ExitCode(
    Option.match(value, { onNone: () => 1, onSome: () => 0 }),
  );
  const stdout = Stream.encodeText(
    Stream.make(Option.getOrElse(value, () => "")),
  );

  return ChildProcessSpawner.makeHandle({
    pid: ChildProcessSpawner.ProcessId(1),
    exitCode: Effect.succeed(code),
    exitStatus: Effect.succeed({ _tag: "Exited", code }),
    isRunning: Effect.succeed(false),
    kill: () => Effect.void,
    stdin: Sink.drain,
    stdout,
    stderr: Stream.empty,
    all: stdout,
    getInputFd: () => Sink.drain,
    getOutputFd: () => Stream.empty,
    unref: Effect.succeed(Effect.void),
  });
};

const keychainFixture = Effect.fnUntraced(function* () {
  const secretStore = yield* Ref.make<Record<string, string>>({});
  const keychain = ChildProcessSpawner.make((command) =>
    Match.value(command).pipe(
      Match.tag("StandardCommand", ({ args }) => {
        const key = String(args[args.indexOf("-a") + 1]);
        return Match.value(args[0]).pipe(
          Match.when("add-generic-password", () =>
            Ref.update(
              secretStore,
              Record.set(key, String(args[args.indexOf("-w") + 1])),
            ),
          ),
          Match.when("find-generic-password", () => Effect.void),
          Match.orElse(() =>
            Effect.die(new Error("Unexpected Keychain operation")),
          ),
          Effect.andThen(Ref.get(secretStore)),
          Effect.map((secrets) => keychainHandle(Record.get(secrets, key))),
        );
      }),
      Match.orElse(() => Effect.die(new Error("Expected a Keychain command"))),
    ),
  );

  return MacOSKeychainStateSecretServiceLayer.pipe(
    Layer.provide(
      Layer.succeed(ChildProcessSpawner.ChildProcessSpawner, keychain),
    ),
  );
});

it.effect(
  "Restoring an interrupted IAM update recovers both passwords while saved state and the stack diff hide them",
  () =>
    Effect.gen(function* () {
      const store = yield* keychainFixture();

      const user = (Path: string, Password: string) => ({
        schema: AWSUserResourceSchema,
        key: { logicalId: "Operator" },
        props: { Path, LoginProfile: { Password } },
        outputs: {},
      });

      const previous = user("/staff/", "previous-value");
      const node = user("/operations/", "pending-value");
      const states: ResourceState[] = [
        { _tag: "Updating", node, previous, startedAt: "2026-01-01T00:00:00Z" },
      ];
      const persist = StateSecretService.use((service) =>
        service.persistStateSecrets("profiles", states),
      );

      const rejected = yield* persist.pipe(
        Effect.provide(StateSecretServiceDefaultLayer),
        Effect.flip,
      );
      assert.strictEqual(rejected.operation, "persist");

      const saved = yield* persist.pipe(Effect.provide(store));
      const diff = yield* Effect.fromOption(
        displayPropertyDiff(Option.some(previous), node, false),
      );
      assert.include(diff, "/operations/");
      assert.notMatch(diff, /previous-value|pending-value/);

      const serialized = yield* Schema.encodeEffect(
        Schema.fromJsonString(Schema.Array(ResourceStateSchema)),
      )(saved);
      assert.notMatch(serialized, /previous-value|pending-value/);

      const reopened = yield* StateSecretService.use((service) =>
        service.restoreStateSecrets(saved),
      ).pipe(Effect.provide(store));
      assert.deepStrictEqual(reopened, states);
    }),
);

const webhookFixture = Effect.fnUntraced(function* (
  stackName: string,
  secrets: Layer.Layer<StateSecretService> = StateSecretServiceDefaultLayer,
) {
  const state = yield* KeyValueStore.KeyValueStore;
  const created = yield* Ref.make(0);
  const deleted = yield* Ref.make(0);
  const observation = yield* Ref.make(
    stripeErrorResponse("api_error", "Unavailable", 503),
  );

  const submit = Effect.fnUntraced(function* () {
    yield* Ref.update(created, (count) => count + 1);
    return Response.json({ ...webhook, secret: webhookSigningSecret });
  });

  const remove = Effect.fnUntraced(function* () {
    yield* Ref.update(deleted, (count) => count + 1);
    yield* Ref.set(
      observation,
      stripeErrorResponse("invalid_request_error", "Access denied", 403),
    );
    return Response.json({
      id: webhook.id,
      object: "webhook_endpoint",
      deleted: true,
    });
  });

  const read = Effect.fnUntraced(function* () {
    const reply = yield* Ref.get(observation);
    return reply.clone();
  });

  const transport = HttpClient.make((request, url) =>
    Match.value([request.method, url.pathname] as const).pipe(
      Match.when(["POST", webhookCollection], () => submit),
      Match.when(["GET", webhookItem], () => read),
      Match.when(["DELETE", webhookItem], () => remove),
      Match.orElse(
        () => () =>
          Effect.die(
            new Error(
              `Unexpected Stripe request ${request.method} ${url.pathname}`,
            ),
          ),
      ),
      (respond) =>
        respond().pipe(
          Effect.map((reply) => HttpClientResponse.fromWeb(request, reply)),
        ),
    ),
  );

  const runtime = stripeStackRuntime(transport, state, secrets);

  const apply = <Output, Error, Services>(
    declaration: Effect.Effect<() => Output, Error, Services>,
  ) => withReopenedStripeStack(runtime, applyStripe(stackName, declaration));
  const saved = state
    .get(`${stackName}.json`)
    .pipe(Effect.flatMap(Effect.fromNullishOr));
  const persisted = withReopenedStripeStack(
    runtime,
    appliedResources(stackName),
  );
  const directDelete = withReopenedStripeStack(
    runtime,
    deleteSavedWebhook(stackName),
  );

  return {
    apply,
    created,
    deleted,
    observation,
    saved,
    persisted,
    directDelete,
  };
});

describe("Stripe webhook lifecycle", () => {
  it.effect(
    "A reopened stack recovers its webhook ID and externally stored signing secret from a create checkpoint",
    () =>
      Effect.gen(function* () {
        const secrets = yield* keychainFixture();
        const { apply, created, observation, saved } = yield* webhookFixture(
          "webhook-recovery",
          secrets,
        );

        const initialFailure = yield* apply(webhookDeclaration()).pipe(
          Effect.flip,
        );

        assert.nestedPropertyVal(initialFailure, "cause.statusCode", 503);

        const checkpoint = yield* saved;

        assert.include(checkpoint, webhook.id);
        assert.notInclude(checkpoint, webhookSigningSecret);

        yield* Ref.set(observation, Response.json(webhook));

        const recovered = yield* apply(webhookDeclaration());

        assert.deepEqual(recovered.outputs, {
          id: webhook.id,
          secret: webhookSigningSecret,
        });
        assert.notInclude(yield* saved, webhookSigningSecret);
        assert.strictEqual(yield* Ref.get(created), 1);
      }).pipe(Effect.provide(KeyValueStore.layerMemory)),
  );

  it.effect(
    "Direct Delete rejects a saved webhook before sending a removal request",
    () =>
      Effect.gen(function* () {
        const { apply, deleted, directDelete, observation, persisted } =
          yield* webhookFixture("webhook-direct-delete");

        yield* Ref.set(observation, Response.json(webhook));
        yield* apply(webhookDeclaration());

        const unsupported = yield* directDelete;

        assert.instanceOf(unsupported.cause, ResourceCommandUnsupported);
        assert.strictEqual(yield* Ref.get(deleted), 0);
        assert.nestedPropertyVal(
          yield* persisted,
          "[0].outputs.WebhookEndpointId",
          webhook.id,
        );
      }).pipe(Effect.provide(KeyValueStore.layerMemory)),
  );

  it.effect(
    "Removing an undeclared webhook keeps ownership until Stripe confirms absence at its saved ID",
    () =>
      Effect.gen(function* () {
        const { apply, deleted, observation, persisted } =
          yield* webhookFixture("webhook-removal");

        yield* Ref.set(observation, Response.json(webhook));
        yield* apply(webhookDeclaration());

        yield* Ref.set(
          observation,
          Response.json({ ...webhook, id: "we_unowned" }),
        );

        const mismatch = yield* apply(Effect.succeed(emptyOutput)).pipe(
          Effect.flip,
        );

        assert.nestedPropertyVal(
          mismatch,
          "cause._tag",
          "ResourceIdentityMismatch",
        );
        assert.strictEqual(yield* Ref.get(deleted), 0);
        assert.nestedPropertyVal(
          yield* persisted,
          "[0].outputs.WebhookEndpointId",
          webhook.id,
        );

        yield* Ref.set(observation, Response.json(webhook));

        const denied = yield* apply(Effect.succeed(emptyOutput)).pipe(
          Effect.flip,
        );

        assert.nestedPropertyVal(denied, "cause.statusCode", 403);
        assert.strictEqual(yield* Ref.get(deleted), 1);
        assert.nestedPropertyVal(
          yield* persisted,
          "[0].outputs.WebhookEndpointId",
          webhook.id,
        );

        yield* Ref.set(
          observation,
          stripeErrorResponse("invalid_request_error", "No such webhook", 404),
        );

        const removed = yield* apply(Effect.succeed(emptyOutput));

        assert.isTrue(removed.applied);
        assert.isEmpty(removed.resources);
        assert.isEmpty(yield* persisted);
        assert.strictEqual(yield* Ref.get(deleted), 1);
      }).pipe(Effect.provide(KeyValueStore.layerMemory)),
  );

  const lostStripeReplyFixture = Effect.fnUntraced(function* (
    stackName: string,
  ) {
    const state = yield* KeyValueStore.KeyValueStore;
    const accepted = yield* Ref.make<Record<string, string>>({});
    const posts = yield* Ref.make(0);

    const submit = Effect.fnUntraced(function* (
      request: HttpClientRequest.HttpClientRequest,
    ) {
      const key = yield* Headers.get(request.headers, "idempotency-key").pipe(
        Effect.fromOption,
        Effect.orDie,
      );

      const durableAttempt = yield* state
        .get(`${stackName}.json`)
        .pipe(Effect.orDie);
      assert.include(durableAttempt, key);

      const body = Match.value(request.body).pipe(
        Match.tag("Uint8Array", ({ body }) => new TextDecoder().decode(body)),
        Match.orElse(() => ""),
      );

      yield* Ref.update(posts, (count) => count + 1);
      const saved = yield* Ref.getAndUpdate(accepted, Record.set(key, body));

      return yield* Option.match(Record.get(saved, key), {
        onNone: () =>
          Effect.fail(
            new HttpClientError.HttpClientError({
              reason: new HttpClientError.TransportError({
                request,
                description:
                  "Stripe accepted the POST before the connection closed",
              }),
            }),
          ),
        onSome: (original) =>
          Match.value(body === original).pipe(
            Match.when(true, () =>
              Effect.succeed(
                Response.json({ ...webhook, secret: webhookSigningSecret }),
              ),
            ),
            Match.orElse(() =>
              Effect.succeed(
                stripeErrorResponse(
                  "idempotency_error",
                  "The key was already used with a different request",
                  400,
                ),
              ),
            ),
          ),
      });
    });

    const transport = HttpClient.make((request, url) =>
      Match.value([request.method, url.pathname] as const).pipe(
        Match.when(["POST", webhookCollection], () => submit(request)),
        Match.when(["POST", "/v1/customers"], () => submit(request)),
        Match.when(["GET", webhookItem], () =>
          Effect.succeed(Response.json(webhook)),
        ),
        Match.orElse(() =>
          Effect.die(
            new Error(
              `Unexpected Stripe request ${request.method} ${url.pathname}`,
            ),
          ),
        ),
        Effect.map((reply) => HttpClientResponse.fromWeb(request, reply)),
      ),
    );

    const apply = <A, E, R>(
      declaration: Effect.Effect<() => A, E, R>,
      apiKey?: string,
    ) =>
      withReopenedStripeStack(
        stripeStackRuntime(
          transport,
          state,
          StateSecretServiceDefaultLayer,
          apiKey,
        ),
        applyStripe(stackName, declaration),
      );

    const attempt = (url?: string, apiKey?: string) =>
      apply(webhookDeclaration(url), apiKey);
    const saved = state.get(`${stackName}.json`);
    const recordedAttempt = withReopenedStripeStack(
      stripeStackRuntime(transport, state, StateSecretServiceDefaultLayer),
      ResourceStateStore.use((store) =>
        store.loadResourceStates(stackName).pipe(
          Effect.map(
            Arr.findFirst(
              Match.type<ResourceState>().pipe(
                Match.when(
                  { _tag: "Creating", attempt: Match.defined },
                  ({ attempt }) => attempt,
                ),
                Match.option,
              ),
            ),
          ),
          Effect.flatMap(Effect.fromOption),
        ),
      ),
    );

    return { attempt, apply, posts, saved, recordedAttempt };
  });

  it.effect(
    "A webhook create with a lost reply recovers the original result when the original request is replayed",
    () =>
      Effect.gen(function* () {
        const { attempt, posts, saved } = yield* lostStripeReplyFixture(
          "changed-webhook-request",
        );

        const lost = yield* attempt().pipe(Effect.flip);

        assert.nestedPropertyVal(lost, "cause._tag", "HttpClientError");

        const changed = yield* attempt("https://example.test/other").pipe(
          Effect.flip,
        );

        assert.propertyVal(changed, "_tag", "ResourceOperationInProgress");

        const wrongCredential = yield* attempt(
          undefined,
          "sk_test_different",
        ).pipe(Effect.flip);

        assert.nestedPropertyVal(wrongCredential, "cause.reason", "changed");
        assert.strictEqual(yield* Ref.get(posts), 1);
        assert.notInclude(yield* saved, "sk_test_webhook_recovery");

        const recovered = yield* attempt();

        assert.deepEqual(recovered.outputs, {
          id: webhook.id,
          secret: webhookSigningSecret,
        });
        assert.strictEqual(yield* Ref.get(posts), 2);
      }).pipe(Effect.provide(KeyValueStore.layerMemory)),
  );

  it.effect(
    "An expired webhook attempt stays saved and blocks another create or removal",
    () =>
      Effect.gen(function* () {
        const { attempt, apply, posts, saved, recordedAttempt } =
          yield* lostStripeReplyFixture("expired-webhook-request");

        const disconnected = yield* attempt().pipe(Effect.flip);

        assert.nestedPropertyVal(disconnected, "cause._tag", "HttpClientError");

        const pending = yield* recordedAttempt;
        yield* TestClock.adjust("24 hours");

        const expired = yield* attempt().pipe(Effect.flip);

        assert.nestedPropertyVal(expired, "cause.reason", "expired");

        const unresolved = yield* apply(Effect.succeed(emptyOutput)).pipe(
          Effect.flip,
        );

        assert.propertyVal(unresolved, "_tag", "ResourceOperationInProgress");

        assert.deepEqual(yield* recordedAttempt, pending);
        assert.notInclude(yield* saved, "sk_test_webhook_recovery");
        assert.strictEqual(yield* Ref.get(posts), 1);
      }).pipe(Effect.provide(KeyValueStore.layerMemory)),
  );

  it.effect(
    "A pending create blocks a different resource type from taking the same logical ID",
    () =>
      Effect.gen(function* () {
        const { apply, posts, recordedAttempt } = yield* lostStripeReplyFixture(
          "pending-stripe-customer",
        );

        const declareCustomer = Effect.fnUntraced(function* () {
          const stripe = yield* StripeResources;
          yield* stripe.Customer({ logicalId: "Shared", props: {} });
          return () => undefined;
        });

        const declareQueue = Effect.fnUntraced(function* () {
          yield* AWSQueue({ logicalId: "Shared", props: {} });
          return () => undefined;
        });

        const lostCustomer = yield* apply(declareCustomer()).pipe(Effect.flip);

        assert.nestedPropertyVal(lostCustomer, "cause._tag", "HttpClientError");

        const pending = yield* recordedAttempt;

        const wrongType = yield* apply(declareQueue()).pipe(Effect.flip);

        assert.propertyVal(wrongType, "_tag", "ResourceOperationInProgress");
        assert.deepEqual(yield* recordedAttempt, pending);
        assert.strictEqual(yield* Ref.get(posts), 1);
      }).pipe(Effect.provide(KeyValueStore.layerMemory)),
  );
});

describe("Stripe Product and Price lifecycle", () => {
  const productMetadata: Readonly<Record<string, string>> = {
    discontinued: "old",
    retained: "existing",
  };
  const product = {
    id: "prod_saved",
    object: "product",
    active: true,
    created: 1,
    images: [],
    marketing_features: [],
    livemode: false,
    metadata: productMetadata,
    name: "Old",
    updated: 1,
  };

  type ProductRevision = Pick<
    StripeProductPropsEntity,
    "id" | "expand" | "metadata"
  >;

  const productDeclaration = Effect.fnUntraced(function* (
    name: string,
    extra?: ProductRevision,
  ) {
    const stripe = yield* StripeResources;
    const declared = yield* stripe.Product({
      logicalId: "Product",
      props: { name, ...extra },
    });

    return () => ({ id: declared.ProductId, name: declared.props.name });
  });

  const readSavedStripe = Effect.fnUntraced(function* (
    stackName: string,
    logicalId: string,
  ) {
    const provider = yield* ResourceCommandPolicy;
    const stateStore = yield* ResourceStateStore;

    const node = yield* stateStore.loadResourceStates(stackName).pipe(
      Effect.map(stateStore.ownedResources),
      Effect.flatMap((nodes) =>
        Arr.findFirst(nodes, ({ key }) => key.logicalId === logicalId).pipe(
          Effect.fromOption,
        ),
      ),
    );

    return yield* provider.execute(ResourceCommand.Read({ node }));
  });

  const awaitStripeConfirmation = Effect.fnUntraced(function* <A, E>(
    applying: Fiber.Fiber<A, E>,
    requested: Deferred.Deferred<void>,
  ) {
    yield* Deferred.await(requested).pipe(
      Effect.raceFirst(Fiber.join(applying).pipe(Effect.asVoid)),
    );

    return yield* Fiber.join(applying).pipe(
      Effect.raceFirst(
        TestClock.adjust("31 seconds").pipe(
          Effect.andThen(Effect.yieldNow),
          Effect.forever,
        ),
      ),
    );
  });

  const productFixture = Effect.fnUntraced(function* (stackName: string) {
    const state = yield* KeyValueStore.KeyValueStore;
    const observed = yield* Ref.make(product);
    const mutationReply = yield* Ref.make(product);
    const mutations = yield* Ref.make(0);
    const confirmation = yield* Ref.make(
      Option.none<Deferred.Deferred<void>>(),
    );
    const waitingForConfirmation = yield* Ref.make(false);

    const update = Effect.fnUntraced(function* (
      request: HttpClientRequest.HttpClientRequest,
    ) {
      const form = Match.value(request.body).pipe(
        Match.tag(
          "Uint8Array",
          ({ body }) => new URLSearchParams(new TextDecoder().decode(body)),
        ),
        Match.orElse(() => new URLSearchParams()),
      );

      yield* Ref.update(mutations, (count) => count + 1);
      yield* Ref.set(waitingForConfirmation, true);
      yield* Ref.update(
        observed,
        Struct.assign({ metadata: { retained: "existing" } }),
      ).pipe(
        Effect.when(Effect.succeed(form.get("metadata[discontinued]") === "")),
      );

      const reply = yield* Ref.get(mutationReply);
      return Response.json(reply);
    });

    const lookup = Effect.fnUntraced(function* () {
      const afterWrite = yield* Ref.getAndSet(waitingForConfirmation, false);
      yield* Ref.get(confirmation).pipe(
        Effect.flatMap((notify) =>
          notify.pipe(
            Option.filter(() => afterWrite),
            Option.map((deferred) => Deferred.succeed(deferred, undefined)),
            Effect.transposeOption,
          ),
        ),
      );

      const reply = yield* Ref.get(observed);
      return Response.json(reply);
    });

    const transport = HttpClient.make((request, url) =>
      Match.value([request.method, url.pathname] as const).pipe(
        Match.when(["POST", "/v1/products"], () =>
          Effect.succeed(Response.json(product)),
        ),
        Match.when(["POST", `/v1/products/${product.id}`], () =>
          update(request),
        ),
        Match.when(["GET", `/v1/products/${product.id}`], lookup),
        Match.orElse(() =>
          Effect.die(
            new Error(
              `Unexpected Stripe request ${request.method} ${url.pathname}`,
            ),
          ),
        ),
        Effect.map((reply) => HttpClientResponse.fromWeb(request, reply)),
      ),
    );

    const runtime = stripeStackRuntime(
      transport,
      state,
      StateSecretServiceDefaultLayer,
    );
    const run = <A, E, R>(effect: Effect.Effect<A, E, R>) =>
      withReopenedStripeStack(runtime, effect);
    const apply = (name: string, extra?: ProductRevision) =>
      run(applyStripe(stackName, productDeclaration(name, extra)));
    const remove = run(applyStripe(stackName, Effect.succeed(emptyOutput)));
    const read = run(readSavedStripe(stackName, "Product"));
    const saved = run(appliedResources(stackName));

    yield* apply("Old");

    return {
      apply,
      remove,
      read,
      saved,
      observed,
      mutationReply,
      mutations,
      confirmation,
    };
  });

  it.effect(
    "A Product update rejects a change to its Stripe ID before sending a write",
    () =>
      Effect.gen(function* () {
        const product = yield* productFixture("product-identity");

        const unsupported = yield* product
          .apply("Old", { id: "prod_override" })
          .pipe(Effect.flip);

        assert.nestedPropertyVal(
          unsupported,
          "cause.cause._tag",
          "ResourceCommandUnsupported",
        );
        assert.strictEqual(yield* Ref.get(product.mutations), 0);
      }).pipe(Effect.provide(KeyValueStore.layerMemory)),
  );

  it.effect(
    "A Product update rejects inputs that Stripe reads cannot confirm",
    () =>
      Effect.gen(function* () {
        const product = yield* productFixture("product-unobservable");

        const unobservable = yield* product
          .apply("Old", {
            expand: ["default_price"],
          })
          .pipe(Effect.flip);

        assert.nestedPropertyVal(
          unobservable,
          "cause.cause._tag",
          "StripeUpdateUnobservable",
        );
        assert.nestedPropertyVal(
          unobservable,
          "cause.cause.fields[0]",
          "expand",
        );
        assert.strictEqual(yield* Ref.get(product.mutations), 0);
      }).pipe(Effect.provide(KeyValueStore.layerMemory)),
  );

  it.effect(
    "A Product rename keeps the saved name until Stripe confirms the new name on the saved ID",
    () =>
      Effect.gen(function* () {
        const { apply, confirmation, mutationReply, observed, saved } =
          yield* productFixture("product-rename");

        const confirmingRename = yield* Deferred.make<void>();
        yield* Ref.set(confirmation, Option.some(confirmingRename));

        const stalled = yield* apply("New").pipe(Effect.flip, Effect.forkChild);

        const stale = yield* awaitStripeConfirmation(stalled, confirmingRename);

        assert.nestedPropertyVal(stale, "cause._tag", "TimeoutError");
        assert.nestedPropertyVal(yield* saved, "[0].props.name", "Old");

        yield* Ref.set(mutationReply, {
          ...product,
          id: "prod_unowned",
          name: "New",
        });

        const mismatch = yield* apply("New").pipe(Effect.flip);
        const afterMismatch = yield* saved;

        assert.nestedPropertyVal(
          mismatch,
          "cause._tag",
          "ResourceIdentityMismatch",
        );
        assert.nestedPropertyVal(afterMismatch, "[0].props.name", "Old");
        assert.nestedPropertyVal(
          afterMismatch,
          "[0].outputs.ProductId",
          product.id,
        );

        yield* Ref.set(mutationReply, product);
        yield* Ref.set(observed, { ...product, name: "New" });

        const updated = yield* apply("New");

        assert.deepEqual(updated.outputs, { id: product.id, name: "New" });
        assert.nestedPropertyVal(yield* saved, "[0].props.name", "New");
      }).pipe(Effect.provide(KeyValueStore.layerMemory)),
  );

  it.effect(
    "A Product update clears one metadata key and keeps the other keys",
    () =>
      Effect.gen(function* () {
        const { apply, read } = yield* productFixture("product-metadata");

        const metadata = yield* apply("Old", {
          metadata: { discontinued: "" },
        });

        const changed = yield* read;

        assert.strictEqual(metadata.outputs.id, product.id);
        assert.deepNestedPropertyVal(changed, "observation.observed.metadata", {
          retained: "existing",
        });
      }).pipe(Effect.provide(KeyValueStore.layerMemory)),
  );

  it.effect(
    "Removing a Product releases ownership once Stripe reports it inactive",
    () =>
      Effect.gen(function* () {
        const { remove, read, saved, observed, mutations, confirmation } =
          yield* productFixture("product-retirement");

        const confirmingRetirement = yield* Deferred.make<void>();
        yield* Ref.set(confirmation, Option.some(confirmingRetirement));

        const removing = yield* remove.pipe(Effect.flip, Effect.forkChild);

        const stillActive = yield* awaitStripeConfirmation(
          removing,
          confirmingRetirement,
        );

        assert.nestedPropertyVal(stillActive, "cause._tag", "TimeoutError");
        assert.nestedPropertyVal(
          yield* saved,
          "[0].outputs.ProductId",
          product.id,
        );

        const writes = yield* Ref.get(mutations);
        yield* Ref.set(observed, { ...product, active: false });

        const inactive = yield* read;

        assert.nestedPropertyVal(
          inactive,
          "observation.observed.active",
          false,
        );

        const removed = yield* remove;

        assert.isEmpty(removed.resources);
        assert.isEmpty(yield* saved);
        assert.strictEqual(yield* Ref.get(mutations), writes);
      }).pipe(Effect.provide(KeyValueStore.layerMemory)),
  );

  const price = {
    id: "price_current",
    object: "price",
    active: true,
    billing_scheme: "per_unit",
    created: 1,
    currency: "usd",
    livemode: false,
    lookup_key: "monthly",
    metadata: {},
    product: "prod_catalog",
    type: "one_time",
    unit_amount: 100,
  };

  const priceDeclaration = Effect.fnUntraced(function* (amount: number) {
    const stripe = yield* StripeResources;

    const catalog = yield* stripe.Product({
      logicalId: "Catalog",
      props: { name: "Catalog" },
    });

    const declared = yield* stripe.Price({
      logicalId: "Price",
      props: {
        product: catalog,
        currency: price.currency,
        lookup_key: price.lookup_key,
        unit_amount: amount,
      },
    });

    return () => declared.PriceId;
  });

  const priceFixture = Effect.fnUntraced(function* (stackName: string) {
    const state = yield* KeyValueStore.KeyValueStore;
    const present = yield* Ref.make<
      Omit<typeof price, "lookup_key"> & {
        readonly lookup_key?: string | null;
      }
    >(price);
    const creates = yield* Ref.make(0);
    const removals = yield* Ref.make(0);
    const confirmation = yield* Ref.make(
      Option.none<Deferred.Deferred<void>>(),
    );
    const waitingForConfirmation = yield* Ref.make(false);

    const successor = {
      ...price,
      id: "price_successor",
      unit_amount: 200,
    };

    const create = Effect.fnUntraced(function* () {
      const count = yield* Ref.updateAndGet(creates, (count) => count + 1);
      return Match.value(count).pipe(
        Match.when(1, () => Response.json(price)),
        Match.orElse(() => Response.json(successor)),
      );
    });

    const retire = Effect.fnUntraced(function* () {
      yield* Ref.update(removals, (count) => count + 1);
      yield* Ref.set(waitingForConfirmation, true);

      const next = yield* Ref.updateAndGet(present, (observed) => ({
        ...observed,
        active: false,
      }));
      return Response.json(next);
    });

    const lookup = Effect.fnUntraced(function* () {
      const afterWrite = yield* Ref.getAndSet(waitingForConfirmation, false);
      yield* Ref.get(confirmation).pipe(
        Effect.flatMap((notify) =>
          notify.pipe(
            Option.filter(() => afterWrite),
            Option.map((deferred) => Deferred.succeed(deferred, undefined)),
            Effect.transposeOption,
          ),
        ),
      );

      const observed = yield* Ref.get(present);
      return Response.json(observed);
    });

    const transport = HttpClient.make((request, url) =>
      Match.value([request.method, url.pathname] as const).pipe(
        Match.when(["POST", "/v1/prices"], create),
        Match.when(["POST", "/v1/products"], () =>
          Effect.succeed(
            Response.json({ ...product, id: price.product, name: "Catalog" }),
          ),
        ),
        Match.when(["GET", `/v1/products/${price.product}`], () =>
          Effect.succeed(
            Response.json({ ...product, id: price.product, name: "Catalog" }),
          ),
        ),
        Match.when(["POST", `/v1/prices/${price.id}`], retire),
        Match.when(["GET", `/v1/prices/${price.id}`], lookup),
        Match.when(["GET", `/v1/prices/${successor.id}`], () =>
          Effect.succeed(Response.json(successor)),
        ),
        Match.orElse(() =>
          Effect.die(
            new Error(
              `Unexpected Stripe request ${request.method} ${url.pathname}`,
            ),
          ),
        ),
        Effect.map((reply) => HttpClientResponse.fromWeb(request, reply)),
      ),
    );

    const runtime = stripeStackRuntime(
      transport,
      state,
      StateSecretServiceDefaultLayer,
    );
    const apply = (amount: number) =>
      withReopenedStripeStack(
        runtime,
        applyStripe(stackName, priceDeclaration(amount)),
      );
    const read = withReopenedStripeStack(
      runtime,
      readSavedStripe(stackName, "Price"),
    );
    const saved = withReopenedStripeStack(
      runtime,
      appliedResources(stackName),
    ).pipe(Effect.map(Arr.filter(({ key }) => key.logicalId === "Price")));

    return {
      apply,
      read,
      saved,
      creates,
      removals,
      present,
      confirmation,
      successor,
    };
  });

  it.effect(
    "Price replacement waits for the inactive predecessor to release its lookup key",
    () =>
      Effect.gen(function* () {
        const {
          apply,
          read,
          saved,
          creates,
          removals,
          present,
          confirmation,
          successor,
        } = yield* priceFixture("replace-stripe-price");

        const original = yield* apply(100);

        assert.strictEqual(original.outputs, price.id);

        const confirmingRelease = yield* Deferred.make<void>();
        yield* Ref.set(confirmation, Option.some(confirmingRelease));

        const replacing = yield* apply(200).pipe(Effect.flip, Effect.forkChild);

        const stillOwned = yield* awaitStripeConfirmation(
          replacing,
          confirmingRelease,
        );

        assert.nestedPropertyVal(stillOwned, "cause._tag", "TimeoutError");
        assert.strictEqual(yield* Ref.get(creates), 1);
        assert.nestedPropertyVal(yield* saved, "[0].outputs.PriceId", price.id);

        const inactive = yield* read;

        assert.nestedPropertyVal(
          inactive,
          "observation.observed.active",
          false,
        );
        assert.nestedPropertyVal(
          inactive,
          "observation.observed.lookup_key",
          price.lookup_key,
        );

        yield* Ref.update(present, (observed) =>
          Struct.omit(observed, ["lookup_key"]),
        );

        const confirmingOmission = yield* Deferred.make<void>();
        yield* Ref.set(confirmation, Option.some(confirmingOmission));

        const unproven = yield* apply(200).pipe(Effect.flip, Effect.forkChild);

        const stillUnproven = yield* awaitStripeConfirmation(
          unproven,
          confirmingOmission,
        );

        assert.nestedPropertyVal(stillUnproven, "cause._tag", "TimeoutError");
        assert.strictEqual(yield* Ref.get(creates), 1);
        assert.nestedPropertyVal(yield* saved, "[0].outputs.PriceId", price.id);

        const attempts = yield* Ref.get(removals);
        yield* Ref.update(present, Struct.assign({ lookup_key: null }));

        const replaced = yield* apply(200);

        const stored = yield* saved;

        assert.strictEqual(replaced.outputs, successor.id);
        assert.strictEqual(yield* Ref.get(creates), 2);
        assert.strictEqual(yield* Ref.get(removals), attempts);
        assert.lengthOf(stored, 1);
        assert.nestedPropertyVal(stored, "[0].outputs.PriceId", successor.id);
      }).pipe(Effect.provide(KeyValueStore.layerMemory)),
  );
});

const queues = ["Orders", "Invoices", "Dispatch", "Exports", "Receipts"];

const QueueResponses = Context.Service<Deferred.Deferred<void>>(
  "nomoss/tests/QueueResponses",
);

const provider = Layer.effect(
  ResourceCommandPolicy,
  Effect.gen(function* () {
    const started = yield* Ref.make(0);
    const allStarted = yield* Deferred.make<void>();
    const responses = yield* QueueResponses;
    const receiptsRemovalFailed = yield* Ref.make(false);

    const createQueue = Effect.fnUntraced(function* ({
      decision: { node },
    }: Extract<ResourceCommand, { _tag: "Apply" }>) {
      // The provider returns queue URLs once every request is in flight.
      // A default cap below the batch size would stall this deployment.
      const requests = yield* Ref.updateAndGet(started, (count) => count + 1);

      yield* Deferred.succeed(allStarted, undefined).pipe(
        Effect.when(Effect.succeed(requests === queues.length)),
      );

      yield* Deferred.await(allStarted);
      yield* Deferred.await(responses);

      return ResourceCommandResult.Created({
        node: {
          ...node,
          cloudControlIdentifier: `${node.key.logicalId.toLowerCase()}-id`,
          outputs: {
            QueueUrl: `https://sqs.example/${node.key.logicalId}`,
            Arn: `arn:aws:sqs:us-east-1:111122223333:${node.key.logicalId}`,
          },
        },
      });
    });

    return {
      execute: (command) =>
        Match.value(command).pipe(
          Match.when(
            {
              _tag: "Apply",
              decision: {
                _tag: "Update",
                node: {
                  key: { logicalId: "Orders" },
                  props: { VisibilityTimeout: 61 },
                },
              },
            },
            ({ decision: { node } }) =>
              Effect.succeed(ResourceCommandResult.Deleted({ node })),
          ),

          Match.when(
            {
              _tag: "Apply",
              decision: {
                _tag: "Create",
                node: { key: { logicalId: "Failing" } },
              },
            },
            (command) =>
              Effect.fail(
                new ResourceCommandExecutionFailed({
                  command,
                  cause: {
                    _tag: "QueueCreationUnavailable",
                    message: "Temporary queue creation failure",
                  },
                }),
              ),
          ),

          Match.when(
            { _tag: "Apply", decision: { _tag: "Update" } },
            ({ decision: { node, current } }) =>
              Effect.succeed(
                ResourceCommandResult.Updated({
                  node: { ...current, props: node.props },
                }),
              ),
          ),

          Match.when(
            { _tag: "Apply", decision: { _tag: "Destroy" } },
            (command) =>
              Effect.gen(function* () {
                const { node } = command.decision;
                const shouldFail = node.key.logicalId === "Receipts";

                const failedBefore = yield* Ref.getAndSet(
                  receiptsRemovalFailed,
                  true,
                ).pipe(Effect.when(Effect.succeed(shouldFail)));

                yield* Effect.fail(
                  new ResourceCommandExecutionFailed({
                    command,
                    cause: {
                      _tag: "QueueRemovalUnavailable",
                      message: "Temporary queue removal failure",
                    },
                  }),
                ).pipe(
                  Effect.when(
                    Effect.succeed(Option.contains(failedBefore, false)),
                  ),
                );

                return ResourceCommandResult.Destroyed({ node });
              }),
          ),

          Match.tag("Apply", createQueue),
          Match.orElse(() =>
            Effect.fail(
              new ResourceCommandExecutionFailed({
                command,
                cause: new ResourceCommandUnsupported({ command }),
              }),
            ),
          ),
        ),
    };
  }),
);

const queueResources = Effect.fnUntraced(function* (
  visibilityTimeout: number,
  ordersVisibilityTimeout = visibilityTimeout,
) {
  const resources = yield* Effect.forEach(queues, (logicalId) => {
    const timeout = Match.value(logicalId).pipe(
      Match.when("Orders", () => ordersVisibilityTimeout),
      Match.orElse(() => visibilityTimeout),
    );

    return AWSQueue({
      logicalId,
      props: {
        QueueName: logicalId.toLowerCase(),
        VisibilityTimeout: timeout,
        Tags: [{ Key: "source", Value: "pending" }],
      },
    });
  });

  return () => resources.map((resource) => resource.QueueUrl);
});

const dependentQueueResources = Effect.fnUntraced(function* (
  ordersVisibilityTimeout = 45,
) {
  const outputs = yield* queueResources(45, ordersVisibilityTimeout);

  const operations = yield* ResourceStackOperations;
  const graph = yield* ResourceGraphStore;

  yield* operations.requireBefore(
    { logicalId: "Receipts" },
    { logicalId: "Orders" },
    "Orders uses Receipts",
  );

  yield* Effect.forEach(
    [
      ["Orders", "Invoices"],
      ["Invoices", "Dispatch"],
    ],
    ([source, target]) =>
      graph.addDependency(
        { logicalId: source },
        { logicalId: target },
        {
          kind: "property",
          property: ["Tags", "0", "Value"],
          sourceProperty: "Arn",
        },
      ),
    { discard: true },
  );

  return outputs;
});

const queueStackRuntime = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(resourceStackRuntimeLayer),
  Layer.provide([
    KeyValueStore.layerMemory,
    StateSecretServiceDefaultLayer,
    NodeFileSystem.layer,
    NodePath.layer,
  ]),
  Layer.provideMerge(TestConsole.layer),
);

const runtime = queueStackRuntime.pipe(
  Layer.provide(provider),
  Layer.provideMerge(Layer.effect(QueueResponses, Deferred.make<void>())),
  Layer.provideMerge(ConfigProvider.layer(ConfigProvider.fromUnknown({}))),
);

it.effect("Closing the stack runtime stops a declaration in progress", () =>
  Effect.gen(function* () {
    const scope = yield* Effect.acquireRelease(Scope.make(), (scope) =>
      Scope.close(scope, Exit.void),
    );
    const services = yield* Layer.buildWithScope(runtime, scope);
    const stacks = Context.get(services, ResourceStackOperations);

    const declared = yield* Deferred.make<void>();
    const finish = yield* Deferred.make<void>();

    const work = yield* stacks
      .Stack(
        "shutdown-while-declaring",
        AWSQueue({
          logicalId: "Orders",
          props: { QueueName: "orders" },
        }).pipe(
          Effect.tap(() => Deferred.succeed(declared, undefined)),
          Effect.tap(() => Deferred.await(finish)),
          Effect.map((queue) => () => queue.QueueUrl),
        ),
      )
      .pipe(Effect.provideContext(services), Effect.forkScoped);
    yield* Deferred.await(declared);

    yield* Scope.close(scope, Exit.void);
    yield* Deferred.succeed(finish, undefined);
    const result = yield* Fiber.await(work);

    assert.isTrue(Exit.hasInterrupts(result));
  }),
);

const schedulingResources = Effect.fnUntraced(function* () {
  const operations = yield* ResourceStackOperations;

  const source = yield* AWSQueue({
    logicalId: "Source",
    props: { QueueName: "source" },
  });

  const dependent = yield* AWSQueue({
    logicalId: "Dependent",
    props: { QueueName: "dependent" },
  });

  const independent = yield* AWSQueue({
    logicalId: "Independent",
    props: { QueueName: "independent" },
  });

  const independentDependent = yield* AWSQueue({
    logicalId: "IndependentDependent",
    props: { QueueName: "independent-dependent" },
  });

  yield* operations.requireBefore(source.key, dependent.key, "Source is ready");
  yield* operations.requireBefore(
    independent.key,
    independentDependent.key,
    "Independent is ready",
  );

  return () => dependent.QueueUrl;
});

const IndependentQueueResponse = Context.Service<Deferred.Deferred<void>>(
  "nomoss/tests/IndependentQueueResponse",
);

const schedulingRuntime = (rejectSource: boolean) =>
  queueStackRuntime.pipe(
    Layer.provide(
      Layer.effect(
        ResourceCommandPolicy,
        Effect.gen(function* () {
          const response = yield* IndependentQueueResponse;

          const execute = (command: ResourceCommand) =>
            Match.value(command).pipe(
              Match.when(
                { _tag: "Apply", decision: { _tag: "Create" } },
                Effect.fnUntraced(function* (command) {
                  const { node } = command.decision;
                  const { logicalId } = node.key;

                  yield* Deferred.await(response).pipe(
                    Effect.when(Effect.succeed(logicalId === "Independent")),
                  );

                  yield* new ResourceCommandExecutionFailed({
                    command,
                    cause: new ResourceCommandUnsupported({ command }),
                  }).pipe(
                    Effect.when(
                      Effect.succeed(rejectSource && logicalId === "Source"),
                    ),
                  );

                  return ResourceCommandResult.Created({
                    node: {
                      ...node,
                      cloudControlIdentifier: logicalId,
                      outputs: { QueueUrl: `https://sqs.example/${logicalId}` },
                    },
                  });
                }),
              ),
              Match.orElse((command) =>
                Effect.fail(
                  new ResourceCommandExecutionFailed({
                    command,
                    cause: new ResourceCommandUnsupported({ command }),
                  }),
                ),
              ),
            );

          return { execute };
        }),
      ),
    ),
    Layer.provideMerge(
      Layer.effect(IndependentQueueResponse, Deferred.make<void>()),
    ),
    Layer.provideMerge(
      ConfigProvider.layer(
        ConfigProvider.fromUnknown({ NOMOSS_MAX_CONCURRENT_ACTIONS: 2 }),
      ),
    ),
  );

describe("Resource dependencies during apply", () => {
  it.effect(
    "A dependent queue is available during apply and consumers need a fresh snapshot for queues confirmed later",
    () =>
      Effect.gen(function* () {
        const operations = yield* ResourceStackOperations;
        const state = yield* ResourceStateStore;
        const progress = yield* ResourceStackProgress;
        const response = yield* IndependentQueueResponse;

        const prepared = yield* operations.Stack(
          "ready-resource",
          schedulingResources(),
        );
        const { updates } = yield* progress.subscribe("ready-resource");
        const deployment = yield* operations
          .apply(prepared)
          .pipe(Effect.forkScoped);

        const completed = yield* updates.pipe(
          Stream.filter(
            ({ status, node }) =>
              status === "completed" && node.key.logicalId === "Dependent",
          ),
          Stream.runHead,
          Effect.timeoutOption("2 seconds"),
          TestClock.withLive,
        );

        const pending = yield* state.loadSnapshot("ready-resource");
        const before = yield* state.loadOutputs("ready-resource");

        yield* Deferred.succeed(response, undefined);
        const applied = yield* Fiber.join(deployment);

        const after = yield* state.loadOutputs("ready-resource");
        const missing = yield* before(
          "Independent",
          AWSQueueResourceSchema,
          AWSQueueOutputsSchema,
          "QueueUrl",
        ).pipe(Effect.flip);
        const available = yield* after(
          "Independent",
          AWSQueueResourceSchema,
          AWSQueueOutputsSchema,
          "QueueUrl",
        );

        assert.strictEqual(missing._tag, "ResourceOutputResolutionMissing");
        assert.strictEqual(available, "https://sqs.example/Independent");

        assert.isTrue(Option.isSome(completed));
        assert.nestedPropertyVal(
          pending.resources.find(({ key }) => key.logicalId === "Dependent"),
          "outputs.QueueUrl",
          "https://sqs.example/Dependent",
        );
        assert.sameMembers(
          pending.resources.map(({ key }) => key.logicalId),
          ["Source", "Dependent"],
        );
        assert.strictEqual(applied.outputs, "https://sqs.example/Dependent");
      }).pipe(Effect.provide(schedulingRuntime(false))),
  );

  it.effect(
    "A prerequisite failure leaves both independent queues in stack state",
    () =>
      Effect.gen(function* () {
        const operations = yield* ResourceStackOperations;
        const response = yield* IndependentQueueResponse;

        const prepared = yield* operations.Stack(
          "failed-prerequisite",
          schedulingResources(),
        );

        yield* Deferred.succeed(response, undefined);
        const failure = yield* operations.apply(prepared).pipe(Effect.flip);
        const retry = yield* operations.planPrepared(prepared);

        assert.instanceOf(failure, ResourceCommandExecutionFailed);
        assert.notInclude(
          retry.state.states.map(({ node }) => node.key.logicalId),
          "Dependent",
        );
        assert.sameMembers(
          retry.state.resources.map(({ key }) => key.logicalId),
          ["Independent", "IndependentDependent"],
        );
      }).pipe(Effect.provide(schedulingRuntime(true))),
  );
});

const queueRecoveryResources = Effect.fnUntraced(function* () {
  const operations = yield* ResourceStackOperations;
  const graph = yield* ResourceGraphStore;

  const outputs = yield* queueResources(30);

  yield* AWSQueue({
    logicalId: "Prerequisite",
    props: { QueueName: "prerequisite" },
  });
  yield* AWSQueue({ logicalId: "Failing", props: { QueueName: "failing" } });

  yield* graph.addDependency(
    { logicalId: "Prerequisite" },
    { logicalId: "Orders" },
    {
      kind: "property",
      property: ["Tags", "0", "Value"],
      sourceProperty: "QueueUrl",
    },
  );

  yield* operations.requireBefore(
    { logicalId: "Orders" },
    { logicalId: "Failing" },
    "Orders uses the prerequisite before the final queue is created",
  );

  return outputs;
});

describe("Queue recovery", () => {
  it.effect(
    "A queue update keeps the last applied settings when the provider reports deletion",
    () =>
      Effect.gen(function* () {
        const operations = yield* ResourceStackOperations;
        const responses = yield* QueueResponses;

        yield* Deferred.succeed(responses, undefined);

        const initial = yield* operations.Stack(
          "queue-reply",
          queueResources(30),
        );

        yield* operations.apply(initial);

        const desired = yield* operations.Stack(
          "queue-reply",
          queueResources(30, 61),
        );

        const failure = yield* operations.apply(desired).pipe(Effect.flip);

        assert.instanceOf(failure, ResourceActionResultExpected);

        const retry = yield* operations.planPrepared(desired);

        assert.nestedPropertyVal(
          retry.state.resources.find(({ key }) => key.logicalId === "Orders"),
          "props.VisibilityTimeout",
          30,
        );
        assert.include(
          retry.plan.createOrUpdate
            .flat()
            .map(({ node }) => node.key.logicalId),
          "Orders",
        );
      }).pipe(Effect.provide(runtime)),
  );

  it.effect(
    "A failed deploy can retry without recreating a queue that Orders now uses",
    () =>
      Effect.gen(function* () {
        const operations = yield* ResourceStackOperations;
        const responses = yield* QueueResponses;

        yield* Deferred.succeed(responses, undefined);

        const initial = yield* operations.Stack(
          "queue-recovery",
          queueResources(30),
        );

        yield* operations.apply(initial);

        const desired = yield* operations.Stack(
          "queue-recovery",
          queueRecoveryResources(),
        );

        const failure = yield* operations.apply(desired).pipe(Effect.flip);

        assert.instanceOf(failure, ResourceCommandExecutionFailed);

        const retry = yield* operations.planPrepared(desired);

        assert.include(
          retry.state.resources.map(({ key }) => key.logicalId),
          "Prerequisite",
        );
        assert.deepStrictEqual(
          retry.plan.createOrUpdate
            .flat()
            .map(({ node }) => node.key.logicalId),
          ["Failing"],
        );
      }).pipe(Effect.provide(runtime)),
  );

  it.effect(
    "If destroy fails to remove the Receipts queue, apply reports the unfinished removal and a second destroy removes the queue",
    () =>
      Effect.gen(function* () {
        const operations = yield* ResourceStackOperations;
        const responses = yield* QueueResponses;

        yield* Deferred.succeed(responses, undefined);

        const declared = yield* operations.Stack(
          "queue-teardown",
          queueResources(30),
        );

        yield* operations.apply(declared);

        const failedRemoval = yield* operations
          .destroy(declared)
          .pipe(Effect.flip);

        assert.instanceOf(failedRemoval, ResourceCommandExecutionFailed);

        const rejected = yield* operations.apply(declared).pipe(Effect.flip);

        assert.instanceOf(rejected, ResourceOperationInProgress);
        assert.propertyVal(rejected, "logicalId", "Receipts");

        const removed = yield* operations.destroy(declared);
        const remaining = yield* operations.planDestroyPrepared(declared);

        assert.isTrue(removed.destroyed);
        assert.isEmpty(remaining.plan.destroy);
      }).pipe(Effect.provide(runtime)),
  );
});

const queueTerminal = Effect.fnUntraced(function* () {
  const frames = yield* Ref.make<ReadonlyArray<string>>([]);
  const firstFrame = yield* Deferred.make<string>();

  const terminal = Terminal.make({
    columns: Effect.succeed(80),
    rows: Effect.succeed(24),
    size: Effect.die("Unused terminal resize input"),
    readInput: Effect.die("Unused terminal key input"),
    readLine: Effect.die("Unused terminal line input"),
    display: (frame) =>
      Ref.update(frames, (lines) => [...lines, frame]).pipe(
        Effect.andThen(() => Deferred.succeed(firstFrame, frame)),
        Effect.asVoid,
      ),
  });

  const terminalContext = Context.make(Terminal.Terminal, terminal).pipe(
    Context.add(TerminalCapabilities.TerminalCapabilities, {
      canAnimate: true,
      canColor: false,
      canPrompt: false,
    }),
  );

  return { frames, firstFrame, terminalContext };
});

describe("Queue progress", () => {
  it.effect(
    "Queue creation reports elapsed deployment time and returns the created queue URLs",
    () =>
      Effect.gen(function* () {
        const operations = yield* ResourceStackOperations;
        const responses = yield* QueueResponses;
        const { frames, firstFrame, terminalContext } = yield* queueTerminal();

        const prepared = yield* operations.Stack(
          "queue-create-progress",
          queueResources(30),
        );

        const deployment = yield* operations
          .renderCreate(prepared)
          .pipe(Effect.provideContext(terminalContext), Effect.forkScoped);

        const running = yield* Deferred.await(firstFrame);

        assert.include(running, "create running");

        // The elapsed time shown to the operator includes time waiting for
        // the provider. Advance the test clock while the requests are pending.
        // See refs/effect/packages/effect/src/testing/TestClock.ts (adjust).
        yield* TestClock.adjust("2 seconds");

        yield* Deferred.succeed(responses, undefined);

        const applied = yield* Fiber.join(deployment);

        const displayed = yield* Ref.get(frames);

        assert.include(displayed.join(""), "✓ aws:sqs:queue/Orders  created");
        assert.include(displayed.join(""), "id=orders-id");

        assert.deepStrictEqual(applied.outputs, [
          "https://sqs.example/Orders",
          "https://sqs.example/Invoices",
          "https://sqs.example/Dispatch",
          "https://sqs.example/Exports",
          "https://sqs.example/Receipts",
        ]);

        const createdSummary = Arr.join(
          Arr.map(yield* TestConsole.logLines, String),
          "\n",
        );

        assert.include(
          createdSummary,
          'Stack "queue-create-progress" deployed in 2.0s.',
        );
        assert.include(
          createdSummary,
          "Resources: 5 created, 0 updated, 0 replaced, 0 deleted, 0 unchanged.",
        );
      }).pipe(Effect.provide(runtime), Effect.timeout("3 seconds")),
  );

  it.effect(
    "Queue updates report dependent queues as unchanged when their source ARN stays the same",
    () =>
      Effect.gen(function* () {
        const operations = yield* ResourceStackOperations;
        const responses = yield* QueueResponses;
        const { frames, terminalContext } = yield* queueTerminal();
        const stackName = "queue-update-progress";

        yield* Deferred.succeed(responses, undefined);
        const initial = yield* operations.Stack(stackName, queueResources(30));
        yield* operations.apply(initial);

        const next = yield* operations.Stack(
          stackName,
          dependentQueueResources(),
        );

        yield* operations
          .renderUpdate(next, true)
          .pipe(Effect.provideContext(terminalContext));

        const plan = yield* TestConsole.logLines;
        const updated = yield* Ref.get(frames);

        assert.include(plan.join("\n"), "-   VisibilityTimeout: 30");
        assert.include(plan.join("\n"), "+   VisibilityTimeout: 45");
        assert.include(updated.join(""), "✓ aws:sqs:queue/Orders  updated");
        assert.include(
          Arr.join(Arr.map(plan, String), "\n"),
          "Resources: 0 created, 5 updated, 0 replaced, 0 deleted, 0 unchanged.",
        );

        yield* operations
          .renderUpdate(next)
          .pipe(Effect.provideContext(terminalContext));

        const unchangedSummary = Arr.join(
          Arr.map(yield* TestConsole.logLines, String),
          "\n",
        );

        assert.include(
          unchangedSummary,
          "Resources: 0 created, 0 updated, 0 replaced, 0 deleted, 5 unchanged.",
        );

        yield* Effect.forEach(
          [
            { canAnimate: true, visibilityTimeout: 60 },
            { canAnimate: false, visibilityTimeout: 75 },
          ],
          Effect.fnUntraced(function* ({ canAnimate, visibilityTimeout }) {
            yield* Ref.set(frames, []);

            const before = yield* TestConsole.logLines;
            const changed = yield* operations.Stack(
              stackName,
              dependentQueueResources(visibilityTimeout),
            );

            yield* operations
              .renderUpdate(changed)
              .pipe(
                Effect.provideContext(
                  Context.add(
                    terminalContext,
                    TerminalCapabilities.TerminalCapabilities,
                    { canAnimate, canColor: false, canPrompt: false },
                  ),
                ),
              );

            const logs = Arr.join(
              Arr.map(
                Arr.drop(yield* TestConsole.logLines, before.length),
                String,
              ),
              "\n",
            );
            const displayed = Arr.join(yield* Ref.get(frames), "");
            const progress = Match.value(canAnimate).pipe(
              Match.when(true, () => displayed),
              Match.orElse(() => logs),
            );

            assert.include(progress, "✓ aws:sqs:queue/Invoices  unchanged");
            assert.include(progress, "✓ aws:sqs:queue/Dispatch  unchanged");
            assert.notInclude(progress, "✓ aws:sqs:queue/Invoices  updated");
            assert.notInclude(progress, "✓ aws:sqs:queue/Dispatch  updated");
            assert.include(
              logs,
              "Resources: 0 created, 1 updated, 0 replaced, 0 deleted, 4 unchanged.",
            );
          }),
          { discard: true },
        );
      }).pipe(Effect.provide(runtime), Effect.timeout("3 seconds")),
  );

  it.effect(
    "Queue teardown retries only the remaining resources after all declarations are removed",
    () =>
      Effect.gen(function* () {
        const operations = yield* ResourceStackOperations;
        const responses = yield* QueueResponses;
        const { frames, terminalContext } = yield* queueTerminal();
        const stackName = "queue-removal-progress";

        yield* Deferred.succeed(responses, undefined);

        const initial = yield* operations.Stack(stackName, queueResources(45));
        yield* operations.apply(initial);

        const dependent = yield* operations.Stack(
          stackName,
          dependentQueueResources(),
        );
        yield* operations.apply(dependent);

        const empty = yield* operations.Stack(
          stackName,
          Effect.succeed(emptyOutput),
        );

        const error = yield* operations
          .renderDestroy(empty)
          .pipe(Effect.provideContext(terminalContext), Effect.flip);

        assert.instanceOf(error, ResourceCommandExecutionFailed);

        const retry = yield* operations.planDestroyPrepared(empty);
        const remaining = retry.plan.destroy
          .flat()
          .map(({ node }) => node.key.logicalId);

        assert.include(remaining, "Receipts");
        assert.notInclude(remaining, "Orders");

        const removed = yield* operations
          .renderDestroy(empty)
          .pipe(Effect.provideContext(terminalContext));

        const teardown = yield* Ref.get(frames);

        assert.isTrue(removed.destroyed);
        assert.sameMembers(
          removed.resources.map(({ key }) => key.logicalId),
          remaining,
        );
        assert.include(teardown.join(""), "✓ aws:sqs:queue/Orders  destroyed");

        const removedSummary = Arr.join(
          Arr.map(yield* TestConsole.logLines, String),
          "\n",
        );

        assert.include(
          removedSummary,
          `Resources: 0 created, 0 updated, 0 replaced, ${removed.resources.length} deleted, 0 unchanged.`,
        );

        const finished = yield* operations.planDestroyPrepared(empty);

        assert.isEmpty(finished.plan.destroy);
      }).pipe(Effect.provide(runtime), Effect.timeout("3 seconds")),
  );
});
