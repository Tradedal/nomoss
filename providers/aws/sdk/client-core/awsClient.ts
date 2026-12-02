import { crc32 } from "node:zlib";
import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Match,
  Optic,
  Option,
  pipe,
  Record,
  Result,
  Schema,
  SchemaTransformation,
  String as Str,
  Stream,
  Struct,
  Tuple,
} from "effect";
import { Digest, SecureRandom } from "effect/crypto";
import { Base64 } from "effect/encoding";
import {
  Headers,
  HttpClient,
  HttpClientRequest,
  HttpClientResponse,
  Url,
} from "effect/http";
import { HttpApi, HttpApiClient, HttpApiGroup } from "effect/http-api";
import {
  AwsAccountId,
  AwsArnFromString,
  AwsRegionName,
  splitAwsArnResource,
} from "./awsArn.js";
import {
  AwsClientConfig,
  type AwsClientConfiguration,
  type AwsCredentials,
} from "./awsClientConfig.js";
import {
  type AwsArnRoutes,
  type AwsHttpRequestFields,
  type AwsJsonEventStreamOperation,
  type AwsOperation,
  AwsPagination,
  AwsRequestError,
  type AwsRestXmlStreamOperation,
  type AwsRouteTable,
  type AwsServiceDefinition,
  type AwsStreamingOutput,
} from "./awsClientModel.js";
import { AwsSigningCredentials } from "./awsCredentialSession.js";
import { AwsEventStream } from "./awsEventStream.js";
import {
  AwsHttpVersion,
  awsHttpEndpoint,
  encodeGreedyLabel,
} from "./awsHttpContract.js";
import { AwsQueryCodec } from "./awsQueryCodec.js";
import {
  AwsRequestSigner,
  awsRequestSignerLayer,
  encodeUri,
} from "./awsRequestSigner.js";
import {
  AwsResponseDecoder,
  awsResponseDecoderLayer,
} from "./awsResponseDecoder.js";
import { AwsRetryPolicy } from "./awsRetryPolicy.js";
import {
  makeS3ExpressSessions,
  type S3ExpressSessionProvider,
  S3ExpressSessions,
} from "./awsS3ExpressSession.js";
import { awsPartitions } from "./generated/partitions.js";

type AwsStreamOperation =
  | AwsRestXmlStreamOperation
  | AwsJsonEventStreamOperation;

/**
 * The Operation type lets a generated binding infer its argument and return
 * value from the same schemas used to execute the request.
 */
type Operation<I, O> = Exclude<AwsOperation, AwsStreamOperation> & {
  readonly input: Schema.Codec<I, unknown>;
  readonly output: Schema.Decoder<O>;
};

type StreamingOperation<
  I,
  Output extends AwsStreamingOutput,
> = AwsStreamOperation & {
  readonly input: Schema.Codec<I, unknown>;
  readonly output: Output;
};

const wireHeaders = Schema.Record(Schema.String, Schema.String);
const decodedHeaders = Schema.Record(Schema.String, Schema.Unknown);
const headerInput = Schema.Record(
  Schema.String,
  Schema.Union([Schema.String, Schema.Array(Schema.String), Schema.Undefined]),
);

/**
 * The awsPrefixHeaders codec keeps a Smithy header map under its modeled
 * member name. A map with an empty prefix can supply any header. When it
 * supplies a name also bound to an explicit member, that member wins.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (Disambiguation of httpPrefixHeaders)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys keeps modeled member names on the decoded side)
 * @see ../../../../refs/effect/packages/effect/src/http/Headers.ts (setAll gives explicit headers precedence)
 */
export const awsPrefixHeaders = <
  Fields extends Schema.Struct.Fields,
  Header extends keyof Fields & string,
  Member extends keyof Fields & string,
>(
  schema: { readonly fields: Fields },
  names: Readonly<Record<Header, string>>,
  member: Member,
  prefix: string,
) => {
  const ordinary = Schema.Struct(
    Struct.pick(schema.fields, Record.keys(names)),
  );
  const logical = ordinary.mapFields(
    Struct.assign(Record.singleton(member, schema.fields[member])),
  );
  const ordinaryCodec = ordinary.pipe(
    Schema.encodeKeys(names),
    Schema.toCodecStringTree,
  );

  const key = Schema.TemplateLiteral([prefix, Schema.String]).pipe(
    Schema.decodeTo(
      Schema.String,
      SchemaTransformation.transform({
        decode: (name) => name.substring(prefix.length),
        encode: (name) => `${prefix}${name}`,
      }),
    ),
  );
  const prefixedCodec = Schema.Record(key, Schema.String);

  return wireHeaders.pipe(
    Schema.decodeTo(
      decodedHeaders,
      SchemaTransformation.transformEffect({
        decode: (wire: typeof wireHeaders.Type) =>
          Effect.all({
            ordinary: Schema.decodeEffect(ordinaryCodec)(wire),
            prefixed: Schema.decodeEffect(prefixedCodec)(wire),
          }).pipe(
            Effect.map(({ ordinary, prefixed }) =>
              Struct.assign(ordinary, Record.singleton(member, prefixed)),
            ),
            Effect.mapError(({ issue }) => issue),
          ),
        encode: (value: Readonly<Record<string, unknown>>) =>
          Effect.all({
            ordinary: Schema.encodeUnknownEffect(ordinaryCodec)(
              Struct.omit(value, [member]),
            ).pipe(Effect.flatMap(Schema.decodeUnknownEffect(headerInput))),
            prefixed: Schema.encodeUnknownEffect(prefixedCodec)(
              value[member] ?? {},
            ),
          }).pipe(
            Effect.map(({ ordinary, prefixed }) =>
              Headers.setAll(Headers.fromInput(prefixed), ordinary),
            ),
            Effect.mapError(({ issue }) => issue),
          ),
      }),
    ),
    Schema.decodeTo(Schema.toType(logical)),
  );
};

