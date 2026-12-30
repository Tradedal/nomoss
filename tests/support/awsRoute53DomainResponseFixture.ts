import { Array as Arr, Effect, Match, Ref, String as Str } from "effect";
import type { HttpClientRequest } from "effect/http";

const dnsName = "example.test.";
const nameservers = [
  "ns-1.example.net.",
  "ns-2.example.net.",
  "ns-3.example.net.",
  "ns-4.example.net.",
];

const zone = (id: string, privateZone: boolean) =>
  `<HostedZone><Id>/hostedzone/${id}</Id><Name>${dnsName}</Name><CallerReference>${id}</CallerReference><Config><PrivateZone>${privateZone}</PrivateZone></Config></HostedZone>`;

const page = (zones: string, next?: string) =>
  new Response(
    `<ListHostedZonesByNameResponse><HostedZones>${zones}</HostedZones><IsTruncated>${next !== undefined}</IsTruncated><MaxItems>100</MaxItems>${Match.value(
      next,
    ).pipe(
      Match.when(
        Match.string,
        (id) =>
          `<NextDNSName>${dnsName}</NextDNSName><NextHostedZoneId>${id}</NextHostedZoneId>`,
      ),
      Match.orElse(() => ""),
    )}</ListHostedZonesByNameResponse>`,
  );

const details = (id: string, names: ReadonlyArray<string>) =>
  new Response(
    `<GetHostedZoneResponse>${zone(id, false)}<DelegationSet><NameServers>${Arr.join(
      Arr.map(names, (name) => `<NameServer>${name}</NameServer>`),
      "",
    )}</NameServers></DelegationSet></GetHostedZoneResponse>`,
  );

/**
 * A registration delegates to a public zone on a later listing page.
 * The first page includes a private zone and a public zone with the same
 * name. The scenario can give the other public zone the same delegation
 * or return a temporary failure after accepting a purchase.
 *
 * @see ../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (ListHostedZonesByNameResponse and GetHostedZoneResponse)
 * @see ../../refs/aws-api-models/models/route-53-domains/service/2014-05-15/route-53-domains-2014-05-15.json (RegisterDomainResponse)
 */
