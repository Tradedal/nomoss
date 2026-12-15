import { Effect, HashMap, Match, Option, Ref } from "effect";
import { SecureRandom } from "effect/crypto";

type Version = {
  readonly configuration: string;
  readonly code: string;
  readonly etag: string;
};
type ConfigurationType =
  | "KeyGroup"
  | "PublicKey"
  | "CloudFrontOriginAccessIdentity"
  | "ContinuousDeploymentPolicy"
  | "FieldLevelEncryption"
  | "FieldLevelEncryptionProfile";
type DeploymentType =
  | "AnycastIpList"
  | "TrustStore"
  | "VpcOrigin"
  | "ConnectionGroup"
  | "DistributionTenant";
type Deployment = {
  readonly id: string;
  readonly arn: string;
  readonly settings: string;
  readonly etag: string;
  readonly ready: boolean;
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
  const random = yield* SecureRandom.SecureRandom;
  const functions = yield* Ref.make(
    HashMap.empty<
      string,
      {
        readonly name: string;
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
    id: string,
    name: string,
    version: Version,
    stage: string,
    status: number,
    connection: boolean,
  ) =>
    new Response(
      Match.value(connection).pipe(
        Match.when(
          true,
          () =>
            `<ConnectionFunctionSummary><Id>${id}</Id><Name>${name}</Name>` +
            `<ConnectionFunctionConfig>${version.configuration}</ConnectionFunctionConfig>` +
            `<ConnectionFunctionArn>arn:aws:cloudfront::${account}:connection-function/${id}</ConnectionFunctionArn>` +
            `<Stage>${stage}</Stage><Status>${Match.value(stage).pipe(
              Match.when("LIVE", () => "DEPLOYED"),
              Match.orElse(() => "UNPUBLISHED"),
            )}</Status>` +
            `<CreatedTime>${timestamp}</CreatedTime><LastModifiedTime>${timestamp}</LastModifiedTime></ConnectionFunctionSummary>`,
        ),
        Match.orElse(
          () =>
            `<FunctionSummary><Name>${name}</Name><FunctionConfig>${version.configuration}</FunctionConfig>` +
            `<FunctionMetadata><FunctionARN>${functionArn(name)}</FunctionARN><Stage>${stage}</Stage>` +
            `<LastModifiedTime>${timestamp}</LastModifiedTime></FunctionMetadata></FunctionSummary>`,
        ),
      ),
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
        readonly type: ConfigurationType;
      }
    >(),
  );
  const logging = yield* Ref.make(HashMap.empty<string, string>());
  const monitoring = yield* Ref.make(HashMap.empty<string, string>());
  const stores = yield* Ref.make(
    HashMap.empty<
      string,
      { readonly id: string; readonly comment: string; readonly etag: string }
    >(),
  );
  const storeArn = (id: string) =>
    `arn:aws:cloudfront::${account}:key-value-store/${id}`;
  const deployments = yield* Ref.make(HashMap.empty<string, Deployment>());

  const requestFunction = Effect.fnUntraced(function* (
    method: string,
    name: string,
    action: string | undefined,
    stage: string,
    match: string | undefined,
    xml: string,
    connection = false,
  ) {
    const { kind, missing } = Match.value(connection).pipe(
      Match.when(true, () => ({
        kind: "ConnectionFunction",
        missing: "EntityNotFound",
      })),
      Match.orElse(() => ({
        kind: "Function",
        missing: "NoSuchFunctionExists",
      })),
    );
    const configuration = element(xml, `${kind}Config`);
    const code = element(xml, `${kind}Code`);
    const activeDistributions = yield* Ref.get(distributions);
    const availableStores = yield* Ref.get(stores);
    const referencedStore = element(configuration ?? "", "KeyValueStoreARN");
    const validStore =
      referencedStore === undefined ||
      HashMap.some(
        availableStores,
        ({ id }) => referencedStore === storeArn(id),
      );

    return yield* Ref.modify(functions, (items) => {
      const previous = Option.getOrUndefined(HashMap.get(items, name));
      const functionName = previous?.name ?? element(xml, "Name") ?? name;
      const describe = (version: Version, stage: string, status: number) =>
        functionSummary(name, functionName, version, stage, status, connection);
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

      return Match.value({ method, action, previous, validStore }).pipe(
        Match.when(
          {
            method: Match.is("POST", "PUT"),
            action: undefined,
            validStore: false,
          },
          () => [response("InvalidArgument", 400), items] as const,
        ),
        Match.when(
          { method: "POST", action: undefined, previous: undefined },
          () =>
            [
              describe(version, "DEVELOPMENT", 201),
              HashMap.set(items, name, {
                name: functionName,
                development: version,
              }),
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
                  onSome: (found) => describe(found, stage, 200),
                  onNone: () => response(missing, 404),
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
                  onNone: () => response(missing, 404),
                }),
              ),
              items,
            ] as const,
        ),
        Match.when(
          { previous: undefined },
          () => [response(missing, 404), items] as const,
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
                  describe(version, "DEVELOPMENT", 200),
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
                  describe(previous.development, "LIVE", 200),
                  HashMap.set(items, name, {
                    ...previous,
                    live: previous.development,
                  }),
                ] as const,
            ),
            Match.when({ method: "DELETE", action: undefined }, () => {
              const associated = HashMap.some(
                activeDistributions,
                ({ configuration }) =>
                  element(configuration, "FunctionARN") === functionArn(name) ||
                  element(
                    element(configuration, "ConnectionFunctionAssociation") ??
                      "",
                    "Id",
                  ) === name,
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
    const connectionId = element(
      element(configuration, "ConnectionFunctionAssociation") ?? "",
      "Id",
    );
    const logArn = element(configuration, "RealtimeLogConfigArn");
    const encryptionId = element(configuration, "FieldLevelEncryptionId") ?? "";
    const cloudFrontFunctions = yield* Ref.get(functions);
    const logConfigs = yield* Ref.get(logging);
    const encryptions = yield* Ref.get(keyResources);
    const available = HashMap.some(
      cloudFrontFunctions,
      (resource, name) =>
        resource.live !== undefined && functionArn(name) === declaredArn,
    );
    const validFunction = declaredArn === undefined || available;
    const validConnection =
      connectionId === undefined ||
      Option.exists(
        HashMap.get(cloudFrontFunctions, connectionId),
        (resource) => resource.live !== undefined,
      );
    const validLogging =
      logArn === undefined || HashMap.has(logConfigs, logArn);
    const validEncryption =
      encryptionId === "" || HashMap.has(encryptions, encryptionId);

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

      return Match.value({
        method,
        previous,
        validFunction: validFunction && validConnection,
        validLogging,
        validEncryption,
      }).pipe(
        Match.when(
          { method: "POST", validFunction: false },
          () => [response("InvalidFunctionAssociation", 400), items] as const,
        ),
        Match.when(
          { method: "POST", validLogging: false },
          () => [response("NoSuchRealtimeLogConfig", 404), items] as const,
        ),
        Match.when(
          { method: "POST", validEncryption: false },
          () =>
            [response("NoSuchFieldLevelEncryptionConfig", 404), items] as const,
        ),
        Match.when(
          { method: "POST" },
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
  const requestConfiguration = (
    type: ConfigurationType,
    method: string,
    knownId: string | undefined,
    match: string | undefined,
    xml: string,
  ) =>
    Ref.modify(keyResources, (items) => {
      const configuration = element(xml, `${type}Config`) ?? "";
      const id =
        knownId ?? `${type}-${element(configuration, "Name") ?? "settings"}`;
      const previous = Option.getOrUndefined(HashMap.get(items, id));
      const etag = updatedETag(previous?.etag ?? "key");
      const time = Match.value(type).pipe(
        Match.when(
          Match.is(
            "KeyGroup",
            "ContinuousDeploymentPolicy",
            "FieldLevelEncryption",
            "FieldLevelEncryptionProfile",
          ),
          () => `<LastModifiedTime>${timestamp}</LastModifiedTime>`,
        ),
        Match.when(
          "PublicKey",
          () => `<CreatedTime>${timestamp}</CreatedTime>`,
        ),
        Match.when(
          "CloudFrontOriginAccessIdentity",
          () => "<S3CanonicalUserId>origin-canonical-user</S3CanonicalUserId>",
        ),
        Match.exhaustive,
      );
      const missing = Match.value(type).pipe(
        Match.when("KeyGroup", () => "NoSuchResource"),
        Match.when("PublicKey", () => "NoSuchPublicKey"),
        Match.when(
          "CloudFrontOriginAccessIdentity",
          () => "NoSuchCloudFrontOriginAccessIdentity",
        ),
        Match.when(
          "ContinuousDeploymentPolicy",
          () => "NoSuchContinuousDeploymentPolicy",
        ),
        Match.when(
          "FieldLevelEncryption",
          () => "NoSuchFieldLevelEncryptionConfig",
        ),
        Match.when(
          "FieldLevelEncryptionProfile",
          () => "NoSuchFieldLevelEncryptionProfile",
        ),
        Match.exhaustive,
      );
      const describe = (config: string, revision: string, status: number) =>
        new Response(
          `<${type}><Id>${id}</Id>${time}<${type}Config>${config}</${type}Config></${type}>`,
          {
            status,
            headers: { etag: revision, "content-type": "application/xml" },
          },
        );
      const members = Array.from(
        configuration.matchAll(
          /<(?:PublicKey|PublicKeyId|ProfileId)>([^<]+)<\/(?:PublicKey|PublicKeyId|ProfileId)>/g,
        ),
        (item) => item[1] ?? "",
      );
      const unknownMember = members.some(
        (member) => !HashMap.has(items, member),
      );
      const used =
        type === "PublicKey" &&
        HashMap.some(
          items,
          ({ configuration }) =>
            configuration.includes(`<PublicKey>${id}</PublicKey>`) ||
            configuration.includes(`<PublicKeyId>${id}</PublicKeyId>`),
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

  const requestStore = Effect.fnUntraced(function* (
    method: string,
    selected: string | undefined,
    match: string | undefined,
    xml: string,
  ) {
    const name = selected ?? element(xml, "Name") ?? "";
    const comment = element(xml, "Comment") ?? "";
    const existingFunctions = yield* Ref.get(functions);
    const allocated = yield* random.uuidV4();
    return yield* Ref.modify(stores, (entries) => {
      const current = Option.getOrUndefined(HashMap.get(entries, name));
      const id = current?.id ?? allocated;
      const arn = storeArn(id);
      const etag = updatedETag(current?.etag ?? "store");
      const used = HashMap.some(
        existingFunctions,
        (version) =>
          element(version.development.configuration, "KeyValueStoreARN") ===
            arn ||
          element(version.live?.configuration ?? "", "KeyValueStoreARN") ===
            arn,
      );
      const describe = (comment: string, etag: string, status: number) =>
        new Response(
          `<KeyValueStore><Name>${name}</Name><Id>${id}</Id><ARN>${arn}</ARN><Comment>${comment}</Comment>` +
            `<Status>READY</Status><LastModifiedTime>${timestamp}</LastModifiedTime></KeyValueStore>`,
          { status, headers: { etag, "content-type": "application/xml" } },
        );

      return Match.value({ method, current }).pipe(
        Match.when(
          { method: "POST", current: undefined },
          () =>
            [
              describe(comment, etag, 201),
              HashMap.set(entries, name, { id, comment, etag }),
            ] as const,
        ),
        Match.when(
          { method: "POST" },
          () => [response("EntityAlreadyExists", 409), entries] as const,
        ),
        Match.when(
          { current: undefined },
          () => [response("EntityNotFound", 404), entries] as const,
        ),
        Match.when({ current: Match.defined }, ({ current }) =>
          Match.value({ method, used, stale: current.etag !== match }).pipe(
            Match.when(
              { method: "GET" },
              () =>
                [
                  describe(current.comment, current.etag, 200),
                  entries,
                ] as const,
            ),
            Match.when(
              { stale: true },
              () => [response("PreconditionFailed", 412), entries] as const,
            ),
            Match.when(
              { method: "PUT" },
              () =>
                [
                  describe(comment, etag, 200),
                  HashMap.set(entries, name, { id, comment, etag }),
                ] as const,
            ),
            Match.when(
              { method: "DELETE", used: true },
              () =>
                [
                  response("CannotDeleteEntityWhileInUse", 409),
                  entries,
                ] as const,
            ),
            Match.when(
              { method: "DELETE" },
              () =>
                [
                  new Response(null, { status: 204 }),
                  HashMap.remove(entries, name),
                ] as const,
            ),
            Match.orElseAbsurd,
          ),
        ),
        Match.orElseAbsurd,
      );
    });
  });

  const requestMonitoring = Effect.fnUntraced(function* (
    method: string,
    id: string,
    xml: string,
  ) {
    const deployed = yield* Ref.get(distributions);

    return yield* Ref.modify(monitoring, (items) => {
      const desired = element(xml, "MonitoringSubscription") ?? "";
      const current = Option.getOrUndefined(HashMap.get(items, id));
      const exists = HashMap.has(deployed, id);
      const describe = (config: string) =>
        new Response(
          `<MonitoringSubscription>${config}</MonitoringSubscription>`,
          { headers: { "content-type": "application/xml" } },
        );

      return Match.value({ method, exists, current }).pipe(
        Match.when(
          { exists: false },
          () => [response("NoSuchDistribution", 404), items] as const,
        ),
        Match.when(
          { method: "POST", current: undefined },
          () => [describe(desired), HashMap.set(items, id, desired)] as const,
        ),
        Match.when(
          { method: "POST" },
          () =>
            [
              response("MonitoringSubscriptionAlreadyExists", 409),
              items,
            ] as const,
        ),
        Match.when(
          { current: undefined },
          () => [response("NoSuchMonitoringSubscription", 404), items] as const,
        ),
        Match.when(
          { method: "GET", current: Match.defined },
          ({ current }) => [describe(current), items] as const,
        ),
        Match.when(
          { method: "DELETE" },
          () =>
            [
              new Response(null, { status: 200 }),
              HashMap.remove(items, id),
            ] as const,
        ),
        Match.orElseAbsurd,
      );
    });
  });

  const requestLogging = Effect.fnUntraced(function* (
    operation: string,
    xml: string,
  ) {
    const deployed = yield* Ref.get(distributions);

    return yield* Ref.modify(logging, (items) => {
      const name = element(xml, "Name") ?? "";
      const arn =
        element(xml, "ARN") ??
        `arn:aws:cloudfront::${account}:realtime-log-config/${name}`;
      const exists = HashMap.has(items, arn);
      const current = Option.getOrUndefined(HashMap.get(items, arn));
      const used = HashMap.some(
        deployed,
        (entry) => element(entry.configuration, "RealtimeLogConfigArn") === arn,
      );
      const describe = (root: string, config: string, status: number) =>
        new Response(
          `<${root}><RealtimeLogConfig><ARN>${arn}</ARN>${config}</RealtimeLogConfig></${root}>`,
          { status, headers: { "content-type": "application/xml" } },
        );
      const configuration = (name: string) =>
        `<Name>${name}</Name><SamplingRate>${element(xml, "SamplingRate")}</SamplingRate>` +
        `<Fields>${element(xml, "Fields")}</Fields><EndPoints>${element(xml, "EndPoints")}</EndPoints>`;

      return Match.value({ operation, exists, current, used }).pipe(
        Match.when({ operation: "Create", exists: false }, () => {
          const config = configuration(name);

          return [
            describe("CreateRealtimeLogConfigResult", config, 201),
            HashMap.set(items, arn, config),
          ] as const;
        }),
        Match.when(
          { operation: "Create" },
          () =>
            [response("RealtimeLogConfigAlreadyExists", 409), items] as const,
        ),
        Match.when(
          { exists: false },
          () => [response("NoSuchRealtimeLogConfig", 404), items] as const,
        ),
        Match.when(
          { operation: "Get", current: Match.defined },
          ({ current }) =>
            [
              describe("GetRealtimeLogConfigResult", current, 200),
              items,
            ] as const,
        ),
        Match.when(
          { operation: "Update", current: Match.defined },
          ({ current }) => {
            const config = configuration(element(current, "Name") ?? "");

            return [
              describe("UpdateRealtimeLogConfigResult", config, 200),
              HashMap.set(items, arn, config),
            ] as const;
          },
        ),
        Match.when(
          { operation: "Delete", used: true },
          () => [response("RealtimeLogConfigInUse", 409), items] as const,
        ),
        Match.when(
          { operation: "Delete" },
          () =>
            [
              new Response(null, { status: 204 }),
              HashMap.remove(items, arn),
            ] as const,
        ),
        Match.orElseAbsurd,
      );
    });
  });

  // The first read after a mutation can still report an intermediate state.
  // See refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (CreateVpcOrigin and GetVpcOrigin).
  const requestDeployment = (
    type: DeploymentType,
    method: string,
    selected: string | undefined,
    match: string | undefined,
    xml: string,
  ) =>
    Ref.modify(deployments, (entries) => {
      const id = selected ?? `${type}_01`;
      const current = Option.getOrUndefined(HashMap.get(entries, id));
      const qualifier = Match.value(type).pipe(
        Match.when("TrustStore", () => "trust-store"),
        Match.when("AnycastIpList", () => "anycast-ip-list"),
        Match.when("VpcOrigin", () => "vpcorigin"),
        Match.when("ConnectionGroup", () => "connection-group"),
        Match.when("DistributionTenant", () => "distribution-tenant"),
        Match.exhaustive,
      );
      const arn = `arn:aws:cloudfront::${account}:${qualifier}/${id}`;
      const etag = updatedETag(current?.etag ?? "deployment");
      const previous = current?.settings ?? "";
      const resultingField = (field: string, fallback = "") =>
        element(xml, field) ?? element(previous, field) ?? fallback;
      const hasGroup = (group: string) => HashMap.has(entries, group);
      const settings = Match.value(type).pipe(
        Match.when(
          "VpcOrigin",
          () =>
            `<VpcOriginEndpointConfig>${element(xml, "VpcOriginEndpointConfig")}</VpcOriginEndpointConfig><CreatedTime>${timestamp}</CreatedTime>`,
        ),
        Match.when("TrustStore", () => {
          const count = Option.fromUndefinedOr(element(xml, "Version")).pipe(
            Option.match({
              onNone: () => 1,
              onSome: (version) => Number(version),
            }),
          );
          const name = element(xml, "Name") ?? element(previous, "Name");
          const ocsp =
            element(xml, "UseClientCertificateOCSPEndpoint") ?? "false";

          return `<Name>${name}</Name><NumberOfCaCertificates>${count}</NumberOfCaCertificates><UseClientCertificateOCSPEndpoint>${ocsp}</UseClientCertificateOCSPEndpoint>`;
        }),
        Match.when("AnycastIpList", () => {
          const name = element(xml, "Name") ?? element(previous, "Name");
          const count = element(xml, "IpCount") ?? element(previous, "IpCount");
          const addressType = element(xml, "IpAddressType") ?? "ipv4";
          const ips = Match.value(addressType).pipe(
            Match.when(
              "dualstack",
              () =>
                "<AnycastIp>192.0.2.20</AnycastIp><AnycastIp>2001:db8::20</AnycastIp>",
            ),
            Match.orElse(() => "<AnycastIp>192.0.2.20</AnycastIp>"),
          );

          return `<Name>${name}</Name><IpCount>${count}</IpCount><IpAddressType>${addressType}</IpAddressType><AnycastIps>${ips}</AnycastIps>`;
        }),
        Match.when(
          "ConnectionGroup",
          () =>
            `<Name>${resultingField("Name")}</Name><Enabled>${resultingField("Enabled", "true")}</Enabled>` +
            `<Ipv6Enabled>${resultingField("Ipv6Enabled", "true")}</Ipv6Enabled>` +
            `<RoutingEndpoint>${id}.cloudfront.net</RoutingEndpoint><CreatedTime>${timestamp}</CreatedTime>`,
        ),
        Match.when(
          "DistributionTenant",
          () =>
            `<Name>${resultingField("Name")}</Name><Enabled>${resultingField("Enabled", "true")}</Enabled>` +
            `<DistributionId>${resultingField("DistributionId")}</DistributionId>` +
            `<ConnectionGroupId>${resultingField("ConnectionGroupId")}</ConnectionGroupId>` +
            `<Domains>${resultingField("Domains")}</Domains><CreatedTime>${timestamp}</CreatedTime>`,
        ),
        Match.exhaustive,
      );
      const describe = (resource: Deployment, status: number) => {
        const state = Match.value({ type, ready: resource.ready }).pipe(
          Match.when({ type: "TrustStore", ready: true }, () => "active"),
          Match.when({ type: "TrustStore", ready: false }, () => "pending"),
          Match.when({ ready: true }, () => "Deployed"),
          Match.orElse(() => "Deploying"),
        );

        return new Response(
          `<${type}><Id>${resource.id}</Id><Arn>${resource.arn}</Arn><Status>${state}</Status><LastModifiedTime>${timestamp}</LastModifiedTime>${resource.settings}</${type}>`,
          {
            status,
            headers: { etag: resource.etag, "content-type": "application/xml" },
          },
        );
      };
      const next = { id, arn, settings, etag, ready: false };
      const associated =
        type === "ConnectionGroup" &&
        HashMap.some(
          entries,
          (entry) => element(entry.settings, "ConnectionGroupId") === id,
        );
      const canDelete = !Match.value(type).pipe(
        Match.when(
          Match.is("ConnectionGroup", "DistributionTenant"),
          () => element(previous, "Enabled") !== "false",
        ),
        Match.orElse(() => false),
      );
      const invalidGroup =
        type === "DistributionTenant" &&
        !hasGroup(resultingField("ConnectionGroupId"));

      return Match.value({ method, current, invalidGroup }).pipe(
        Match.when(
          { method: "POST", invalidGroup: true },
          () => [response("EntityNotFound", 404), entries] as const,
        ),
        Match.when(
          { method: "POST", current: undefined },
          () =>
            [
              describe(
                next,
                Match.value(type).pipe(
                  Match.when(
                    Match.is(
                      "TrustStore",
                      "ConnectionGroup",
                      "DistributionTenant",
                    ),
                    () => 201,
                  ),
                  Match.orElse(() => 202),
                ),
              ),
              HashMap.set(entries, id, next),
            ] as const,
        ),
        Match.when(
          { current: undefined },
          () => [response("EntityNotFound", 404), entries] as const,
        ),
        Match.when({ current: Match.defined }, ({ current }) =>
          Match.value({
            method,
            stale: current.etag !== match,
            associated,
            canDelete,
          }).pipe(
            Match.when(
              { method: "GET" },
              () =>
                [
                  describe(current, 200),
                  HashMap.set(entries, id, { ...current, ready: true }),
                ] as const,
            ),
            Match.when(
              { stale: true },
              () => [response("PreconditionFailed", 412), entries] as const,
            ),
            Match.when(
              { method: "PUT" },
              () =>
                [
                  describe(
                    next,
                    Match.value(type).pipe(
                      Match.when("VpcOrigin", () => 202),
                      Match.orElse(() => 200),
                    ),
                  ),
                  HashMap.set(entries, id, next),
                ] as const,
            ),
            Match.when(
              { method: "DELETE", canDelete: false },
              () => [response("ResourceNotDisabled", 409), entries] as const,
            ),
            Match.when(
              { method: "DELETE", associated: true },
              () =>
                [
                  response("CannotDeleteEntityWhileInUse", 409),
                  entries,
                ] as const,
            ),
            Match.when(
              { method: "DELETE" },
              () =>
                [
                  Match.value(type).pipe(
                    Match.when("VpcOrigin", () => describe(current, 202)),
                    Match.orElse(() => new Response(null, { status: 204 })),
                  ),
                  HashMap.remove(entries, id),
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
      Match.when("connection-function", () =>
        requestFunction(
          method,
          id ?? `cf_${element(xml, "Name")}`,
          action,
          url.searchParams.get("Stage") ?? "DEVELOPMENT",
          match,
          xml,
          true,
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
        requestConfiguration("PublicKey", method, id, match, xml),
      ),
      Match.when("key-group", () =>
        requestConfiguration("KeyGroup", method, id, match, xml),
      ),
      Match.when("field-level-encryption", () =>
        requestConfiguration("FieldLevelEncryption", method, id, match, xml),
      ),
      Match.when("field-level-encryption-profile", () =>
        requestConfiguration(
          "FieldLevelEncryptionProfile",
          method,
          id,
          match,
          xml,
        ),
      ),
      Match.when("key-value-store", () => requestStore(method, id, match, xml)),
      Match.when("continuous-deployment-policy", () =>
        requestConfiguration(
          "ContinuousDeploymentPolicy",
          method,
          id,
          match,
          xml,
        ),
      ),
      Match.when("origin-access-identity", () =>
        requestConfiguration(
          "CloudFrontOriginAccessIdentity",
          method,
          action,
          match,
          xml,
        ),
      ),
      Match.when("distributions", () =>
        requestMonitoring(method, id ?? "", xml),
      ),
      Match.when("realtime-log-config", () =>
        Match.value(method).pipe(
          Match.when("POST", () => requestLogging("Create", xml)),
          Match.when("PUT", () => requestLogging("Update", xml)),
          Match.orElseAbsurd,
        ),
      ),
      Match.when("get-realtime-log-config", () => requestLogging("Get", xml)),
      Match.when("delete-realtime-log-config", () =>
        requestLogging("Delete", xml),
      ),
      Match.when("anycast-ip-list", () =>
        requestDeployment("AnycastIpList", method, id, match, xml),
      ),
      Match.when("vpc-origin", () =>
        requestDeployment("VpcOrigin", method, id, match, xml),
      ),
      Match.when("trust-store", () =>
        requestDeployment("TrustStore", method, id, match, xml),
      ),
      Match.when("connection-group", () =>
        requestDeployment("ConnectionGroup", method, id, match, xml),
      ),
      Match.when("distribution-tenant", () =>
        requestDeployment("DistributionTenant", method, id, match, xml),
      ),
      Match.orElseAbsurd,
    );
  };
});
