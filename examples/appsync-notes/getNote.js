import { util } from "@aws-appsync/utils";

export function request(ctx) {
  return {
    operation: "GetItem",
    key: util.dynamodb.toMapValues({ id: ctx.args.id }),
    consistentRead: true,
  };
}

// AppSync populates the subject and group list from the verified Cognito token.
// See https://docs.aws.amazon.com/appsync/latest/devguide/resolver-context-reference-js.html
export function response(ctx) {
  if (ctx.error) {
    util.error("Could not read the note.", ctx.error.type);
  }

  const groups = ctx.identity.groups ?? [];

  if (
    ctx.result &&
    ctx.result.owner !== ctx.identity.sub &&
    groups.indexOf("Reviewers") === -1
  ) {
    util.unauthorized();
  }

  return ctx.result;
}
