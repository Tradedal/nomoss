import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import {
  Cors,
  CreateFunctionUrlConfigRequest,
  GetFunctionUrlConfigResponseContent,
  InvokeMode,
} from "@nomoss/aws-sdk/lambda/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Equal, Layer, Schema, Struct } from "effect";
import {
  ResourceIdentityMismatch,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { resourceRequest } from "../resourceRequest.js";

/**
 * The identity schema includes the URL because a replacement can reuse the
 * function ARN. The stack can edit or remove the URL only while both match.
 */
const identity = Schema.Struct({
  FunctionArn: AwsArn,
  FunctionUrl: GetFunctionUrlConfigResponseContent.fields.FunctionUrl.pipe(
    Schema.brand("AwsLambdaFunctionUrl"),
  ),
});

const observation = identity.mapFields(
  Struct.assign({
    configuration: Schema.optionalKey(
      Schema.toType(GetFunctionUrlConfigResponseContent),
    ),
  }),
);

const decodeIdentity = Schema.decodeUnknownEffect(identity);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

/**
 * The request schema supplies reset values for settings that Lambda retains
 * when omitted. An empty CORS object clears withdrawn origins, and BUFFERED
 * restores the default delivery mode.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (UpdateFunctionUrlConfig)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (withDecodingDefaultKey)
 */
const request = resourceRequest(
  CreateFunctionUrlConfigRequest.pipe(
    Schema.fieldsAssign({
      Cors: Cors.pipe(Schema.withDecodingDefaultKey(Effect.succeed({}))),
      InvokeMode: InvokeMode.pipe(
        Schema.withDecodingDefaultKey(Effect.succeed("BUFFERED")),
      ),
    }),
  ),
  { FunctionName: "TargetFunctionArn" },
);
const decodeRequest = Schema.decodeUnknownEffect(request, {
  onExcessProperty: "error",
});

/**
 * The LambdaUrlPolicy service uses the ARN Lambda returns to address the same
 * function or alias during a later read or teardown. A stack can manage each
 * URL and its invocation grants independently.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (CreateFunctionUrlConfig and GetFunctionUrlConfig)
 */
export class LambdaUrlPolicy extends Context.Service<LambdaUrlPolicy>()(
  "@nomoss/aws-provider/management/lambda/url/LambdaUrlPolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaClient;
      const resources = yield* ResourceLifecycle;

      const lookup = ({ FunctionArn }: typeof identity.Type) =>
        lambda.getFunctionUrlConfig({ FunctionName: FunctionArn }).pipe(
          Effect.flatMap((configuration) =>
            Schema.decodeUnknownEffect(observation)(
              Struct.assign(configuration, { configuration }),
            ),
          ),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["FunctionArn", "FunctionUrl"]),
          ownership: {
            matches: (saved, current) =>
              saved.FunctionArn === current.FunctionArn &&
              saved.FunctionUrl === current.FunctionUrl,
            onMismatch: ({ FunctionUrl }) =>
              new ResourceIdentityMismatch({
                property: "FunctionUrl",
                expected: FunctionUrl,
                actual: null,
              }),
          },
        },
        "2 minutes",
      );

      return lifecycle.direct({
        checkpoint: identity,

        prepare: (node: ResourceNode) => decodeRequest(node.props),

        create: (desired) =>
          lambda
            .createFunctionUrlConfig(desired)
            .pipe(Effect.flatMap(decodeIdentity)),

        update: (desired) => lambda.updateFunctionUrlConfig(desired),

        matches: (desired, { configuration }) =>
          configuration?.AuthType === desired.AuthType &&
          (configuration.InvokeMode ?? "BUFFERED") === desired.InvokeMode &&
          Equal.equals(configuration.Cors ?? {}, desired.Cors),

        destroy: ({ FunctionArn }) =>
          lambda
            .deleteFunctionUrlConfig({ FunctionName: FunctionArn })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(LambdaUrlPolicy, LambdaUrlPolicy.make);
}