/**
 * The AwsAddress type lets the transport use the signing region required
 * by a Smithy route even when the application configures a different region.
 * For example, the IAM route for the `aws` partition specifies
 * `https://iam.amazonaws.com` and a signing region of `us-east-1` for a
 * caller configured for `us-west-2`. SigV4 uses the signing region to
 * derive the key and populate the authorization header. A route can also
 * require the signer to preserve the request path and its percent escapes.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/rules-engine/auth-schemes.rst (sigv4 authentication scheme validator)
 */
type AwsAddress = {
  readonly url: string;
  readonly headers?: Headers.Input | undefined;
  readonly signingName?: string | undefined;
  readonly signingRegion: string;
  readonly disableDoubleEncoding: boolean;
  readonly disableNormalizePath?: boolean | undefined;
  readonly bucketInAddress?: boolean | undefined;
  readonly s3Express: Option.Option<{
    readonly bucket: string;
    readonly origin: string;
  }>;
};

type BucketPlacement = "Hostname" | "Path" | "Resolved";

/**
 * The RequestInput schema requires named fields so the client can look up
 * a host label or supply a missing request token. The generated schemas
 * remain responsible for validating the individual field values.
 */
const RequestInput = Schema.Record(Schema.String, Schema.Unknown);

/**
 * The AwsContinuationToken schema keeps a nonempty token from an already
 * decoded page. Smithy's `paginated` trait allows a string or a map, so a
 * key map can continue a scan and an empty map ends it.
 */
const AwsContinuationToken = Schema.Union([
  Schema.NonEmptyString,
  RequestInput.check(Schema.isMinProperties(1)),
]);

/**
 * The hostPlaceholder pattern matches "{Route}" in "{Route}.data.".
 * Substituting "west" produces "west.data.". A literal such as "data." has
 * no placeholder to replace.
 */
const hostPlaceholder = /\{(\w+)\}/g;

/**
 * The hostMemberPattern expression accepts a label fragment such as
 * "route-1". It rejects "route.example" because the dot adds a DNS label.
 */
const hostMemberPattern = /^[a-z\d-]+$/i;

/**
 * The hostMember schema rejects an absent or empty label before the URL is
 * used. Smithy's hostLabel trait uses the value alongside any HTTP binding
 * on the same input member.
 */
const hostMember = Schema.String.check(Schema.isPattern(hostMemberPattern));

/**
 * The dnsLabel pattern accepts a complete label such as "route-1" and
 * rejects "-route". Checking the complete label matters when two input
 * members contribute to the same label in a Smithy host prefix.
 */
const dnsLabel = /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i;

/**
 * The hostLabels schema checks the complete hostname before signing. A
 * valid fragment can form an invalid DNS label when joined to a literal.
 */
const hostLabel = Schema.String.check(Schema.isPattern(dnsLabel));
const hostLabels = Schema.Array(hostLabel);

/** The bucketName pattern accepts ordinary names such as `reports.eu` and directory names such as `reports--usw2-az1--x-s3`. An ARN needs its own routing policy. */
const bucketName = /^[a-z\d][a-z\d.-]{1,61}[a-z\d]$/;
const bucket = Schema.String.check(Schema.isPattern(bucketName));

/**
 * The directoryZone function reads the penultimate part of a directory
 * bucket name. For `reports--usw2-az1--x-s3`, the zone is `usw2-az1`.
 * The zone becomes a host label, so an absent or invalid label is rejected.
 *
 * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (s3expressAvailabilityZoneId)
 */
const directoryZone = (name: string) => {
  const parts = Str.split(name, "--");

  return Arr.get(parts, parts.length - 2).pipe(
    Option.filter(() => parts.length >= 3 && Schema.is(hostLabel)(name)),
    Option.filter(Schema.is(hostLabel)),
    Effect.fromOption(
      () =>
        new AwsRequestError({
          message: "A directory bucket name must include a valid zone",
        }),
    ),
  );
};

const namedBucketRoute = Effect.fnUntraced(function* (
  name: string,
  general: AwsRouteTable,
  directory: AwsRouteTable,
  settings: AwsClientConfiguration,
) {
  const { placement, routes } = Match.value(name).pipe(
    Match.when(Str.endsWith("--x-s3"), () => ({
      routes: directory,
      placement: "Resolved" as const,
    })),
    Match.when(
      (name) => settings.Endpoint === undefined && dnsLabel.test(name),
      () => ({ routes: general, placement: "Hostname" as const }),
    ),
    Match.orElse(() => ({ routes: general, placement: "Path" as const })),
  );
  const zone = yield* directoryZone(name).pipe(
    Effect.when(Effect.succeed(placement === "Resolved")),
  );

  return {
    routes,
    placement,
    fields: Record.fromEntries(
      Option.toArray(Option.map(zone, (zone) => Tuple.make("{zone}", zone))),
    ),
    member: encodeUri(name),
    region: settings.Region,
  };
});

const partitionFor = (region: string) =>
  Arr.findFirst(awsPartitions, ({ regions }) => Arr.contains(regions, region));

/**
 * The selectArnRoute function uses the resource components declared by the
 * generated route. The selected table determines whether Smithy accepted
 * signing in a different region for the configured request settings.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/additional-specs/rules-engine/parameters.rst (Binding parameter values)
 */
