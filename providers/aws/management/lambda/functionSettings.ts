import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import {
  Tags as LambdaTagMap,
  UntagResourceRequest,
} from "@nomoss/aws-sdk/lambda/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  Stream,
} from "effect";
import type { AWSFunctionRequest } from "../../generated/resources/lambda/function.js";
import { AwsResourceTags } from "../resourceTags.js";
import { InvalidLambdaFunctionConfiguration } from "./functionCode.js";

/**
 * The lambdaTag schema uses the generated key and value checks for native
 * requests. The declaration may omit a tag value, which the create and tag
 * requests represent as an empty string.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (TagKey, TagValue, and Tags)
 */
const lambdaTag = Schema.Struct({
  Key: UntagResourceRequest.fields.TagKeys.value,
  Value: LambdaTagMap.value,
});
const declaredTag = lambdaTag.mapFields((fields) => ({
  ...fields,
  Value: fields.Value.pipe(Schema.withDecodingDefaultKey(Effect.succeed(""))),
}));
type Tag = typeof lambdaTag.Type;

const missing = AwsServiceError.hasCode("ResourceNotFoundException");

/**
 * The LambdaFunctionSettings service uses the last declaration to determine
 * which settings the stack needs to reset. The stack can remove a tag when
 * its last declaration included that tag.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (TagResource, PutFunctionConcurrency, PutRuntimeManagementConfig, PutFunctionRecursionConfig, and PutFunctionScalingConfig)
 * @see ../resourceTags.ts (forResource)
 */
