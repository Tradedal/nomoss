import type { makeRoute53Client } from "@nomoss/aws-sdk/route-53";
import { Array as Arr, Effect, Option, Schema } from "effect";
import { absoluteDnsName, bareRoute53Id, hostedZoneId } from "./changes.js";
import { InvalidRecordSetConfiguration } from "./recordSetConfiguration.js";

const bareZone = bareRoute53Id("/hostedzone/");

/**
 * A DNS name can identify several zones in one account. Route 53 lists
 * matching names together, so a second match or a continuation at the
 * same name makes the choice ambiguous. A private zone cannot publish
 * records for public certificate validation.
 *
 * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (ListHostedZonesByName)
 */
export const publicHostedZoneId = Effect.fn("Route53.publicHostedZoneId")(
  function* (
    route53: Effect.Success<typeof makeRoute53Client>,
    requestedName: string | undefined,
  ) {
    const domain = yield* Schema.decodeUnknownEffect(Schema.NonEmptyString)(
      requestedName,
    );
    const name = absoluteDnsName(domain);

    const { HostedZones, NextDNSName } = yield* route53.listHostedZonesByName({
      DNSName: name,
      MaxItems: 2,
    });
    const exact = Arr.filter(
      HostedZones,
      ({ Name }) => absoluteDnsName(Name) === name,
    );
    const matched = Arr.head(exact).pipe(
      Option.filter(
        ({ Config }) =>
          exact.length === 1 &&
          Config?.PrivateZone !== true &&
          (NextDNSName === undefined || absoluteDnsName(NextDNSName) !== name),
      ),
    );

    const found = yield* Effect.fromOption(
      matched,
      () =>
        new InvalidRecordSetConfiguration({
          message: `Route 53 must return exactly one zone named ${name} and that zone must be public.`,
        }),
    );

    return yield* Schema.decodeEffect(hostedZoneId)(bareZone(found.Id));
  },
);