const selectArnRoute = Effect.fnUntraced(function* (
  variants: ReadonlyArray<AwsArnRoutes>,
  name: string,
  settings: AwsClientConfiguration,
) {
  const arn = yield* Schema.decodeUnknownEffect(AwsArnFromString)(name);
  const region = yield* Schema.decodeEffect(AwsRegionName)(arn.region);
  const accountId = yield* Schema.decodeEffect(AwsAccountId)(arn.account);

  const supportedPartition = partitionFor(region).pipe(
    Option.filter(({ id }) => id === arn.partition),
    Option.flatMap(({ id }) =>
      partitionFor(settings.Region).pipe(
        Option.filter((client) => client.id === id),
      ),
    ),
  );
  yield* Effect.fromOption(
    supportedPartition,
    () =>
      new AwsRequestError({
        message: "The ARN must use the configured AWS partition",
      }),
  );

  const resource = splitAwsArnResource(arn.resource);
  const { variant, fields } = yield* Arr.findFirst(
    variants,
    (variant) =>
      variant.service === arn.service &&
      variant.resource.length === resource.length &&
      Arr.zip(variant.resource, resource).every(([part, value]) =>
        Match.value(part).pipe(
          Match.when(Str.startsWith("{"), () => Schema.is(hostLabel)(value)),
          Match.orElse((literal) => literal === value),
        ),
      ),
  ).pipe(
    Option.map((variant) => ({
      variant,
      fields: pipe(
        Arr.zip(variant.resource, resource),
        Arr.filter(([part]) => Str.startsWith("{")(part)),
        Arr.prepend(Tuple.make("{account}", accountId)),
        Record.fromEntries,
      ),
    })),
    Effect.fromOption(
      () => new AwsRequestError({ message: "Unsupported AWS resource ARN" }),
    ),
  );

  const routes = Match.value({
    region,
    useArnRegion: settings.UseArnRegion,
  }).pipe(
    Match.when({ region: settings.Region }, () => variant.regional),
    Match.when({ useArnRegion: false }, () => variant.crossRegionDisabled),
    Match.orElse(() => variant.crossRegion),
  );

  return { routes, region, fields, placement: "Resolved" as const, member: "" };
});

/**
 * The AwsHttpTransport service signs the URL, headers and body that the
 * application's HTTP client sends. When AWS rejects a request, the caller
 * gets the decoded error with the metadata needed to decide whether to retry.
 */
