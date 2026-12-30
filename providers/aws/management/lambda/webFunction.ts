import { makeLambdaWebClient } from "@nomoss/aws-sdk/lambda-web";
import { GetWebFunctionResponseContent } from "@nomoss/aws-sdk/lambda-web/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import {
  AWSWebFunctionOutputsSchema,
  AWSWebFunctionRequestSchema,
} from "../../generated/resources/lambda/webfunction.js";
import { resourceResponse } from "../resourceRequest.js";
import { LambdaFunctionCode } from "./functionCode.js";
import { lambdaIdentifierKeys } from "./resourceIdentifiers.js";
import { makeLambdaTagsFor } from "./tags.js";
import { webFunctionRequests } from "./webFunctionRequests.js";

const identity = Schema.Struct({ FunctionArn: AwsArn });
const observation = AWSWebFunctionOutputsSchema.mapFields((fields) =>
  Struct.assign(fields, identity.fields),
);
const decode = resourceResponse(GetWebFunctionResponseContent, observation);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const entries = (tags: Readonly<Record<string, string>> | undefined) =>
  Record.toEntries(tags ?? {}).map(([Key, Value]) => ({ Key, Value }));

class LambdaWebFunctionFailed extends Data.TaggedError(
  "LambdaWebFunctionFailed",
)<{ readonly message: string }> {}

/**
 * Lambda creates a web function with any initial revision and route supplied
 * in the request. Later releases can manage revisions and routes separately,
 * leaving the function ARN available to those resources.
 *
 * @see ../../../../refs/aws-api-models/models/lambda-web/service/2025-03-07/lambda-web-2025-03-07.json (CreateWebFunction, CreateWebFunctionRevision and CreateWebFunctionEndpoint)
 */
export class LambdaWebFunctionPolicy extends Context.Service<LambdaWebFunctionPolicy>()(
  "@nomoss/aws-provider/management/lambda/webFunction/LambdaWebFunctionPolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaWebClient;
      const code = yield* LambdaFunctionCode;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const tags = yield* makeLambdaTagsFor({
        listTags: ({ Resource }) => lambda.listTags({ resource: Resource }),
        tagResource: ({ Resource, Tags }) =>
          lambda.tagResource({ resource: Resource, Tags }),
        untagResource: ({ Resource, TagKeys }) =>
          lambda.untagResource({ resource: Resource, tagKeys: TagKeys }),
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (saved) =>
            lambda
              .getWebFunction(Struct.renameKeys(saved, lambdaIdentifierKeys))
              .pipe(
                Effect.flatMap((reply) => decode(reply, {})),
                Effect.asSome,
                Effect.catchIf(missing, () => Effect.succeedNone),
              ),
          ownership: {
            matches: (saved, seen) => saved.FunctionArn === seen.FunctionArn,
            onMismatch: ({ FunctionArn }) =>
              new ResourceIdentityMismatch({
                property: "FunctionArn",
                expected: FunctionArn,
                actual: null,
              }),
          },
          confirmationFailure: ({ State, StateReason }) =>
            Option.liftPredicate(StateReason, () => State === "Failed").pipe(
              Option.map((message) => new LambdaWebFunctionFailed({ message })),
            ),
        },
        "15 minutes",
      );

      const create = Effect.fn("LambdaWebFunctionPolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const props = yield* model.decodeProps(
          node,
          AWSWebFunctionRequestSchema,
        );
        const { RevisionConfig, ...settings } = props;
        const initial = yield* Option.fromUndefinedOr(RevisionConfig).pipe(
          Option.map(({ buildConfig, ...revision }) =>
            code.webCode(buildConfig.codeConfig).pipe(
              Effect.map((codeConfig) => ({
                ...revision,
                buildConfig: { ...buildConfig, codeConfig },
              })),
            ),
          ),
          Effect.transposeOption,
        );
        const request = yield* Schema.decodeEffect(
          webFunctionRequests.function,
        )(
          Option.match(initial, {
            onNone: () => settings,
            onSome: (RevisionConfig) => ({ ...settings, RevisionConfig }),
          }),
        );
        const tagsPlan = yield* tags.plan(entries(request.tags));
        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          lambda
            .createWebFunction(request)
            .pipe(Effect.flatMap((reply) => decode(reply, {}))),
          {
            checkpoint: observation,
            matches: (_, seen) => seen.State === "Active",
            definitiveRejection: AwsServiceError.hasCode(
              "ValidationException",
              "ConflictException",
            ),
          },
        );

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(
            () => tagsPlan.forArn(observed.outputs.FunctionArn).confirm,
          ),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("LambdaWebFunctionPolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const tagging = yield* Effect.gen(function* () {
          const { props, prior, saved } = yield* Effect.all({
            props: model.decodeProps(node, AWSWebFunctionRequestSchema),
            prior: model.decodeProps(current, AWSWebFunctionRequestSchema),
            saved: lifecycle.readForUpdate(current),
          });
          const plan = yield* tags.plan(
            entries(props.Tags),
            entries(prior.Tags),
          );

          return plan.forArn(saved.FunctionArn);
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        yield* tagging.apply;

        const changes = yield* lifecycle.observeUpdate(node, current.outputs);
        return yield* changes.pipe(
          Stream.filterEffect(() => tagging.confirm),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity }) =>
        lambda
          .deleteWebFunction(Struct.renameKeys(identity, lambdaIdentifierKeys))
          .pipe(
            Effect.asVoid,
            Effect.catchIf(missing, () => Effect.void),
          ),
      );
      const execute = Effect.fn("LambdaWebFunctionPolicy.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    LambdaWebFunctionPolicy,
    LambdaWebFunctionPolicy.make,
  ).pipe(Layer.provide(LambdaFunctionCode.layer));
}