export const makeAwsRoute53DomainResponseFixture = Effect.gen(function* () {
  const tags = yield* Ref.make("");
  const registrations = yield* Ref.make(0);
  const statuses = yield* Ref.make<ReadonlyArray<string>>([]);
  const ambiguous = yield* Ref.make(false);
  const visible = yield* Ref.make(true);
  const responseLost = yield* Ref.make(false);

  const register = Effect.fn("Route53DomainFixture.register")(() =>
    Ref.update(registrations, (count) => count + 1).pipe(
      Effect.andThen(Ref.get(responseLost)),
      Effect.tap(() =>
        Ref.set(statuses, ["SUBMITTED", "IN_PROGRESS", "SUCCESSFUL"]),
      ),
      Effect.map((lost) =>
        Match.value(lost).pipe(
          Match.when(true, () =>
            Response.json(
              { __type: "ServiceUnavailable", message: "response lost" },
              { status: 503 },
            ),
          ),
          Match.orElse(() =>
            Response.json({ OperationId: "operation-example" }),
          ),
        ),
      ),
    ),
  );

  const operationDetail = Effect.fnUntraced(function* () {
    const Status = yield* Ref.modify(statuses, (pending) =>
      Arr.matchLeft(pending, {
        onEmpty: () => ["SUCCESSFUL", pending] as const,
        onNonEmpty: (status, rest) => [status, rest] as const,
      }),
    );
    return Response.json({
      OperationId: "operation-example",
      DomainName: "example.test",
      Type: "REGISTER_DOMAIN",
      Status,
    });
  });

  const domainDetail = Effect.fnUntraced(function* () {
    const pending = yield* Ref.get(statuses);
    return Arr.match(pending, {
      onEmpty: () =>
        Response.json({
          DomainName: "EXAMPLE.TEST",
          Nameservers: Arr.reverse(nameservers).map((name) => ({
            Name: name.replace(/\.$/, "").toUpperCase(),
          })),
          AutoRenew: false,
        }),
      onNonEmpty: () =>
        Response.json(
          { __type: "InvalidInput", message: "Registration pending" },
          { status: 400 },
        ),
    });
  });

  const storeTags = Effect.fnUntraced(function* (bytes: Uint8Array) {
    const xml = new TextDecoder().decode(bytes);
    const owner = Arr.join(
      Arr.fromIterable(xml.matchAll(/<Tag>.*?<\/Tag>/gs)).map(([tag]) => tag),
      "",
    );
    yield* Ref.set(tags, owner);

    return new Response("<ChangeTagsForResourceResponse/>");
  });

  const listSecondPage = Effect.fn("Route53DomainFixture.listSecondPage")(() =>
    Ref.getAndSet(visible, true).pipe(
      Effect.map((isVisible) =>
        Match.value(isVisible).pipe(
          Match.when(true, () => page(zone("ZMATCH", false))),
          Match.orElse(() => page("")),
        ),
      ),
    ),
  );

  const list = Effect.fnUntraced(function* (cursor: string | null) {
    return yield* Match.value(cursor).pipe(
      Match.when("ZMATCH", () => listSecondPage()),
      Match.when(null, () =>
        Effect.succeed(
          page(zone("ZOTHER", false) + zone("ZPRIVATE", true), "ZMATCH"),
        ),
      ),
      Match.orElse(() =>
        Effect.die(new Error(`Unexpected hosted zone cursor ${cursor}`)),
      ),
    );
  });

  const readTags = Effect.fn("Route53DomainFixture.readTags")(() =>
    Ref.get(tags).pipe(
      Effect.map(
        (owner) =>
          new Response(
            `<ListTagsForResourceResponse><ResourceTagSet><ResourceType>hostedzone</ResourceType><ResourceId>ZMATCH</ResourceId><Tags>${owner}</Tags></ResourceTagSet></ListTagsForResourceResponse>`,
          ),
      ),
    ),
  );

  const changeTags = Effect.fn("Route53DomainFixture.changeTags")(
    (body: HttpClientRequest.HttpClientRequest["body"]) =>
      Match.value(body).pipe(
        Match.when({ _tag: "Uint8Array" }, ({ body }) => storeTags(body)),
        Match.orElse(() =>
          Effect.die(new Error("Expected the hosted zone ownership tags.")),
        ),
      ),
  );

  const respond = Effect.fnUntraced(function* (
    request: HttpClientRequest.HttpClientRequest,
    url: URL,
  ) {
    const sharedDelegation = yield* Ref.get(ambiguous);

    return yield* Match.value({
      target: request.headers["x-amz-target"],
      method: request.method,
      path: url.pathname,
    }).pipe(
      Match.when({ target: "Route53Domains_v20140515.GetDomainDetail" }, () =>
        domainDetail(),
      ),
      Match.when(
        { target: "Route53Domains_v20140515.GetOperationDetail" },
        () => operationDetail(),
      ),
      Match.when({ target: "Route53Domains_v20140515.RegisterDomain" }, () =>
        register(),
      ),
      Match.when({ path: "/2013-04-01/hostedzonesbyname" }, () =>
        list(url.searchParams.get("hostedzoneid")),
      ),
      Match.when({ path: "/2013-04-01/hostedzone/ZOTHER" }, () =>
        Effect.succeed(
          details(
            "ZOTHER",
            Match.value(sharedDelegation).pipe(
              Match.when(true, () => nameservers),
              Match.orElse(() => ["other.example.net."]),
            ),
          ),
        ),
      ),
      Match.when({ path: "/2013-04-01/hostedzone/ZMATCH", method: "GET" }, () =>
        Effect.succeed(details("ZMATCH", nameservers)),
      ),
      Match.when(
        { path: "/2013-04-01/tags/hostedzone/ZMATCH", method: "GET" },
        () => readTags(),
      ),
      Match.when(
        { path: "/2013-04-01/tags/hostedzone/ZMATCH", method: "POST" },
        () => changeTags(request.body),
      ),
      Match.orElse(() =>
        Effect.die(
          new Error(
            `Unexpected Route 53 request ${request.method} ${Str.replace(/\?.*/, "")(url.href)}`,
          ),
        ),
      ),
    );
  });

  return {
    respond,
    registrationRequests: Ref.get(registrations),
    setAmbiguous: (value: boolean) => Ref.set(ambiguous, value),
    delayHostedZone: Ref.set(visible, false),
    loseRegistrationReply: Ref.set(responseLost, true),
  };
});
