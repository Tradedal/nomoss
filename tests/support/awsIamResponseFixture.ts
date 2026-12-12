import { Effect, HashMap, Match, Option, Ref, Schema } from "effect";

const component = Schema.encodeEffect(Schema.StringFromUriComponent);
const name = Schema.decodeUnknownEffect(Schema.NonEmptyString);

/**
 * The makeAwsIamResponseFixture operation keeps policies with the same name
 * independent across roles, users and groups. Reads return IAM's escaped
 * JSON representation after a policy write.
 *
 * @see ../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (GetRolePolicy, GetUserPolicy and GetGroupPolicy)
 * @see ../../refs/effect/packages/effect/src/Ref.ts (update)
 */
export const makeAwsIamResponseFixture = Effect.gen(function* () {
  const policies = yield* Ref.make(HashMap.empty<string, string>());

  const respond = Effect.fn("AwsIamResponseFixture.respond")(function* (
    body: Uint8Array,
  ) {
    const form = new URLSearchParams(new TextDecoder().decode(body));
    const action = yield* name(form.get("Action"));

    const field = yield* Match.value(action).pipe(
      Match.when(
        Match.is("PutRolePolicy", "GetRolePolicy", "DeleteRolePolicy"),
        () => Effect.succeed("RoleName"),
      ),
      Match.when(
        Match.is("PutUserPolicy", "GetUserPolicy", "DeleteUserPolicy"),
        () => Effect.succeed("UserName"),
      ),
      Match.when(
        Match.is("PutGroupPolicy", "GetGroupPolicy", "DeleteGroupPolicy"),
        () => Effect.succeed("GroupName"),
      ),
      Match.orElse(() =>
        Effect.die(new Error(`Unexpected IAM request: ${action}`)),
      ),
    );

    const principal = yield* name(form.get(field));
    const policy = yield* name(form.get("PolicyName"));
    const key = `${field}/${principal}/${policy}`;

    const success = (content: string) =>
      new Response(`<${action}Response>${content}</${action}Response>`);
    const missing = () =>
      new Response(
        "<ErrorResponse><Error><Code>NoSuchEntity</Code><Message>Policy absent</Message></Error></ErrorResponse>",
        { status: 404 },
      );

    if (action.startsWith("Put")) {
      const text = yield* name(form.get("PolicyDocument"));

      yield* Ref.update(policies, HashMap.set(key, text));

      return success("");
    }

    const found = HashMap.get(yield* Ref.get(policies), key);

    if (Option.isNone(found)) return missing();

    if (action.startsWith("Delete")) {
      yield* Ref.update(policies, HashMap.remove(key));

      return success("");
    }

    const encoded = yield* component(found.value);

    return success(`<${action}Result>
      <${field}>${principal}</${field}><PolicyName>${policy}</PolicyName>
      <PolicyDocument>${encoded}</PolicyDocument>
    </${action}Result>`);
  }, Effect.orDie);

  return { respond };
});
