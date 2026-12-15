import * as Web from "@nomoss/aws-sdk/lambda-web/schemas";
import {
  Array as Arr,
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

const time = "2026-12-14T00:00:00.000Z";
const absent = () =>
  Response.json(
    { message: "Resource absent" },
    {
      status: 404,
      headers: { "x-amzn-errortype": "ResourceNotFoundException" },
    },
  );
const conflict = () =>
  Response.json(
    { message: "A traffic route still uses this revision" },
    {
      status: 409,
      headers: { "x-amzn-errortype": "ResourceConflictException" },
    },
  );

const decode = <S extends Schema.Constraint>(schema: S, bytes: Uint8Array) =>
  Schema.decodeUnknownEffect(Schema.fromJsonString(Schema.toType(schema)))(
    new TextDecoder().decode(bytes),
  ).pipe(Effect.orDie);

const read = <A>(values: Ref.Ref<HashMap.HashMap<string, A>>, arn: string) =>
  Ref.get(values).pipe(
    Effect.map((entries) =>
      Option.match(HashMap.get(entries, arn), {
        onNone: absent,
        onSome: (value) => Response.json(value),
      }),
    ),
  );

const deleteResource = <A>(
  values: Ref.Ref<HashMap.HashMap<string, A>>,
  arn: string,
) =>
  Ref.update(values, HashMap.remove(arn)).pipe(
    Effect.map(() => new Response(null, { status: 204 })),
  );

/**
 * A web function release can build a revision before changing traffic. The
 * route keeps its domain and a revision stays available until traffic moves
 * away from it.
 *
 * @see ../../refs/aws-api-models/models/lambda-web/service/2025-03-07/lambda-web-2025-03-07.json (CreateWebFunctionRevision and UpdateWebFunctionEndpoint)
 */
export const makeAwsLambdaWebResponseFixture = Effect.fn(
  "makeAwsLambdaWebResponseFixture",
)(function* (region: string, account: string) {
  const functions = yield* Ref.make(
    HashMap.empty<string, Web.GetWebFunctionResponseContent>(),
  );
  const revisions = yield* Ref.make(
    HashMap.empty<string, Web.GetWebFunctionRevisionResponseContent>(),
  );
  const routes = yield* Ref.make(
    HashMap.empty<string, Web.GetWebFunctionEndpointResponseContent>(),
  );
  const next = yield* Ref.make(0);

  const createFunction = Effect.fnUntraced(function* (body: Uint8Array) {
    const { functionName } = yield* decode(Web.CreateWebFunctionRequest, body);
    const functionArn = `arn:aws:lambda:${region}:${account}:web-function:${functionName}`;
    const resource = {
      functionName,
      functionArn,
      state: "ACTIVE",
      stateReason: "",
      updatedAt: time,
      createdAt: time,
    };

    yield* Ref.update(functions, HashMap.set(functionArn, resource));
    return Response.json(resource, { status: 202 });
  });

  const createRevision = Effect.fnUntraced(
    function* (functionArn: string, body: Uint8Array) {
      const props = yield* decode(
        Web.CreateWebFunctionRevisionRequest.mapFields(
          Struct.omit(["functionName"]),
        ),
        body,
      );
      const parent = yield* Ref.get(functions).pipe(
        Effect.map(HashMap.get(functionArn)),
        Effect.flatMap(Effect.fromOption),
      );
      const revisionId = String(
        yield* Ref.updateAndGet(next, (value) => value + 1),
      );
      const revisionArn = `${parent.functionArn}:revision:${revisionId}`;
      const revision: Web.GetWebFunctionRevisionResponseContent = {
        ...props,
        functionArn,
        revisionId,
        revisionArn,
        state: "ACTIVE",
        stateReason: "",
        createdAt: time,
      };

      yield* Ref.update(revisions, HashMap.set(revisionArn, revision));
      return Response.json(revision, { status: 202 });
    },
    Effect.catchTag("NoSuchElementError", () => Effect.sync(absent)),
  );

  const deleteRevision = Effect.fnUntraced(
    function* (arn: string) {
      const revision = yield* Ref.get(revisions).pipe(
        Effect.map(HashMap.get(arn)),
        Effect.flatMap(Effect.fromOption),
      );
      const assigned = yield* Ref.get(routes).pipe(
        Effect.map((current) =>
          Arr.fromIterable(HashMap.values(current)).some(
            (route) =>
              route.functionArn === revision.functionArn &&
              route.revisionWeights.some(
                ({ revisionId }) => revisionId === revision.revisionId,
              ),
          ),
        ),
      );

      return yield* Bool.match(assigned, {
        onTrue: () => Effect.sync(conflict),
        onFalse: () => deleteResource(revisions, arn),
      });
    },
    Effect.catchTag("NoSuchElementError", () => Effect.sync(absent)),
  );

  const createRoute = Effect.fnUntraced(
    function* (functionArn: string, body: Uint8Array) {
      const props = yield* decode(
        Web.CreateWebFunctionEndpointRequest.mapFields(
          Struct.omit(["functionName"]),
        ),
        body,
      );
      const parent = yield* Ref.get(functions).pipe(
        Effect.map(HashMap.get(functionArn)),
        Effect.flatMap(Effect.fromOption),
      );
      const endpointArn = `${parent.functionArn}:endpoint:${props.endpointName}`;
      const route: Web.GetWebFunctionEndpointResponseContent = {
        ...props,
        functionArn,
        endpointArn,
        domainName: `${props.endpointName}.example.test`,
        autoDeploymentMode: props.autoDeploymentMode ?? "Disabled",
        revisionWeights: props.revisionWeights ?? [],
        regions: props.regions ?? [region],
        state: "ACTIVE",
        stateReason: "",
        regionalEndpoints: {},
        createdAt: time,
        updatedAt: time,
      };

      yield* Ref.update(routes, HashMap.set(endpointArn, route));
      return Response.json(route, { status: 202 });
    },
    Effect.catchTag("NoSuchElementError", () => Effect.sync(absent)),
  );

  const updateRoute = Effect.fnUntraced(function* (
    arn: string,
    body: Uint8Array,
  ) {
    const props = yield* decode(
      Web.UpdateWebFunctionEndpointRequest.mapFields(
        Struct.omit(["functionName", "endpointName"]),
      ),
      body,
    );

    return yield* Ref.modify(routes, (values) =>
      Option.match(HashMap.get(values, arn), {
        onNone: () => [absent(), values],
        onSome: (previous) => {
          const route = { ...previous, ...props, updateStatus: "SUCCESSFUL" };

          return [
            Response.json(route, { status: 202 }),
            HashMap.set(values, arn, route),
          ];
        },
      }),
    );
  });

  const respond = (
    request: HttpClientRequest.HttpClientRequest,
    functionArn: string,
    collection: string | undefined,
    arn: string | undefined,
  ) =>
    Match.value({
      collection,
      arn,
      method: request.method,
      body: request.body,
    }).pipe(
      Match.when(
        { collection: undefined, method: "PUT", body: { _tag: "Uint8Array" } },
        ({ body }) => createFunction(body.body),
      ),
      Match.when({ collection: undefined, method: "GET" }, () =>
        read(functions, functionArn),
      ),
      Match.when({ collection: undefined, method: "DELETE" }, () =>
        deleteResource(functions, functionArn),
      ),
      Match.when(
        {
          collection: "revisions",
          method: "POST",
          body: { _tag: "Uint8Array" },
        },
        ({ body }) => createRevision(functionArn, body.body),
      ),
      Match.when(
        { collection: "revisions", method: "GET", arn: Match.defined },
        ({ arn }) => read(revisions, arn),
      ),
      Match.when(
        { collection: "revisions", method: "DELETE", arn: Match.defined },
        ({ arn }) => deleteRevision(arn),
      ),
      Match.when(
        {
          collection: "endpoints",
          method: "PUT",
          body: { _tag: "Uint8Array" },
        },
        ({ body }) => createRoute(functionArn, body.body),
      ),
      Match.when(
        { collection: "endpoints", method: "GET", arn: Match.defined },
        ({ arn }) => read(routes, arn),
      ),
      Match.when(
        {
          collection: "endpoints",
          method: "PATCH",
          arn: Match.defined,
          body: { _tag: "Uint8Array" },
        },
        ({ arn, body }) => updateRoute(arn, body.body),
      ),
      Match.when(
        { collection: "endpoints", method: "DELETE", arn: Match.defined },
        ({ arn }) => deleteResource(routes, arn),
      ),
      Match.orElse(() =>
        Effect.die(
          new Error(
            `Unexpected Lambda web request: ${request.method} ${request.url}`,
          ),
        ),
      ),
    );

  return { respond };
});
