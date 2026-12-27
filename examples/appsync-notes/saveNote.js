import { util } from "@aws-appsync/utils";

// DynamoDB checks the stored owner in the same operation as the write.
// See https://docs.aws.amazon.com/appsync/latest/devguide/js-aws-appsync-resolver-reference-dynamodb-condition-expressions.html
export function request(ctx) {
  const owner = ctx.identity.sub;

  return {
    operation: "PutItem",
    key: util.dynamodb.toMapValues({ id: ctx.args.id }),
    attributeValues: util.dynamodb.toMapValues({ owner, body: ctx.args.body }),
    condition: {
      expression: "attribute_not_exists(id) OR #owner = :subject",
      expressionNames: { "#owner": "owner" },
      expressionValues: util.dynamodb.toMapValues({ ":subject": owner }),
    },
  };
}

export function response(ctx) {
  if (ctx.error?.type === "DynamoDB:ConditionalCheckFailedException") {
    util.unauthorized();
  }

  if (ctx.error) {
    util.error("Could not save the note.", ctx.error.type);
  }

  return ctx.result;
}
