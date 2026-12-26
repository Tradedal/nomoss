import { makeCloudWatchLogsClient } from "@nomoss/aws-sdk/cloudwatch-logs";
import {
  DeliveryDestination,
  PutDeliveryDestinationRequest,
} from "@nomoss/aws-sdk/cloudwatch-logs/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Data, Effect, Layer, Option, Schema, Struct } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSDeliveryDestinationRequestSchema } from "../../generated/resources/logs/deliverydestination.js";

const identity = Schema.Struct({
  Name: AWSDeliveryDestinationRequestSchema.fields.Name,
});
const observation = Schema.Struct({
  ...identity.fields,
  Arn: Schema.NonEmptyString,
  destination: Schema.optionalKey(DeliveryDestination),
});
const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const decode = Schema.decodeUnknownEffect(observation);
const observe = (destination: DeliveryDestination | undefined) =>
  decode({ Name: destination?.name, Arn: destination?.arn, destination });

class DeliveryDestinationConflict extends Data.TaggedError(
  "DeliveryDestinationConflict",
)<{
  readonly message: string;
}> {}

/**
 * CloudWatchLogsDeliveryDestinationPolicy saves the ARN that a delivery needs.
 * PutDeliveryDestination can overwrite a destination with the same name, so
 * creation checks for an existing owner before it writes.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch-logs/service/2014-03-28/cloudwatch-logs-2014-03-28.json (PutDeliveryDestination)
 */
export class CloudWatchLogsDeliveryDestinationPolicy extends Context.Service<CloudWatchLogsDeliveryDestinationPolicy>()(
  "@nomoss/aws-provider/management/cloudwatchLogs/deliveryDestination/CloudWatchLogsDeliveryDestinationPolicy",
  {
    make: Effect.gen(function* () {
      const logs = yield* makeCloudWatchLogsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const lookup = ({ Name }: typeof identity.Type) =>
        logs.getDeliveryDestination({ name: Name }).pipe(
          Effect.flatMap(({ deliveryDestination }) =>
            observe(deliveryDestination),
          ),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.omit(["destination"]),
        },
        "3 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(
          node,
          AWSDeliveryDestinationRequestSchema,
        );
        yield* Effect.fail(
          new DeliveryDestinationConflict({
            message: "Manage destination policies and tags separately.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              props.DeliveryDestinationPolicy !== undefined ||
                props.Tags !== undefined,
            ),
          ),
        );

        return yield* Schema.decodeUnknownEffect(PutDeliveryDestinationRequest)(
          {
            name: props.Name,
            outputFormat: props.OutputFormat,
            deliveryDestinationType: props.DeliveryDestinationType,
            deliveryDestinationConfiguration: Option.fromUndefinedOr(
              props.DestinationResourceArn,
            ).pipe(
              Option.map((destinationResourceArn) => ({
                destinationResourceArn,
              })),
              Option.getOrUndefined,
            ),
          },
        );
      });

      return lifecycle.direct({
        checkpoint: observation,
        prepare,
        create: (input) =>
          lookup({ Name: input.name }).pipe(
            Effect.filterOrFail(
              Option.isNone,
              () =>
                new DeliveryDestinationConflict({
                  message: `Delivery destination ${input.name} already exists.`,
                }),
            ),
            Effect.andThen(logs.putDeliveryDestination(input)),
            Effect.flatMap(({ deliveryDestination }) =>
              observe(deliveryDestination),
            ),
          ),
        matches: (input, { destination }) =>
          destination?.name === input.name &&
          (input.outputFormat === undefined ||
            destination.outputFormat === input.outputFormat) &&
          (input.deliveryDestinationType === undefined ||
            destination.deliveryDestinationType ===
              input.deliveryDestinationType) &&
          destination.deliveryDestinationConfiguration
            ?.destinationResourceArn ===
            input.deliveryDestinationConfiguration?.destinationResourceArn,
        destroy: ({ Name }) =>
          logs
            .deleteDeliveryDestination({ name: Name })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudWatchLogsDeliveryDestinationPolicy,
    CloudWatchLogsDeliveryDestinationPolicy.make,
  );
}
