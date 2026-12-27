import { makeCloudWatchClient } from "@nomoss/aws-sdk/cloudwatch";
import * as Api from "@nomoss/aws-sdk/cloudwatch/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  DateTime,
  Effect,
  Equal,
  Layer,
  Option,
  Predicate,
  Record,
  Schema,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSMetricStreamRequestSchema } from "../../generated/resources/cloudwatch/metricstream.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { cloudWatchTagging } from "./tagging.js";

const identity = Schema.Struct({
  Name: Api.MetricStreamName.pipe(Schema.brand("AwsMetricStreamName")),
  Arn: AwsArn,
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    stream: Schema.optionalKey(Api.GetMetricStreamOutput),
    Tags: Schema.optionalKey(Schema.Array(Api.Tag)),
  }),
);

const decode = Schema.decodeUnknownEffect(observation);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

class MetricStreamAlreadyExists extends Data.TaggedError(
  "MetricStreamAlreadyExists",
)<{ readonly streamName: string }> {}

const timestamp = (seconds: number | undefined) =>
  Option.fromUndefinedOr(seconds).pipe(
    Option.flatMap((value) => DateTime.make(value * 1000)),
    Option.map(DateTime.formatIso),
    Option.getOrUndefined,
  );

/**
 * The MetricStreamPolicy service confirms the Firehose destination and
 * filters before a dependent resource can use the stream ARN. CloudWatch
 * handles changes to tags separately after the stream exists.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch/service/2010-08-01/cloudwatch-2010-08-01.json (GetMetricStream, PutMetricStream and DeleteMetricStream)
 * @see ../../../../refs/effect/packages/effect/src/DateTime.ts (make and formatIso)
 */
export class MetricStreamPolicy extends Context.Service<MetricStreamPolicy>()(
  "@nomoss/aws-provider/management/cloudwatch/metricStream/MetricStreamPolicy",
  {
    make: Effect.gen(function* () {
      const cloudwatch = yield* makeCloudWatchClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const generate = yield* makeAwsResourceName;
      const tags = yield* cloudWatchTagging;

      const get = (Name: string) =>
        cloudwatch.getMetricStream({ Name }).pipe(
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const observe = Effect.fnUntraced(function* (
        stream: Api.GetMetricStreamOutput,
      ) {
        const id = yield* Schema.decodeUnknownEffect(identity)(stream);

        const Tags = yield* tags.read(id.Arn);

        return yield* decode({ ...id, stream, Tags });
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Name }) =>
            get(Name).pipe(
              Effect.flatMap((found) =>
                found.pipe(Option.map(observe), Effect.transposeOption),
              ),
            ),
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
          projectOutputs: ({ Name, Arn, stream }) =>
            Record.filter(
              {
                Name,
                Arn,
                State: stream?.State,
                CreationDate: timestamp(stream?.CreationDate),
                LastUpdateDate: timestamp(stream?.LastUpdateDate),
              },
              Predicate.isNotUndefined,
            ),
        },
        "3 minutes",
      );

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const props = yield* model.decodeProps(
          node,
          AWSMetricStreamRequestSchema,
        );
        const Name = yield* resolveAwsResourceName(generate, node, props.Name);

        const request = yield* Schema.decodeUnknownEffect(
          Api.PutMetricStreamInput,
        )({
          ...props,
          Name,
          IncludeLinkedAccountsMetrics:
            props.IncludeLinkedAccountsMetrics ?? false,
        });

        const prior = yield* update.pipe(
          Option.map(({ current }) =>
            model.decodeProps(current, AWSMetricStreamRequestSchema),
          ),
          Effect.transposeOption,
        );

        const desired = yield* tags.prepare(request.Tags ?? []);
        const previous = yield* tags.prepare(
          Option.getOrUndefined(prior)?.Tags ?? [],
        );

        return { request, change: tags.reconcile(desired, previous) };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ request }) =>
          get(request.Name).pipe(
            Effect.filterOrFail(
              Option.isNone,
              () => new MetricStreamAlreadyExists({ streamName: request.Name }),
            ),
            Effect.andThen(cloudwatch.putMetricStream(request)),
            Effect.flatMap(({ Arn }) => decode({ Name: request.Name, Arn })),
          ),
        update: ({ request, change }, { Arn, Tags }) =>
          cloudwatch
            .putMetricStream(Struct.omit(request, ["Tags"]))
            .pipe(Effect.andThen(tags.write(Arn, Tags ?? [], change))),
        matches: ({ request, change }, { stream, Tags }) =>
          stream?.State === "running" &&
          stream.FirehoseArn === request.FirehoseArn &&
          stream.RoleArn === request.RoleArn &&
          stream.OutputFormat === request.OutputFormat &&
          (stream.IncludeLinkedAccountsMetrics ?? false) ===
            request.IncludeLinkedAccountsMetrics &&
          Equal.equals(
            stream.IncludeFilters ?? [],
            request.IncludeFilters ?? [],
          ) &&
          Equal.equals(
            stream.ExcludeFilters ?? [],
            request.ExcludeFilters ?? [],
          ) &&
          Equal.equals(
            stream.StatisticsConfigurations ?? [],
            request.StatisticsConfigurations ?? [],
          ) &&
          change.matches(Tags ?? []),
        destroy: ({ Name }) =>
          cloudwatch
            .deleteMetricStream({ Name })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    MetricStreamPolicy,
    MetricStreamPolicy.make,
  );
}
