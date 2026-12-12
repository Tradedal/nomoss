import {
  EndpointConfigurationRequest,
  EndpointDisplayContent,
  TagResourceRequest,
  Tags,
} from "@nomoss/aws-sdk/apigatewayv2/schemas";
import { awsJsonEventPayload } from "@nomoss/aws-sdk-core/json-codecs";
import {
  Array as Arr,
  Boolean as Bool,
  DateTime,
  Effect,
  HashMap,
  Match,
  Number as Num,
  Option,
  Record,
  Ref,
  Schema,
  String as Str,
  Struct,
} from "effect";
import {
  FindMyWay,
  type HttpClientRequest,
  HttpServerResponse,
} from "effect/http";

const collections = {
  models: "modelId",
  integrations: "integrationId",
  routes: "routeId",
  authorizers: "authorizerId",
  deployments: "deploymentId",
  stages: "stageName",
  "integrations/:integration/integrationresponses": "integrationResponseId",
  "routes/:route/routeresponses": "routeResponseId",
} as const;

const serviceCollections = {
  "/v2/apis": "apiId",
  "/v2/vpclinks": "vpcLinkId",
  "/v2/portals": "portalId",
  "/v2/portalproducts": "portalProductId",
  "/v2/portalproducts/:product/productpages": "productPageId",
  "/v2/portalproducts/:product/productrestendpointpages":
    "productRestEndpointPageId",
  "/v2/domainnames/:domain/routingrules": "routingRuleId",
} as const;

type Id =
  | (typeof collections)[keyof typeof collections]
  | (typeof serviceCollections)[keyof typeof serviceCollections];

/**
 * The routes table scopes each WebSocket response to its parent. Reading
 * a saved response ID through a different route or integration returns 404.
 *
 * @see ../../refs/effect/packages/effect/src/http/FindMyWay.ts (Router.on and Router.find)
 */
const routes = FindMyWay.make<Id>({ caseSensitive: true });
const tagRoutes = FindMyWay.make({ caseSensitive: true });
const lists = FindMyWay.make({ caseSensitive: true });
lists.on("GET", "/v2/apis/:api/integrations", true);
const configurationDeletes = FindMyWay.make<
  "corsConfiguration" | "accessLogSettings"
>({ caseSensitive: true });
configurationDeletes.on("DELETE", "/v2/apis/:api/cors", "corsConfiguration");
configurationDeletes.on(
  "DELETE",
  "/v2/apis/:api/stages/:stage/accesslogsettings",
  "accessLogSettings",
);
tagRoutes.on(["GET", "POST", "DELETE"], "/v2/tags/:arn", true);
Arr.forEach(Record.toEntries(collections), ([path, id]) => {
  routes.on("POST", `/v2/apis/:api/${path}`, id);
  routes.on(["GET", "PATCH", "DELETE"], `/v2/apis/:api/${path}/:id`, id);
});
Arr.forEach(Record.toEntries(serviceCollections), ([path, id]) => {
  routes.on("POST", path, id);
  routes.on(["GET", "PATCH", "DELETE", "PUT"], `${path}/:id`, id);
});
const decodeBody = Schema.decodeEffect(awsJsonEventPayload(Schema.JsonObject));
const decodeTagWrite = Schema.decodeEffect(
  awsJsonEventPayload(TagResourceRequest.mapFields(Struct.pick(["tags"]))),
);
const decodeTags = Schema.decodeUnknownEffect(Tags);
const reply = HttpServerResponse.schemaJson(Schema.JsonObject);

interface Entry {
  readonly current: Schema.JsonObject;
  readonly previous?: Schema.JsonObject;
  readonly pendingTags?: Tags;
  readonly staleReads: number;
}

const rejected = (code: string, status: number) =>
  HttpServerResponse.json(
    { message: code },
    { status, headers: { "x-amzn-errortype": code } },
  );

const missing = rejected("NotFoundException", 404);

const portalSettings = Schema.decodeUnknownEffect(EndpointConfigurationRequest);
const pageContent = Schema.decodeUnknownEffect(EndpointDisplayContent);
const pageRevision = (version: number) =>
  DateTime.formatIso(DateTime.makeUnsafe(version * 1000));
const availableVpcLink = { vpcLinkStatus: "AVAILABLE" };
const pendingVpcLink = { vpcLinkStatus: "PENDING" };
const pendingDeployment = { deploymentStatus: "PENDING" };

