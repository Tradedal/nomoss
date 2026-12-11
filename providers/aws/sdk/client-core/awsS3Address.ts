import * as Arr from "effect/Array";
import * as Effect from "effect/Effect";
import { pipe } from "effect/Function";
import * as Match from "effect/Match";
import * as Option from "effect/Option";
import * as Record from "effect/Record";
import * as Schema from "effect/Schema";
import * as Str from "effect/String";
import * as Tuple from "effect/Tuple";
import {
  AwsAccountId,
  AwsArnFromString,
  AwsRegionName,
  splitAwsArnResource,
} from "./awsArn.js";
import type { AwsClientConfiguration } from "./awsClientConfig.js";
import {
  type AwsAddressRoutes,
  type AwsArnRoutes,
  AwsRequestError,
  type AwsRouteTable,
} from "./awsClientModel.js";
import { dnsLabel, hostLabel, partitionFor } from "./awsRequestAddress.js";
import { encodeUri } from "./awsUriEncoding.js";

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

export const selectBucketAddress = (
  {
    member,
    general,
    directory,
    arns,
  }: Extract<AwsAddressRoutes, { readonly _tag: "Bucket" }>,
  input: Readonly<Record<string, unknown>>,
  settings: AwsClientConfiguration,
) =>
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
  );

export const selectAccountAddress = (
  { member, routes }: Extract<AwsAddressRoutes, { readonly _tag: "Account" }>,
  input: Readonly<Record<string, unknown>>,
  settings: AwsClientConfiguration,
) =>
  Schema.decodeUnknownEffect(AwsAccountId)(input[member]).pipe(
    Effect.map((account) => ({
      routes,
      member: account,
      placement: "Resolved" as const,
      region: settings.Region,
      fields: {},
      bucketInAddress: false,
      accountInAddress: true,
    })),
  );

export const validateS3ControlAddress = (
  operation: string,
  input: Readonly<Record<string, unknown>>,
) => {
  const requiresSpecialAddress =
    input.OutpostId !== undefined ||
    Arr.some([input.Name, input.Bucket, input.ResourceArn], (value) =>
      Schema.decodeUnknownOption(AwsArnFromString)(value).pipe(
        Option.exists(
          ({ service }) => service === "s3-outposts" || service === "s3express",
        ),
      ),
    );

  return Effect.failSync(
    () =>
      new AwsRequestError({
        message: `Unsupported S3 Control resource address for ${operation}`,
      }),
  ).pipe(Effect.when(Effect.succeed(requiresSpecialAddress)), Effect.asVoid);
};
