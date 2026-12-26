import { makeCloudWatchLogsClient } from "@nomoss/aws-sdk/cloudwatch-logs";
import {
  DeliverySource,
  PutDeliverySourceRequest,
} from "@nomoss/aws-sdk/cloudwatch-logs/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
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
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSDeliverySourceRequestSchema } from "../../generated/resources/logs/deliverysource.js";
import { resourceRequest, resourceResponse } from "../resourceRequest.js";

const identity = Schema.Struct({
  Name: AWSDeliverySourceRequestSchema.fields.Name,
});
const observation = Schema.Struct({
  ...identity.fields,
  Arn: Schema.NonEmptyString,
  ResourceArns: DeliverySource.fields.resourceArns,
  Service: DeliverySource.fields.service,
  Status: DeliverySource.fields.status,
  StatusReason: DeliverySource.fields.statusReason,
  source: Schema.optionalKey(DeliverySource),
});

const response = resourceResponse(DeliverySource, observation);
const request = resourceRequest(PutDeliverySourceRequest);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

class DeliverySourceConflict extends Data.TaggedError(
  "DeliverySourceConflict",
)<{
  readonly message: string;
}> {}

/**
 * CloudWatchLogsDeliverySourcePolicy checks the name before creation because
 * PutDeliverySource also changes existing sources. CloudFront can start delivery
 * once the source lists its distribution and reports an active status.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch-logs/service/2014-03-28/cloudwatch-logs-2014-03-28.json (PutDeliverySource and GetDeliverySource)
 */
export class CloudWatchLogsDeliverySourcePolicy extends Context.Service<CloudWatchLogsDeliverySourcePolicy>()(
  "@nomoss/aws-provider/management/cloudwatchLogs/deliverySource/CloudWatchLogsDeliverySourcePolicy",
  {
    make: Effect.gen(function* () {
      const logs = yield* makeCloudWatchLogsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const observe = (source: DeliverySource | undefined) =>
        Effect.fromNullishOr(source).pipe(
          Effect.flatMap((source) => response(source, { source })),
        );

      const lookup = ({ Name }: typeof identity.Type) =>
        logs.getDeliverySource({ name: Name }).pipe(
          Effect.flatMap(({ deliverySource }) => observe(deliverySource)),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.omit(["source"]),
        },
        "3 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(
          node,
          AWSDeliverySourceRequestSchema,
        );
        return yield* Schema.decodeUnknownEffect(request)(props);
      });

      return lifecycle.direct({
        definitiveRejection: AwsServiceError.hasCode(
          "ConflictException",
          "ValidationException",
        ),
        checkpoint: observation,
        prepare,
        create: (input) =>
          lookup({ Name: input.name }).pipe(
            Effect.filterOrFail(
              Option.isNone,
              () =>
                new DeliverySourceConflict({
                  message: `Delivery source ${input.name} already exists.`,
                }),
            ),
            Effect.andThen(logs.putDeliverySource(input)),
            Effect.flatMap(({ deliverySource }) => observe(deliverySource)),
          ),
        update: (input) => logs.putDeliverySource(input),
        matches: (input, seen) =>
          seen.Name === input.name &&
          seen.Status !== "INACTIVE" &&
          seen.ResourceArns?.includes(input.resourceArn) === true &&
          seen.source?.logType === input.logType &&
          Equal.equals(
            seen.source.deliverySourceConfiguration ?? {},
            input.deliverySourceConfiguration ?? {},
          ),
        destroy: ({ Name }) =>
          logs
            .deleteDeliverySource({ name: Name })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudWatchLogsDeliverySourcePolicy,
    CloudWatchLogsDeliverySourcePolicy.make,
  );
}
