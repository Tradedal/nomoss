import * as Arr from "effect/Array";
import * as Effect from "effect/Effect";
import type * as Headers from "effect/http/Headers";
import * as Url from "effect/http/Url";
import * as Match from "effect/Match";
import * as Option from "effect/Option";
import * as Record from "effect/Record";
import * as Schema from "effect/Schema";
import * as Str from "effect/String";
import * as Tuple from "effect/Tuple";
import type { AwsClientConfiguration } from "./awsClientConfig.js";
import {
  AwsRequestError,
  type AwsHttpOperation,
  type AwsServiceDefinition,
} from "./awsClientModel.js";
import { awsPartitions } from "./generated/partitions.js";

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
export type AwsAddress = {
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
export const dnsLabel = /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i;

/**
 * The hostLabels schema checks the complete hostname before signing. A
 * valid fragment can form an invalid DNS label when joined to a literal.
 */
export const hostLabel = Schema.String.check(Schema.isPattern(dnsLabel));
const hostLabels = Schema.Array(hostLabel);

export const partitionFor = (region: string) =>
  Arr.findFirst(awsPartitions, ({ regions }) => Arr.contains(regions, region));

/**
 * The resolveRoute method fails before signing when no rule result covers
 * the requested operation, region, and settings. A partition entry covers
 * every known region in the partition for its listed operations.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/additional-specs/rules-engine/parameters.rst (staticContextParams)
 */
const resolveRoute = Effect.fn("AwsHttpTransport.resolveRoute")(function* (
  service: AwsServiceDefinition,
  operation: string,
  settings: AwsClientConfiguration,
  input: Readonly<Record<string, unknown>> = {},
) {
  yield* Effect.promise(() => import("./awsS3Address.js")).pipe(
    Effect.flatMap(({ validateS3ControlAddress }) =>
      validateS3ControlAddress(operation, input),
    ),
    Effect.when(
      Effect.succeed(
        service.service ===
          "com.amazonaws.s3control#AWSS3ControlServiceV20180820",
      ),
    ),
  );

  const [regionalMode, customMode] = Match.value(settings).pipe(
    Match.when({ UseFIPS: true, UseDualStack: true }, () =>
      Tuple.make("fipsDualStack", "customFipsDualStack"),
    ),
    Match.when({ UseFIPS: true }, () => Tuple.make("fips", "customFips")),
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
    Match.tag("Bucket", (selection) =>
      Effect.promise(() => import("./awsS3Address.js")).pipe(
        Effect.flatMap(({ selectBucketAddress }) =>
          selectBucketAddress(selection, input, settings),
        ),
      ),
    ),
    Match.tag("Account", (selection) =>
      Effect.promise(() => import("./awsS3Address.js")).pipe(
        Effect.flatMap(({ selectAccountAddress }) =>
          selectAccountAddress(selection, input, settings),
        ),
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
    headers: Record.map(route.headers ?? {}, (values) => Arr.map(values, bind)),
    bucketInAddress: selected.bucketInAddress,
    accountInAddress: selected.accountInAddress,
  };
});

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
      template.replace(hostPlaceholder, (token) => labels[token]) + hostname;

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
export const resolveAwsAddress = Effect.fn("AwsHttpTransport.resolveAddress")(
  function* (
    service: AwsServiceDefinition,
    settings: AwsClientConfiguration,
    operation: Pick<AwsHttpOperation, "name" | "hostPrefix">,
    input: Readonly<Record<string, unknown>>,
  ) {
    const route = yield* resolveRoute(service, operation.name, settings, input);
    const base = yield* Schema.decodeEffect(Schema.URLFromString)(route.url);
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

    const operationPrefix = Option.fromUndefinedOr(operation.hostPrefix).pipe(
      Option.filter(
        (prefix) => !(route.accountInAddress && prefix === "{AccountId}."),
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
