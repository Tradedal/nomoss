import * as Lambda from "@nomoss/aws-sdk/lambda/schemas";
import * as Core from "@nomoss/aws-sdk/lambda-core/schemas";
import * as Microvms from "@nomoss/aws-sdk/lambda-microvms/schemas";
import {
  Boolean as Bool,
  Effect,
  HashMap,
  Match,
  Option,
  Ref,
  Schema,
  Struct,
} from "effect";
import type { HttpClientRequest } from "effect/http";

const missing = () =>
  Response.json(
    { message: "Resource absent", Message: "Resource absent" },
    {
      status: 404,
      headers: { "x-amzn-errortype": "ResourceNotFoundException" },
    },
  );
const conflict = () =>
  Response.json(
    {},
    {
      status: 409,
      headers: { "x-amzn-errortype": "ResourceConflictException" },
    },
  );

const decode = <S extends Schema.Constraint>(schema: S, bytes: Uint8Array) =>
  Schema.decodeUnknownEffect(Schema.fromJsonString(Schema.toType(schema)))(
    new TextDecoder().decode(bytes),
  ).pipe(Effect.orDie);

/**
 * An image build can read a connector declared by the same stack. Teardown
 * must remove the image before the connector because the image still uses it.
 *
 * @see ../../refs/aws-api-models/models/lambda-core/service/2026-04-30/lambda-core-2026-04-30.json (DeleteNetworkConnector)
 * @see ../../refs/aws-api-models/models/lambda-microvms/service/2025-09-09/lambda-microvms-2025-09-09.json (GetMicrovmImage and GetMicrovmImageVersion)
 */
