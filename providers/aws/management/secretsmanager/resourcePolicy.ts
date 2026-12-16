import { makeSecretsManagerClient } from "@nomoss/aws-sdk/secrets-manager";
import { PutResourcePolicyRequest } from "@nomoss/aws-sdk/secrets-manager/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Schema,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSResourcePolicyRequestSchema } from "../../generated/resources/secretsmanager/resourcepolicy.js";

const identity = Schema.Struct({ Id: AwsArn });

const observation = identity.pipe(
  Schema.fieldsAssign({
    document: Schema.optionalKey(Schema.JsonObject),
    declared: Schema.optionalKey(Schema.JsonObject),
  }),
);

const json = Schema.fromJsonString(Schema.JsonObject);
const decodeDocument = Schema.decodeUnknownEffect(json);
const encodeDocument = Schema.encodeEffect(json);
const equivalentDocument = Schema.toEquivalence(Schema.JsonObject);

const decodeIdentity = Schema.decodeUnknownEffect(identity);

const missing = AwsServiceError.hasCode("ResourceNotFoundException");

class SecretResourcePolicyConflict extends Data.TaggedError(
  "SecretResourcePolicyConflict",
)<typeof identity.Type> {}

/**
 * A secret has one resource policy. The stack resolves a supplied secret name
 * to an ARN before the first write and rejects creation when the secret
 * already has a policy. Removing the stack policy leaves the secret intact.
 *
 * @see ../../../../refs/aws-api-models/models/secrets-manager/service/2017-10-17/secrets-manager-2017-10-17.json (GetResourcePolicy, PutResourcePolicy, and DeleteResourcePolicy)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (fromJsonString and toEquivalence)
 */
export class SecretsManagerResourcePolicy extends Context.Service<SecretsManagerResourcePolicy>()(
  "@nomoss/aws-provider/management/secretsmanager/resourcePolicy/SecretsManagerResourcePolicy",
  {
    make: Effect.gen(function* () {
      const secrets = yield* makeSecretsManagerClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const propsOf = (node: ResourceNode) =>
        model.decodeProps(node, AWSResourcePolicyRequestSchema);

      const declaredPolicy = (
        props: typeof AWSResourcePolicyRequestSchema.Type,
      ) =>
        Match.value(props.ResourcePolicy).pipe(
          Match.when(Match.string, decodeDocument),
          Match.orElse((document) => Effect.succeed(document)),
        );

      const lookup = (key: typeof identity.Type, node: ResourceNode) =>
        secrets.getResourcePolicy({ SecretId: key.Id }).pipe(
          Effect.flatMap(({ ResourcePolicy }) =>
            Option.fromUndefinedOr(ResourcePolicy).pipe(
              Option.map((value) =>
                Effect.zipWith(
                  decodeDocument(value),
                  propsOf(node).pipe(Effect.flatMap(declaredPolicy)),
                  (document, declared): typeof observation.Type => ({
                    ...key,
                    document,
                    declared,
                  }),
                ),
              ),
              Effect.transposeOption,
            ),
          ),
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        { identity, lookup, projectOutputs: Struct.pick(["Id"]) },
        "2 minutes",
      );

      const prepare = Effect.fn("SecretsManagerResourcePolicy.prepare")(
        function* (node: ResourceNode) {
          const props = yield* propsOf(node);

          const { ARN } = yield* secrets.describeSecret({
            SecretId: props.SecretId,
          });

          const key = yield* decodeIdentity({ Id: ARN });

          const document = yield* declaredPolicy(props);
          const ResourcePolicy = yield* encodeDocument(document);

          const request = yield* Schema.decodeUnknownEffect(
            PutResourcePolicyRequest,
          )({
            ...props,
            SecretId: key.Id,
            ResourcePolicy,
          });

          return { key, document, request, node };
        },
      );

      const owns = ({ document, declared }: typeof observation.Type) =>
        document !== undefined &&
        declared !== undefined &&
        equivalentDocument(document, declared);

      return lifecycle.direct({
        checkpoint: observation,
        prepare,

        create: ({ key, request, node }) =>
          lookup(key, node).pipe(
            Effect.filterOrFail(
              Option.isNone,
              () => new SecretResourcePolicyConflict(key),
            ),
            Effect.andThen(secrets.putResourcePolicy(request)),
            Effect.map(() => key),
          ),

        update: ({ request, document }, seen) =>
          Effect.succeed(seen).pipe(
            Effect.filterOrFail(
              ({ Id }) =>
                Id === request.SecretId &&
                (owns(seen) || owns({ ...seen, declared: document })),
              ({ Id }) => new SecretResourcePolicyConflict({ Id }),
            ),
            Effect.andThen(secrets.putResourcePolicy(request)),
          ),

        matches: ({ document }, seen) =>
          seen.document !== undefined &&
          equivalentDocument(document, seen.document),

        destroy: ({ Id }, seen) =>
          Effect.succeed(seen).pipe(
            Effect.filterOrFail(
              owns,
              () => new SecretResourcePolicyConflict({ Id }),
            ),
            Effect.andThen(secrets.deleteResourcePolicy({ SecretId: Id })),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    SecretsManagerResourcePolicy,
    SecretsManagerResourcePolicy.make,
  );
}
