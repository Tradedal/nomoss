import { makeRoute53Client } from "@nomoss/aws-sdk/route-53";
import type {
  ChangeInfo,
  ChangeResourceRecordSetsRequest,
} from "@nomoss/aws-sdk/route-53/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Effect,
  Layer,
  Match,
  Option,
  Schema,
  String as Str,
} from "effect";
import { ResourceIdentityMismatch } from "nomoss/core/resource/model";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";

export const hostedZoneId = Schema.NonEmptyString.pipe(
  Schema.brand("AwsRoute53HostedZoneId"),
);

export const changeId = Schema.NonEmptyString.pipe(
  Schema.brand("AwsRoute53ChangeId"),
);

/**
 * Route 53 returns IDs with a service path and expects only the ID in
 * request labels. Apply this conversion to either form before a request.
 *
 * @see ../../../../tools/awsServiceResources/sources/route-53.json (route53-hosted-zone-id-response-path)
 */
export const bareRoute53Id = (
  path: "/hostedzone/" | "/change/" | "/delegationset/",
) =>
  Match.type<string>().pipe(
    Match.when(Str.startsWith(path), Str.substring(path.length)),
    Match.orElse((id) => id),
  );

/**
 * Compare Route 53 names in lowercase with a terminal root dot. Apply this
 * to record names and NS values; TXT values retain their exact spelling.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-route53-hostedzone.json (Name propertyTransform)
 */
export const absoluteDnsName = (name: string) =>
  Match.value(Str.toLowerCase(name)).pipe(
    Match.when(Str.endsWith("."), (name) => name),
    Match.orElse((name) => `${name}.`),
  );

/**
 * A record can appear in a listing while its change is still pending on
 * some name servers. Hosted zone and record set policies use the change
 * ID from the mutation response to confirm propagation separately.
 *
 * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (GetChange and ListResourceRecordSets)
 */
export class Route53Changes extends Context.Service<Route53Changes>()(
  "@nomoss/aws-provider/management/route53/changes/Route53Changes",
  {
    make: Effect.gen(function* () {
      const route53 = yield* makeRoute53Client;
      const stabilization = yield* ResourceStabilization;
      const bareChangeId = bareRoute53Id("/change/");
      const pendingChangeSchedule = stabilization.retrySchedule(
        AwsServiceError.hasCode("PriorRequestNotComplete"),
        "2 minutes",
      );

      /**
       * Route 53 can reject a batch while it is processing a previous
       * request for the same zone. Retry that rejection with the same batch.
       * The returned change ID lets the caller confirm propagation.
       *
       * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (PriorRequestNotComplete)
       */
      const submit = Effect.fn("Route53Changes.submit")(
        (request: ChangeResourceRecordSetsRequest) =>
          route53.changeResourceRecordSets(request).pipe(
            Effect.retry(pendingChangeSchedule),
            Effect.flatMap(({ ChangeInfo }) =>
              Schema.decodeEffect(changeId)(ChangeInfo.Id),
            ),
          ),
      );

      /**
       * Supply the change ID from the mutation response. A provider failure
       * or timeout leaves propagation to the authoritative name servers
       * unconfirmed.
       *
       * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (GetChange)
       */
      const waitForSync = Effect.fn("Route53Changes.waitForSync")(function* (
        change: typeof changeId.Type,
      ) {
        const Id = bareChangeId(change);

        yield* route53.getChange({ Id }).pipe(
          Effect.map(({ ChangeInfo }) => ChangeInfo),
          Effect.filterOrFail(
            (change) => bareChangeId(change.Id) === Id,
            (change) =>
              new ResourceIdentityMismatch({
                property: "ChangeId",
                expected: Id,
                actual: bareChangeId(change.Id),
              }),
          ),
          Effect.map(
            Option.liftPredicate((change) => change.Status === "INSYNC"),
          ),
          stabilization.waitForPresence<ChangeInfo>("2 minutes"),
        );
      });

      return { submit, waitForSync };
    }),
  },
) {
  static readonly layer = Layer.effect(Route53Changes, Route53Changes.make);
}
