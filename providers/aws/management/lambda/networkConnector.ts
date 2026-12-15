import { makeLambdaCoreClient } from "@nomoss/aws-sdk/lambda-core";
import {
  CreateNetworkConnectorRequest,
  GetNetworkConnectorResponseContent,
  UpdateNetworkConnectorRequest,
} from "@nomoss/aws-sdk/lambda-core/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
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
import { AWSNetworkConnectorRequestSchema } from "../../generated/resources/lambda/networkconnector.js";
import { makeLambdaResourceName } from "./identifiers.js";
import { makeLambdaTags } from "./tags.js";

const createRequest = Schema.toType(CreateNetworkConnectorRequest);
const updateRequest = Schema.toType(UpdateNetworkConnectorRequest);
const identity = Schema.Struct({ Arn: AwsArn });
const observation = Schema.toType(
  GetNetworkConnectorResponseContent.mapFields((fields) =>
    Struct.assign(fields, identity.fields),
  ),
);
const decode = Schema.decodeUnknownEffect(observation);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

class LambdaNetworkConnectorFailed extends Data.TaggedError(
  "LambdaNetworkConnectorFailed",
)<{ readonly message: string }> {}
class LambdaNetworkConnectorRoleRequired extends Data.TaggedError(
  "LambdaNetworkConnectorRoleRequired",
)<{ readonly message: string }> {}

const sameIds = (
  desired: ReadonlyArray<string> | undefined,
  seen: ReadonlyArray<string> | undefined,
) =>
  desired === undefined ||
  Equal.equals(HashSet.fromIterable(desired), HashSet.fromIterable(seen ?? []));

const matches = (
  request: typeof createRequest.Type | typeof updateRequest.Type,
  seen: typeof observation.Type,
) => {
  const want = request.Configuration?.VpcEgressConfiguration;
  const actual = seen.Configuration?.VpcEgressConfiguration;

  return (
    seen.State === "ACTIVE" &&
    seen.LastUpdateStatus !== "InProgress" &&
    seen.LastUpdateStatus !== "Failed" &&
    (request.OperatorRole === undefined ||
      request.OperatorRole === seen.OperatorRole) &&
    (want?.NetworkProtocol === undefined ||
      want.NetworkProtocol === actual?.NetworkProtocol) &&
    sameIds(want?.SubnetIds, actual?.SubnetIds) &&
    sameIds(want?.SecurityGroupIds, actual?.SecurityGroupIds) &&
    sameIds(
      want?.AssociatedComputeResourceTypes,
      actual?.AssociatedComputeResourceTypes,
    )
  );
};

/**
 * A connector can route outbound traffic after Lambda provisions network
 * interfaces. Its unqualified ARN stays usable during updates while Lambda
 * prepares the next connector version.
 *
 * @see ../../../../refs/aws-api-models/models/lambda-core/service/2026-04-30/lambda-core-2026-04-30.json (CreateNetworkConnector and UpdateNetworkConnector)
 */
export class LambdaNetworkConnectorPolicy extends Context.Service<LambdaNetworkConnectorPolicy>()(
  "@nomoss/aws-provider/management/lambda/networkConnector/LambdaNetworkConnectorPolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaCoreClient;
      const model = yield* ResourceModel;
      const lifecycleService = yield* ResourceLifecycle;
      const tags = yield* makeLambdaTags;
      const generatedName = yield* makeLambdaResourceName;

      const lifecycle = lifecycleService.forResource(
        {
          identity,
          lookup: ({ Arn }) =>
            lambda.getNetworkConnector({ Identifier: Arn }).pipe(
              Effect.flatMap(decode),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: (saved, actual) => saved.Arn === actual.Arn,
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
          confirmationFailure: (seen) =>
            Option.liftPredicate(
              seen,
              ({ State, LastUpdateStatus }) =>
                State === "FAILED" || LastUpdateStatus === "Failed",
            ).pipe(
              Option.map(
                ({ Arn, StateReason, LastUpdateStatusReason }) =>
                  new LambdaNetworkConnectorFailed({
                    message:
                      LastUpdateStatusReason ??
                      StateReason ??
                      `Lambda reported a failed network connector: ${Arn}.`,
                  }),
              ),
            ),
          projectOutputs: Struct.pick(["Arn", "State"]),
        },
        "15 minutes",
      );

      /**
       * A deterministic client token lets an interrupted create find the
       * connector Lambda accepted. The stack waits for the connector before
       * making its ARN available to a dependent resource.
       *
       * @see ../../../../refs/aws-api-models/models/lambda-core/service/2026-04-30/lambda-core-2026-04-30.json (CreateNetworkConnector.ClientToken)
       */
      const create = Effect.fn("LambdaNetworkConnectorPolicy.create")(
        function* ({ node }: { readonly node: ResourceNode }) {
          const props = yield* model.decodeProps(
            node,
            AWSNetworkConnectorRequestSchema,
          );
          const tagging = yield* tags.plan(props.Tags);
          const ClientToken = yield* generatedName(node);
          const request = yield* Schema.decodeEffect(createRequest)(
            Struct.assign(props, {
              Name: props.Name ?? ClientToken,
              ClientToken,
              Tags: tagging.createTags,
            }),
          );
          const { observed, afterConfiguration } = yield* lifecycle.create(
            node,
            lambda.createNetworkConnector(request).pipe(Effect.flatMap(decode)),
            {
              checkpoint: observation,
              matches: (_, seen) => matches(request, seen),
            },
          );

          return yield* afterConfiguration.pipe(
            Stream.filterEffect(
              () => tagging.forArn(observed.outputs.Arn).confirm,
            ),
            lifecycle.confirmCreated,
          );
        },
      );

      const update = Effect.fn("LambdaNetworkConnectorPolicy.update")(
        function* ({ node, current }: ResourceUpdate) {
          const { request, seen, tagging } = yield* Effect.gen(function* () {
            const { props, previous, seen } = yield* Effect.all({
              props: model.decodeProps(node, AWSNetworkConnectorRequestSchema),
              previous: model.decodeProps(
                current,
                AWSNetworkConnectorRequestSchema,
              ),
              seen: lifecycle.readForUpdate(current),
            });
            yield* Effect.fail(
              new LambdaNetworkConnectorRoleRequired({
                message:
                  "Supply a replacement operator role for the existing Lambda network connector.",
              }),
            ).pipe(
              Effect.when(
                Effect.succeed(
                  previous.OperatorRole !== undefined &&
                    props.OperatorRole === undefined,
                ),
              ),
            );
            const request = yield* Schema.decodeEffect(updateRequest)(
              Struct.assign(props, { Identifier: seen.Arn }),
            );
            const tagging = (yield* tags.plan(
              props.Tags,
              previous.Tags,
            )).forArn(seen.Arn);

            return { request, seen, tagging };
          }).pipe(
            Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
          );

          yield* lambda
            .updateNetworkConnector(request)
            .pipe(Effect.when(Effect.succeed(!matches(request, seen))));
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
        lambda.deleteNetworkConnector({ Identifier: identity.Arn }).pipe(
          Effect.asVoid,
          Effect.catchIf(missing, () => Effect.void),
        ),
      );
      const execute = Effect.fn("LambdaNetworkConnectorPolicy.execute")(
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
    LambdaNetworkConnectorPolicy,
    LambdaNetworkConnectorPolicy.make,
  );
}
