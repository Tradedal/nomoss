import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import {
  CreateEventSourceMappingRequest,
  GetEventSourceMappingRequest,
  GetEventSourceMappingResponseContent,
  UpdateEventSourceMappingRequest,
} from "@nomoss/aws-sdk/lambda/schemas";
import {
  AwsArn,
  AwsArnFromString,
  AwsServiceError,
} from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  String as Str,
  Stream,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSEventSourceMappingRequestSchema } from "../../generated/resources/lambda/eventsourcemapping.js";
import { makeLambdaTags } from "./tags.js";

const identity = Schema.Struct({
  Id: GetEventSourceMappingRequest.fields.UUID.pipe(
    Schema.brand("AwsLambdaEventSourceMappingId"),
  ),
  EventSourceMappingArn: AwsArn,
});
const observation = Schema.toType(
  GetEventSourceMappingResponseContent.mapFields((fields) =>
    Struct.assign(fields, identity.fields),
  ),
);
const createRequest = Schema.toType(CreateEventSourceMappingRequest);
const updateRequest = Schema.toType(UpdateEventSourceMappingRequest);
const decodeObservation = (response: GetEventSourceMappingResponseContent) =>
  Schema.decodeUnknownEffect(observation)({ ...response, Id: response.UUID });
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

class LambdaMappingRemovalRequiresValue extends Data.TaggedError(
  "LambdaMappingRemovalRequiresValue",
)<{
  readonly message: string;
}> {}

class LambdaMappingFilterUnavailable extends Data.TaggedError(
  "LambdaMappingFilterUnavailable",
)<{
  readonly message: string;
}> {}

/**
 * GetEventSourceMapping identifies the target by ARN. A request can name
 * the same target by its function name or by an ARN that includes a qualifier.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (CreateEventSourceMappingRequest.FunctionName and EventSourceMappingConfiguration.FunctionArn)
 */
const sameFunction = (name: string | undefined, arn: string | undefined) =>
  Match.value(name).pipe(
    Match.when(undefined, () => true),
    Match.when(Str.startsWith("arn:"), (name) => name === arn),
    Match.when(
      Str.includes(":function:"),
      (name) => arn?.endsWith(`:${name}`) === true,
    ),
    Match.orElse((name) => arn?.endsWith(`:function:${name}`) === true),
  );

const matches = (
  request: typeof createRequest.Type | typeof updateRequest.Type,
  seen: typeof observation.Type,
) => {
  const { FunctionName, Enabled, ...settings } = request;
  const observed: Schema.JsonObject = seen;
  const requested: Schema.JsonObject = settings;

  const state = Match.value(Enabled).pipe(
    Match.when(false, () => "Disabled"),
    Match.orElse(() => "Enabled"),
  );

  return (
    sameFunction(FunctionName, seen.FunctionArn) &&
    seen.State === state &&
    Arr.every(
      Record.toEntries(requested),
      ([key, value]) =>
        key === "UUID" || key === "Tags" || Equal.equals(value, observed[key]),
    )
  );
};

/**
 * AWS creates the mapping before polling starts. A paused mapping keeps
 * its ID and source position, so resuming applies to the same poller.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (UpdateEventSourceMapping and EventSourceMappingConfiguration.State)
 */
