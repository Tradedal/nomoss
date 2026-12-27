import { makeCognitoIdentityProviderClient } from "@nomoss/aws-sdk/cognito-identity-provider";
import { Array as Arr, Effect, Schedule } from "effect";
import { SecureRandom } from "effect/crypto";
import type { GraphQLClientError } from "effect/graphql";
import { temporaryUser } from "../aws/cognito.js";
import { asUser, makeNotesClient } from "./client.js";
import type { notes } from "./stack.js";

// Only a rejection of the requested field establishes that the access rule ran.
// See ../../refs/effect/ai-docs/src/52_graphql/50_errors-and-retries.ts (ResponseError).
const denied =
  (field: string) =>
  // @effect-diagnostics-next-line experimentalApiUsage:off
  ({ reason }: GraphQLClientError.GraphQLClientError) =>
    reason._tag === "ResponseError" &&
    Arr.some(
      reason.errors,
      (entry) =>
        entry.errorType === "Unauthorized" && entry.path?.[0] === field,
    );

/**
 * The reviewNotes function uses the deployed API and user pool to share a
 * new draft. It returns the responses before and after the group change.
 * The draft remains in the table after Cognito deletes both accounts.
 *
 * @see ../../refs/aws-api-models/models/cognito-identity-provider/service/2016-04-18/cognito-identity-provider-2016-04-18.json (AdminAddUserToGroup)
 * @see ../../refs/effect/ai-docs/src/52_graphql/10_basics.ts (GraphQLClient.make)
 */
export const reviewNotes = Effect.fn("Notes.review")(function* (
  outputs: ReturnType<Effect.Success<ReturnType<typeof notes>>>,
) {
  const random = yield* SecureRandom.SecureRandom;
  const cognito = yield* makeCognitoIdentityProviderClient;
  const client = yield* makeNotesClient(outputs.url);
  const creator = yield* temporaryUser(outputs);
  const colleague = yield* temporaryUser(outputs);
  const owner = asUser((yield* creator.signIn()).IdToken);
  const outsider = asUser((yield* colleague.signIn()).IdToken);

  const note = { id: yield* random.uuidV4(), body: "First draft" };
  const { saveNote } = yield* client
    .SaveNote(note, owner)
    .pipe(Effect.retry({ times: 6, schedule: Schedule.spaced("2 seconds") }));
  const key = { id: saveNote.id };
  yield* client.SaveNote({ ...key, body: "Ready for review" }, owner);

  const beforeRead = yield* client
    .GetNote(key, outsider)
    .pipe(
      Effect.catchIf(denied("getNote"), () =>
        Effect.succeed("Unauthorized" as const),
      ),
    );
  const beforeEdit = yield* client
    .SaveNote(note, outsider)
    .pipe(
      Effect.catchIf(denied("saveNote"), () =>
        Effect.succeed("Unauthorized" as const),
      ),
    );

  yield* cognito.adminAddUserToGroup({
    ...colleague.user,
    GroupName: outputs.GroupName,
  });
  const reviewer = asUser((yield* colleague.signIn()).IdToken);
  const { getNote: review } = yield* client.GetNote(key, reviewer);
  const afterEdit = yield* client
    .SaveNote(note, reviewer)
    .pipe(
      Effect.catchIf(denied("saveNote"), () =>
        Effect.succeed("Unauthorized" as const),
      ),
    );
  const { getNote: original } = yield* client.GetNote(key, owner);

  return {
    created: saveNote.body,
    beforeRead,
    beforeEdit,
    review,
    afterEdit,
    original,
  };
}, Effect.scoped);
