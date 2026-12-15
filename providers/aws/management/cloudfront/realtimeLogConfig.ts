import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Equal,
  Layer,
  Schema,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSRealtimeLogConfigRequestSchema } from "../../generated/resources/cloudfront/realtimelogconfig.js";

const identity = Schema.Struct({ Arn: AwsArn });
const observation = identity.mapFields(
  Struct.assign({
    Configuration: Schema.optionalKey(
      Schema.toType(CloudFront.CreateRealtimeLogConfigRequest),
    ),
  }),
);
const missing = AwsServiceError.hasCode("NoSuchRealtimeLogConfig");

/**
 * A cache behavior can keep its log configuration ARN while the stack
 * changes the percentage of requests logged or the fields sent to Kinesis.
 * Field order is part of the configuration because it determines the
 * column order in a log record.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (RealtimeLogConfig and UpdateRealtimeLogConfig)
 */
export class CloudFrontRealtimeLogConfigPolicy extends Context.Service<CloudFrontRealtimeLogConfigPolicy>()(
  "@nomoss/aws-provider/management/cloudfront/realtimeLogConfig/CloudFrontRealtimeLogConfigPolicy",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const decodeResult = ({
        RealtimeLogConfig,
      }: CloudFront.GetRealtimeLogConfigResult) =>
        Effect.fromNullishOr(RealtimeLogConfig).pipe(
          Effect.flatMap(({ ARN, ...Configuration }) =>
            Schema.decodeUnknownEffect(observation)({
              Arn: ARN,
              Configuration,
            }),
          ),
        );
      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Arn }) =>
            cloudFront.getRealtimeLogConfig({ ARN: Arn }).pipe(
              Effect.flatMap(decodeResult),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: (saved, actual) => saved.Arn === actual.Arn,
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
          projectOutputs: Struct.pick(["Arn"]),
        },
        "2 minutes",
      );

      const prepare = (node: ResourceNode) =>
        model.decodeProps(node, AWSRealtimeLogConfigRequestSchema).pipe(
          Effect.flatMap(({ EndPoints, ...props }) =>
            Schema.decodeUnknownEffect(
              Schema.toType(CloudFront.CreateRealtimeLogConfigRequest),
            )({
              ...props,
              EndPoints: Arr.map(
                EndPoints,
                ({
                  StreamType,
                  KinesisStreamConfig: { RoleArn, StreamArn },
                }) => ({
                  StreamType,
                  KinesisStreamConfig: {
                    RoleARN: RoleArn,
                    StreamARN: StreamArn,
                  },
                }),
              ),
            }),
          ),
        );
      const matches = (
        desired: CloudFront.CreateRealtimeLogConfigRequest,
        actual: typeof observation.Type,
      ) => Equal.equals(desired, actual.Configuration);

      return lifecycle.direct({
        checkpoint: observation,
        prepare,
        create: (desired) =>
          cloudFront
            .createRealtimeLogConfig(desired)
            .pipe(Effect.flatMap(decodeResult)),
        update: (desired, actual) =>
          cloudFront
            .updateRealtimeLogConfig(
              Struct.assign(Struct.omit(desired, ["Name"]), {
                ARN: actual.Arn,
              }),
            )
            .pipe(Effect.when(Effect.succeed(!matches(desired, actual)))),
        matches,
        destroy: ({ Arn }) =>
          cloudFront
            .deleteRealtimeLogConfig({ ARN: Arn })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudFrontRealtimeLogConfigPolicy,
    CloudFrontRealtimeLogConfigPolicy.make,
  );
}
