import { makeGetSecretValue } from "@nomoss/aws-sdk/secrets-manager";
import { AwsArnFromString } from "@nomoss/aws-sdk-core/model";
import { Data, Effect, Schema } from "effect";

const secretString = Schema.RedactedFromValue(Schema.NonEmptyString, {
  disallowEncode: true,
});

export class SecretStringUnavailable extends Data.TaggedError(
  "SecretStringUnavailable",
) {
  override get message() {
    return "Cannot read a nonempty SecretString from AWS Secrets Manager.";
  }
}

/**
 * Read the current text version when the deployment acquires its provider
 * credentials. Require the full ARN to match the returned secret, since
 * GetSecretValue also accepts names and partial ARNs. Omit the input and
 * response from errors because either could contain a credential.
 *
 * @see ../../refs/aws-api-models/models/secrets-manager/service/2017-10-17/secrets-manager-2017-10-17.json (GetSecretValue)
 * @see ../../refs/effect/packages/effect/src/Schema.ts (RedactedFromValue)
 */
export const readSecretString = Effect.fnUntraced(
  function* (arn: string) {
    yield* Schema.decodeUnknownEffect(AwsArnFromString)(arn).pipe(
      Effect.filterOrFail(
        (id) =>
          id.service === "secretsmanager" &&
          id.account !== "" &&
          id.region !== "" &&
          id.resource.startsWith("secret:"),
        () => new SecretStringUnavailable(),
      ),
    );

    const getSecretValue = yield* makeGetSecretValue();
    const { SecretString } = yield* getSecretValue({ SecretId: arn }).pipe(
      Effect.filterOrFail(
        (response) => response.ARN === arn,
        () => new SecretStringUnavailable(),
      ),
    );

    return yield* Schema.decodeUnknownEffect(secretString)(SecretString);
  },
  (read) => read.pipe(Effect.mapError(() => new SecretStringUnavailable())),
);
