import { makeCloudWatchLogsClient } from "@nomoss/aws-sdk/cloudwatch-logs";
import {
  CreateDeliveryRequest,
  Delivery,
  DeliveryId,
  UpdateDeliveryConfigurationRequest,
} from "@nomoss/aws-sdk/cloudwatch-logs/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Effect,
  Equal,
  Layer,
  Match,
  Predicate,
  Record,
  Schema,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSDeliveryRequestSchema } from "../../generated/resources/logs/delivery.js";
import { resourceRequest } from "../resourceRequest.js";

const identity = Schema.Struct({ DeliveryId });
const observation = Schema.Struct({
  ...identity.fields,
  Arn: Schema.NonEmptyString,
  DeliveryDestinationType: Delivery.fields.deliveryDestinationType,
  delivery: Schema.optionalKey(Delivery),
});
const decode = Schema.decodeUnknownEffect(observation);
const observe = (delivery: Delivery | undefined) =>
  decode({
    DeliveryId: delivery?.id,
    Arn: delivery?.arn,
    DeliveryDestinationType: delivery?.deliveryDestinationType,
    delivery,
  });

const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const request = resourceRequest(CreateDeliveryRequest);

/**
 * CloudWatchLogsDeliveryPolicy checks record fields in order because W3C
 * readers assign each column by position. Changing the source or destination
 * requires a new delivery. The existing ID accepts format and path changes.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch-logs/service/2014-03-28/cloudwatch-logs-2014-03-28.json (UpdateDeliveryConfiguration)
 */
export class CloudWatchLogsDeliveryPolicy extends Context.Service<CloudWatchLogsDeliveryPolicy>()(
  "@nomoss/aws-provider/management/cloudwatchLogs/delivery/CloudWatchLogsDeliveryPolicy",
  {
    make: Effect.gen(function* () {
      const logs = yield* makeCloudWatchLogsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const lookup = ({ DeliveryId }: typeof identity.Type) =>
        logs.getDelivery({ id: DeliveryId }).pipe(
          Effect.flatMap(({ delivery }) => observe(delivery)),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.omit(["delivery"]),
        },
        "3 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(node, AWSDeliveryRequestSchema);
        const { S3SuffixPath, S3EnableHiveCompatiblePath } = props;

        const s3 = Record.filter(
          {
            suffixPath: S3SuffixPath,
            enableHiveCompatiblePath: S3EnableHiveCompatiblePath,
          },
          Predicate.isNotUndefined,
        );

        return yield* Match.value(s3).pipe(
          Match.when(Record.isEmptyRecord, () => props),
          Match.orElse((S3DeliveryConfiguration) => ({
            ...props,
            S3DeliveryConfiguration,
          })),
          Schema.decodeUnknownEffect(request),
        );
      });

      return lifecycle.direct({
        checkpoint: observation,
        prepare,
        create: (input) =>
          logs
            .createDelivery(input)
            .pipe(Effect.flatMap(({ delivery }) => observe(delivery))),
        update: (input, { DeliveryId }) =>
          Schema.decodeEffect(UpdateDeliveryConfigurationRequest)({
            ...input,
            id: DeliveryId,
          }).pipe(Effect.flatMap(logs.updateDeliveryConfiguration)),
        matches: (input, { delivery }) =>
          delivery?.deliverySourceName === input.deliverySourceName &&
          delivery.deliveryDestinationArn === input.deliveryDestinationArn &&
          (input.recordFields === undefined ||
            Equal.equals(input.recordFields, delivery.recordFields)) &&
          (input.fieldDelimiter === undefined ||
            input.fieldDelimiter === delivery.fieldDelimiter) &&
          (input.s3DeliveryConfiguration?.suffixPath === undefined ||
            input.s3DeliveryConfiguration.suffixPath ===
              delivery.s3DeliveryConfiguration?.suffixPath) &&
          (input.s3DeliveryConfiguration?.enableHiveCompatiblePath ===
            undefined ||
            input.s3DeliveryConfiguration.enableHiveCompatiblePath ===
              delivery.s3DeliveryConfiguration?.enableHiveCompatiblePath),
        destroy: ({ DeliveryId }) =>
          logs
            .deleteDelivery({ id: DeliveryId })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudWatchLogsDeliveryPolicy,
    CloudWatchLogsDeliveryPolicy.make,
  );
}
