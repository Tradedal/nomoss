import { makeLambdaWebClient } from "@nomoss/aws-sdk/lambda-web";
import { GetWebFunctionRevisionResponseContent } from "@nomoss/aws-sdk/lambda-web/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Data, Effect, Layer, Option, Schema, Struct } from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import {
  AWSWebFunctionRevisionOutputsSchema,
  AWSWebFunctionRevisionRequestSchema,
} from "../../generated/resources/lambda/webfunctionrevision.js";
import { resourceResponse } from "../resourceRequest.js";
import { LambdaFunctionCode } from "./functionCode.js";
import { makeLambdaPublication } from "./publication.js";
import { lambdaIdentifierKeys } from "./resourceIdentifiers.js";
import { webFunctionRequests } from "./webFunctionRequests.js";

const identity = Schema.Struct({ FunctionArn: AwsArn, RevisionArn: AwsArn });
const observation = AWSWebFunctionRevisionOutputsSchema.mapFields((fields) =>
  Struct.assign(fields, identity.fields),
);
const decode = resourceResponse(
  GetWebFunctionRevisionResponseContent,
  observation,
);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const encode = Schema.encodeEffect(
  Schema.fromJsonString(Schema.toType(webFunctionRequests.revision)),
);

class LambdaWebFunctionRevisionFailed extends Data.TaggedError(
  "LambdaWebFunctionRevisionFailed",
)<{ readonly message: string }> {}

/**
 * Each revision keeps the code and settings from its build. A traffic change
 * can select this revision after Lambda confirms the build is active.
 *
 * @see ../../../../refs/aws-api-models/models/lambda-web/service/2025-03-07/lambda-web-2025-03-07.json (CreateWebFunctionRevision and GetWebFunctionRevision)
 */
export class LambdaWebFunctionRevisionPolicy extends Context.Service<LambdaWebFunctionRevisionPolicy>()(
  "@nomoss/aws-provider/management/lambda/webFunctionRevision/LambdaWebFunctionRevisionPolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaWebClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const publish = yield* makeLambdaPublication;
      const code = yield* LambdaFunctionCode;

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (saved) =>
            lambda
              .getWebFunctionRevision(
                Struct.renameKeys(saved, lambdaIdentifierKeys),
              )
              .pipe(
                Effect.flatMap((reply) => decode(reply, {})),
                Effect.asSome,
                Effect.catchIf(missing, () => Effect.succeedNone),
              ),
          ownership: {
            matches: (saved, seen) =>
              saved.RevisionArn === seen.RevisionArn &&
              saved.FunctionArn === seen.FunctionArn,
            onMismatch: ({ RevisionArn }) =>
              new ResourceIdentityMismatch({
                property: "RevisionArn",
                expected: RevisionArn,
                actual: null,
              }),
          },
          confirmationFailure: ({ State, StateReason }) =>
            Option.liftPredicate(StateReason, () => State === "Failed").pipe(
              Option.map(
                (message) => new LambdaWebFunctionRevisionFailed({ message }),
              ),
            ),
        },
        "20 minutes",
      );

      const create = Effect.fn("LambdaWebFunctionRevisionPolicy.create")(
        function* ({ node }: { readonly node: ResourceNode }) {
          const props = yield* model.decodeProps(
            node,
            AWSWebFunctionRevisionRequestSchema,
          );
          const { codeConfig, runtimeConfig } = props.BuildConfig;
          const location = yield* code.webCode(codeConfig);
          const request = yield* Schema.decodeEffect(
            webFunctionRequests.revision,
          )({ ...props, BuildConfig: { codeConfig: location, runtimeConfig } });
          const { observed } = yield* lifecycle.create(
            node,
            publish(
              request.functionName,
              encode(request),
              lambda.createWebFunctionRevision(request),
            ).pipe(Effect.flatMap((reply) => decode(reply, {}))),
            {
              checkpoint: observation,
              matches: (_, seen) => seen.State === "Active",
              definitiveRejection: AwsServiceError.hasCode(
                "ValidationException",
                "ConflictException",
                "ResourceNotFoundException",
              ),
            },
          );

          return lifecycle.created(observed);
        },
      );

      const destroy = lifecycle.remove(({ identity }) =>
        lambda
          .deleteWebFunctionRevision(
            Struct.renameKeys(identity, lambdaIdentifierKeys),
          )
          .pipe(
            Effect.asVoid,
            Effect.catchIf(missing, () => Effect.void),
          ),
      );
      const execute = Effect.fn("LambdaWebFunctionRevisionPolicy.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: ResourceLifecycle.unsupported,
            Destroy: destroy,
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    LambdaWebFunctionRevisionPolicy,
    LambdaWebFunctionRevisionPolicy.make,
  ).pipe(Layer.provide(LambdaFunctionCode.layer));
}
