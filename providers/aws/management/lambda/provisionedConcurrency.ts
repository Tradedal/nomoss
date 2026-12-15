import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { PutProvisionedConcurrencyConfigRequest } from "@nomoss/aws-sdk/lambda/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Data, Effect, Option, Schema, Struct } from "effect";

const request = Schema.toType(PutProvisionedConcurrencyConfigRequest);
const absent = AwsServiceError.hasCode(
  "ProvisionedConcurrencyConfigNotFoundException",
  "ResourceNotFoundException",
);

class LambdaProvisionedConcurrencyFailed extends Data.TaggedError(
  "LambdaProvisionedConcurrencyFailed",
)<{ readonly message: string }> {}

/**
 * Lambda allocates capacity separately for each alias or published version.
 * A successful request can leave the allocation in progress. The stack waits
 * for the requested capacity and reports a failed allocation immediately.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (GetProvisionedConcurrencyConfig and PutProvisionedConcurrencyConfig)
 */
export const makeLambdaProvisionedConcurrency = Effect.gen(function* () {
  const lambda = yield* makeLambdaClient;

  const read = (
    target: Pick<typeof request.Type, "FunctionName" | "Qualifier">,
  ) =>
    lambda.getProvisionedConcurrencyConfig(target).pipe(
      Effect.asSome,
      Effect.catchIf(absent, () => Effect.succeedNone),
    );

  const prepare = (
    target: Pick<typeof request.Type, "FunctionName" | "Qualifier">,
    settings: Pick<typeof request.Type, "ProvisionedConcurrentExecutions">,
  ) => Schema.decodeEffect(request)(Struct.assign(target, settings));

  const set = (desired: typeof request.Type) =>
    read(desired).pipe(
      Effect.flatMap((current) =>
        lambda
          .putProvisionedConcurrencyConfig(desired)
          .pipe(
            Effect.when(
              Effect.succeed(
                !Option.exists(
                  current,
                  (seen) =>
                    seen.RequestedProvisionedConcurrentExecutions ===
                      desired.ProvisionedConcurrentExecutions &&
                    seen.Status !== "FAILED",
                ),
              ),
            ),
            Effect.asVoid,
          ),
      ),
    );

  const ready = Effect.fn("LambdaProvisionedConcurrency.ready")(function* (
    desired: typeof request.Type,
  ) {
    const seen = yield* read(desired);
    const failed = Option.filter(seen, ({ Status }) => Status === "FAILED");
    yield* Effect.transposeOption(
      Option.map(failed, ({ StatusReason }) =>
        Effect.fail(
          new LambdaProvisionedConcurrencyFailed({
            message:
              StatusReason ??
              `Lambda could not allocate capacity for ${desired.FunctionName}:${desired.Qualifier}.`,
          }),
        ),
      ),
    );

    return Option.exists(
      seen,
      ({ Status, AllocatedProvisionedConcurrentExecutions }) =>
        Status === "READY" &&
        AllocatedProvisionedConcurrentExecutions ===
          desired.ProvisionedConcurrentExecutions,
    );
  });

  const remove = (
    target: Pick<typeof request.Type, "FunctionName" | "Qualifier">,
  ) =>
    lambda.deleteProvisionedConcurrencyConfig(target).pipe(
      Effect.asVoid,
      Effect.catchIf(absent, () => Effect.void),
    );

  return { read, prepare, set, ready, remove };
});
