import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import {
  AddLayerVersionPermissionRequest,
  AddPermissionRequest,
} from "@nomoss/aws-sdk/lambda/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Schema,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSLayerVersionPermissionRequestSchema } from "../../generated/resources/lambda/layerversionpermission.js";
import { AWSPermissionRequestSchema } from "../../generated/resources/lambda/permission.js";
import {
  LambdaLayerVersionArn,
  lambdaLayerLocation,
  makeLambdaResourceName,
} from "./identifiers.js";

const statementId = AddPermissionRequest.fields.StatementId.pipe(
  Schema.brand("AwsLambdaPermissionStatementId"),
);
const functionGrant = Schema.Struct({ FunctionName: AwsArn, Id: statementId });
const layerGrant = Schema.Struct({
  LayerVersionArn: LambdaLayerVersionArn,
  Id: statementId,
});
const identity = Schema.Union([functionGrant, layerGrant]);
const grantDetails = {
  Statement: Schema.JsonObject,
  RevisionId: Schema.optionalKey(Schema.NonEmptyString),
};

/**
 * The grantObservation schema keeps the full statement Lambda accepted. A
 * retry requires those permissions to match before it confirms the grant,
 * because another statement at the same ID can grant broader access.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (AddPermission and AddLayerVersionPermission)
 */
const grantObservation = Schema.Union([
  functionGrant.pipe(Schema.fieldsAssign(grantDetails)),
  layerGrant.pipe(Schema.fieldsAssign(grantDetails)),
]);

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
const decodeLayerRequest = Schema.decodeUnknownEffect(
  Schema.toType(AddLayerVersionPermissionRequest),
);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

const target = (grant: typeof identity.Type) =>
  Match.value(grant).pipe(
    Match.when(
      { LayerVersionArn: Match.defined },
      ({ LayerVersionArn }) => LayerVersionArn,
    ),
    Match.orElse(({ FunctionName }) => FunctionName),
  );

/**
 * The LambdaPermissionPolicy service manages statements owned by the stack in
 * a function or layer policy. It saves the target ARN and statement ID so the
 * stack can remove one grant without removing other access to that resource.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (RemovePermission and RemoveLayerVersionPermission)
 */
