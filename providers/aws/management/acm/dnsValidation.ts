import type { ResourceRecord } from "@nomoss/aws/acm/schemas";
import { AwsServiceError } from "@nomoss/aws/model";
import { makeRoute53Client } from "@nomoss/aws/route-53";
import type { ResourceRecordSet } from "@nomoss/aws/route-53/schemas";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Schema,
  String as Str,
} from "effect";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import {
  absoluteDnsName,
  bareRoute53Id,
  changeId,
  hostedZoneId,
  Route53Changes,
} from "../route53/changes.js";
import { recordSetsMatch } from "../route53/recordSetConfiguration.js";

class CertificateDnsValidationConflict extends Data.TaggedError(
  "CertificateDnsValidationConflict",
)<{
  readonly message: string;
}> {}

/**
 * ACM can reuse a DNS validation CNAME for other certificates and for
 * renewal. Publish the challenge when it is absent and retain it when the
 * certificate is removed. An existing record with different data belongs to
 * its current owner and must stay in place.
 *
 * @see ../../../../refs/aws-api-models/models/acm/service/2015-12-08/acm-2015-12-08.json (DomainValidation.ResourceRecord and RenewalSummary)
 * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (ChangeResourceRecordSets)
 */
export class AcmDnsValidation extends Context.Service<AcmDnsValidation>()(
  "@nomoss/aws/management/acm/dnsValidation/AcmDnsValidation",
  {
    make: Effect.gen(function* () {
      const route53 = yield* makeRoute53Client;
      const { waitForSync } = yield* Route53Changes;
      const stabilization = yield* ResourceStabilization;
      const decodeZone = Schema.decodeEffect(hostedZoneId);
      const bareZone = bareRoute53Id("/hostedzone/");

      const publish = Effect.fn("AcmDnsValidation.publish")(function* (
        zoneId: string,
        challenge: ResourceRecord,
      ) {
        const HostedZoneId = yield* decodeZone(bareZone(zoneId));
        const { HostedZone } = yield* route53.getHostedZone({
          Id: HostedZoneId,
        });
        const zoneName = absoluteDnsName(HostedZone.Name);
        const Name = absoluteDnsName(challenge.Name);

        yield* Effect.fail(
          new CertificateDnsValidationConflict({
            message: `The certificate challenge ${Name} requires its public hosted zone.`,
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              bareZone(HostedZone.Id) !== HostedZoneId ||
                HostedZone.Config?.PrivateZone === true ||
                !Str.endsWith(`.${zoneName}`)(Name),
            ),
          ),
        );

        const ResourceRecordSet: ResourceRecordSet = {
          Name,
          Type: challenge.Type,
          TTL: 300,
          ResourceRecords: [{ Value: absoluteDnsName(challenge.Value) }],
        };
        const find = () =>
          route53
            .listResourceRecordSets({
              HostedZoneId,
              StartRecordName: Name,
              StartRecordType: challenge.Type,
              MaxItems: 1,
            })
            .pipe(
              Effect.map(({ ResourceRecordSets }) =>
                Arr.findFirst(
                  ResourceRecordSets,
                  (record) =>
                    absoluteDnsName(record.Name) === Name &&
                    record.Type === challenge.Type,
                ),
              ),
            );
        const matches = (record: ResourceRecordSet) =>
          recordSetsMatch(ResourceRecordSet, {
            ...record,
            TTL: ResourceRecordSet.TTL,
          });
        const existing = yield* find();

        yield* Effect.fail(
          new CertificateDnsValidationConflict({
            message: `Route 53 already has a different validation CNAME at ${Name}.`,
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              Option.exists(existing, (record) => !matches(record)),
            ),
          ),
        );

        yield* route53
          .changeResourceRecordSets({
            HostedZoneId,
            ChangeBatch: { Changes: [{ Action: "CREATE", ResourceRecordSet }] },
          })
          .pipe(
            Effect.retry({
              while: AwsServiceError.hasCode("PriorRequestNotComplete"),
              schedule: stabilization.retrySchedule("2 minutes"),
            }),
            Effect.flatMap(({ ChangeInfo }) =>
              Schema.decodeEffect(changeId)(ChangeInfo.Id),
            ),
            Effect.flatMap(waitForSync),
            Effect.catchIf(
              AwsServiceError.hasCode("InvalidChangeBatch"),
              (rejected) =>
                find().pipe(
                  Effect.flatMap((record) =>
                    Effect.fail(rejected).pipe(
                      Effect.when(
                        Effect.succeed(!Option.exists(record, matches)),
                      ),
                    ),
                  ),
                ),
            ),
            Effect.when(Effect.succeed(Option.isNone(existing))),
          );
      });

      return { publish };
    }),
  },
) {
  static readonly layer = Layer.effect(
    AcmDnsValidation,
    AcmDnsValidation.make,
  ).pipe(Layer.provide(Route53Changes.layer));
}
