import { makeLambdaMicroVMsClient } from "@nomoss/aws-sdk/lambda-microvms";
import { GetMicrovmResponseContent } from "@nomoss/aws-sdk/lambda-microvms/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Option, Schema, Struct } from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import {
  AWSMicrovmOutputsSchema,
  AWSMicrovmRequestSchema,
} from "../../generated/resources/lambda/microvm.js";
import { resourceResponse } from "../resourceRequest.js";
import { makeLambdaResourceName } from "./identifiers.js";
import { microvmRunRequest } from "./microvmRequests.js";
import { lambdaIdentifierKeys } from "./resourceIdentifiers.js";

const identity = Schema.Struct({
  MicrovmId: AWSMicrovmOutputsSchema.fields.MicrovmId,
});
const observation = AWSMicrovmOutputsSchema.mapFields((fields) =>
  Struct.assign(fields, identity.fields),
);
const decode = resourceResponse(GetMicrovmResponseContent, observation);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

/**
 * The stack exposes a MicroVM after provisioning. Lambda can suspend it on
 * idle and terminate it when its declared maximum duration expires. Teardown
 * terminates the recorded instance without deleting its image.
 *
 * @see ../../../../refs/aws-api-models/models/lambda-microvms/service/2025-09-09/lambda-microvms-2025-09-09.json (RunMicrovm, GetMicrovm and TerminateMicrovm)
 */
export class LambdaMicrovmPolicy extends Context.Service<LambdaMicrovmPolicy>()(
  "@nomoss/aws-provider/management/lambda/microvm/LambdaMicrovmPolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaMicroVMsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const token = yield* makeLambdaResourceName;

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (saved) =>
            lambda
              .getMicrovm(Struct.renameKeys(saved, lambdaIdentifierKeys))
              .pipe(
                Effect.flatMap((reply) => decode(reply, {})),
                Effect.map(
                  Option.liftPredicate(({ State }) => State !== "TERMINATED"),
                ),
                Effect.catchIf(missing, () => Effect.succeedNone),
              ),
          ownership: {
            matches: (expected, observed) =>
              expected.MicrovmId === observed.MicrovmId,
            onMismatch: ({ MicrovmId }) =>
              new ResourceIdentityMismatch({
                property: "MicrovmId",
                expected: MicrovmId,
                actual: null,
              }),
          },
        },
        "15 minutes",
      );

      const prepare = Effect.fn("LambdaMicrovmPolicy.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* model.decodeProps(node, AWSMicrovmRequestSchema);
        const request = yield* Schema.decodeEffect(microvmRunRequest)(props);
        const clientToken = yield* token(node);

        return Struct.assign(request, { clientToken });
      });

      return lifecycle.direct({
        checkpoint: observation,
        prepare,
        create: (request) =>
          lambda
            .runMicrovm(request)
            .pipe(Effect.flatMap((reply) => decode(reply, {}))),
        matches: (_, seen) =>
          seen.State === "RUNNING" || seen.State === "SUSPENDED",
        destroy: ({ MicrovmId }) =>
          lambda
            .terminateMicrovm(
              Struct.renameKeys({ MicrovmId }, lambdaIdentifierKeys),
            )
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    LambdaMicrovmPolicy,
    LambdaMicrovmPolicy.make,
  );
}
