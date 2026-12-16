import { makeCloudWatchLogsClient } from "@nomoss/aws-sdk/cloudwatch-logs";
import {
  Distribution,
  MetricFilter,
  MetricTransformation,
  PutMetricFilterRequest,
  PutSubscriptionFilterRequest,
  StandardUnit,
  SubscriptionFilter,
} from "@nomoss/aws-sdk/cloudwatch-logs/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSMetricFilterRequestSchema } from "../../generated/resources/logs/metricfilter.js";
import { AWSSubscriptionFilterRequestSchema } from "../../generated/resources/logs/subscriptionfilter.js";
import { unorderedStrings } from "../cloudwatch/settings.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";

const identity = Schema.Struct({
  LogGroupName: PutMetricFilterRequest.fields.logGroupName.pipe(
    Schema.brand("AwsCloudWatchLogGroupName"),
  ),
  FilterName: PutMetricFilterRequest.fields.filterName.pipe(
    Schema.brand("AwsCloudWatchLogsFilterName"),
  ),
});
const decodeIdentity = Schema.decodeUnknownEffect(identity);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const lookupRequest = ({ LogGroupName, FilterName }: typeof identity.Type) => ({
  logGroupName: LogGroupName,
  filterNamePrefix: FilterName,
});
const deleteRequest = ({ LogGroupName, FilterName }: typeof identity.Type) => ({
  logGroupName: LogGroupName,
  filterName: FilterName,
});

class CloudWatchLogsFilterAlreadyExists extends Data.TaggedError(
  "CloudWatchLogsFilterAlreadyExists",
)<typeof identity.Type> {}

const metricTransformation = MetricTransformation.pipe(
  Schema.encodeKeys({
    metricName: "MetricName",
    metricNamespace: "MetricNamespace",
    metricValue: "MetricValue",
    defaultValue: "DefaultValue",
    dimensions: "Dimensions",
    unit: "Unit",
  }),
);
const metricRequest = PutMetricFilterRequest.mapFields(
  Struct.assign({ metricTransformations: Schema.Array(metricTransformation) }),
).pipe(
  Schema.encodeKeys({
    logGroupName: "LogGroupName",
    filterName: "FilterName",
    filterPattern: "FilterPattern",
    metricTransformations: "MetricTransformations",
    applyOnTransformedLogs: "ApplyOnTransformedLogs",
    fieldSelectionCriteria: "FieldSelectionCriteria",
    emitSystemFieldDimensions: "EmitSystemFieldDimensions",
  }),
);
const decodeMetricRequest = Schema.decodeUnknownEffect(metricRequest);
const metricFields = Struct.keys(
  Struct.omit(PutMetricFilterRequest.fields, ["logGroupName", "filterName"]),
);
/**
 * A filter uses the original log events by default. An omitted list adds no
 * system fields, and a metric transformation without a unit uses None.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch-logs/service/2014-03-28/cloudwatch-logs-2014-03-28.json (PutMetricFilter, PutSubscriptionFilter, and MetricTransformation)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (withDecodingDefaultTypeKey and toEquivalence)
 */
const defaults = {
  transformedLogs: MetricFilter.fields.applyOnTransformedLogs.schema.pipe(
    Schema.withDecodingDefaultTypeKey(Effect.succeed(false)),
  ),
  emittedFields: MetricFilter.fields.emitSystemFieldDimensions.schema.pipe(
    Schema.overrideToEquivalence(() => unorderedStrings),
    Schema.withDecodingDefaultTypeKey(Effect.succeed([])),
  ),
  metricUnit: StandardUnit.pipe(
    Schema.withDecodingDefaultTypeKey(Effect.succeed("None")),
  ),
  distribution: Distribution.pipe(
    Schema.withDecodingDefaultTypeKey(Effect.succeed("ByLogStream")),
  ),
};
const metricSettings = MetricFilter.mapFields(Struct.pick(metricFields)).pipe(
  Schema.fieldsAssign({
    applyOnTransformedLogs: defaults.transformedLogs,
    emitSystemFieldDimensions: defaults.emittedFields,
    metricTransformations: Schema.optionalKey(
      Schema.Array(
        MetricTransformation.pipe(
          Schema.fieldsAssign({ unit: defaults.metricUnit }),
        ),
      ),
    ),
  }),
);
const decodeMetricSettings = Schema.decodeUnknownEffect(metricSettings);
const equivalentMetric = Schema.toEquivalence(metricSettings);
const metricObservation = identity.pipe(
  Schema.fieldsAssign({
    filter: Schema.optionalKey(Schema.toType(metricSettings)),
  }),
);

