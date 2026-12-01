/**
 * Field placement in a Lambda policy request
 *
 * An application wants the permissions policy for a particular Lambda alias.
 * In this example, "invoice-export" is the function name and "live" is its
 * alias. AWS expects the function name in the URL path and the alias in a
 * query parameter. Without the alias, the request asks for the function policy.
 *
 * The AWS model declares GET /2015-03-31/functions/{FunctionName}/policy.
 * Smithy assigns httpLabel to FunctionName and httpQuery("Qualifier") to
 * Qualifier. The generator reads the schema-validated x-aws-http-bindings
 * annotation: FunctionName has location LABEL; Qualifier has location QUERY
 * and wire name Qualifier. Emit the first member in params and the second in
 * query. Use the same member codecs that define the public method's input.
 *
 * @see refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (GetPolicy)
 * @see refs/smithy/docs/source-2.0/spec/http-bindings.rst (httpLabel and httpQuery)
 */
import { Effect, Schema, Struct } from "effect";
import {
  HttpApi,
  HttpApiClient,
  HttpApiEndpoint,
  HttpApiGroup,
} from "effect/http-api";

// Proposed generated SDK. Lambda accepts a function name or ARN; the qualifier
// selects a version or alias. These are the patterns from the two Smithy targets.
const functionName =
  /^(arn:(aws[a-zA-Z-]*)?:lambda:)?((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\d{1}:)?(\d{12}:)?(function:)?([a-zA-Z0-9-_\.]+)(:(\$LATEST(\.PUBLISHED)?|[a-zA-Z0-9-_]+))?$/u;
const qualifier = /^\$(LATEST(\.PUBLISHED)?)|[a-zA-Z0-9-_$]+$/u;
const Input = Schema.Struct({
  FunctionName: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    Schema.isPattern(functionName),
  ),
  Qualifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      Schema.isPattern(qualifier),
    ),
  ),
});

const policy = HttpApiEndpoint.get(
  "getPolicy",
  "/2015-03-31/functions/:FunctionName/policy",
  {
    params: Input.mapFields(Struct.pick(["FunctionName"])),
    query: Input.mapFields(Struct.pick(["Qualifier"])),
    success: Schema.Struct({
      Policy: Schema.optionalKey(Schema.String),
      RevisionId: Schema.optionalKey(Schema.String),
    }),
  },
);

const lambda = HttpApi.make("Lambda").add(
  HttpApiGroup.make("Lambda", { topLevel: true }).add(policy),
);

// Effect obtains the HTTP client from the application's Effect context. The AWS
// transport supplies that client to sign and send requests to Lambda. The two
// schemas above select their own fields from the same input object. An absent
// Qualifier contributes no query parameter. See refs/effect/packages/effect/src/http-api/HttpApiClient.ts (make).
export const makeLambdaClient = HttpApiClient.make(lambda).pipe(
  Effect.map(({ getPolicy }) => ({
    getPolicy: (input: typeof Input.Type) =>
      getPolicy({ params: input, query: input }),
  })),
);

// Application code. This program reads the policy text returned by Lambda.
export const liveAliasPolicy = Effect.gen(function* () {
  const client = yield* makeLambdaClient;
  // The AWS transport receives GET /2015-03-31/functions/invoice-export/policy?Qualifier=live
  // with an empty body. Lambda's JSON response carries the policy text in Policy.
  const response = yield* client.getPolicy({
    FunctionName: "invoice-export",
    Qualifier: "live",
  });
  return response.Policy;
});