export const makeAwsLambdaInfrastructureResponseFixture = Effect.fn(
  "makeAwsLambdaInfrastructureResponseFixture",
)(function* (region: string, account: string) {
  const capacity = yield* Ref.make(
    HashMap.empty<string, Lambda.CapacityProvider>(),
  );
  const connectors = yield* Ref.make(
    HashMap.empty<string, Core.GetNetworkConnectorResponseContent>(),
  );
  const images = yield* Ref.make(
    HashMap.empty<string, Microvms.GetMicrovmImageResponseContent>(),
  );
  const versions = yield* Ref.make(
    HashMap.empty<string, Microvms.GetMicrovmImageVersionResponseContent>(),
  );
  const runs = yield* Ref.make(
    HashMap.empty<string, Microvms.GetMicrovmResponseContent>(),
  );
  const nextRun = yield* Ref.make(0);
  const arn = (kind: string, name: string) =>
    `arn:aws:lambda:${region}:${account}:${kind}:${name}`;

  const createCapacity = Effect.fnUntraced(function* (body: Uint8Array) {
    const request = yield* decode(Lambda.CreateCapacityProviderRequest, body);
    const CapacityProvider: Lambda.CapacityProvider = {
      ...request,
      CapacityProviderArn: arn(
        "capacity-provider",
        request.CapacityProviderName,
      ),
      State: "Active",
    };

    yield* Ref.update(
      capacity,
      HashMap.set(request.CapacityProviderName, CapacityProvider),
    );
    return Response.json({ CapacityProvider }, { status: 202 });
  });

  const readCapacity = (name: string) =>
    Ref.get(capacity).pipe(
      Effect.map((values) =>
        Option.match(HashMap.get(values, name), {
          onNone: missing,
          onSome: (CapacityProvider) => Response.json({ CapacityProvider }),
        }),
      ),
    );

  const changeCapacity = Effect.fnUntraced(function* (
    name: string,
    body: Uint8Array,
  ) {
    const request = yield* decode(
      Lambda.UpdateCapacityProviderRequest.mapFields(
        Struct.omit(["CapacityProviderName"]),
      ),
      body,
    );

    return yield* Ref.modify(capacity, (values) =>
      Option.match(HashMap.get(values, name), {
        onNone: () => [missing(), values],
        onSome: (current) => {
          const CapacityProvider = { ...current, ...request };

          return [
            Response.json({ CapacityProvider }, { status: 202 }),
            HashMap.set(values, name, CapacityProvider),
          ];
        },
      }),
    );
  });

  const deleteCapacity = (name: string) =>
    Ref.modify(capacity, (values) =>
      Option.match(HashMap.get(values, name), {
        onNone: () => [missing(), values],
        onSome: (CapacityProvider) => [
          Response.json({ CapacityProvider }, { status: 202 }),
          HashMap.remove(values, name),
        ],
      }),
    );

  const connectorRead = (key: string) =>
    Ref.get(connectors).pipe(
      Effect.map((values) =>
        Option.match(HashMap.get(values, key), {
          onNone: missing,
          onSome: (value) => Response.json(value),
        }),
      ),
    );

  const createConnector = Effect.fnUntraced(function* (body: Uint8Array) {
    const request = yield* decode(Core.CreateNetworkConnectorRequest, body);
    const Arn = arn("network-connector", request.Name);
    const connector: Core.GetNetworkConnectorResponseContent = {
      ...request,
      Arn,
      Id: request.Name,
      State: "ACTIVE",
      Version: 1,
    };

    yield* Ref.update(connectors, HashMap.set(Arn, connector));
    return Response.json(connector, { status: 202 });
  });

  const updateConnector = Effect.fnUntraced(function* (
    key: string,
    body: Uint8Array,
  ) {
    const request = yield* decode(
      Core.UpdateNetworkConnectorRequest.mapFields(Struct.omit(["Identifier"])),
      body,
    );

    return yield* Ref.modify(connectors, (values) =>
      Option.match(HashMap.get(values, key), {
        onNone: () => [missing(), values],
        onSome: (current) => {
          const connector = {
            ...current,
            ...request,
            Version: (current.Version ?? 0) + 1,
            LastUpdateStatus: "Successful",
          };

          return [
            Response.json(connector, { status: 202 }),
            HashMap.set(values, key, connector),
          ];
        },
      }),
    );
  });

  const deleteConnector = Effect.fnUntraced(function* (key: string) {
    const imageVersions = yield* Ref.get(versions);
    const inUse = Array.from(HashMap.values(imageVersions)).some(
      ({ egressNetworkConnectors }) => egressNetworkConnectors?.includes(key),
    );

    return yield* Bool.match(inUse, {
      onTrue: () => Effect.sync(conflict),
      onFalse: () =>
        Ref.modify(connectors, (values) =>
          Option.match(HashMap.get(values, key), {
            onNone: () => [missing(), values],
            onSome: (connector) => [
              Response.json(connector, { status: 202 }),
              HashMap.remove(values, key),
            ],
          }),
        ),
    });
  });

  const builtImage = Effect.fnUntraced(function* (
    imageArn: string,
    name: string,
    request:
      | Microvms.CreateMicrovmImageRequest
      | Omit<Microvms.UpdateMicrovmImageRequest, "imageIdentifier">,
    prior: Option.Option<Microvms.GetMicrovmImageResponseContent>,
  ) {
    const network = yield* Ref.get(connectors);
    const connected = (request.egressNetworkConnectors ?? []).every(
      (connector) => HashMap.has(network, connector),
    );
    const previous = Option.getOrUndefined(prior);
    const imageVersion = String(
      Number(previous?.latestActiveImageVersion ?? 0) + 1,
    );
    const createdAt = 1797177600;
    const state = Bool.match(Option.isNone(prior), {
      onTrue: () => "CREATED",
      onFalse: () => "UPDATED",
    });
    const metadata: Microvms.GetMicrovmImageResponseContent = {
      ...request,
      imageArn,
      name,
      state,
      createdAt,
      updatedAt: createdAt + Number(imageVersion),
      latestActiveImageVersion: imageVersion,
    };
    const version = {
      ...request,
      imageArn,
      imageVersion,
      createdAt,
      status: "ACTIVE",
      state: "SUCCESSFUL",
    };

    yield* Effect.all([
      Ref.update(images, HashMap.set(imageArn, metadata)),
      Ref.update(versions, HashMap.set(`${imageArn}:${imageVersion}`, version)),
    ]).pipe(Effect.when(Effect.succeed(connected)));

    const status = Bool.match(Option.isNone(prior), {
      onTrue: () => 201,
      onFalse: () => 200,
    });
    return Bool.match(connected, {
      onTrue: () => Response.json({ ...metadata, imageVersion }, { status }),
      onFalse: missing,
    });
  });

  const createImage = Effect.fnUntraced(function* (body: Uint8Array) {
    const request = yield* decode(Microvms.CreateMicrovmImageRequest, body);

    return yield* builtImage(
      arn("microvm-image", request.name),
      request.name,
      request,
      Option.none(),
    );
  });

  const updateImage = Effect.fnUntraced(
    function* (imageArn: string, body: Uint8Array) {
      const request = yield* decode(
        Microvms.UpdateMicrovmImageRequest.mapFields(
          Struct.omit(["imageIdentifier"]),
        ),
        body,
      );
      const current = yield* Ref.get(images).pipe(
        Effect.map(HashMap.get(imageArn)),
        Effect.flatMap(Effect.fromOption),
      );

      return yield* builtImage(
        imageArn,
        current.name,
        request,
        Option.some(current),
      );
    },
    Effect.catchTag("NoSuchElementError", () => Effect.sync(missing)),
  );

  const imageRead = (key: string, version: string | undefined) =>
    Option.match(Option.fromUndefinedOr(version), {
      onNone: () =>
        Ref.get(images).pipe(
          Effect.map((values) =>
            Option.match(HashMap.get(values, key), {
              onNone: missing,
              onSome: (value) => Response.json(value),
            }),
          ),
        ),
      onSome: (number) =>
        Ref.get(versions).pipe(
          Effect.map((values) =>
            Option.match(HashMap.get(values, `${key}:${number}`), {
              onNone: missing,
              onSome: (value) => Response.json(value),
            }),
          ),
        ),
    });

  const deleteImage = Effect.fnUntraced(function* (key: string) {
    yield* Ref.update(images, HashMap.remove(key));
    yield* Ref.update(
      versions,
      HashMap.filter(({ imageArn }) => imageArn !== key),
    );

    return Response.json({ imageIdentifier: key, state: "DELETED" });
  });

  const runImage = Effect.fnUntraced(
    function* (body: Uint8Array) {
      const props = yield* decode(Microvms.RunMicrovmRequest, body);
      const image = yield* Ref.get(images).pipe(
        Effect.map(HashMap.get(props.imageIdentifier)),
        Effect.flatMap(Effect.fromOption),
      );
      const microvmId = `run-${yield* Ref.updateAndGet(nextRun, (value) => value + 1)}`;
      const imageVersion = yield* Effect.fromNullishOr(
        props.imageVersion ?? image.latestActiveImageVersion,
      );
      const running: Microvms.GetMicrovmResponseContent = {
        ...props,
        microvmId,
        imageArn: image.imageArn,
        imageVersion,
        state: "RUNNING",
        endpoint: `https://${microvmId}.example.test`,
        maximumDurationInSeconds: props.maximumDurationInSeconds ?? 3600,
        startedAt: image.createdAt,
      };

      yield* Ref.update(runs, HashMap.set(microvmId, running));
      return Response.json(running);
    },
    Effect.catchTag("NoSuchElementError", () => Effect.sync(missing)),
  );

  const readRun = (id: string) =>
    Ref.get(runs).pipe(
      Effect.map((values) =>
        Option.match(HashMap.get(values, id), {
          onNone: missing,
          onSome: (value) => Response.json(value),
        }),
      ),
    );

  const terminateRun = (id: string) =>
    Ref.update(
      runs,
      HashMap.modify(id, (current) => ({ ...current, state: "TERMINATED" })),
    ).pipe(Effect.map(() => new Response(null, { status: 200 })));

  const respond = (
    request: HttpClientRequest.HttpClientRequest,
    collection: string,
    identity: string,
    version?: string,
  ) =>
    Match.value({
      collection,
      method: request.method,
      body: request.body,
    }).pipe(
      Match.when(
        {
          collection: "microvms",
          method: "POST",
          body: { _tag: "Uint8Array" },
        },
        ({ body }) => runImage(body.body),
      ),
      Match.when({ collection: "microvms", method: "GET" }, () =>
        readRun(identity),
      ),
      Match.when({ collection: "microvms", method: "DELETE" }, () =>
        terminateRun(identity),
      ),
      Match.when(
        {
          collection: "capacity-providers",
          method: "POST",
          body: { _tag: "Uint8Array" },
        },
        ({ body }) => createCapacity(body.body),
      ),
      Match.when(
        {
          collection: "capacity-providers",
          method: "PUT",
          body: { _tag: "Uint8Array" },
        },
        ({ body }) => changeCapacity(identity, body.body),
      ),
      Match.when({ collection: "capacity-providers", method: "GET" }, () =>
        readCapacity(identity),
      ),
      Match.when({ collection: "capacity-providers", method: "DELETE" }, () =>
        deleteCapacity(identity),
      ),
      Match.when(
        {
          collection: "network-connectors",
          method: "POST",
          body: { _tag: "Uint8Array" },
        },
        ({ body }) => createConnector(body.body),
      ),
      Match.when(
        {
          collection: "network-connectors",
          method: "PUT",
          body: { _tag: "Uint8Array" },
        },
        ({ body }) => updateConnector(identity, body.body),
      ),
      Match.when({ collection: "network-connectors", method: "GET" }, () =>
        connectorRead(identity),
      ),
      Match.when({ collection: "network-connectors", method: "DELETE" }, () =>
        deleteConnector(identity),
      ),
      Match.when(
        {
          collection: "microvm-images",
          method: "POST",
          body: { _tag: "Uint8Array" },
        },
        ({ body }) => createImage(body.body),
      ),
      Match.when(
        {
          collection: "microvm-images",
          method: "PUT",
          body: { _tag: "Uint8Array" },
        },
        ({ body }) => updateImage(identity, body.body),
      ),
      Match.when({ collection: "microvm-images", method: "GET" }, () =>
        imageRead(identity, version),
      ),
      Match.when({ collection: "microvm-images", method: "DELETE" }, () =>
        deleteImage(identity),
      ),
      Match.orElse(() =>
        Effect.die(
          new Error(
            `Unexpected Lambda infrastructure request: ${request.method} ${request.url}`,
          ),
        ),
      ),
    );

  return { respond };
});