const subscriptionRequest = PutSubscriptionFilterRequest.pipe(
  Schema.encodeKeys({
    logGroupName: "LogGroupName",
    filterName: "FilterName",
    filterPattern: "FilterPattern",
    destinationArn: "DestinationArn",
    roleArn: "RoleArn",
    distribution: "Distribution",
    applyOnTransformedLogs: "ApplyOnTransformedLogs",
    fieldSelectionCriteria: "FieldSelectionCriteria",
    emitSystemFields: "EmitSystemFields",
  }),
);
const decodeSubscriptionRequest =
  Schema.decodeUnknownEffect(subscriptionRequest);
const subscriptionFields = Struct.keys(
  Struct.omit(PutSubscriptionFilterRequest.fields, [
    "logGroupName",
    "filterName",
  ]),
);
const subscriptionSettings = SubscriptionFilter.mapFields(
  Struct.pick(subscriptionFields),
).pipe(
  Schema.fieldsAssign({
    distribution: defaults.distribution,
    applyOnTransformedLogs: defaults.transformedLogs,
    emitSystemFields: defaults.emittedFields,
  }),
);
const decodeSubscriptionSettings =
  Schema.decodeUnknownEffect(subscriptionSettings);
const equivalentSubscription = Schema.toEquivalence(subscriptionSettings);
const subscriptionObservation = identity.pipe(
  Schema.fieldsAssign({
    filter: Schema.optionalKey(Schema.toType(subscriptionSettings)),
  }),
);

/**
 * The CloudWatchMetricFilterPolicy service owns a named metric filter within
 * a log group. Updating its extraction rule leaves the source group and other
 * filters in place. AWS gives an omitted metric unit the value None.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch-logs/service/2014-03-28/cloudwatch-logs-2014-03-28.json (PutMetricFilter and MetricTransformation)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 */
