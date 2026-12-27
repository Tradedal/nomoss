import { makeAthenaClient } from "@nomoss/aws-sdk/athena";
import {
  CreatePreparedStatementInput,
  GetPreparedStatementInput,
  PreparedStatement,
} from "@nomoss/aws-sdk/athena/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Schema, Struct } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSPreparedStatementRequestSchema } from "../../generated/resources/athena/preparedstatement.js";

const identity = Schema.Struct({
  StatementName: GetPreparedStatementInput.fields.StatementName.pipe(
    Schema.brand("AwsAthenaStatementName"),
  ),
  WorkGroup: GetPreparedStatementInput.fields.WorkGroup.pipe(
    Schema.brand("AwsAthenaWorkGroupName"),
  ),
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    statement: Schema.optionalKey(Schema.toType(PreparedStatement)),
  }),
);

const missing = AwsServiceError.hasCode("ResourceNotFoundException");

/**
 * The AthenaPreparedStatementPolicy service keeps a statement in its
 * original workgroup when the SQL changes. Two workgroups can contain
 * statements with the same name, so every read and write needs both names.
 *
 * @see ../../../../refs/aws-api-models/models/athena/service/2017-05-18/athena-2017-05-18.json (GetPreparedStatement, PreparedStatement.WorkGroupName, UpdatePreparedStatement)
 */
export class AthenaPreparedStatementPolicy extends Context.Service<AthenaPreparedStatementPolicy>()(
  "@nomoss/aws-provider/management/athena/preparedStatement/AthenaPreparedStatementPolicy",
  {
    make: Effect.gen(function* () {
      const athena = yield* makeAthenaClient;
      const resources = yield* ResourceLifecycle;
      const model = yield* ResourceModel;

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (key) =>
            athena.getPreparedStatement(key).pipe(
              Effect.flatMap(({ PreparedStatement: statement }) =>
                Schema.decodeUnknownEffect(observation)({
                  StatementName: statement?.StatementName,
                  WorkGroup: statement?.WorkGroupName,
                  statement,
                }),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) =>
            Struct.pick(seen, ["StatementName", "WorkGroup"]),
        },
        "2 minutes",
      );

      const prepare = (node: ResourceNode) =>
        model
          .decodeProps(node, AWSPreparedStatementRequestSchema)
          .pipe(
            Effect.flatMap(Schema.decodeEffect(CreatePreparedStatementInput)),
          );

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: (request) =>
          athena
            .createPreparedStatement(request)
            .pipe(Effect.andThen(Schema.decodeEffect(identity)(request))),
        update: (request) => athena.updatePreparedStatement(request),
        matches: (request, { statement }) =>
          statement?.QueryStatement === request.QueryStatement &&
          statement.Description === request.Description,
        destroy: (key) =>
          athena
            .deletePreparedStatement(key)
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AthenaPreparedStatementPolicy,
    AthenaPreparedStatementPolicy.make,
  );
}
