import { makeAmplifyClient } from "@nomoss/aws-sdk/amplify";
import type { GetBackendEnvironmentResponseContent } from "@nomoss/aws-sdk/amplify/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Schema, Struct } from "effect";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import {
  AWSBackendEnvironmentOutputsSchema,
  AWSBackendEnvironmentRequestSchema,
} from "../../generated/resources/amplify/backendenvironment.js";
import {
  AmplifyAppId,
  amplifyRequests,
  backendEnvironmentOutputs,
  missing,
} from "./requests.js";

const identity = AWSBackendEnvironmentOutputsSchema.pipe(
  Schema.fieldsAssign({ Arn: AwsArn, AppId: AmplifyAppId }),
);
const observation = identity.pipe(
  Schema.fieldsAssign(
    Struct.pick(AWSBackendEnvironmentRequestSchema.fields, [
      "StackName",
      "DeploymentArtifacts",
    ]),
  ),
);

const observe =
  (AppId: string) =>
  ({ backendEnvironment }: GetBackendEnvironmentResponseContent) =>
    Schema.encodeEffect(backendEnvironmentOutputs)(backendEnvironment).pipe(
      Effect.map(Struct.assign({ AppId })),
      Effect.flatMap(Schema.decodeUnknownEffect(observation)),
    );

const request = Schema.decodeUnknownEffect(
  amplifyRequests.getBackendEnvironment,
);

/**
 * The AmplifyBackendEnvironmentPolicy service uses the owning app and
 * environment name to find the saved ARN. Amplify offers no update operation.
 * The stack removes the old environment before it reuses that name.
 *
 * @see ../../../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (GetBackendEnvironment and DeleteBackendEnvironment)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 */
export class AmplifyBackendEnvironmentPolicy extends Context.Service<AmplifyBackendEnvironmentPolicy>()(
  "@nomoss/aws-provider/management/amplify/backendEnvironment/AmplifyBackendEnvironmentPolicy",
  {
    make: Effect.gen(function* () {
      const amplify = yield* makeAmplifyClient;
      const resources = yield* ResourceLifecycle;
      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (saved) =>
            request(saved).pipe(
              Effect.flatMap(amplify.getBackendEnvironment),
              Effect.flatMap(observe(saved.AppId)),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) =>
            Struct.omit(seen, ["StackName", "DeploymentArtifacts"]),
        },
        "3 minutes",
      );

      return lifecycle.direct({
        checkpoint: identity,
        prepare: (node) =>
          Schema.decodeUnknownEffect(amplifyRequests.backendEnvironment)(
            node.props,
          ),
        create: (desired) =>
          amplify
            .createBackendEnvironment(desired)
            .pipe(Effect.flatMap(observe(desired.appId))),
        matches: (desired, seen) =>
          desired.environmentName === seen.EnvironmentName &&
          (desired.stackName === undefined ||
            desired.stackName === seen.StackName) &&
          (desired.deploymentArtifacts === undefined ||
            desired.deploymentArtifacts === seen.DeploymentArtifacts),
        destroy: (saved) =>
          request(saved).pipe(
            Effect.flatMap(amplify.deleteBackendEnvironment),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    AmplifyBackendEnvironmentPolicy,
    AmplifyBackendEnvironmentPolicy.make,
  );
}