export class CloudWatchMetricFilterPolicy extends Context.Service<CloudWatchMetricFilterPolicy>()(
  "@nomoss/aws-provider/management/cloudwatchLogs/filters/CloudWatchMetricFilterPolicy",
  {
    make: Effect.gen(function* () {
      const logs = yield* makeCloudWatchLogsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const nameFor = yield* makeAwsResourceName;

      const lookup = (key: typeof identity.Type) =>
        logs.describeMetricFiltersPages(lookupRequest(key)).pipe(
          Stream.flatMap(({ metricFilters }) =>
            Stream.fromIterable(metricFilters ?? []),
          ),
          Stream.filter(({ filterName }) => filterName === key.FilterName),
          Stream.mapEffect((filter) =>
            decodeMetricSettings(filter).pipe(
              Effect.map((filter): typeof metricObservation.Type => ({
                ...key,
                filter,
              })),
            ),
          ),
          Stream.runHead,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["LogGroupName", "FilterName"]),
        },
        "2 minutes",
      );

      const prepare = Effect.fn("CloudWatchMetricFilterPolicy.prepare")(
        function* (node: ResourceNode) {
          const props = yield* model.decodeProps(
            node,
            AWSMetricFilterRequestSchema,
          );
          const FilterName = yield* resolveAwsResourceName(
            nameFor,
            node,
            props.FilterName,
          );
          const key = yield* decodeIdentity({ ...props, FilterName });

          const MetricTransformations = Arr.map(
            props.MetricTransformations,
            ({ Dimensions, ...transformation }) =>
              Option.match(Option.fromUndefinedOr(Dimensions), {
                onNone: () => transformation,
                onSome: (dimensions) => ({
                  ...transformation,
                  Dimensions: Record.fromEntries(
                    Arr.map(
                      dimensions,
                      ({ Key, Value }) => [Key, Value] as const,
                    ),
                  ),
                }),
              }),
          );
          const request = yield* decodeMetricRequest({
            ...props,
            FilterName,
            MetricTransformations,
          });
          const expected = yield* decodeMetricSettings(request);

          return { key, request, expected };
        },
      );

      return lifecycle.direct({
        checkpoint: metricObservation,
        prepare,
        create: ({ key, request }) =>
          lookup(key).pipe(
            Effect.filterOrFail(
              Option.isNone,
              () => new CloudWatchLogsFilterAlreadyExists(key),
            ),
            Effect.andThen(logs.putMetricFilter(request)),
            Effect.map(() => key),
          ),
        update: ({ request }, saved) =>
          logs.putMetricFilter({ ...request, ...deleteRequest(saved) }),
        matches: ({ expected }, { filter }) =>
          filter !== undefined && equivalentMetric(expected, filter),
        destroy: (key) =>
          logs
            .deleteMetricFilter(deleteRequest(key))
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudWatchMetricFilterPolicy,
    CloudWatchMetricFilterPolicy.make,
  );
}

/**
 * The CloudWatchSubscriptionFilterPolicy service changes delivery for one
 * named subscription within a log group. Deliveries configured by another
 * subscription on that group remain in place when this filter is removed.
 *
 * @see ../../../../refs/aws-api-models/models/cloudwatch-logs/service/2014-03-28/cloudwatch-logs-2014-03-28.json (PutSubscriptionFilter and DeleteSubscriptionFilter)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 */
export class CloudWatchSubscriptionFilterPolicy extends Context.Service<CloudWatchSubscriptionFilterPolicy>()(
  "@nomoss/aws-provider/management/cloudwatchLogs/filters/CloudWatchSubscriptionFilterPolicy",
  {
    make: Effect.gen(function* () {
      const logs = yield* makeCloudWatchLogsClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const nameFor = yield* makeAwsResourceName;

      const lookup = (key: typeof identity.Type) =>
        logs.describeSubscriptionFiltersPages(lookupRequest(key)).pipe(
          Stream.flatMap(({ subscriptionFilters }) =>
            Stream.fromIterable(subscriptionFilters ?? []),
          ),
          Stream.filter(({ filterName }) => filterName === key.FilterName),
          Stream.mapEffect((filter) =>
            decodeSubscriptionSettings(filter).pipe(
              Effect.map((filter): typeof subscriptionObservation.Type => ({
                ...key,
                filter,
              })),
            ),
          ),
          Stream.runHead,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["LogGroupName", "FilterName"]),
        },
        "2 minutes",
      );

      const prepare = Effect.fn("CloudWatchSubscriptionFilterPolicy.prepare")(
        function* (node: ResourceNode) {
          const props = yield* model.decodeProps(
            node,
            AWSSubscriptionFilterRequestSchema,
          );
          const FilterName = yield* resolveAwsResourceName(
            nameFor,
            node,
            props.FilterName,
          );
          const key = yield* decodeIdentity({ ...props, FilterName });
          const request = yield* decodeSubscriptionRequest({
            ...props,
            FilterName,
          });
          const expected = yield* decodeSubscriptionSettings(request);

          return { key, request, expected };
        },
      );

      return lifecycle.direct({
        checkpoint: subscriptionObservation,
        prepare,
        create: ({ key, request }) =>
          lookup(key).pipe(
            Effect.filterOrFail(
              Option.isNone,
              () => new CloudWatchLogsFilterAlreadyExists(key),
            ),
            Effect.andThen(logs.putSubscriptionFilter(request)),
            Effect.map(() => key),
          ),
        update: ({ request }, saved) =>
          logs.putSubscriptionFilter({ ...request, ...deleteRequest(saved) }),
        matches: ({ expected }, { filter }) =>
          filter !== undefined && equivalentSubscription(expected, filter),
        destroy: (key) =>
          logs
            .deleteSubscriptionFilter(deleteRequest(key))
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudWatchSubscriptionFilterPolicy,
    CloudWatchSubscriptionFilterPolicy.make,
  );
}