const portalRead = Effect.fn("ApiGatewayFixture.portalRead")(
  (input: Schema.JsonObject, endpointConfiguration: Schema.Json) =>
    portalSettings(endpointConfiguration).pipe(
      Effect.map(({ acmManaged }) =>
        Struct.assign(input, {
          endpointConfiguration: {
            portalDefaultDomainName: "docs.example.test",
            portalDomainHostedZoneId: "TESTZONE",
            ...acmManaged,
          },
        }),
      ),
    ),
);
const referencePageRead = Effect.fn("ApiGatewayFixture.referencePageRead")(
  (input: Schema.JsonObject, version: number) =>
    pageContent(input.displayContent ?? {}).pipe(
      Effect.map(({ overrides }) =>
        Struct.assign(input, {
          displayContent: {
            endpoint: "https://api.example.test/orders",
            operationName: "List orders",
            ...overrides,
          },
          lastModified: pageRevision(version),
          status: "AVAILABLE",
        }),
      ),
    ),
);

/**
 * Portal and API reference page writes use request shapes. Follow-up reads
 * return provider domain details and rendered operation documentation.
 *
 * @see ../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (EndpointConfigurationResponse and EndpointDisplayContentResponse)
 */
const configuration = Effect.fn("ApiGatewayFixture.configuration")(
  (field: Id, input: Schema.JsonObject, version: number) =>
    Match.value({
      field,
      input,
      endpointConfiguration: input.endpointConfiguration,
    }).pipe(
      Match.when(
        { field: "portalId", endpointConfiguration: Match.defined },
        ({ input, endpointConfiguration }) =>
          portalRead(input, endpointConfiguration),
      ),
      Match.when({ field: "productRestEndpointPageId" }, ({ input }) =>
        referencePageRead(input, version),
      ),
      Match.orElse(({ input }) => Effect.succeed(input)),
    ),
);

/**
 * The makeAwsApiGatewayResponseFixture operation lets a test interrupt the
 * first read after API Gateway accepts a model. A second create with the
 * same name in that API conflicts, so recovery requires the saved model ID.
 *
 * @see ../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (CreateModel and GetModel)
 * @see ../../refs/effect/packages/effect/src/Ref.ts (getAndSet and modify)
 */
