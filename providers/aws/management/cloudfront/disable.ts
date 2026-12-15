import { Effect, Option } from "effect";
import type { ResourceCommandFailure } from "nomoss/core/resource/resourceCommandPolicy";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";

/**
 * CloudFront rejects deletion while the resource is enabled. Wait for a
 * read that confirms it is disabled. The caller can use the revision from
 * that read when deleting the resource.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (DeleteConnectionGroup and DeleteDistributionTenant)
 */
export const cloudFrontDisable = Effect.gen(function* () {
  const stabilization = yield* ResourceStabilization;

  return Effect.fn("CloudFront.disable")(function* <
    A extends { readonly Enabled?: boolean },
  >(
    current: A,
    disable: Effect.Effect<unknown, ResourceCommandFailure>,
    read: Effect.Effect<A, ResourceCommandFailure>,
  ) {
    yield* disable.pipe(Effect.when(Effect.succeed(current.Enabled !== false)));

    return yield* read.pipe(
      Effect.map((actual) =>
        Option.liftPredicate(actual, ({ Enabled }) => Enabled === false),
      ),
      stabilization.waitForPresence("20 minutes"),
    );
  });
});
