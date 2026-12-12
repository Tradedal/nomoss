import { makeCognitoIdentityProviderClient } from "@nomoss/aws-sdk/cognito-identity-provider";
import {
  CreateUserPoolClientRequest,
  UpdateUserPoolClientRequest,
  type UserPoolClientType,
} from "@nomoss/aws-sdk/cognito-identity-provider/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Effect,
  Layer,
  Predicate,
  Record,
  Schema,
  Stream,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSUserPoolClientRequestSchema } from "../../generated/resources/cognito/userpoolclient.js";

const identity = Schema.Struct({
  UserPoolId: Schema.NonEmptyString.pipe(Schema.brand("CognitoUserPoolId")),
  ClientId: Schema.NonEmptyString.pipe(Schema.brand("CognitoUserPoolClientId")),
});
const observation = Schema.Struct({
  ...identity.fields,
  Name: Schema.optionalKey(Schema.String),
  ClientSecret: Schema.optionalKey(Schema.String),
});
const absent = AwsServiceError.hasCode("ResourceNotFoundException");

/** A client ID belongs to one user pool. A replacement must publish its own ID to authorizers. */
export class UserPoolClientPolicy extends Context.Service<UserPoolClientPolicy>()(
  "@nomoss/aws-provider/management/cognito/userPoolClient/UserPoolClientPolicy",
  {
    make: Effect.gen(function* () {
      const cognito = yield* makeCognitoIdentityProviderClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const project = (client: UserPoolClientType | undefined) =>
        Schema.decodeUnknownEffect(observation)(
          Record.filter(
            {
              UserPoolId: client?.UserPoolId,
              ClientId: client?.ClientId,
              Name: client?.ClientName,
              ClientSecret: client?.ClientSecret,
            },
            Predicate.isNotUndefined,
          ),
        );

      const lookup = (key: typeof identity.Type) =>
        cognito.describeUserPoolClient(key).pipe(
          Effect.flatMap(({ UserPoolClient }) => project(UserPoolClient)),
          Effect.asSome,
          Effect.catchIf(absent, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: (outputs) => outputs,
        },
        "3 minutes",
      );

      const prepare = (node: ResourceNode) =>
        model.decodeProps(node, AWSUserPoolClientRequestSchema).pipe(
          Effect.map((props) => ({
            ...props,
            ClientName: props.ClientName ?? node.key.logicalId,
          })),
        );

      const create = Effect.fn("CognitoClient.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node).pipe(
          Effect.flatMap(
            Schema.decodeUnknownEffect(CreateUserPoolClientRequest),
          ),
        );
        const { observed } = yield* lifecycle.create(
          node,
          cognito
            .createUserPoolClient(desired)
            .pipe(
              Effect.flatMap(({ UserPoolClient }) => project(UserPoolClient)),
            ),
          {
            checkpoint: observation,
            matches: (_, current) => current.Name === desired.ClientName,
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("CognitoClient.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* prepare(node);
        const key = yield* lifecycle.readForUpdate(current);
        const request = yield* Schema.decodeUnknownEffect(
          UpdateUserPoolClientRequest,
        )({ ...desired, ...key });

        yield* cognito.updateUserPoolClient(request);

        const observations = yield* lifecycle.observeUpdate(node, key);

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => outputs.Name === desired.ClientName),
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
                .deleteUserPoolClient(identity)
                .pipe(Effect.catchIf(absent, () => Effect.void)),
            ),
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    UserPoolClientPolicy,
    UserPoolClientPolicy.make,
  );
}