export class LambdaFunctionSettings extends Context.Service<LambdaFunctionSettings>()(
  "@nomoss/aws-provider/management/lambda/functionSettings/LambdaFunctionSettings",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaClient;
      const tagService = yield* AwsResourceTags;
      const tags = tagService.forResource({
        declared: Schema.Array(declaredTag),
        observed: Schema.Array(lambdaTag),
        key: ({ Key }) => Key,
      });
      const prepareTags = (declaration: AWSFunctionRequest) =>
        tags.prepare(declaration.Tags ?? []);
      const tagMap = (entries: ReadonlyArray<Tag>) =>
        Record.fromIterableWith(entries, ({ Key, Value }) => [Key, Value]);

      /**
       * The prepare service method checks tag ownership and settings before
       * the stack creates or updates the function. The returned apply method
       * takes the ARN once Lambda has assigned or confirmed it.
       *
       * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (CreateFunctionRequest.Tags and TagResource)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (all and when)
       */
      const prepare = Effect.fn("LambdaFunctionSettings.prepare")(function* (
        desired: AWSFunctionRequest,
        previous?: AWSFunctionRequest,
      ) {
        const { currentTags, previousTags } = yield* Effect.all({
          currentTags: prepareTags(desired),
          previousTags: Option.fromUndefinedOr(previous).pipe(
            Option.match({
              onNone: () => Effect.succeed({}),
              onSome: prepareTags,
            }),
          ),
        });

        const scaling = desired.FunctionScalingConfig;
        const priorScaling = previous?.FunctionScalingConfig;

        yield* Effect.fail(
          new InvalidLambdaFunctionConfiguration({
            message:
              "Specify a value for each Lambda scaling limit the stack previously declared.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              (priorScaling?.MinExecutionEnvironments !== undefined &&
                scaling?.MinExecutionEnvironments === undefined) ||
                (priorScaling?.MaxExecutionEnvironments !== undefined &&
                  scaling?.MaxExecutionEnvironments === undefined),
            ),
          ),
        );

        const signing = desired.CodeSigningConfigArn;
        const changedSigning =
          previous !== undefined && signing !== previous.CodeSigningConfigArn;

        const verifySigning = Effect.fn("LambdaFunctionSettings.verifySigning")(
          (FunctionName: string) =>
            lambda.getFunctionCodeSigningConfig({ FunctionName }).pipe(
              Effect.map(({ CodeSigningConfigArn }) =>
                Option.fromNullishOr(CodeSigningConfigArn),
              ),
              Effect.catchIf(missing, () => Effect.succeedNone),
              Effect.map(Equal.equals(Option.fromUndefinedOr(signing))),
            ),
        );

        /**
         * The applySigning method installs the signing configuration before
         * the next code deployment so Lambda checks the new package against it.
         *
         * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (PutFunctionCodeSigningConfig)
         */
        const applySigning = Effect.fn("LambdaFunctionSettings.applySigning")(
          (FunctionName: string) =>
            Option.fromUndefinedOr(signing).pipe(
              Option.match({
                onNone: () =>
                  lambda
                    .deleteFunctionCodeSigningConfig({ FunctionName })
                    .pipe(Effect.catchIf(missing, () => Effect.void)),
                onSome: (CodeSigningConfigArn) =>
                  lambda
                    .putFunctionCodeSigningConfig({
                      FunctionName,
                      CodeSigningConfigArn,
                    })
                    .pipe(Effect.asVoid),
              }),
              Effect.when(Effect.succeed(changedSigning)),
              Effect.asVoid,
            ),
        );

        /**
         * The apply method sets the declared values after Lambda accepts the
         * code. The caller can run the returned check again while Lambda
         * applies a change to the scaling limits.
         *
         * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (GetFunctionScalingConfigResponse.AppliedFunctionScalingConfig)
         */
        const apply = Effect.fn("LambdaFunctionSettings.apply")(function* (
          arn: string,
        ) {
          const target = { FunctionName: arn };
          const concurrency = desired.ReservedConcurrentExecutions;
          const recursiveLoop = desired.RecursiveLoop ?? "Terminate";
          const runtime = desired.RuntimeManagementConfig ?? {
            UpdateRuntimeOn: "Auto" as const,
          };
          const scalingTarget = { ...target, Qualifier: "$LATEST.PUBLISHED" };

          const changedConcurrency =
            concurrency !== previous?.ReservedConcurrentExecutions;
          const changedRecursion =
            desired.RecursiveLoop !== previous?.RecursiveLoop;
          const changedRuntime = !Equal.equals(
            desired.RuntimeManagementConfig,
            previous?.RuntimeManagementConfig,
          );
          const scalingChange = Option.liftPredicate(
            scaling,
            (next) => next !== undefined && !Equal.equals(next, priorScaling),
          );

          const tagChange = tags.reconcile(currentTags, previousTags);

          const readTags = Effect.fn("LambdaFunctionSettings.readTags")(
            (Resource: string) =>
              lambda.listTags({ Resource }).pipe(
                Effect.map(({ Tags = {} }) =>
                  Arr.map(Record.toEntries(Tags), ([Key, Value]) => ({
                    Key,
                    Value,
                  })),
                ),
              ),
          );

          const applyTags = readTags(arn).pipe(
            tagChange.planWrites.incremental,
            Stream.runForEach((write) =>
              Match.value(write).pipe(
                Match.tagsExhaustive({
                  RemoveTags: ({ tags }) =>
                    lambda.untagResource({
                      Resource: arn,
                      TagKeys: Arr.map(tags, ({ Key }) => Key),
                    }),
                  UpsertTags: ({ tags }) =>
                    lambda.tagResource({ Resource: arn, Tags: tagMap(tags) }),
                }),
              ),
            ),
          );

          yield* Effect.all(
            [
              Option.fromUndefinedOr(concurrency).pipe(
                Option.match({
                  onNone: () => lambda.deleteFunctionConcurrency(target),
                  onSome: (ReservedConcurrentExecutions) =>
                    lambda.putFunctionConcurrency({
                      ...target,
                      ReservedConcurrentExecutions,
                    }),
                }),
                Effect.when(Effect.succeed(changedConcurrency)),
              ),

              lambda
                .putFunctionRecursionConfig({
                  ...target,
                  RecursiveLoop: recursiveLoop,
                })
                .pipe(Effect.when(Effect.succeed(changedRecursion))),

              lambda
                .putRuntimeManagementConfig({ ...target, ...runtime })
                .pipe(Effect.when(Effect.succeed(changedRuntime))),

              scalingChange.pipe(
                Option.map((FunctionScalingConfig) =>
                  lambda.putFunctionScalingConfig({
                    ...scalingTarget,
                    FunctionScalingConfig,
                  }),
                ),
                Effect.transposeOption,
              ),

              applyTags,
            ],
            { discard: true },
          );

          return {
            verify: Effect.all([
              verifySigning(arn).pipe(
                Effect.when(
                  Effect.succeed(changedSigning || signing !== undefined),
                ),
              ),

              lambda.getFunctionConcurrency(target).pipe(
                Effect.map(
                  ({ ReservedConcurrentExecutions }) =>
                    ReservedConcurrentExecutions === concurrency,
                ),
                Effect.when(Effect.succeed(changedConcurrency)),
              ),

              lambda.getFunctionRecursionConfig(target).pipe(
                Effect.map(
                  ({ RecursiveLoop }) => RecursiveLoop === recursiveLoop,
                ),
                Effect.when(Effect.succeed(changedRecursion)),
              ),

              lambda.getRuntimeManagementConfig(target).pipe(
                Effect.map(
                  ({ UpdateRuntimeOn, RuntimeVersionArn }) =>
                    UpdateRuntimeOn === runtime.UpdateRuntimeOn &&
                    RuntimeVersionArn === runtime.RuntimeVersionArn,
                ),
                Effect.when(Effect.succeed(changedRuntime)),
              ),

              lambda.getFunctionScalingConfig(scalingTarget).pipe(
                Effect.map(
                  ({ AppliedFunctionScalingConfig: applied }) =>
                    (scaling?.MinExecutionEnvironments === undefined ||
                      scaling.MinExecutionEnvironments ===
                        applied?.MinExecutionEnvironments) &&
                    (scaling?.MaxExecutionEnvironments === undefined ||
                      scaling.MaxExecutionEnvironments ===
                        applied?.MaxExecutionEnvironments),
                ),
                Effect.when(Effect.succeed(Option.isSome(scalingChange))),
              ),
              tagChange.confirm(readTags(arn)).pipe(Effect.asSome),
            ]).pipe(
              Effect.map(
                Arr.every((verified) => Option.getOrElse(verified, () => true)),
              ),
            ),
          };
        });

        return {
          createTags: tagMap(Record.values(currentTags)),
          applySigning,
          apply,
        };
      });

      return { prepare };
    }),
  },
) {
  static readonly layer = Layer.effect(
    LambdaFunctionSettings,
    LambdaFunctionSettings.make,
  );
}