export const makeAwsApiGatewayResponseFixture = Effect.gen(function* () {
  const resources = yield* Ref.make(HashMap.empty<string, Entry>());
  const sequence = yield* Ref.make(0);
  const rejectRead = yield* Ref.make(false);
  const failLink = yield* Ref.make(false);

  const create = Effect.fn("ApiGatewayFixture.create")(function* (
    path: string,
    field: Id,
    body: Uint8Array,
  ) {
    const input = yield* decodeBody(body);
    const id = yield* Ref.updateAndGet(sequence, Num.increment);
    const initial = yield* configuration(field, input, id);
    const failedLink = yield* Ref.getAndSet(failLink, false).pipe(
      Effect.when(Effect.succeed(field === "vpcLinkId")),
    );
    const identifier = Match.value(field).pipe(
      Match.whenOr(
        "portalId",
        "portalProductId",
        "productPageId",
        "productRestEndpointPageId",
        () => `${1000000000 + id}`,
      ),
      Match.when("stageName", () => String(initial.stageName)),
      Match.orElse(() => `${id}`),
    );
    const arn = Match.value(field).pipe(
      Match.when("apiId", () => ({
        apiEndpoint: "https://example.execute-api.us-east-1.amazonaws.com",
        apiArn: `arn:aws:apigateway:us-east-1::/apis/${identifier}`,
      })),
      Match.when("portalId", () => ({
        portalArn: `arn:aws:apigateway:us-east-1::/portals/${identifier}`,
      })),
      Match.when("portalProductId", () => ({
        portalProductArn: `arn:aws:apigateway:us-east-1::/portalproducts/${identifier}`,
      })),
      Match.when("vpcLinkId", () => ({
        vpcLinkArn: `arn:aws:apigateway:us-east-1::/vpclinks/${identifier}`,
      })),
      Match.when("routingRuleId", () => ({
        routingRuleArn: `arn:aws:apigateway:us-east-1::${Str.replace("/v2", "")(path)}/${identifier}`,
      })),
      Match.when("stageName", () => ({
        stageArn: `arn:aws:apigateway:us-east-1::${Str.replace("/v2", "")(path)}/${identifier}`,
      })),
      Match.orElse(() => ({})),
    );
    const submitted = Struct.assign(initial, { ...arn, [field]: identifier });
    const resource = Match.value({
      field,
      failed: Option.contains(failedLink, true),
    }).pipe(
      Match.when(
        { field: "vpcLinkId", failed: true },
        (): Entry => ({
          current: Struct.assign(submitted, {
            vpcLinkStatus: "FAILED",
            vpcLinkStatusMessage: "The selected subnet has no free addresses",
          }),
          previous: Struct.assign(submitted, pendingVpcLink),
          staleReads: 1,
        }),
      ),
      Match.when(
        { field: "vpcLinkId" },
        (): Entry => ({
          current: Struct.assign(submitted, availableVpcLink),
          previous: Struct.assign(submitted, pendingVpcLink),
          staleReads: 2,
        }),
      ),
      Match.when(
        { field: "deploymentId" },
        (): Entry => ({
          current: Struct.assign(submitted, { deploymentStatus: "DEPLOYED" }),
          previous: Struct.assign(submitted, pendingDeployment),
          staleReads: 2,
        }),
      ),
      Match.orElse((): Entry => ({ current: submitted, staleReads: 0 })),
    );

    return yield* Ref.modify(resources, (saved) => {
      const parent = routes.find("POST", path)?.params.product;
      const missingParent =
        parent !== undefined &&
        !HashMap.has(saved, `/v2/portalproducts/${parent}`);
      const duplicate =
        field === "modelId" &&
        HashMap.some(
          saved,
          (entry, key) =>
            Str.startsWith(key, `${path}/`) &&
            entry.current.name === input.name,
        );
      const unavailableLink =
        field === "integrationId" &&
        input.connectionType === "VPC_LINK" &&
        Option.match(HashMap.get(saved, `/v2/vpclinks/${input.connectionId}`), {
          onNone: () => true,
          onSome: ({ current, staleReads }) =>
            staleReads > 0 || current.vpcLinkStatus !== "AVAILABLE",
        });
      const next = HashMap.set(saved, `${path}/${identifier}`, resource);
      const stage = routes.find("POST", path)?.params.api;
      const attached = Option.liftPredicate(
        input.stageName,
        Schema.is(Schema.String),
      ).pipe(
        Option.filter(() => field === "deploymentId"),
        Option.map((stageName) => `/v2/apis/${stage}/stages/${stageName}`),
        Option.map((destination) =>
          HashMap.modify(next, destination, (entry) =>
            Struct.assign(entry, {
              current: Struct.assign(entry.current, {
                deploymentId: identifier,
              }),
            }),
          ),
        ),
        Option.getOrElse(() => next),
      );

      return Match.value({ missingParent, duplicate, unavailableLink }).pipe(
        Match.when({ missingParent: true }, () => [missing, saved] as const),
        Match.when(
          { unavailableLink: true },
          () => [rejected("BadRequestException", 400), saved] as const,
        ),
        Match.when(
          { duplicate: true },
          () => [rejected("ConflictException", 409), saved] as const,
        ),
        Match.orElse(
          () =>
            [
              reply(resource.previous ?? resource.current, { status: 201 }),
              attached,
            ] as const,
        ),
      );
    }).pipe(Effect.flatten);
  });

  /**
   * The read helper returns the previous integration twice after a change.
   * If apply accepts the first stale read, the caller still sees the old timeout.
   */
  const read = (path: string) =>
    Ref.modify(resources, (saved) =>
      Option.match(HashMap.get(saved, path), {
        onNone: () => [missing, saved] as const,
        onSome: (entry) =>
          Match.value(entry).pipe(
            Match.when(
              { previous: Match.defined, staleReads: (count) => count > 0 },
              ({ previous, current, staleReads }) =>
                [
                  reply(previous),
                  HashMap.set(saved, path, {
                    current,
                    previous,
                    staleReads: Num.decrement(staleReads),
                  }),
                ] as const,
            ),
            Match.orElse(({ current }) => [reply(current), saved] as const),
          ),
      }),
    ).pipe(Effect.flatten);

  // The tag API finds a managed resource by ARN. A withdrawn key remains
  // visible for the first GetTags read after the resource read is current.
  // See refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (GetTags and UntagResource).
  const taggedResource = (arn: string) =>
    Ref.get(resources).pipe(
      Effect.map((saved) =>
        HashMap.findFirst(saved, ({ current }) =>
          [
            current.portalProductArn,
            current.portalArn,
            current.apiArn,
            current.stageArn,
            current.vpcLinkArn,
          ].includes(arn),
        ),
      ),
      Effect.flatMap(Effect.fromOption),
    );

  const readTags = Effect.fn("ApiGatewayFixture.readTags")(
    function* (arn: string) {
      const [path, entry] = yield* taggedResource(arn);
      yield* Ref.update(
        resources,
        HashMap.set(path, Struct.omit(entry, ["pendingTags"])),
      );

      return yield* reply({
        tags: entry.pendingTags ?? entry.current.tags ?? {},
      });
    },
    Effect.catchTag("NoSuchElementError", () => missing),
  );

  const upsertTags = Effect.fn("ApiGatewayFixture.upsertTags")(
    function* (arn: string, bytes: Uint8Array) {
      const [path, entry] = yield* taggedResource(arn);
      const { tags: newTags } = yield* decodeTagWrite(bytes);
      const existing = yield* decodeTags(entry.current.tags ?? {});
      const tags = Struct.assign(existing, newTags ?? {});

      yield* Ref.update(resources, (saved) =>
        HashMap.set(
          saved,
          path,
          Struct.assign(entry, {
            current: Struct.assign(entry.current, { tags }),
          }),
        ),
      );
      return HttpServerResponse.empty({ status: 201 });
    },
    Effect.catchTag("NoSuchElementError", () => missing),
  );

  const untag = Effect.fn("ApiGatewayFixture.untag")(
    function* (arn: string, tagKeys: ReadonlyArray<string>) {
      const [path, entry] = yield* taggedResource(arn);
      const existing = yield* decodeTags(entry.current.tags ?? {});
      const tags = Record.filter(existing, (_, key) => !tagKeys.includes(key));

      yield* Ref.update(resources, (saved) =>
        HashMap.set(
          saved,
          path,
          Struct.assign(entry, {
            current: Struct.assign(entry.current, { tags }),
            pendingTags: existing,
          }),
        ),
      );
      return HttpServerResponse.empty({ status: 204 });
    },
    Effect.catchTag("NoSuchElementError", () => missing),
  );

  const update = Effect.fn("ApiGatewayFixture.update")(function* (
    path: string,
    field: Id,
    body: Uint8Array,
  ) {
    const input = yield* decodeBody(body);
    const version = yield* Ref.updateAndGet(sequence, Num.increment);
    const change = yield* configuration(field, input, version);

    // The UpdateModel and UpdateRoute operations return 201 in the live
    // cases recorded in tools/awsServiceResources/sources/apigatewayv2.json.
    const status = Match.value(field).pipe(
      Match.whenOr("modelId", "routeId", () => 201),
      Match.orElse(() => 200),
    );

    return yield* Ref.modify(resources, (saved) =>
      Option.match(HashMap.get(saved, path), {
        onNone: () => [missing, saved] as const,
        onSome: ({ current: previous }) => {
          const current = Struct.assign(previous, change);
          const staleReads = Match.value(field).pipe(
            Match.whenOr("integrationId", "apiId", "stageName", () => 2),
            Match.orElse(() => 0),
          );

          return [
            reply(current, { status }),
            HashMap.set(saved, path, { previous, current, staleReads }),
          ] as const;
        },
      }),
    ).pipe(Effect.flatten);
  });

  const remove = (path: string, field: Id) =>
    Ref.modify(resources, (saved) =>
      Bool.match(HashMap.has(saved, path), {
        onTrue: () =>
          [
            Effect.succeed(
              HttpServerResponse.empty({
                status: Bool.match(field === "vpcLinkId", {
                  onTrue: () => 202,
                  onFalse: () => 204,
                }),
              }),
            ),
            HashMap.remove(saved, path),
          ] as const,
        onFalse: () => [missing, saved] as const,
      }),
    ).pipe(Effect.flatten);

  const listIntegrations = (path: string) =>
    Ref.get(resources).pipe(
      Effect.flatMap((saved) =>
        reply({
          items: Arr.fromIterable(HashMap.entries(saved))
            .filter(([key]) => Str.startsWith(key, `${path}/`))
            .map(([, { current }]) => current),
        }),
      ),
    );

  const removeConfiguration = (
    path: string,
    field: "corsConfiguration" | "accessLogSettings",
  ) =>
    Ref.modify(resources, (saved) =>
      Option.match(HashMap.get(saved, path), {
        onNone: () => [missing, saved] as const,
        onSome: (entry) =>
          [
            Effect.succeed(HttpServerResponse.empty({ status: 204 })),
            HashMap.set(
              saved,
              path,
              Struct.assign(entry, {
                current: Struct.omit(entry.current, [field]),
              }),
            ),
          ] as const,
      }),
    ).pipe(Effect.flatten);

  const readModel = Effect.fn("ApiGatewayFixture.readModel")(function* (
    path: string,
  ) {
    const denied = yield* Ref.getAndSet(rejectRead, false);

    return yield* Bool.match(denied, {
      onTrue: () => rejected("AccessDeniedException", 403),
      onFalse: () => read(path),
    });
  });

  /**
   * The respond method rejects unexpected requests so an incorrect AWS
   * path cannot pass a test that expects a missing resource.
   *
   * @see ../../refs/effect/packages/effect/src/Match.ts (when)
   * @see ../../refs/effect/packages/effect/src/http/HttpServerResponse.ts (toWeb)
   */
  const respond = Effect.fn("ApiGatewayFixture.respond")(
    (request: HttpClientRequest.HttpClientRequest, url: URL) => {
      const path = url.pathname;
      const { method, body } = request;
      const route = routes.find(method, path);
      const list = lists.find(method, path);
      const configuration = configurationDeletes.find(method, path);
      const address = Option.fromNullishOr(
        url.searchParams.get("domainNameId"),
      ).pipe(
        Option.flatMap((domainId) =>
          Option.fromUndefinedOr(route?.params.domain).pipe(
            Option.map((domain) =>
              Str.replace(
                `/domainnames/${domain}/`,
                `/domainnames/${domain}+${domainId}/`,
              )(path),
            ),
          ),
        ),
        Option.getOrElse(() => path),
      );
      const tagArn = tagRoutes.find(method, path)?.params.arn;

      return Match.value({
        method,
        body,
        route,
        tagArn,
        list,
        configuration,
      }).pipe(
        Match.when({ list: Match.defined }, () => listIntegrations(path)),
        Match.when({ configuration: Match.defined }, ({ configuration }) =>
          removeConfiguration(
            Str.replace(/\/(cors|accesslogsettings)$/u, "")(path),
            configuration.handler,
          ),
        ),
        Match.when({ method: "GET", tagArn: Match.string }, ({ tagArn }) =>
          readTags(tagArn),
        ),
        Match.when(
          {
            method: "POST",
            tagArn: Match.string,
            body: { _tag: "Uint8Array" },
          },
          ({ tagArn, body }) => upsertTags(tagArn, body.body),
        ),
        Match.when({ method: "DELETE", tagArn: Match.string }, ({ tagArn }) =>
          untag(tagArn, url.searchParams.getAll("tagKeys")),
        ),
        Match.when(
          {
            method: "POST",
            route: Match.defined,
            body: { _tag: "Uint8Array" },
          },
          ({ body, route }) => create(address, route.handler, body.body),
        ),
        Match.when({ method: "GET", route: { handler: "modelId" } }, () =>
          readModel(path),
        ),
        Match.when({ method: "GET", route: Match.defined }, () =>
          read(address),
        ),
        Match.when(
          {
            method: "PATCH",
            route: Match.defined,
            body: { _tag: "Uint8Array" },
          },
          ({ body, route }) => update(address, route.handler, body.body),
        ),
        Match.when(
          {
            method: "PUT",
            route: { handler: "routingRuleId" },
            body: { _tag: "Uint8Array" },
          },
          ({ body }) => update(address, "routingRuleId", body.body),
        ),
        Match.when({ method: "DELETE", route: Match.defined }, ({ route }) =>
          remove(address, route.handler),
        ),
        Match.orElse(() =>
          Effect.die(
            new Error(`Unexpected API Gateway request: ${method} ${path}`),
          ),
        ),
        Effect.map(HttpServerResponse.toWeb),
        Effect.orDie,
      );
    },
  );

  return {
    respond,
    rejectNextModelRead: Ref.set(rejectRead, true),
    failNextVpcLink: Ref.set(failLink, true),
  };
});