export class AwsHttpTransport extends Context.Service<AwsHttpTransport>()(
  "@nomoss/aws/sdk/client-core/awsClient/AwsHttpTransport",
  {
    make: Effect.gen(function* () {
      const config = yield* AwsClientConfig;
      const http = yield* HttpClient.HttpClient;
      const signer = yield* AwsRequestSigner;
      const errors = yield* AwsResponseDecoder;
      const digest = yield* Digest.Digest;
      const retry = yield* AwsRetryPolicy;

      /**
       * The resolveRoute method fails before signing when no rule result covers
       * the requested operation, region, and settings. A partition entry covers
       * every known region in the partition for its listed operations.
       *
       * @see ../../../../refs/smithy/docs/source-2.0/additional-specs/rules-engine/parameters.rst (staticContextParams)
       */
      const resolveRoute = Effect.fn("AwsHttpTransport.resolveRoute")(
        function* (
          service: AwsServiceDefinition,
          operation: string,
          settings: AwsClientConfiguration,
          input: Readonly<Record<string, unknown>> = {},
        ) {
          const needsSpecialAccountAddress =
            service.service ===
              "com.amazonaws.s3control#AWSS3ControlServiceV20180820" &&
            (input.OutpostId !== undefined ||
              Arr.some([input.Name, input.Bucket, input.ResourceArn], (value) =>
                Schema.decodeUnknownOption(AwsArnFromString)(value).pipe(
                  Option.exists(
                    ({ service }) =>
                      service === "s3-outposts" || service === "s3express",
                  ),
                ),
              ));
          yield* Effect.fail(
            new AwsRequestError({
              message: `Unsupported S3 Control resource address for ${operation}`,
            }),
          ).pipe(Effect.when(Effect.succeed(needsSpecialAccountAddress)));
          const [regionalMode, customMode] = Match.value(settings).pipe(
            Match.when({ UseFIPS: true, UseDualStack: true }, () =>
              Tuple.make("fipsDualStack", "customFipsDualStack"),
            ),
            Match.when({ UseFIPS: true }, () =>
              Tuple.make("fips", "customFips"),
            ),
            Match.when({ UseDualStack: true }, () =>
              Tuple.make("dualStack", "customDualStack"),
            ),
            Match.orElse(() => Tuple.make("standard", "custom")),
          );
          const mode = Option.match(Option.fromUndefinedOr(settings.Endpoint), {
            onNone: () => regionalMode,
            onSome: () => customMode,
          });

          const selection = yield* Option.fromUndefinedOr(service.routes).pipe(
            Option.flatMap((table) =>
              Match.value(table).pipe(
                Match.when(Arr.isArray<typeof table>, (groups) =>
                  Arr.findFirst(groups, ({ operations }) =>
                    Arr.contains(operations, operation),
                  ).pipe(Option.map(({ routes }) => routes)),
                ),
                Match.orElse((table) => Option.some(table)),
              ),
            ),
            Effect.fromOption(
              () =>
                new AwsRequestError({
                  message: `Missing address rules for ${operation}`,
                }),
            ),
          );

          const selected = yield* Match.value(selection).pipe(
            Match.tag("Bucket", ({ member, general, directory, arns }) =>
              Schema.decodeUnknownEffect(Schema.String)(input[member]).pipe(
                Effect.flatMap((name) =>
                  Match.value(name).pipe(
                    Match.when(Str.startsWith("arn:"), (arn) =>
                      selectArnRoute(arns ?? [], arn, settings),
                    ),
                    Match.orElse((name) =>
                      Schema.decodeEffect(bucket)(name).pipe(
                        Effect.flatMap((name) =>
                          namedBucketRoute(name, general, directory, settings),
                        ),
                      ),
                    ),
                  ),
                ),
                Effect.map((variant) => ({
                  ...variant,
                  bucketInAddress: true,
                  accountInAddress: false,
                })),
              ),
            ),
            Match.tag("Account", ({ member, routes }) =>
              Schema.decodeUnknownEffect(AwsAccountId)(input[member]).pipe(
                Effect.map((name) => ({
                  routes,
                  member: name,
                  placement: "Resolved" as const,
                  region: settings.Region,
                  fields: {},
                  bucketInAddress: false,
                  accountInAddress: true,
                })),
              ),
            ),
            Match.orElse((routes) =>
              Effect.succeed({
                routes,
                member: "",
                placement: "Resolved" as const,
                region: settings.Region,
                fields: {},
                bucketInAddress: false,
                accountInAddress: false,
              }),
            ),
          );

          const route = yield* Option.all({
            routes: Option.fromUndefinedOr(selected.routes[mode]),
            partition: partitionFor(selected.region),
          }).pipe(
            Option.flatMap(({ routes, partition }) =>
              Arr.findFirst(routes, ({ locations }) =>
                Arr.contains(locations, selected.region),
              ).pipe(
                Option.orElse(() =>
                  Arr.findFirst(routes, ({ locations }) =>
                    Arr.contains(locations, partition.id),
                  ),
                ),
              ),
            ),
            Effect.fromOption(
              () =>
                new AwsRequestError({
                  message: `No compiled ${mode} address for ${service.service} in ${selected.region}`,
                }),
            ),
          );

          const fields: Readonly<Record<string, string>> = {
            ...selected.fields,
            "{region}": selected.region,
            "{member}": selected.member,
            "{url}": settings.Endpoint ?? "",
          };
          const bind = (text: string) =>
            text.replace(hostPlaceholder, (token) => fields[token] ?? token);
          const url = bind(route.url);
          const placement = Match.value(route.accountPrefix).pipe(
            Match.when(true, (): BucketPlacement => "Hostname"),
            Match.orElse(() => selected.placement),
          );
          return {
            ...route,
            url,
            hostPrefix: Option.fromUndefinedOr(route.hostPrefix).pipe(
              Option.map(bind),
              Option.getOrUndefined,
            ),
            signingRegion: route.signingRegion ?? selected.region,
            member: selected.member,
            placement,
            headers: Record.map(route.headers ?? {}, (values) =>
              Arr.map(values, bind),
            ),
            bucketInAddress: selected.bucketInAddress,
            accountInAddress: selected.accountInAddress,
          };
        },
      );

      /**
       * The includeChecksum method requires the complete body in memory to
       * calculate a missing checksum. It adds the checksum before signing
       * because the signature covers the checksum header.
       *
       * @see ../../../../refs/smithy/docs/source-2.0/aws/aws-core.rst (HTTP request checksums)
       */
      const includeChecksum = Effect.fn("AwsHttpTransport.includeChecksum")(
        function* (
          request: HttpClientRequest.HttpClientRequest,
          operation: AwsOperation,
          { algorithmHeader }: NonNullable<AwsOperation["requestChecksum"]>,
        ) {
          const selection = Option.fromUndefinedOr(algorithmHeader);
          const algorithm = Option.match(selection, {
            onNone: () => "MD5",
            onSome: (name) => request.headers[Str.toLowerCase(name)] ?? "CRC32",
          });

          const header = Option.match(selection, {
            onNone: () => "content-md5",
            onSome: () => `x-amz-checksum-${Str.toLowerCase(algorithm)}`,
          });

          const selected = Option.match(selection, {
            onNone: () => request,
            onSome: (name) =>
              HttpClientRequest.setHeader(request, name, algorithm),
          });

          // A caller can supply the checksum header for a streamed upload.
          // Effect.suspend defers the body check so Effect.when can skip it
          // when that header is present.
          // See ../../../../refs/effect/packages/effect/src/Effect.ts (suspend and when).
          return yield* Effect.suspend(() =>
            Match.value(request.body).pipe(
              Match.tag("Uint8Array", ({ body }) => Effect.succeed(body)),
              Match.tag("Empty", () => Effect.succeed(new Uint8Array())),
              Match.orElse(() =>
                Effect.fail(
                  new AwsRequestError({
                    message: `${operation.name} requires a checksum for an in-memory body`,
                  }),
                ),
              ),
            ),
          ).pipe(
            Effect.flatMap((body) =>
              Match.value(algorithm).pipe(
                Match.when("CRC32", () =>
                  Effect.sync(() => {
                    const bytes = new Uint8Array(4);
                    new DataView(bytes.buffer).setUint32(0, crc32(body));

                    return bytes;
                  }),
                ),
                Match.when("SHA1", () => digest.digest(Digest.sha1, body)),
                Match.when("SHA256", () => digest.digest(Digest.sha256, body)),
                Match.when("MD5", () => digest.digest(Digest.md5, body)),
                Match.orElse(() =>
                  Effect.fail(
                    new AwsRequestError({
                      message: `${operation.name} uses an unsupported checksum algorithm: ${algorithm}`,
                    }),
                  ),
                ),
              ),
            ),
            Effect.when(Effect.succeed(!Headers.has(request.headers, header))),

            Effect.map(
              Option.match({
                onNone: () => selected,
                onSome: (bytes) =>
                  HttpClientRequest.setHeader(
                    selected,
                    header,
                    Base64.encode(bytes),
                  ),
              }),
            ),
          );
        },
      );

      /**
       * The resolveHostname method accepts a Smithy host prefix and an
       * existing hostname. An empty label or an invalid hostname fails
       * before signing. Smithy's hostPrefix client rules require the expanded
       * prefix to join the existing host without adding a separator.
       */
      const resolveHostname = Effect.fn("AwsHttpTransport.resolveHostname")(
        function* (
          operationName: string,
          template: string,
          input: Readonly<Record<string, unknown>>,
          hostname: string,
        ) {
          const labels = yield* Effect.forEach(
            Str.matchAll(hostPlaceholder)(template),
            ([token, name]) =>
              Schema.decodeUnknownEffect(hostMember)(input[name]).pipe(
                Effect.mapError(
                  () =>
                    new AwsRequestError({
                      message: `Invalid or missing AWS host label ${name}`,
                    }),
                ),
                Effect.map((value) => Tuple.make(token, value)),
              ),
          ).pipe(Effect.map(Record.fromEntries));

          const resolved =
            template.replace(hostPlaceholder, (token) => labels[token]) +
            hostname;

          return yield* Effect.succeed(resolved).pipe(
            Effect.filterOrFail(
              (host) => Schema.is(hostLabels)(Str.split(host, ".")),
              () =>
                new AwsRequestError({
                  message: `Invalid host prefix for ${operationName}`,
                }),
            ),
          );
        },
      );

      /**
       * The resolveAddress method returns the URL and signing settings for
       * a request. A custom URL requires a route that permits overrides.
       * When the route specifies a signing region, the signer uses that
       * region even when the request uses a different regional address.
       */
      const resolveAddress = Effect.fn("AwsHttpTransport.resolveAddress")(
        function* (
          service: AwsServiceDefinition,
          settings: AwsClientConfiguration,
          operation: AwsOperation,
          input: Readonly<Record<string, unknown>>,
        ) {
          const route = yield* resolveRoute(
            service,
            operation.name,
            settings,
            input,
          );
          const base = yield* Schema.decodeEffect(Schema.URLFromString)(
            route.url,
          );
          const url = Match.value(route.placement).pipe(
            Match.when("Hostname", () =>
              Url.setHostname(base, `${route.member}.${base.hostname}`),
            ),
            Match.when("Path", () => {
              const path = Match.value(Str.endsWith("/")(base.pathname)).pipe(
                Match.when(true, () => base.pathname),
                Match.orElse(() => `${base.pathname}/`),
              );
              return Url.setPathname(base, `${path}${route.member}`);
            }),
            Match.orElse(() => base),
          );

          const operationPrefix = Option.fromUndefinedOr(
            operation.hostPrefix,
          ).pipe(
            Option.filter(
              (prefix) =>
                !(route.accountInAddress && prefix === "{AccountId}."),
            ),
          );
          const prefix = Option.all([
            operationPrefix,
            Option.fromUndefinedOr(route.hostPrefix),
          ]).pipe(
            Option.map(([operation, route]) => operation + route),
            Option.orElse(() => operationPrefix),
            Option.orElse(() => Option.fromUndefinedOr(route.hostPrefix)),
          );
          const hostname = yield* Option.match(prefix, {
            onSome: (prefix) =>
              resolveHostname(operation.name, prefix, input, url.hostname),
            onNone: () => Effect.succeed(url.hostname),
          });

          const resolved = Url.setHostname(url, hostname);
          const address: AwsAddress = {
            url: resolved.href,
            headers: route.headers,
            signingName: route.signingName,
            signingRegion: route.signingRegion,
            disableDoubleEncoding: route.disableDoubleEncoding ?? false,
            disableNormalizePath: route.disableNormalizePath,
            bucketInAddress: route.bucketInAddress,
            s3Express: Option.fromUndefinedOr(route.authScheme).pipe(
              Option.map(() => ({
                bucket: route.member,
                origin: resolved.origin,
              })),
            ),
          };

          return address;
        },
      );

      const prepareUnsignedRequest = Effect.fn(
        "AwsHttpTransport.prepareUnsignedRequest",
      )(
        (
          operation: AwsOperation,
          address: AwsAddress,
          relative: HttpClientRequest.HttpClientRequest,
        ) => {
          const target = Match.value(
            address.bucketInAddress &&
              Str.startsWith("/:Bucket")(operation.path),
          ).pipe(
            Match.when(true, () => {
              const path = Arr.join(
                Arr.drop(Str.split(relative.url, "/"), 2),
                "/",
              );
              return Match.value(path).pipe(
                Match.when("", () =>
                  HttpClientRequest.setUrl(relative, address.url),
                ),
                Match.orElse(() =>
                  relative.pipe(
                    HttpClientRequest.setUrl(`/${path}`),
                    HttpClientRequest.prependUrl(address.url),
                  ),
                ),
              );
            }),
            Match.orElse(() =>
              HttpClientRequest.prependUrl(relative, address.url),
            ),
          );

          const prepared = target.pipe(
            HttpClientRequest.setUrlParams(operation.restXml?.query ?? {}),
            HttpClientRequest.setHeaders(operation.headers ?? {}),
            HttpClientRequest.setHeaders(address.headers ?? {}),
          );

          return Option.fromUndefinedOr(operation.requestChecksum).pipe(
            Option.filter(
              ({ algorithmHeader, whenSpecified }) =>
                !whenSpecified ||
                (algorithmHeader !== undefined &&
                  Headers.has(prepared.headers, algorithmHeader)),
            ),
            Option.match({
              onNone: () => Effect.succeed(prepared),
              onSome: (checksum) =>
                includeChecksum(prepared, operation, checksum),
            }),
          );
        },
      );

      const s3ExpressSigning = Effect.fnUntraced(function* (
        target: Option.Option.Value<AwsAddress["s3Express"]>,
        source: AwsCredentials,
      ) {
        const provider = yield* S3ExpressSessions;
        const session = yield* Effect.fromOption(
          provider,
          () =>
            new AwsRequestError({
              message:
                "The S3 client needs its generated CreateSession operation to sign this request",
            }),
        );
        const credentials = yield* session.resolve(target, source);

        return { credentials, authScheme: "sigv4-s3express" as const };
      });

      const signAttempt = Effect.fn("AwsHttpTransport.signAttempt")(
        (
          service: AwsServiceDefinition,
          operation: AwsOperation,
          address: AwsAddress,
          request: HttpClientRequest.HttpClientRequest,
        ) =>
          Match.value(operation.unsigned).pipe(
            Match.when(true, () => Effect.succeed(request)),
            Match.orElse(() =>
              Effect.gen(function* () {
                const credentials = yield* AwsSigningCredentials.pipe(
                  Effect.flatMap(
                    Option.match({
                      onNone: config.resolveCredentials,
                      onSome: Effect.succeed,
                    }),
                  ),
                );
                const signing = yield* Option.match(address.s3Express, {
                  onNone: () => Effect.succeed({ credentials }),
                  onSome: (target) => s3ExpressSigning(target, credentials),
                });

                return yield* signer.signRequest(request, {
                  ...signing,
                  region: address.signingRegion,
                  disableDoubleEncoding: address.disableDoubleEncoding,
                  disableNormalizePath:
                    address.disableNormalizePath ??
                    address.disableDoubleEncoding,
                  signingName: address.signingName ?? service.signingName,
                });
              }),
            ),
          ),
      );

      /**
       * Use the prepareRequest method to sign one encoded request. The
       * signature covers fixed query values from the Smithy HTTP binding.
       * An operation marked unsigned can be prepared without credentials.
       *
       * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (URI pattern)
       */
      const prepareRequest = Effect.fn("AwsHttpTransport.prepareRequest")(
        (
          service: AwsServiceDefinition,
          operation: AwsOperation,
          address: AwsAddress,
          relative: HttpClientRequest.HttpClientRequest,
        ) =>
          prepareUnsignedRequest(operation, address, relative).pipe(
            Effect.flatMap((request) =>
              signAttempt(service, operation, address, request),
            ),
          ),
      );

      /**
       * The HTTP client returned by forOperation reuses the encoded body and
       * checksum across attempts. It resolves credentials again before each
       * send. A streaming body gets one attempt because a failed send may
       * consume the stream.
       *
       * @see ../../../../refs/effect/packages/effect/src/http/HttpClient.ts (makeWith separates request preparation from the response effect)
       */
      const forOperation = Effect.fn("AwsHttpTransport.forOperation")(
        function* (
          service: AwsServiceDefinition,
          operation: AwsOperation,
          input: Readonly<Record<string, unknown>>,
        ) {
          const settings = yield* config.resolveConfiguration();
          const address = yield* resolveAddress(
            service,
            settings,
            operation,
            input,
          );

          const prepare = (request: HttpClientRequest.HttpClientRequest) =>
            Option.match(Option.fromUndefinedOr(operation.greedyLabelIndex), {
              onNone: () => Effect.succeed(request),
              onSome: (index) => encodeGreedyLabel(request, index),
            }).pipe(
              Effect.flatMap(http.preprocess),
              Effect.flatMap((relative) =>
                prepareUnsignedRequest(operation, address, relative),
              ),
            );

          const client = HttpClient.makeWith(
            (prepared) =>
              prepared.pipe(
                Effect.flatMap((request) => {
                  const attemptLimit = Match.value(request.body).pipe(
                    Match.tag("Stream", () => 1),
                    Match.orElse(() => settings.maxAttempts),
                  );

                  return signAttempt(service, operation, address, request).pipe(
                    Effect.flatMap((signed) =>
                      http.postprocess(Effect.succeed(signed)),
                    ),
                    Effect.filterOrElse(
                      (response) => response.status < 300,
                      (response) =>
                        errors
                          .decodeError(service, operation, response)
                          .pipe(Effect.flatMap(Effect.fail)),
                    ),
                    Effect.retry(retry.schedule(attemptLimit)),
                  );
                }),
              ),
            prepare,
          );

          return { client, maxAttempts: settings.maxAttempts };
        },
      );

      return {
        resolveRoute,
        resolveHostname,
        resolveAddress,
        prepareRequest,
        forOperation,
      };
    }),
  },
) {
  /**
   * The layer supplies the transport's signer and error decoder. The
   * caller provides the HTTP client and AWS configuration through Effect
   * Layer.provide, so credential and service requests can share that setup.
   */
  static readonly layer = Layer.effect(
    AwsHttpTransport,
    AwsHttpTransport.make,
  ).pipe(
    Layer.provide([
      awsResponseDecoderLayer,
      awsRequestSignerLayer,
      Digest.layerWebCrypto,
      Layer.effect(AwsRetryPolicy, AwsRetryPolicy.make),
    ]),
  );
}

