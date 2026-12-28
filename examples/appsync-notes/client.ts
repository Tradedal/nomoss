import { Effect, Redacted } from "effect";
import { GraphQLClient, GraphQLProtocol } from "effect/graphql";
import { Headers } from "effect/http";
import { OperationsGraphQLGroup } from "./generated/operations.graphql.js";

/**
 * The asUser helper supplies the Cognito ID token for one GraphQL call.
 * Effect redacts the authorization header when it renders the request.
 *
 * @see ../../refs/effect/packages/effect/src/graphql/GraphQLClient.ts (OperationMethod)
 * @see ../../refs/effect/packages/effect/src/http/Headers.ts (CurrentRedactedNames)
 */
export const asUser = (token: Redacted.Redacted<string>) => ({
  headers: Headers.fromInput({ authorization: Redacted.value(token) }),
});

/**
 * The makeNotesClient operation binds the generated queries and mutations
 * to the URL that AppSync returned for the deployed notes API. Pass the
 * author's credentials to each call with asUser.
 *
 * @see ../../refs/effect/packages/effect/src/graphql/GraphQLProtocol.ts (makeHttp)
 * @see ../../refs/effect/packages/effect/src/graphql/GraphQLClient.ts (make)
 */
export const makeNotesClient = Effect.fn("Notes.client")(function* (
  url: string,
) {
  // @effect-diagnostics-next-line experimentalApiUsage:off
  const protocol = yield* GraphQLProtocol.makeHttp({ url });

  // @effect-diagnostics-next-line experimentalApiUsage:off
  return yield* GraphQLClient.make(OperationsGraphQLGroup).pipe(
    // @effect-diagnostics-next-line experimentalApiUsage:off
    Effect.provideService(GraphQLProtocol.GraphQLProtocol, protocol),
  );
});
