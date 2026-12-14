import { Effect, HashMap, Match, Option, Ref } from "effect";

type Version = {
  readonly configuration: string;
  readonly code: string;
  readonly etag: string;
};

const element = (xml: string, name: string) =>
  new RegExp(`<${name}(?: [^>]*)?>([\\s\\S]*?)</${name}>`).exec(xml)?.[1];

const response = (error: string, status: number) =>
  new Response(
    `<ErrorResponse><Error><Code>${error}</Code></Error></ErrorResponse>`,
    {
      status,
      headers: { "content-type": "application/xml" },
    },
  );

const updatedETag = (previous: string) => `${previous}-next`;
const timestamp = "2026-01-01T00:00:00Z";

/**
 * An association can name a function after publication. The distribution keeps
 * that ARN as its function changes, and CloudFront rejects deletion while the
 * association exists.
 *
 * @see ../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (PublishFunction and DeleteFunction)
 */
export const makeAwsCloudFrontResponseFixture = Effect.fnUntraced(function* (
  account: string,
) {
  const functions = yield* Ref.make(
    HashMap.empty<
      string,
      {
        readonly development: Version;
        readonly live?: Version;
      }
    >(),
  );
  const distributions = yield* Ref.make(
    HashMap.empty<
      string,
      {
        readonly configuration: string;
        readonly etag: string;
      }
    >(),
  );
  const functionArn = (name: string) =>
    `arn:aws:cloudfront::${account}:function/${name}`;

  const functionSummary = (
    name: string,
    version: Version,
    stage: string,
    status: number,
  ) =>
    new Response(
      `<FunctionSummary><Name>${name}</Name><FunctionConfig>${version.configuration}</FunctionConfig>` +
        `<FunctionMetadata><FunctionARN>${functionArn(name)}</FunctionARN><Stage>${stage}</Stage>` +
        `<LastModifiedTime>${timestamp}</LastModifiedTime></FunctionMetadata></FunctionSummary>`,
      {
        status,
        headers: { etag: version.etag, "content-type": "application/xml" },
      },
    );
  const keyResources = yield* Ref.make(
    HashMap.empty<
      string,
      {
        readonly configuration: string;
        readonly etag: string;
        readonly type: "KeyGroup" | "PublicKey";
      }
    >(),
  );

  const requestFunction = Effect.fnUntraced(function* (
    method: string,
    name: string,
    action: string | undefined,
    stage: string,
    match: string | undefined,
    xml: string,
  ) {
    const configuration = element(xml, "FunctionConfig");
    const code = element(xml, "FunctionCode");
    const activeDistributions = yield* Ref.get(distributions);

    return yield* Ref.modify(functions, (items) => {
      const previous = Option.getOrUndefined(HashMap.get(items, name));
      const version = {
        configuration: configuration ?? "",
        code: code ?? "",
        etag: updatedETag(previous?.development.etag ?? "function"),
      };
      const observed = Match.value(stage).pipe(
        Match.when("DEVELOPMENT", () => previous?.development),
        Match.when("LIVE", () => previous?.live),
        Match.orElseAbsurd,
      );

      return Match.value({ method, action, previous }).pipe(
        Match.when(
          { method: "POST", action: undefined, previous: undefined },
          () =>
            [
              functionSummary(name, version, "DEVELOPMENT", 201),
              HashMap.set(items, name, { development: version }),
            ] as const,
        ),
        Match.when(
          { method: "POST", action: undefined },
          () => [response("FunctionAlreadyExists", 409), items] as const,
        ),
        Match.when(
          { method: "GET", action: "describe" },
          () =>
            [
              Option.fromUndefinedOr(observed).pipe(
                Option.match({
                  onSome: (found) => functionSummary(name, found, stage, 200),
                  onNone: () => response("NoSuchFunctionExists", 404),
                }),
              ),
              items,
            ] as const,
        ),
        Match.when(
          { method: "GET", action: undefined },
          () =>
            [
              Option.fromUndefinedOr(observed).pipe(
                Option.match({
                  onSome: (found) =>
                    new Response(
                      new Uint8Array(Buffer.from(found.code, "base64")),
                      {
                        headers: {
                          etag: found.etag,
                          "content-type": "application/octet-stream",
                        },
                      },
                    ),
                  onNone: () => response("NoSuchFunctionExists", 404),
                }),
              ),
              items,
            ] as const,
        ),
        Match.when(
          { previous: undefined },
          () => [response("NoSuchFunctionExists", 404), items] as const,
        ),
        Match.when({ previous: Match.defined }, ({ previous }) =>
          Match.value({
            method,
            action,
            stale: previous.development.etag !== match,
          }).pipe(
            Match.when(
              { stale: true },
              () => [response("PreconditionFailed", 412), items] as const,
            ),
            Match.when(
              { method: "PUT", action: undefined },
              () =>
                [
                  functionSummary(name, version, "DEVELOPMENT", 200),
                  HashMap.set(items, name, {
                    ...previous,
                    development: version,
                  }),
                ] as const,
            ),
            Match.when(
              { method: "POST", action: "publish" },
              () =>
                [
                  functionSummary(name, previous.development, "LIVE", 200),
                  HashMap.set(items, name, {
                    ...previous,
                    live: previous.development,
                  }),
                ] as const,
            ),
            Match.when({ method: "DELETE", action: undefined }, () => {
              const associated = HashMap.some(
                activeDistributions,
                (distribution) =>
                  element(distribution.configuration, "FunctionARN") ===
                  functionArn(name),
              );
              return Match.value(associated).pipe(
                Match.when(
                  true,
                  () => [response("FunctionInUse", 409), items] as const,
                ),
                Match.orElse(
                  () =>
                    [
                      new Response(null, { status: 204 }),
                      HashMap.remove(items, name),
                    ] as const,
                ),
              );
            }),
            Match.orElseAbsurd,
          ),
        ),
        Match.orElseAbsurd,
      );
    });
  });

  const requestDistribution = Effect.fnUntraced(function* (
    method: string,
    id: string,
    match: string | undefined,
    configuration: string,
  ) {
    const declaredArn = element(configuration, "FunctionARN");
    const cloudFrontFunctions = yield* Ref.get(functions);
    const available = HashMap.some(
      cloudFrontFunctions,
      (resource, name) =>
        resource.live !== undefined && functionArn(name) === declaredArn,
    );

    return yield* Ref.modify(distributions, (items) => {
      const previous = Option.getOrUndefined(HashMap.get(items, id));
      const etag = updatedETag(previous?.etag ?? "distribution");
      const describe = (config: string, revision: string, status: number) =>
        new Response(
          `<Distribution><Id>${id}</Id><ARN>arn:aws:cloudfront::${account}:distribution/${id}</ARN>` +
            `<Status>Deployed</Status><LastModifiedTime>${timestamp}</LastModifiedTime>` +
            `<InProgressInvalidationBatches>0</InProgressInvalidationBatches><DomainName>${id}.cloudfront.net</DomainName>` +
            `<DistributionConfig>${config}</DistributionConfig></Distribution>`,
          {
            status,
            headers: { etag: revision, "content-type": "application/xml" },
          },
        );

      return Match.value({ method, previous, available }).pipe(
        Match.when(
          { method: "POST", available: false },
          () => [response("InvalidFunctionAssociation", 400), items] as const,
        ),
        Match.when(
          { method: "POST", available: true },
          () =>
            [
              describe(configuration, etag, 201),
              HashMap.set(items, id, { configuration, etag }),
            ] as const,
        ),
        Match.when(
          { previous: undefined },
          () => [response("NoSuchDistribution", 404), items] as const,
        ),
        Match.when({ previous: Match.defined }, ({ previous }) =>
          Match.value({
            method,
            stale: previous.etag !== match,
            enabled: element(previous.configuration, "Enabled") !== "false",
          }).pipe(
            Match.when(
              { method: "GET" },
              () =>
                [
                  describe(previous.configuration, previous.etag, 200),
                  items,
                ] as const,
            ),
            Match.when(
              { stale: true },
              () => [response("PreconditionFailed", 412), items] as const,
            ),
            Match.when(
              { method: "PUT" },
              () =>
                [
                  describe(configuration, etag, 200),
                  HashMap.set(items, id, { configuration, etag }),
                ] as const,
            ),
            Match.when(
              { method: "DELETE", enabled: true },
              () => [response("DistributionNotDisabled", 409), items] as const,
            ),
            Match.when(
              { method: "DELETE", enabled: false },
              () =>
                [
                  new Response(null, { status: 204 }),
                  HashMap.remove(items, id),
                ] as const,
            ),
            Match.orElseAbsurd,
          ),
        ),
        Match.orElseAbsurd,
      );
    });
  });

  // A group can contain only uploaded keys, and an uploaded key remains
  // in use for as long as any group includes its ID.
  // See refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (CreateKeyGroup and DeletePublicKey).
  const requestKey = (
    type: "KeyGroup" | "PublicKey",
    method: string,
    knownId: string | undefined,
    match: string | undefined,
    xml: string,
  ) =>
    Ref.modify(keyResources, (items) => {
      const configuration = element(xml, `${type}Config`) ?? "";
      const id = knownId ?? `${type}-${element(configuration, "Name")}`;
      const previous = Option.getOrUndefined(HashMap.get(items, id));
      const etag = updatedETag(previous?.etag ?? "key");
      const time = Match.value(type).pipe(
        Match.when("KeyGroup", () => "LastModifiedTime"),
        Match.when("PublicKey", () => "CreatedTime"),
        Match.exhaustive,
      );
      const missing = Match.value(type).pipe(
        Match.when("KeyGroup", () => "NoSuchResource"),
        Match.when("PublicKey", () => "NoSuchPublicKey"),
        Match.exhaustive,
      );
      const describe = (config: string, revision: string, status: number) =>
        new Response(
          `<${type}><Id>${id}</Id><${time}>${timestamp}</${time}><${type}Config>${config}</${type}Config></${type}>`,
          {
            status,
            headers: { etag: revision, "content-type": "application/xml" },
          },
        );
      const members = Array.from(
        configuration.matchAll(/<PublicKey>([^<]+)<\/PublicKey>/g),
        (item) => item[1] ?? "",
      );
      const unknownMember =
        type === "KeyGroup" &&
        members.some((member) => !HashMap.has(items, member));
      const used =
        type === "PublicKey" &&
        HashMap.some(
          items,
          (entry) =>
            entry.type === "KeyGroup" &&
            entry.configuration.includes(`<PublicKey>${id}</PublicKey>`),
        );

      return Match.value({ method, previous, unknownMember, used }).pipe(
        Match.when(
          { method: "POST", unknownMember: true },
          () => [response("InvalidArgument", 400), items] as const,
        ),
        Match.when(
          { method: "POST" },
          () =>
            [
              describe(configuration, etag, 201),
              HashMap.set(items, id, { type, configuration, etag }),
            ] as const,
        ),
        Match.when(
          { previous: undefined },
          () => [response(missing, 404), items] as const,
        ),
        Match.when({ previous: Match.defined }, ({ previous }) =>
          Match.value({
            method,
            unknownMember,
            used,
            stale: previous.etag !== match,
          }).pipe(
            Match.when(
              { method: "GET" },
              () =>
                [
                  describe(previous.configuration, previous.etag, 200),
                  items,
                ] as const,
            ),
            Match.when(
              { stale: true },
              () => [response("PreconditionFailed", 412), items] as const,
            ),
            Match.when(
              { method: "PUT", unknownMember: true },
              () => [response("InvalidArgument", 400), items] as const,
            ),
            Match.when(
              { method: "PUT" },
              () =>
                [
                  describe(configuration, etag, 200),
                  HashMap.set(items, id, { type, configuration, etag }),
                ] as const,
            ),
            Match.when(
              { method: "DELETE", used: true },
              () => [response("PublicKeyInUse", 409), items] as const,
            ),
            Match.when(
              { method: "DELETE" },
              () =>
                [
                  new Response(null, { status: 204 }),
                  HashMap.remove(items, id),
                ] as const,
            ),
            Match.orElseAbsurd,
          ),
        ),
        Match.orElseAbsurd,
      );
    });

  return (method: string, url: URL, match: string | undefined, xml: string) => {
    const [, , collection, id, action] = url.pathname.split("/");
    return Match.value(collection).pipe(
      Match.when("function", () =>
        requestFunction(
          method,
          id ?? element(xml, "Name") ?? "",
          action,
          url.searchParams.get("Stage") ?? "DEVELOPMENT",
          match,
          xml,
        ),
      ),
      Match.when("distribution", () =>
        requestDistribution(
          method,
          id ?? "EDGESITE",
          match,
          element(xml, "DistributionConfig") ?? "",
        ),
      ),
      Match.when("public-key", () =>
        requestKey("PublicKey", method, id, match, xml),
      ),
      Match.when("key-group", () =>
        requestKey("KeyGroup", method, id, match, xml),
      ),
      Match.orElseAbsurd,
    );
  };
});
