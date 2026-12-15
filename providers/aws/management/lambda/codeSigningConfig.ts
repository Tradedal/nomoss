import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import {
  CodeSigningConfig,
  CreateCodeSigningConfigRequest,
  UpdateCodeSigningConfigRequest,
} from "@nomoss/aws-sdk/lambda/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Effect,
  Equal,
  HashSet,
  Layer,
  Option,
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
import { AWSCodeSigningConfigRequestSchema } from "../../generated/resources/lambda/codesigningconfig.js";
import { makeLambdaTags } from "./tags.js";

const identity = Schema.Struct({
  CodeSigningConfigArn: AwsArn,
  CodeSigningConfigId: CodeSigningConfig.fields.CodeSigningConfigId,
});
const observation = Schema.toType(
  CodeSigningConfig.mapFields(Struct.assign(identity.fields)),
);
const decodeObservation = Schema.decodeUnknownEffect(observation);
const createRequest = Schema.toType(CreateCodeSigningConfigRequest);
const updateRequest = Schema.toType(UpdateCodeSigningConfigRequest);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

const matches = (
  desired: typeof createRequest.Type | typeof updateRequest.Type,
  seen: typeof observation.Type,
) =>
  (desired.Description ?? "") === (seen.Description ?? "") &&
  desired.CodeSigningPolicies?.UntrustedArtifactOnDeployment ===
    seen.CodeSigningPolicies.UntrustedArtifactOnDeployment &&
  Equal.equals(
    HashSet.fromIterable(
      desired.AllowedPublishers?.SigningProfileVersionArns ?? [],
    ),
    HashSet.fromIterable(
      seen.AllowedPublishers.SigningProfileVersionArns ?? [],
    ),
  );

/**
 * Attached functions use the allowed signing profile versions and the selected
 * validation policy on their next deployment. Changing those settings keeps
 * the configuration ARN used by each attached function.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (UpdateCodeSigningConfig and CodeSigningPolicies)
 */
export class LambdaCodeSigningConfigPolicy extends Context.Service<LambdaCodeSigningConfigPolicy>()(
  "@nomoss/aws-provider/management/lambda/codeSigningConfig/LambdaCodeSigningConfigPolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaClient;
      const model = yield* ResourceModel;
      const lifecycleService = yield* ResourceLifecycle;
      const tags = yield* makeLambdaTags;

      const lifecycle = lifecycleService.forResource(
        {
          identity,
          lookup: ({ CodeSigningConfigArn }) =>
            lambda.getCodeSigningConfig({ CodeSigningConfigArn }).pipe(
              Effect.flatMap((response) =>
                decodeObservation(response.CodeSigningConfig),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: (saved, actual) =>
              saved.CodeSigningConfigArn === actual.CodeSigningConfigArn &&
              saved.CodeSigningConfigId === actual.CodeSigningConfigId,
            onMismatch: ({ CodeSigningConfigArn }) =>
              new ResourceIdentityMismatch({
                property: "CodeSigningConfigArn",
                expected: CodeSigningConfigArn,
                actual: null,
              }),
          },
          projectOutputs: Struct.pick([
            "CodeSigningConfigArn",
            "CodeSigningConfigId",
          ]),
        },
        "2 minutes",
      );

      /**
       * A declaration that withdraws its enforcement setting returns Lambda to
       * Warn, the default for an unsigned or invalid package.
       *
       * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (CodeSigningPolicies.UntrustedArtifactOnDeployment)
       */
      const prepare = Effect.fn("LambdaCodeSigningConfigPolicy.prepare")(
        function* (node: ResourceNode, previous?: ResourceNode) {
          const desired = yield* model.decodeProps(
            node,
            AWSCodeSigningConfigRequestSchema,
          );
          const prior = yield* Effect.transposeOption(
            Option.map(Option.fromUndefinedOr(previous), (saved) =>
              model.decodeProps(saved, AWSCodeSigningConfigRequestSchema),
            ),
          );
          const tagPlan = yield* tags.plan(
            desired.Tags,
            Option.getOrUndefined(prior)?.Tags,
          );
          const request = yield* Schema.decodeEffect(createRequest)({
            AllowedPublishers: desired.AllowedPublishers,
            Description: desired.Description ?? "",
            CodeSigningPolicies: {
              UntrustedArtifactOnDeployment:
                desired.CodeSigningPolicies?.UntrustedArtifactOnDeployment ??
                "Warn",
            },
            Tags: tagPlan.createTags,
          });

          return { request, tagPlan };
        },
      );

      const create = Effect.fn("LambdaCodeSigningConfigPolicy.create")(
        function* ({ node }: { readonly node: ResourceNode }) {
          const { request, tagPlan } = yield* prepare(node);
          const { observed, afterConfiguration } = yield* lifecycle.create(
            node,
            lambda
              .createCodeSigningConfig(request)
              .pipe(
                Effect.flatMap((response) =>
                  decodeObservation(response.CodeSigningConfig),
                ),
              ),
            {
              checkpoint: observation,
              matches: (_, seen) => matches(request, seen),
              definitiveRejection: AwsServiceError.hasCode(
                "InvalidParameterValueException",
              ),
            },
          );
          const tags = tagPlan.forArn(observed.outputs.CodeSigningConfigArn);

          return yield* afterConfiguration.pipe(
            Stream.filterEffect(() => tags.confirm),
            lifecycle.confirmCreated,
          );
        },
      );

      const update = Effect.fn("LambdaCodeSigningConfigPolicy.update")(
        function* ({ node, current }: ResourceUpdate) {
          const { request, tagging } = yield* Effect.gen(function* () {
            const { saved, prepared } = yield* Effect.all({
              saved: lifecycle.readForUpdate(current),
              prepared: prepare(node, current),
            });
            const CodeSigningConfigArn = saved.CodeSigningConfigArn;
            const request = yield* Schema.decodeEffect(updateRequest)(
              Struct.assign(Struct.omit(prepared.request, ["Tags"]), {
                CodeSigningConfigArn,
              }),
            );

            return {
              request,
              tagging: prepared.tagPlan.forArn(CodeSigningConfigArn),
            };
          }).pipe(
            Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
          );

          yield* lambda.updateCodeSigningConfig(request);
          yield* tagging.apply;

          const changes = yield* lifecycle.observeUpdate(node, current.outputs);
          return yield* changes.pipe(
            Stream.filter(({ outputs }) => matches(request, outputs)),
            Stream.filterEffect(() => tagging.confirm),
            lifecycle.confirmUpdate,
          );
        },
      );

      const destroy = lifecycle.remove(({ identity }) =>
        lambda.deleteCodeSigningConfig(identity).pipe(
          Effect.asVoid,
          Effect.catchIf(missing, () => Effect.void),
        ),
      );

      const execute = Effect.fn("LambdaCodeSigningConfigPolicy.execute")(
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
    LambdaCodeSigningConfigPolicy,
    LambdaCodeSigningConfigPolicy.make,
  );
}
