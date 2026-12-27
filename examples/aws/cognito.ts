import { makeCognitoIdentityProviderClient } from "@nomoss/aws-sdk/cognito-identity-provider";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Data, Effect, Match, Redacted, Schema } from "effect";
import { SecureRandom } from "effect/crypto";

class SignInFailed extends Data.TaggedError("SignInFailed")<{
  readonly code: string;
}> {}

const privateFailure = (failure: unknown) => {
  const code = Match.value(failure).pipe(
    Match.when(Match.instanceOf(AwsServiceError), (error) => error.code),
    Match.orElse(() => "Invalid credentials response"),
  );

  return new SignInFailed({ code });
};

const token = Schema.RedactedFromValue(Schema.NonEmptyString);
const tokens = Schema.Struct({ IdToken: token });

/**
 * The temporaryUser helper creates an account in the deployed pool and
 * deletes it when the caller's scope closes. Call signIn again after a
 * group change to obtain an ID token with the new membership.
 *
 * @see ../../refs/aws-api-models/models/cognito-identity-provider/service/2016-04-18/cognito-identity-provider-2016-04-18.json (AdminCreateUser, AdminSetUserPassword, AdminInitiateAuth and AdminDeleteUser)
 * @see ../../refs/effect/packages/effect/src/Effect.ts (acquireRelease)
 */
export const temporaryUser = Effect.fn("Examples.temporaryUser")(function* ({
  UserPoolId,
  ClientId,
}: {
  readonly UserPoolId: string;
  readonly ClientId: string;
}) {
  const random = yield* SecureRandom.SecureRandom;
  const cognito = yield* makeCognitoIdentityProviderClient;
  const Username = yield* random.uuidV4();
  const password = Redacted.make(`Aa9!${yield* random.uuidV4()}`);
  const user = { UserPoolId, Username };

  yield* Effect.acquireRelease(
    cognito.adminCreateUser({ ...user, MessageAction: "SUPPRESS" }),
    () =>
      cognito
        .adminDeleteUser(user)
        .pipe(Effect.mapError(privateFailure), Effect.orDie),
  );

  yield* cognito.adminSetUserPassword({
    ...user,
    Password: Redacted.value(password),
    Permanent: true,
  });

  const signIn = Effect.fnUntraced(function* () {
    const { AuthenticationResult } = yield* cognito.adminInitiateAuth({
      UserPoolId,
      ClientId,
      AuthFlow: "ADMIN_USER_PASSWORD_AUTH",
      AuthParameters: {
        USERNAME: Username,
        PASSWORD: Redacted.value(password),
      },
    });

    return yield* Schema.decodeUnknownEffect(tokens)(AuthenticationResult);
  }, Effect.mapError(privateFailure));

  return { user, signIn };
}, Effect.mapError(privateFailure));
