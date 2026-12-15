import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import {
  CreateAliasRequest,
  GetAliasRequest,
  GetAliasResponseContent,
  UpdateAliasRequest,
} from "@nomoss/aws-sdk/lambda/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Effect,
  Equal,
  Layer,
  Option,
  Predicate,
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
import { AWSAliasRequestSchema } from "../../generated/resources/lambda/alias.js";
import { makeLambdaProvisionedConcurrency } from "./provisionedConcurrency.js";

const identity = Schema.Struct({
  AliasArn: Schema.requiredKey(GetAliasResponseContent.fields.AliasArn).pipe(
    Schema.brand("AwsLambdaAliasArn"),
  ),
});
const observation = Schema.toType(
  GetAliasResponseContent.mapFields((fields) =>
    Struct.assign(fields, identity.fields),
  ),
);
const location = Schema.TemplateLiteralParser([
  AwsArn,
  ":",
  GetAliasRequest.fields.Name,
]);
const target = (arn: typeof identity.Type.AliasArn) =>
  Schema.decodeUnknownEffect(location)(arn).pipe(
    Effect.map(([FunctionName, , Name]) => ({ FunctionName, Name })),
  );
const decodeAlias = Schema.decodeUnknownEffect(observation);
const createRequest = Schema.toType(CreateAliasRequest);
const updateRequest = Schema.toType(UpdateAliasRequest);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

/**
 * CloudFormation expresses a weight as a record with two fields. Lambda takes a
 * map keyed by version number and clears traffic shifting with an empty map.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-lambda-alias.json (VersionWeight)
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (AdditionalVersionWeights and UpdateAlias)
 */
const routing = (config: typeof AWSAliasRequestSchema.Type.RoutingConfig) => ({
  AdditionalVersionWeights: Record.fromIterableWith(
    config?.AdditionalVersionWeights ?? [],
    ({ FunctionVersion, FunctionWeight }) => [FunctionVersion, FunctionWeight],
  ),
});

const matchesAlias = (
  desired: typeof createRequest.Type | typeof updateRequest.Type,
  seen: typeof observation.Type,
) =>
  desired.FunctionVersion === seen.FunctionVersion &&
  (desired.Description === undefined ||
    desired.Description === (seen.Description ?? "")) &&
  (desired.RoutingConfig === undefined ||
    Equal.equals(
      desired.RoutingConfig.AdditionalVersionWeights,
      seen.RoutingConfig?.AdditionalVersionWeights ?? {},
    ));

/**
 * A release can change the numbered version that receives traffic while
 * callers continue to invoke the same alias ARN. The previous version remains
 * a valid target as long as the stack keeps that published version.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (CreateAlias and UpdateAlias)
 */