/**
 * The AwsClient service keeps the request token stable across attempts of a
 * generated operation. A caller can request one result or read successive
 * pages using the same HTTP transport and retry policy.
 */
export class AwsClient extends Context.Service<AwsClient>()(
  "@nomoss/aws/sdk/client-core/awsClient",
  {
    make: Effect.gen(function* () {
      const transport = yield* AwsHttpTransport;
      const eventStream = yield* AwsEventStream;
      const queryCodec = yield* AwsQueryCodec;
      const random = yield* SecureRandom.SecureRandom;

      /**
       * The prepareInput method supplies a UUID for a missing Smithy
       * idempotencyToken member. It keeps a token supplied by the caller.
       * The prepared input is reusable across attempts of the same call.
       */
      const prepareInput = Effect.fn("AwsClient.prepareInput")(function* (
        operation: Pick<AwsOperation, "idempotencyTokens">,
        input: unknown,
      ) {
        const fields = yield* Schema.decodeUnknownEffect(RequestInput)(input);

        return yield* Effect.forEach(
          Arr.filter(
            operation.idempotencyTokens ?? [],
            (key) => !Record.has(fields, key),
          ),
          (key) =>
            random.uuidV4().pipe(Effect.map((value) => Tuple.make(key, value))),
        ).pipe(
          Effect.map(Record.fromEntries),
          Effect.map(Struct.assign(fields)),
        );
      });

      /**
       * The encodeRequest method preserves a buffered upload for the
       * byte codec. When the caller passes a stream to the modeled
       * payload member, the HTTP client receives that stream directly.
       *
       * @see Effect HttpApiEndpoint (PayloadMap) and HttpApiSchema (StreamUint8Array).
       */
      const encodeRequest = Effect.fn("AwsClient.encodeRequest")(
        (
          { streamPayload }: AwsHttpRequestFields,
          payload: typeof RequestInput.Type,
        ) =>
          Option.fromUndefinedOr(streamPayload).pipe(
            Option.flatMap(({ member, schema, input }) =>
              Option.liftPredicate(payload[member], Stream.isStream).pipe(
                Option.map((body) =>
                  Schema.decodeEffect(input)(payload).pipe(
                    Effect.map(() => ({ body, schema })),
                  ),
                ),
              ),
            ),
            Effect.transposeOption,
            Effect.map((stream) => ({
              request: {
                params: payload,
                headers: payload,
                query: payload,
                payload: Option.map(stream, ({ body }) => body).pipe(
                  Option.getOrElse(() => payload),
                ),
              },
              streamPayload: Option.map(stream, ({ schema }) => schema),
            })),
          ),
      );

      /**
       * A response opened by executeCall stays available until the caller's
       * scope closes. A download can retry while opening its response. Once
       * the caller starts reading, a read failure ends that response because
       * a new request could deliver bytes the caller has already read.
       *
       * @see ../../../../refs/effect/packages/effect/src/http/HttpClient.ts (withScope)
       * @see ../../../../refs/effect/packages/effect/src/http-api/HttpApiClient.ts (response modes)
       */
      const executeCall = Effect.fnUntraced(function* <
        Output extends Schema.Top,
        const Mode extends
          | "decoded-only"
          | "decoded-and-response"
          | "response-only",
      >(
        service: AwsServiceDefinition,
        operation: AwsOperation & { readonly output: Output },
        input: unknown,
        responseMode: Mode,
      ) {
        yield* Effect.when(
          Effect.fail(
            new AwsRequestError({
              message: `${operation.name} uses AWS Query, which the shared client cannot execute`,
            }),
          ),
          Effect.succeed(
            service.protocol === "awsQuery" &&
              operation.requestFields?.payload === undefined,
          ),
        );

        const requestFields = yield* Effect.fromOption(
          Option.fromUndefinedOr(operation.requestFields),
          () =>
            new AwsRequestError({
              message: `${operation.name} needs generated AWS request codecs`,
            }),
        );
        const payload = yield* prepareInput(operation, input);
        const { client } = yield* transport.forOperation(
          service,
          operation,
          payload,
        );
        const { request, streamPayload } = yield* encodeRequest(
          requestFields,
          payload,
        );

        const api = HttpApi.make("aws").add(
          HttpApiGroup.make("service").add(
            awsHttpEndpoint<"call", Output>(
              "call",
              operation,
              requestFields,
              Option.getOrUndefined(streamPayload),
            ),
          ),
        );
        const call = yield* HttpApiClient.endpoint(api, {
          group: "service",
          endpoint: "call",
          httpClient: HttpClient.withScope(client),
        });

        return yield* call<Mode>(Struct.assign(request, { responseMode })).pipe(
          Effect.provideService(
            AwsHttpVersion,
            Option.fromUndefinedOr(operation.httpVersion),
          ),
        );
      });

      /**
       * The decodeBodylessResponse method accepts a raw response from
       * HttpApiClient's `response-only` mode. It rejects an undeclared
       * success status and lets the output schema decode any modeled
       * headers from an accepted response without reading its body.
       */
      const decodeBodylessResponse = Effect.fn(
        "AwsClient.decodeBodylessResponse",
      )(
        <O>(
          response: HttpClientResponse.HttpClientResponse,
          output: Schema.Decoder<O>,
          status: number | readonly number[],
          body: "empty" | "headers",
        ) =>
          HttpClientResponse.filterStatus(response, (code) =>
            Arr.contains(Arr.ensure(status), code),
          ).pipe(
            Effect.map(({ headers }) =>
              Match.value(body).pipe(
                Match.when("headers", () => ({ body: undefined, headers })),
                Match.when("empty", () => undefined),
                Match.exhaustive,
              ),
            ),
            Effect.flatMap(Schema.decodeUnknownEffect(output)),
          ),
      );

      /**
       * The execute method releases the HTTP response before it returns a
       * decoded result. For an operation such as HeadObject, the result can
       * come entirely from the headers. A modeled response code comes
       * from the HTTP status, alongside any decoded body and header values.
       *
       * @see ../../../../refs/effect/packages/effect/src/http-api/HttpApiClient.ts (response-only and decoded-and-response)
       * @see ../../../../refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpResponseCode)
       */
      const execute = <I, O>(
        service: AwsServiceDefinition,
        operation: Operation<I, O>,
        input: unknown,
      ) => {
        const bodyless = Match.value(operation.restXml).pipe(
          Match.when({ successBody: Match.is("empty", "headers") }, (rest) =>
            Option.some(rest),
          ),
          Match.orElse(() => Option.none()),
        );
        const readBodyless = ({
          status,
          successBody,
        }: Option.Option.Value<typeof bodyless>) =>
          executeCall<Schema.Decoder<O>, "response-only">(
            service,
            operation,
            input,
            "response-only",
          ).pipe(
            Effect.flatMap((response) =>
              decodeBodylessResponse(
                response,
                operation.output,
                status,
                successBody,
              ),
            ),
          );

        const readResponseCode = (member: string) =>
          executeCall<Schema.Decoder<O>, "decoded-and-response">(
            service,
            operation,
            input,
            "decoded-and-response",
          ).pipe(
            Effect.flatMap(([output, { status }]) =>
              Schema.decodeUnknownEffect(Schema.toType(operation.output))({
                ...output,
                [member]: status,
              }),
            ),
          );

        return bodyless.pipe(
          Option.map(readBodyless),
          Option.orElse(() =>
            Option.fromUndefinedOr(operation.rest?.responseCode).pipe(
              Option.map(readResponseCode),
            ),
          ),
          Option.getOrElse(() =>
            executeCall<Schema.Decoder<O>, "decoded-only">(
              service,
              operation,
              input,
              "decoded-only",
            ),
          ),
          Effect.scoped,
          Effect.withSpan(operation.name),
        );
      };

      /**
       * The bindOperation method lets a generated client bind an operation
       * before a caller has input. When the caller runs the Effect returned
       * by the bound method, its trace uses the Smithy operation name.
       */
      const bindOperation =
        (service: AwsServiceDefinition, sessions?: S3ExpressSessionProvider) =>
        <I, O>(operation: Operation<I, O>) =>
        (input: I) =>
          execute(service, operation, input).pipe(
            Effect.provideService(
              S3ExpressSessions,
              Option.fromUndefinedOr(sessions),
            ),
          );

      /**
       * The bindStreamingOperation method supports callers that decide
       * whether to download an object from its headers. Keep the call and
       * any reads in the same scope. Leaving that scope releases the
       * response even when the caller skips the body.
       */
      const bindStreamingOperation =
        (service: AwsServiceDefinition, sessions?: S3ExpressSessionProvider) =>
        <I, Output extends AwsStreamingOutput>(
          operation: StreamingOperation<I, Output>,
        ) =>
        (input: I) =>
          executeCall<Output, "decoded-only">(
            service,
            operation,
            input,
            "decoded-only",
          ).pipe(
            Effect.withSpan(operation.name),
            Effect.provideService(
              S3ExpressSessions,
              Option.fromUndefinedOr(sessions),
            ),
          );

      /**
       * A method bound by bindEventStreamOperation opens the response when
       * the caller starts reading. If the caller stops after one event, the
       * stream closes the response. An event name absent from the model
       * arrives as `$unknown`, with its original name and bytes.
       *
       * @see Smithy IDL, Streaming (Client behavior).
       * @see Effect Stream.unwrap, Schema.toTaggedUnion, and HttpApiClient (decoded-and-response).
       */
      const bindEventStreamOperation =
        (service: AwsServiceDefinition, sessions?: S3ExpressSessionProvider) =>
        <I, Output extends AwsStreamingOutput, Event>(
          operation: StreamingOperation<I, Output>,
          events: Schema.Decoder<Event> & {
            readonly cases: Readonly<Record<string, Schema.Decoder<unknown>>>;
          },
        ) =>
        (input: I) =>
          executeCall<Output, "decoded-and-response">(
            service,
            operation,
            input,
            "decoded-and-response",
          ).pipe(
            Effect.withSpan(operation.name),
            Effect.provideService(
              S3ExpressSessions,
              Option.fromUndefinedOr(sessions),
            ),
            Effect.map(([, response]) =>
              eventStream.read(service, operation.name, response).pipe(
                Stream.mapEffect((message) =>
                  Match.value(Record.has(events.cases, message.eventType)).pipe(
                    Match.when(true, () =>
                      Schema.decodeEffect(events)(message),
                    ),
                    Match.orElse(() =>
                      Effect.succeed({
                        eventType: "$unknown" as const,
                        name: message.eventType,
                        payload: message.payload,
                      }),
                    ),
                  ),
                ),
              ),
            ),
            Stream.unwrap,
          );

      /**
       * The selectContinuationToken method prepares a reader for a Smithy
       * `outputToken` path such as `EngineDefaults.Marker`. Effect's
       * `Optic.at` handles an absent member along that path. A missing or
       * empty token means the current page is the last one.
       */
      const selectContinuationToken = (path: string) => {
        const token = Arr.reduce<string, Optic.Optional<unknown, unknown>>(
          Str.split(path, "."),
          Optic.id<unknown>(),
          (focus, member) => focus.refine(Schema.is(RequestInput)).at(member),
        ).refine(Schema.is(AwsContinuationToken));

        return (page: unknown) =>
          Result.getSuccess(Optic.getResult(page, token));
      };

      /**
       * The paginateOperation method keeps the original request filters for
       * every page. Smithy's `paginated` trait allows the caller's starting
       * token on the first request and uses the last reply's token thereafter.
       * Effect's `Stream.paginate` stops when there is no token or the caller
       * stops reading.
       */
      const paginateOperation = Effect.fnUntraced(function* <I, O>(
        service: AwsServiceDefinition,
        operation: Operation<I, O>,
        input: I,
      ) {
        const { inputToken, outputToken } = yield* Schema.decodeUnknownEffect(
          AwsPagination,
        )(operation.pagination);
        const firstRequest =
          yield* Schema.decodeUnknownEffect(RequestInput)(input);

        const readToken = selectContinuationToken(outputToken);
        const nextRequest = (page: O) =>
          Option.map(readToken(page), (token) =>
            Record.set(firstRequest, inputToken, token),
          );
        const fetchPage = (request: typeof RequestInput.Type) =>
          execute(service, operation, request).pipe(
            Effect.map((page) => Tuple.make([page], nextRequest(page))),
          );

        return Stream.paginate(firstRequest, fetchPage);
      }, Stream.unwrap);

      /**
       * The bindOperationPages method lets a generated client expose a
       * stream with the operation's input and output types. Running the
       * stream fails before the first request if its pagination metadata
       * does not identify both token fields.
       */
      const bindOperationPages =
        (service: AwsServiceDefinition, sessions?: S3ExpressSessionProvider) =>
        <I, O>(operation: Operation<I, O>) =>
        (input: I) =>
          paginateOperation(service, operation, input).pipe(
            Stream.provideService(
              S3ExpressSessions,
              Option.fromUndefinedOr(sessions),
            ),
          );

      return {
        queryCodec,
        makeS3ExpressSessions,
        bindOperation,
        bindStreamingOperation,
        bindEventStreamOperation,
        bindOperationPages,
      };
    }),
  },
) {}

/**
 * The awsClientLayer composition requires the application's AwsClientConfig
 * and HttpClient. Effect Layer.provide supplies the signer, retry policy and
 * secure random source so generated operations share those services.
 */
export const awsClientLayer = Layer.effect(AwsClient, AwsClient.make).pipe(
  Layer.provide([
    AwsHttpTransport.layer,
    AwsEventStream.layer,
    AwsQueryCodec.layer,
    SecureRandom.layerWebCrypto,
  ]),
);
