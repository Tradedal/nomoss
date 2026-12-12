import { makeCognitoIdentityProviderClient } from "@nomoss/aws-sdk/cognito-identity-provider";
import {
  CreateUserPoolDomainRequest,
  UpdateUserPoolDomainRequest,
} from "@nomoss/aws-sdk/cognito-identity-provider/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Match, Schema, Stream, Struct } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSUserPoolDomainRequestSchema } from "../../generated/resources/cognito/userpooldomain.js";

const identity = Schema.Struct({
  UserPoolId: Schema.NonEmptyString.pipe(Schema.brand("CognitoUserPoolId")),
  Domain: Schema.NonEmptyString,
});
const observation = identity.mapFields(
  Struct.assign({
    Status: Schema.optionalKey(Schema.String),
    CloudFrontDistribution: Schema.optionalKey(Schema.String),
  }),
);
const absent = AwsServiceError.hasCode("ResourceNotFoundException");

export class UserPoolDomainPolicy extends Context.Service<UserPoolDomainPolicy>()(
  "@nomoss/aws-provider/management/cognito/userPoolDomain/UserPoolDomainPolicy",
  {
    make: Effect.gen(function* () {
      const cognito = yield* makeCognitoIdentityProviderClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const decode = Schema.decodeUnknownEffect(observation);

      const lookup = ({ Domain }: typeof identity.Type) =>
        cognito.describeUserPoolDomain({ Domain }).pipe(
          Effect.flatMap(({ DomainDescription }) =>
            Match.value(DomainDescription?.UserPoolId).pipe(
              Match.when(Match.string, (UserPoolId) =>
                decode({ ...DomainDescription, Domain, UserPoolId }).pipe(
                  Effect.asSome,
                ),
              ),
              Match.orElse(() => Effect.succeedNone),
            ),
          ),
          Effect.catchIf(absent, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.omit(["Status"]),
        },
        "5 minutes",
      );

      const prepare = (node: ResourceNode) =>
        model.decodeProps(node, AWSUserPoolDomainRequestSchema);

      const create = Effect.fn("CognitoDomain.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node).pipe(
          Effect.flatMap(
            Schema.decodeUnknownEffect(CreateUserPoolDomainRequest),
          ),
        );
        const { observed } = yield* lifecycle.create(
          node,
          cognito.createUserPoolDomain(desired).pipe(
            Effect.flatMap((created) =>
              decode({
                ...created,
                Domain: desired.Domain,
                UserPoolId: desired.UserPoolId,
              }),
            ),
          ),
          {
            checkpoint: observation,
            matches: (_, actual) => actual.Status === "ACTIVE",
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("CognitoDomain.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* prepare(node);
        const key = yield* lifecycle.readForUpdate(current);
        const request = yield* Schema.decodeUnknownEffect(
          UpdateUserPoolDomainRequest,
        )({ ...desired, ...key });

        yield* cognito.updateUserPoolDomain(request);

        const observations = yield* lifecycle.observeUpdate(node, key);

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => outputs.Status === "ACTIVE"),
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
                .deleteUserPoolDomain(identity)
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
    UserPoolDomainPolicy,
    UserPoolDomainPolicy.make,
  );
}
