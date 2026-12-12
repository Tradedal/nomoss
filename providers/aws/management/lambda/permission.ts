import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { AddPermissionRequest } from "@nomoss/aws-sdk/lambda/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Equal,
  Layer,
  Option,
  Schema,
  String as Str,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
  resourceGeneration,
} from "nomoss/core/resource/model";
import { ResourceCommandStackName } from "nomoss/core/resource/resourceCommandPolicy";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSPermissionRequestSchema } from "../../generated/resources/lambda/permission.js";

const statementId = AddPermissionRequest.fields.StatementId.pipe(
  Schema.brand("AwsLambdaPermissionStatementId"),
);
const identity = Schema.Struct({ FunctionName: AwsArn, Id: statementId });
const observation = identity.mapFields(
  Struct.assign({
    Statement: Schema.optionalKey(Schema.JsonObject),
    RevisionId: Schema.optionalKey(Schema.NonEmptyString),
  }),
);
const statementIdentity = Schema.Struct({ Sid: statementId, Resource: AwsArn });
const statement = Schema.fromJsonString(Schema.JsonObject);
const policy = Schema.fromJsonString(
  Schema.Struct({ Statement: Schema.Array(Schema.JsonObject) }),
);
const decodeStatement = Schema.decodeUnknownEffect(statement);
const decodeStatementIdentity = Schema.decodeUnknownEffect(statementIdentity);
const decodePolicy = Schema.decodeUnknownEffect(policy);
const decodeRequest = Schema.decodeUnknownEffect(
  Schema.toType(AddPermissionRequest),
);
const seed = Schema.fromJsonString(
  Schema.Tuple([Schema.String, Schema.String, Schema.Int]),
);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

export class LambdaPermissionPolicy extends Context.Service<LambdaPermissionPolicy>()(
  "@nomoss/aws-provider/management/lambda/permission/LambdaPermissionPolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaClient;

      const model = yield* ResourceModel;
      const lifecycleService = yield* ResourceLifecycle;
      const digest = yield* Digest.Digest;

      const lookup = Effect.fn("LambdaPermissionPolicy.lookup")(function* (
        saved: typeof identity.Type,
      ) {
        return yield* lambda
          .getPolicy({ FunctionName: saved.FunctionName })
          .pipe(
            Effect.flatMap(({ Policy, RevisionId }) =>
              decodePolicy(Policy).pipe(
                Effect.flatMap(({ Statement }) =>
                  Arr.findFirst(Statement, ({ Sid }) => Sid === saved.Id).pipe(
                    Option.map((entry) =>
                      Effect.gen(function* () {
                        const { Resource } =
                          yield* decodeStatementIdentity(entry);
                        return yield* Schema.decodeUnknownEffect(observation)({
                          FunctionName: Resource,
                          Id: saved.Id,
                          Statement: entry,
                          RevisionId,
                        });
                      }),
                    ),
                    Effect.transposeOption,
                  ),
                ),
              ),
            ),
            Effect.catchIf(missing, () => Effect.succeedNone),
          );
      });

      const lifecycle = lifecycleService.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["FunctionName", "Id"]),
          ownership: {
            matches: (saved, read) => saved.FunctionName === read.FunctionName,
            onMismatch: ({ FunctionName }) =>
              new ResourceIdentityMismatch({
                property: "FunctionName",
                expected: FunctionName,
                actual: null,
              }),
          },
        },
        "2 minutes",
      );

      const generateId = Effect.fn("LambdaPermissionPolicy.generateId")(
        function* (node: ResourceNode) {
          const stack = yield* ResourceCommandStackName.pipe(
            Effect.flatMap(Effect.fromOption),
          );
          const input = yield* Schema.encodeEffect(seed)([
            stack,
            node.key.logicalId,
            resourceGeneration(node),
          ]);
          const hash = yield* digest.digestHex(
            Digest.sha256,
            new TextEncoder().encode(input),
          );
          return yield* Schema.decodeEffect(statementId)(
            `nomoss-${Str.takeLeft(48)(hash)}`,
          );
        },
      );

      const create = Effect.fn("LambdaPermissionPolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const props = yield* model.decodeProps(
          node,
          AWSPermissionRequestSchema,
        );
        const Id = yield* generateId(node);

        const request = yield* decodeRequest(
          Struct.assign(props, { StatementId: Id }),
        );

        // Lambda returns the policy statement as JSON. Confirm the statement by its ID
        // in GetPolicy so unrelated statements cannot satisfy this create.
        // See refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (AddPermission and GetPolicy).
        const { observed } = yield* lifecycle.create(
          node,
          lambda.addPermission(request).pipe(
            Effect.flatMap(({ Statement }) => decodeStatement(Statement)),
            Effect.flatMap((Statement) =>
              decodeStatementIdentity(Statement).pipe(
                Effect.flatMap(({ Sid, Resource }) =>
                  Effect.fail(
                    new ResourceIdentityMismatch({
                      property: "Id",
                      expected: Id,
                      actual: Sid,
                    }),
                  ).pipe(
                    Effect.when(Effect.succeed(Sid !== Id)),
                    Effect.map(() => ({
                      FunctionName: Resource,
                      Id,
                      Statement,
                    })),
                  ),
                ),
              ),
            ),
          ),
          {
            checkpoint: observation,
            matches: (created, current) =>
              Option.fromUndefinedOr(created.Statement).pipe(
                Option.match({
                  onNone: () => true,
                  onSome: (statement) =>
                    Equal.equals(statement, current.Statement),
                }),
              ),
          },
        );

        return lifecycle.created(observed);
      });

      const read = lifecycle.observe;
      // The policy revision guards removal against edits after the ownership read.
      // See refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (GetPolicy and RemovePermission).
      const destroy = lifecycle.remove(({ identity, observed }) =>
        lambda
          .removePermission({
            FunctionName: identity.FunctionName,
            StatementId: identity.Id,
            RevisionId: observed.RevisionId,
          })
          .pipe(Effect.catchIf(missing, () => Effect.void)),
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: read,
            Update: ResourceLifecycle.unsupported,
            Destroy: destroy,
          }),
        ),
      );
      return { create, read, destroy, execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    LambdaPermissionPolicy,
    LambdaPermissionPolicy.make,
  );
}
