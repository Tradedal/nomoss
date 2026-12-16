import { makeSecretsManagerClient } from "@nomoss/aws-sdk/secrets-manager";
import {
  DescribeSecretResponse,
  RotateSecretRequest,
} from "@nomoss/aws-sdk/secrets-manager/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Option,
  Schema,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSRotationScheduleRequestSchema } from "../../generated/resources/secretsmanager/rotationschedule.js";

const identity = Schema.Struct({ Id: AwsArn });

const observation = identity.pipe(
  Schema.fieldsAssign({ secret: Schema.optionalKey(DescribeSecretResponse) }),
);

const decodeIdentity = Schema.decodeUnknownEffect(identity);

const decodeRequest = Schema.decodeUnknownEffect(
  RotateSecretRequest.pipe(
    Schema.encodeKeys({ RotateImmediately: "RotateImmediatelyOnUpdate" }),
  ),
);

const missing = AwsServiceError.hasCode("ResourceNotFoundException");

const settings = [
  "RotationLambdaARN",
  "RotationRules",
  "ExternalSecretRotationMetadata",
  "ExternalSecretRotationRoleArn",
] as const;

class SecretRotationConfigurationRejected extends Data.TaggedError(
  "SecretRotationConfigurationRejected",
)<{ readonly message: string }> {}

class SecretRotationAlreadyEnabled extends Data.TaggedError(
  "SecretRotationAlreadyEnabled",
)<typeof identity.Type> {}

const matchesRotation = (
  requested: RotateSecretRequest,
  seen: DescribeSecretResponse,
) => {
  const settingsKeys = Struct.keys(
    Struct.pick(requested, [
      "RotationLambdaARN",
      "ExternalSecretRotationMetadata",
      "ExternalSecretRotationRoleArn",
    ]),
  );

  const requestedRules = Struct.keys(requested.RotationRules ?? {});

  return (
    seen.RotationEnabled === true &&
    settingsKeys.every((key) => Equal.equals(requested[key], seen[key])) &&
    requestedRules.every((key) =>
      Equal.equals(requested.RotationRules?.[key], seen.RotationRules?.[key]),
    )
  );
};

/**
 * Rotation is a setting of the secret identified by the provider ARN.
 * Cancelling it leaves the secret and its versions in place. Hosted rotation
 * functions must be created separately before declaring this schedule.
 *
 * @see ../../../../refs/aws-api-models/models/secrets-manager/service/2017-10-17/secrets-manager-2017-10-17.json (RotateSecret, DescribeSecret, and CancelRotateSecret)
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-secretsmanager/README.md (Hosted rotation)
 */
export class SecretsManagerRotationSchedulePolicy extends Context.Service<SecretsManagerRotationSchedulePolicy>()(
  "@nomoss/aws-provider/management/secretsmanager/rotationSchedule/SecretsManagerRotationSchedulePolicy",
  {
    make: Effect.gen(function* () {
      const secrets = yield* makeSecretsManagerClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const lookup = ({ Id }: typeof identity.Type) =>
        secrets.describeSecret({ SecretId: Id }).pipe(
          Effect.map((secret) =>
            Option.liftPredicate(
              secret,
              (seen) => seen.RotationEnabled === true,
            ).pipe(
              Option.map((secret): typeof observation.Type => ({ Id, secret })),
            ),
          ),
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        { identity, lookup, projectOutputs: Struct.pick(["Id"]) },
        "2 minutes",
      );

      const propsOf = (node: ResourceNode) =>
        model.decodeProps(node, AWSRotationScheduleRequestSchema);

      const prepare = Effect.fn("SecretsManagerRotationSchedulePolicy.prepare")(
        function* (node: ResourceNode, update: Option.Option<ResourceUpdate>) {
          const props = yield* propsOf(node);

          yield* Effect.fail(
            new SecretRotationConfigurationRejected({
              message:
                "Declare an existing rotation Lambda ARN or external rotation settings. HostedRotationLambda requires the CloudFormation transform.",
            }),
          ).pipe(
            Effect.when(
              Effect.succeed(props.HostedRotationLambda !== undefined),
            ),
          );

          const prior = yield* Option.map(update, ({ current }) =>
            propsOf(current),
          ).pipe(Effect.transposeOption);

          const removed = Option.exists(prior, (before) =>
            settings.some(
              (key) => before[key] !== undefined && props[key] === undefined,
            ),
          );

          yield* Effect.fail(
            new SecretRotationConfigurationRejected({
              message:
                "Supply replacement rotation settings for fields previously managed by the stack.",
            }),
          ).pipe(Effect.when(Effect.succeed(removed)));

          const { ARN } = yield* secrets.describeSecret({
            SecretId: props.SecretId,
          });

          const key = yield* decodeIdentity({ Id: ARN });

          const request = yield* decodeRequest({ ...props, SecretId: key.Id });

          return { key, request };
        },
      );

      return lifecycle.direct({
        checkpoint: observation,
        prepare,

        create: ({ key, request }) =>
          lookup(key).pipe(
            Effect.filterOrFail(
              Option.isNone,
              () => new SecretRotationAlreadyEnabled(key),
            ),
            Effect.andThen(secrets.rotateSecret(request)),
            Effect.map(() => key),
          ),

        update: ({ request }, { Id }) =>
          secrets.rotateSecret({ ...request, SecretId: Id }),

        matches: ({ request }, { secret }) =>
          secret !== undefined && matchesRotation(request, secret),

        destroy: ({ Id }) =>
          secrets
            .cancelRotateSecret({ SecretId: Id })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    SecretsManagerRotationSchedulePolicy,
    SecretsManagerRotationSchedulePolicy.make,
  );
}
