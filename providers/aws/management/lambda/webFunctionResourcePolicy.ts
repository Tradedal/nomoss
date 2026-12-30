import { makeLambdaWebClient } from "@nomoss/aws-sdk/lambda-web";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Data, Effect, Layer, Option, Schema, Struct } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSWebFunctionResourcePolicyRequestSchema } from "../../generated/resources/lambda/webfunctionresourcepolicy.js";
import { policyDocument, policyEqual } from "../iam/policyDocument.js";
import { webFunctionRequests } from "./webFunctionRequests.js";

const identity = Schema.Struct({ ResourceArn: AwsArn });
const observation = identity.pipe(
  Schema.fieldsAssign({
    RevisionId: Schema.String,
    document: Schema.JsonObject,
    saved: Schema.JsonObject,
  }),
);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

class WebFunctionPolicyConflict extends Data.TaggedError(
  "WebFunctionPolicyConflict",
)<typeof identity.Type> {}

/**
 * The LambdaWebFunctionResourcePolicy service refuses to overwrite a policy
 * that differs from both the saved and requested documents. Removal requires
 * a match with the saved document. Lambda checks RevisionId so a concurrent
 * edit after the read can stop the write.
 *
 * @see ../../../../refs/aws-api-models/models/lambda-web/service/2025-03-07/lambda-web-2025-03-07.json (GetResourcePolicy, PutResourcePolicy and DeleteResourcePolicy)
 */
export class LambdaWebFunctionResourcePolicy extends Context.Service<LambdaWebFunctionResourcePolicy>()(
  "@nomoss/aws-provider/management/lambda/webFunctionResourcePolicy/LambdaWebFunctionResourcePolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeLambdaWebClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const decode = Schema.decodeEffect(policyDocument);
      const declared = (node: ResourceNode) =>
        model.decodeProps(node, AWSWebFunctionResourcePolicyRequestSchema);

      const lookup = (key: typeof identity.Type, node: ResourceNode) =>
        client.getResourcePolicy({ resourceArn: key.ResourceArn }).pipe(
          Effect.flatMap(({ Policy, RevisionId }) =>
            Effect.all({
              ResourceArn: Effect.succeed(key.ResourceArn),
              RevisionId: Effect.succeed(RevisionId),
              document: decode(Policy),
              saved: declared(node).pipe(
                Effect.flatMap(({ Policy }) => decode(Policy)),
              ),
            }),
          ),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["ResourceArn", "RevisionId"]),
        },
        "3 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* declared(node);
        const key = yield* Schema.decodeUnknownEffect(identity)(props);
        const request = yield* Schema.decodeEffect(webFunctionRequests.policy)(
          props,
        );
        const document = yield* decode(request.Policy);
        return { node, key, request, document };
      });
      return lifecycle.direct({
        checkpoint: observation,
        prepare,
        create: ({ key, node, request, document }) =>
          lookup(key, node).pipe(
            Effect.filterOrFail(
              Option.isNone,
              () => new WebFunctionPolicyConflict(key),
            ),
            Effect.andThen(client.putResourcePolicy(request)),
            Effect.map(({ RevisionId }) => ({
              ...key,
              RevisionId,
              document,
              saved: document,
            })),
          ),
        update: ({ key, request, document }, seen) =>
          Effect.succeed(seen).pipe(
            Effect.filterOrFail(
              (actual) =>
                actual.ResourceArn === key.ResourceArn &&
                (policyEqual(actual.document, actual.saved) ||
                  policyEqual(actual.document, document)),
              () => new WebFunctionPolicyConflict(key),
            ),
            Effect.andThen(
              client.putResourcePolicy({
                ...request,
                RevisionId: seen.RevisionId,
              }),
            ),
          ),
        matches: ({ document }, seen) => policyEqual(document, seen.document),
        destroy: ({ ResourceArn }, seen) =>
          Effect.succeed(seen).pipe(
            Effect.filterOrFail(
              (actual) => policyEqual(actual.document, actual.saved),
              () => new WebFunctionPolicyConflict({ ResourceArn }),
            ),
            Effect.andThen(
              client.deleteResourcePolicy({
                resourceArn: ResourceArn,
                revisionId: seen.RevisionId,
              }),
            ),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    LambdaWebFunctionResourcePolicy,
    LambdaWebFunctionResourcePolicy.make,
  );
}