export class LambdaEventSourceMappingPolicy extends Context.Service<LambdaEventSourceMappingPolicy>()(
  "@nomoss/aws-provider/management/lambda/eventSourceMapping/LambdaEventSourceMappingPolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaClient;
      const model = yield* ResourceModel;
      const lifecycleService = yield* ResourceLifecycle;
      const tags = yield* makeLambdaTags;

      const lifecycle = lifecycleService.forResource(
        {
          identity,
          lookup: ({ Id }) =>
            lambda.getEventSourceMapping({ UUID: Id }).pipe(
              Effect.flatMap(decodeObservation),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: (saved, actual) =>
              saved.Id === actual.Id &&
              saved.EventSourceMappingArn === actual.EventSourceMappingArn,
            onMismatch: ({ Id }) =>
              new ResourceIdentityMismatch({
                property: "Id",
                expected: Id,
                actual: null,
              }),
          },
          confirmationFailure: ({ FilterCriteriaError, Id }) =>
            Option.fromUndefinedOr(FilterCriteriaError?.Message).pipe(
              Option.map(
                (message) =>
                  new LambdaMappingFilterUnavailable({
                    message: `Lambda could not read the filters for mapping ${Id}: ${message}`,
                  }),
              ),
            ),
          projectOutputs: Struct.pick(["Id", "EventSourceMappingArn"]),
        },
        "5 minutes",
      );

      const create = Effect.fn("LambdaEventSourceMappingPolicy.create")(
        function* ({ node }: { readonly node: ResourceNode }) {
          const props = yield* model.decodeProps(
            node,
            AWSEventSourceMappingRequestSchema,
          );
          const tagPlan = yield* tags.plan(props.Tags);
          // Lambda names the bootstrap server list with the wire enum value.
          // See refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (EndPointType and SelfManagedEventSource).
          const kafka = Option.fromUndefinedOr(
            props.SelfManagedEventSource?.Endpoints?.KafkaBootstrapServers,
          ).pipe(
            Option.map((servers) => ({
              SelfManagedEventSource: {
                Endpoints: { KAFKA_BOOTSTRAP_SERVERS: servers },
              },
            })),
            Option.getOrElse(() => ({})),
          );
          const request = yield* Schema.decodeUnknownEffect(createRequest)(
            Struct.assign(
              Struct.renameKeys(
                Struct.omit(props, ["SelfManagedEventSource"]),
                { KmsKeyArn: "KMSKeyArn" },
              ),
              Struct.assign(kafka, { Tags: tagPlan.createTags }),
            ),
          );
          const { observed, afterConfiguration } = yield* lifecycle.create(
            node,
            lambda
              .createEventSourceMapping(request)
              .pipe(Effect.flatMap(decodeObservation)),
            {
              checkpoint: observation,
              matches: (_, seen) => matches(request, seen),
              definitiveRejection: AwsServiceError.hasCode(
                "InvalidParameterValueException",
                "ResourceConflictException",
                "ResourceNotFoundException",
                "TooManyRequestsException",
              ),
            },
          );

          return yield* afterConfiguration.pipe(
            Stream.filterEffect(
              () =>
                tagPlan.forArn(observed.outputs.EventSourceMappingArn).confirm,
            ),
            lifecycle.confirmCreated,
          );
        },
      );

      /**
       * Lambda uses different defaults for batch sizes and batching windows
       * across event sources. Restore a declared setting only when the request
       * can express its default for the current source.
       *
       * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (UpdateEventSourceMappingRequest.BatchSize and MaximumBatchingWindowInSeconds)
       */
      const prepareUpdate = Effect.fn(
        "LambdaEventSourceMappingPolicy.prepareUpdate",
      )(function* ({ node, current }: ResourceUpdate) {
        const { props, previous, saved } = yield* Effect.all({
          props: model.decodeProps(node, AWSEventSourceMappingRequestSchema),
          previous: model.decodeProps(
            current,
            AWSEventSourceMappingRequestSchema,
          ),
          saved: lifecycle.readForUpdate(current),
        });

        const source = yield* Option.fromUndefinedOr(saved.EventSourceArn).pipe(
          Option.map(Schema.decodeUnknownEffect(AwsArnFromString)),
          Effect.transposeOption,
        );
        const BatchSize = Match.value(
          Option.getOrUndefined(source)?.service,
        ).pipe(
          Match.when("sqs", () => 10),
          Match.orElse(() => 100),
        );
        const MaximumBatchingWindowInSeconds = Option.filter(
          source,
          ({ service }) => ["sqs", "kinesis", "dynamodb"].includes(service),
        ).pipe(
          Option.map(() => 0),
          Option.getOrUndefined,
        );
        const defaults = {
          Enabled: true,
          BatchSize,
          MaximumBatchingWindowInSeconds,
          ParallelizationFactor: 1,
          MaximumRecordAgeInSeconds: -1,
          BisectBatchOnFunctionError: false,
          TumblingWindowInSeconds: 0,
          FunctionResponseTypes: [],
        };
        const next = Struct.renameKeys(props, { KmsKeyArn: "KMSKeyArn" });
        const prior = Struct.renameKeys(previous, { KmsKeyArn: "KMSKeyArn" });
        const defaultsByKey: Readonly<Record<string, unknown>> = defaults;
        const nextByKey: Readonly<Record<string, unknown>> = next;
        const priorByKey: Readonly<Record<string, unknown>> = prior;
        const mutableFields: Readonly<Record<string, unknown>> =
          UpdateEventSourceMappingRequest.fields;
        const removed = Arr.filter(
          Record.keys(priorByKey),
          (key) =>
            Record.has(mutableFields, key) && !Record.has(nextByKey, key),
        );
        const unsupported = Arr.filter(
          removed,
          (key) => defaultsByKey[key] === undefined,
        );

        yield* Effect.fail(
          new LambdaMappingRemovalRequiresValue({
            message: `Specify a replacement value for these Lambda mapping settings: ${Arr.join(unsupported, ", ")}.`,
          }),
        ).pipe(
          Effect.when(Effect.succeed(Arr.isReadonlyArrayNonEmpty(unsupported))),
        );

        const restored = Record.fromIterableWith(removed, (key) => [
          key,
          defaultsByKey[key],
        ]);
        const request = yield* Schema.decodeEffect(updateRequest)(
          Struct.assign(Struct.assign(restored, next), {
            Enabled: next.Enabled ?? true,
            UUID: saved.Id,
          }),
        );
        const tagging = (yield* tags.plan(props.Tags, previous.Tags)).forArn(
          saved.EventSourceMappingArn,
        );

        return { request, saved, tagging };
      });

      const update = Effect.fn("LambdaEventSourceMappingPolicy.update")(
        function* (update: ResourceUpdate) {
          const { request, saved, tagging } = yield* prepareUpdate(update).pipe(
            Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
          );

          yield* lambda
            .updateEventSourceMapping(request)
            .pipe(Effect.when(Effect.succeed(!matches(request, saved))));
          yield* tagging.apply;

          const changes = yield* lifecycle.observeUpdate(
            update.node,
            update.current.outputs,
          );
          return yield* changes.pipe(
            Stream.filter(({ outputs }) => matches(request, outputs)),
            Stream.filterEffect(() => tagging.confirm),
            lifecycle.confirmUpdate,
          );
        },
      );

      const destroy = lifecycle.remove(({ identity }) =>
        lambda.deleteEventSourceMapping({ UUID: identity.Id }).pipe(
          Effect.asVoid,
          Effect.catchIf(missing, () => Effect.void),
        ),
      );

      const execute = Effect.fn("LambdaEventSourceMappingPolicy.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    LambdaEventSourceMappingPolicy,
    LambdaEventSourceMappingPolicy.make,
  );
}
