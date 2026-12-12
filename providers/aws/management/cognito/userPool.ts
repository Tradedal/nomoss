import { makeCognitoIdentityProviderClient } from "@nomoss/aws-sdk/cognito-identity-provider";
import {
  CreateUserPoolRequest,
  UpdateUserPoolRequest,
  type UserPoolType,
} from "@nomoss/aws-sdk/cognito-identity-provider/schemas";
import {
  AwsArn,
  AwsServiceError,
  awsPartitionDns,
} from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Effect,
  Layer,
  Predicate,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSUserPoolRequestSchema } from "../../generated/resources/cognito/userpool.js";

const identity = Schema.Struct({
  UserPoolId: Schema.NonEmptyString.pipe(Schema.brand("CognitoUserPoolId")),
});
const observation = identity.mapFields(
  Struct.assign({
    Arn: AwsArn,
    ProviderName: Schema.NonEmptyString,
    ProviderURL: Schema.NonEmptyString,
    Name: Schema.optionalKey(Schema.String),
  }),
);
const absent = AwsServiceError.hasCode("ResourceNotFoundException");

/** A client or authorizer can configure its issuer only after Cognito returns the pool ID. */
export class UserPoolPolicy extends Context.Service<UserPoolPolicy>()(
  "@nomoss/aws-provider/management/cognito/userPool/UserPoolPolicy",
  {
    make: Effect.gen(function* () {
      const cognito = yield* makeCognitoIdentityProviderClient;
      const environment = yield* AwsEnvironment;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const project = Effect.fn("CognitoPool.project")(function* (
        pool: UserPoolType | undefined,
      ) {
        const aws = yield* environment.resolve();
        const { dnsSuffix } = yield* awsPartitionDns(aws.partition).pipe(
          Effect.fromOption,
        );
        const ProviderName = `cognito-idp.${aws.region}.${dnsSuffix}/${pool?.Id}`;

        return yield* Schema.decodeUnknownEffect(observation)(
          Record.filter(
            {
              UserPoolId: pool?.Id,
              Arn: pool?.Arn,
              ProviderName,
              ProviderURL: `https://${ProviderName}`,
              Name: pool?.Name,
            },
            Predicate.isNotUndefined,
          ),
        );
      });

      const lookup = (key: typeof identity.Type) =>
        cognito.describeUserPool(key).pipe(
          Effect.flatMap(({ UserPool }) => project(UserPool)),
          Effect.asSome,
          Effect.catchIf(absent, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.omit(["Name"]),
        },
        "3 minutes",
      );

      const prepare = (node: ResourceNode) =>
        model.decodeProps(node, AWSUserPoolRequestSchema).pipe(
          Effect.map(Struct.renameKeys({ UserPoolName: "PoolName" })),
          Effect.map((props) => ({
            ...props,
            PoolName: props.PoolName ?? node.key.logicalId,
          })),
        );

      const create = Effect.fn("CognitoPool.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node).pipe(
          Effect.flatMap(Schema.decodeUnknownEffect(CreateUserPoolRequest)),
        );

        const { observed } = yield* lifecycle.create(
          node,
          cognito
            .createUserPool(desired)
            .pipe(Effect.flatMap(({ UserPool }) => project(UserPool))),
          {
            checkpoint: observation,
            matches: (_, current) => current.Name === desired.PoolName,
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("CognitoPool.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* prepare(node);
        const { UserPoolId } = yield* lifecycle.readForUpdate(current);
        const request = yield* Schema.decodeUnknownEffect(
          UpdateUserPoolRequest,
        )({ ...desired, UserPoolId });

        yield* cognito.updateUserPool(request);

        const observations = yield* lifecycle.observeUpdate(node, {
          UserPoolId,
        });

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => outputs.UserPoolId === UserPoolId),
          lifecycle.confirmUpdate,
        );
      });

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: lifecycle.remove(({ identity }) =>
              cognito
                .deleteUserPool(identity)
                .pipe(Effect.catchIf(absent, () => Effect.void)),
            ),
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(UserPoolPolicy, UserPoolPolicy.make);
}
