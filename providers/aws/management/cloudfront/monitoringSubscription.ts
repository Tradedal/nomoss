import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Equal, Layer, Option, Schema, Struct } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSMonitoringSubscriptionRequestSchema } from "../../generated/resources/cloudfront/monitoringsubscription.js";

const identity = Schema.Struct({
  DistributionId:
    CloudFront.GetMonitoringSubscriptionRequest.fields.DistributionId.check(
      Schema.isNonEmpty(),
    ).pipe(Schema.brand("AwsCloudFrontDistributionId")),
});
const observation = identity.mapFields(
  Struct.assign({
    MonitoringSubscription:
      CloudFront.GetMonitoringSubscriptionResult.fields.MonitoringSubscription,
  }),
);
const missing = AwsServiceError.hasCode(
  "NoSuchMonitoringSubscription",
  "NoSuchDistribution",
);

/**
 * A monitoring subscription belongs to one distribution. Removing the
 * subscription stops the additional CloudWatch metrics for that distribution
 * and leaves the distribution available.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (CreateMonitoringSubscription and DeleteMonitoringSubscription)
 */
export class CloudFrontMonitoringSubscriptionPolicy extends Context.Service<CloudFrontMonitoringSubscriptionPolicy>()(
  "@nomoss/aws-provider/management/cloudfront/monitoringSubscription/CloudFrontMonitoringSubscriptionPolicy",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const observe = Schema.decodeUnknownEffect(observation);
      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ DistributionId }) =>
            cloudFront.getMonitoringSubscription({ DistributionId }).pipe(
              Effect.flatMap((result) =>
                observe({ DistributionId, ...result }),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () =>
                Effect.succeed(Option.none<typeof observation.Type>()),
              ),
            ),
          projectOutputs: ({ DistributionId }: typeof observation.Type) => ({
            DistributionId,
          }),
        },
        "2 minutes",
      );

      const prepare = (node: ResourceNode) =>
        model
          .decodeProps(node, AWSMonitoringSubscriptionRequestSchema)
          .pipe(
            Effect.flatMap(
              Schema.decodeUnknownEffect(
                Schema.toType(CloudFront.CreateMonitoringSubscriptionRequest),
              ),
            ),
          );

      return lifecycle.direct({
        checkpoint: observation,
        prepare,
        create: (desired) =>
          cloudFront
            .createMonitoringSubscription(desired)
            .pipe(
              Effect.flatMap(() =>
                observe({ DistributionId: desired.DistributionId }),
              ),
            ),
        matches: (desired, actual) =>
          Equal.equals(
            desired.MonitoringSubscription,
            actual.MonitoringSubscription,
          ),
        destroy: (key) =>
          cloudFront
            .deleteMonitoringSubscription(key)
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudFrontMonitoringSubscriptionPolicy,
    CloudFrontMonitoringSubscriptionPolicy.make,
  );
}