export class LambdaAliasPolicy extends Context.Service<LambdaAliasPolicy>()(
  "@nomoss/aws-provider/management/lambda/alias/LambdaAliasPolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaClient;
      const model = yield* ResourceModel;
      const lifecycleService = yield* ResourceLifecycle;
      const concurrency = yield* makeLambdaProvisionedConcurrency;

      const lifecycle = lifecycleService.forResource(
        {
          identity,
          lookup: ({ AliasArn }) =>
            target(AliasArn).pipe(
              Effect.flatMap(lambda.getAlias),
              Effect.flatMap(decodeAlias),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: (saved, seen) => saved.AliasArn === seen.AliasArn,
            onMismatch: ({ AliasArn }) =>
              new ResourceIdentityMismatch({
                property: "AliasArn",
                expected: AliasArn,
                actual: null,
              }),
          },
          projectOutputs: Struct.pick(["AliasArn"]),
        },
        "45 minutes",
      );

      /**
       * Lambda accepts an alias before it allocates provisioned concurrency. The
       * saved ARN lets a retry finish the allocation on that same alias.
       *
       * @see ../../../../src/core/resource/resourceLifecycle.ts (create and confirmCreated)
       */
      const create = Effect.fn("LambdaAliasPolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* model.decodeProps(node, AWSAliasRequestSchema);
        const request = yield* Schema.decodeUnknownEffect(createRequest)(
          Record.filter(
            {
              FunctionName: desired.FunctionName,
              Name: desired.Name,
              FunctionVersion: desired.FunctionVersion,
              Description: desired.Description,
              RoutingConfig: Option.fromUndefinedOr(desired.RoutingConfig).pipe(
                Option.map(routing),
                Option.getOrUndefined,
              ),
            },
            Predicate.isNotUndefined,
          ),
        );
        const capacity = yield* Option.fromUndefinedOr(
          desired.ProvisionedConcurrencyConfig,
        ).pipe(
          Option.map((settings) =>
            concurrency.prepare(
              { FunctionName: request.FunctionName, Qualifier: request.Name },
              settings,
            ),
          ),
          Effect.transposeOption,
        );
        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          lambda.createAlias(request).pipe(Effect.flatMap(decodeAlias)),
          {
            checkpoint: observation,
            definitiveRejection: AwsServiceError.hasCode(
              "ResourceConflictException",
              "InvalidParameterValueException",
              "ResourceNotFoundException",
              "TooManyRequestsException",
            ),
            matches: (_, seen) => matchesAlias(request, seen),
          },
        );

        yield* Effect.transposeOption(Option.map(capacity, concurrency.set));

        return yield* afterConfiguration.pipe(
          Stream.filter(({ outputs }) => matchesAlias(request, outputs)),
          Stream.filterEffect(() =>
            Effect.transposeOption(
              Option.map(capacity, concurrency.ready),
            ).pipe(Effect.map(Option.getOrElse(() => true))),
          ),
          lifecycle.confirmCreated,
          Effect.when(Effect.succeed(Option.isSome(capacity))),
          Effect.map(Option.getOrElse(() => lifecycle.created(observed))),
        );
      });

      /**
       * UpdateAlias accepts the revision from GetAlias to guard against another
       * writer. Omitted fields are cleared only when the prior declaration owned
       * their values, so a stack can withdraw its description or routing policy.
       *
       * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (UpdateAlias and DeleteProvisionedConcurrencyConfig)
       */
      const update = Effect.fn("LambdaAliasPolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const saved = yield* lifecycle.readForUpdate(current);
        const { request, capacity, concurrencyTarget, removeCapacity } =
          yield* Effect.gen(function* () {
            const { desired, previous, alias } = yield* Effect.all({
              desired: model.decodeProps(node, AWSAliasRequestSchema),
              previous: model.decodeProps(current, AWSAliasRequestSchema),
              alias: target(saved.AliasArn),
            });
            const description = Option.fromUndefinedOr(
              previous.Description,
            ).pipe(
              Option.map(() => ""),
              Option.getOrUndefined,
            );
            const weights = Option.liftPredicate(
              desired.RoutingConfig,
              () =>
                desired.RoutingConfig !== undefined ||
                previous.RoutingConfig !== undefined,
            ).pipe(Option.map(routing), Option.getOrUndefined);
            const request = yield* Schema.decodeUnknownEffect(updateRequest)(
              Record.filter(
                {
                  ...alias,
                  FunctionVersion: desired.FunctionVersion,
                  Description: desired.Description ?? description,
                  RoutingConfig: weights,
                  RevisionId: saved.RevisionId,
                },
                Predicate.isNotUndefined,
              ),
            );
            const concurrencyTarget = {
              FunctionName: alias.FunctionName,
              Qualifier: alias.Name,
            };
            const capacity = yield* Option.fromUndefinedOr(
              desired.ProvisionedConcurrencyConfig,
            ).pipe(
              Option.map((settings) =>
                concurrency.prepare(concurrencyTarget, settings),
              ),
              Effect.transposeOption,
            );

            return {
              request,
              capacity,
              concurrencyTarget,
              removeCapacity:
                Option.isNone(capacity) &&
                previous.ProvisionedConcurrencyConfig !== undefined,
            };
          }).pipe(
            Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
          );

        yield* lambda
          .updateAlias(request)
          .pipe(Effect.when(Effect.succeed(!matchesAlias(request, saved))));
        yield* Option.match(capacity, {
          onNone: () =>
            concurrency
              .remove(concurrencyTarget)
              .pipe(Effect.when(Effect.succeed(removeCapacity)), Effect.asVoid),
          onSome: concurrency.set,
        });

        const changes = yield* lifecycle.observeUpdate(node, current.outputs);
        return yield* changes.pipe(
          Stream.filter(({ outputs }) => matchesAlias(request, outputs)),
          Stream.filterEffect(() =>
            Option.match(capacity, {
              onNone: () =>
                concurrency
                  .read(concurrencyTarget)
                  .pipe(
                    Effect.map(Option.isNone),
                    Effect.when(Effect.succeed(removeCapacity)),
                    Effect.map(Option.getOrElse(() => true)),
                  ),
              onSome: concurrency.ready,
            }),
          ),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity }) =>
        target(identity.AliasArn).pipe(
          Effect.flatMap(lambda.deleteAlias),
          Effect.asVoid,
          Effect.catchIf(missing, () => Effect.void),
        ),
      );

      const execute = Effect.fn("LambdaAliasPolicy.execute")(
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
    LambdaAliasPolicy,
    LambdaAliasPolicy.make,
  );
}