export class LambdaPermissionPolicy extends Context.Service<LambdaPermissionPolicy>()(
  "@nomoss/aws-provider/management/lambda/permission/LambdaPermissionPolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaClient;

      const model = yield* ResourceModel;
      const lifecycleService = yield* ResourceLifecycle;
      const resourceName = yield* makeLambdaResourceName;

      const parseGrant = Effect.fn("LambdaPermissionPolicy.parseGrant")(
        function* (
          Statement: Schema.JsonObject,
          Id: typeof statementId.Type,
          kind: "function" | "layer",
          revision: Pick<typeof grantObservation.Type, "RevisionId"> = {},
        ) {
          const { Sid, Resource } = yield* decodeStatementIdentity(Statement);

          yield* Effect.fail(
            new ResourceIdentityMismatch({
              property: "Id",
              expected: Id,
              actual: Sid,
            }),
          ).pipe(Effect.when(Effect.succeed(Sid !== Id)));

          const resource = Match.value(kind).pipe(
            Match.when("function", () => ({ FunctionName: Resource })),
            Match.orElse(() => ({ LayerVersionArn: Resource })),
          );

          return yield* Schema.decodeEffect(grantObservation)(
            Struct.assign(resource, Struct.assign({ Id, Statement }, revision)),
          );
        },
      );

      const readLayerPolicy = (arn: typeof LambdaLayerVersionArn.Type) =>
        lambdaLayerLocation(arn).pipe(
          Effect.flatMap(lambda.getLayerVersionPolicy),
        );

      const lookup = Effect.fn("LambdaPermissionPolicy.lookup")(
        function* (saved: typeof identity.Type) {
          const { kind, request } = Match.value(saved).pipe(
            Match.when(
              { LayerVersionArn: Match.defined },
              ({ LayerVersionArn }) =>
                ({
                  kind: "layer",
                  request: readLayerPolicy(LayerVersionArn),
                }) as const,
            ),
            Match.orElse(
              ({ FunctionName }) =>
                ({
                  kind: "function",
                  request: lambda.getPolicy({ FunctionName }),
                }) as const,
            ),
          );

          const response = yield* request;
          const { Statement } = yield* decodePolicy(response.Policy);

          return yield* Arr.findFirst(
            Statement,
            ({ Sid }) => Sid === saved.Id,
          ).pipe(
            Option.map((entry) =>
              parseGrant(
                entry,
                saved.Id,
                kind,
                Struct.pick(response, ["RevisionId"]),
              ),
            ),
            Effect.transposeOption,
          );
        },
        Effect.catchIf(missing, () => Effect.succeedNone),
      );

      const lifecycle = lifecycleService.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.omit(["RevisionId"]),
          ownership: {
            matches: (saved, read) => target(saved) === target(read),
            onMismatch: (saved) =>
              new ResourceIdentityMismatch({
                property: "Resource",
                expected: target(saved),
                actual: null,
              }),
          },
        },
        "2 minutes",
      );

      const addFunctionGrant = (
        node: ResourceNode,
        Id: typeof statementId.Type,
      ) =>
        model.decodeProps(node, AWSPermissionRequestSchema).pipe(
          Effect.flatMap((props) =>
            decodeRequest(Struct.assign(props, { StatementId: Id })),
          ),
          Effect.flatMap(lambda.addPermission),
          Effect.flatMap(({ Statement }) => decodeStatement(Statement)),
          Effect.flatMap((statement) => parseGrant(statement, Id, "function")),
        );

      /**
       * The addLayerGrant operation grants access to one published layer
       * version. The declaration uses a version ARN; Lambda's write accepts
       * the layer ARN and version as separate request fields.
       *
       * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (AddLayerVersionPermissionRequest)
       */
      const addLayerGrant = Effect.fn("LambdaPermissionPolicy.addLayerGrant")(
        function* (node: ResourceNode, Id: typeof statementId.Type) {
          const { LayerVersionArn, ...props } = yield* model.decodeProps(
            node,
            AWSLayerVersionPermissionRequestSchema,
          );
          const arn = yield* Schema.decodeEffect(LambdaLayerVersionArn)(
            LayerVersionArn,
          );
          const { LayerName, VersionNumber } = yield* lambdaLayerLocation(arn);

          const request = yield* decodeLayerRequest(
            Struct.assign(props, { LayerName, VersionNumber, StatementId: Id }),
          );
          const { Statement } =
            yield* lambda.addLayerVersionPermission(request);

          return yield* decodeStatement(Statement).pipe(
            Effect.flatMap((statement) => parseGrant(statement, Id, "layer")),
            Effect.filterOrFail(
              (observed) => target(observed) === arn,
              (observed) =>
                new ResourceIdentityMismatch({
                  property: "LayerVersionArn",
                  expected: arn,
                  actual: target(observed),
                }),
            ),
          );
        },
      );

      const create = Effect.fn("LambdaPermissionPolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const Id = yield* resourceName(node).pipe(
          Effect.flatMap(Schema.decodeEffect(statementId)),
        );

        const submit = Match.value(node.schema.resource).pipe(
          Match.when("layerversionpermission", () => addLayerGrant(node, Id)),
          Match.orElse(() => addFunctionGrant(node, Id)),
        );

        const { observed } = yield* lifecycle.create(node, submit, {
          checkpoint: grantObservation,
          matches: (created, current) =>
            Equal.equals(created.Statement, current.Statement),
        });

        return lifecycle.created(observed);
      });

      const read = lifecycle.observe;
      const removeLayerGrant = (
        grant: typeof layerGrant.Type,
        RevisionId: string,
      ) =>
        lambdaLayerLocation(grant.LayerVersionArn).pipe(
          Effect.flatMap((location) =>
            lambda.removeLayerVersionPermission(
              Struct.assign(location, { StatementId: grant.Id, RevisionId }),
            ),
          ),
        );

      /**
       * The destroy operation conditions removal on the policy revision from
       * the last ownership check. Lambda rejects the removal if another writer
       * changes the policy before this request arrives.
       *
       * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (RemovePermission and RemoveLayerVersionPermission)
       */
      const destroy = lifecycle.remove(({ identity, observed }) =>
        Schema.decodeUnknownEffect(Schema.NonEmptyString)(
          observed.RevisionId,
        ).pipe(
          Effect.flatMap((RevisionId) =>
            Match.value(identity).pipe(
              Match.when({ LayerVersionArn: Match.defined }, (grant) =>
                removeLayerGrant(grant, RevisionId),
              ),
              Match.orElse(({ FunctionName, Id }) =>
                lambda.removePermission({
                  FunctionName,
                  StatementId: Id,
                  RevisionId,
                }),
              ),
            ),
          ),
          Effect.asVoid,
          Effect.catchIf(missing, () => Effect.void),
        ),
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
