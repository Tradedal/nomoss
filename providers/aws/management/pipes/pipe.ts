import { makePipesClient } from "@nomoss/aws-sdk/pipes";
import {
  CreatePipeRequest,
  DescribePipeResponseContent,
  FilterCriteria,
  PipeSourceParameters,
  RequestedPipeState,
  TagMap,
  UpdatePipeRequest,
} from "@nomoss/aws-sdk/pipes/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  DateTime,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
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
import {
  type AWSPipeRequest,
  AWSPipeRequestSchema,
} from "../../generated/resources/pipes/pipe.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { AwsResourceTags } from "../resourceTags.js";

const missing = AwsServiceError.hasCode("NotFoundException");
const identity = Schema.Struct({
  Arn: AwsArn,
  Name: CreatePipeRequest.fields.Name.pipe(Schema.brand("AwsPipeName")),
  CreationTime: Schema.optionalKey(Schema.String),
});
const observation = identity.pipe(
  Schema.fieldsAssign({
    pipe: Schema.optionalKey(DescribePipeResponseContent),
  }),
);
const tagEntries = Schema.Array(Schema.Tuple([TagMap.key, TagMap.value]));
const pairs = (tags?: TagMap) =>
  Option.fromUndefinedOr(tags).pipe(
    Option.map(Record.toEntries),
    Option.getOrElse(() => []),
  );
const epochIso = (seconds?: number) =>
  Option.fromUndefinedOr(seconds).pipe(
    Option.flatMap((value) => DateTime.make(value * 1_000)),
    Option.map(DateTime.formatIso),
  );
const defined = <A>(members: Readonly<Record<string, A | undefined>>) =>
  Record.filter(members, Predicate.isNotUndefined);
const observe = (pipe: DescribePipeResponseContent) =>
  Schema.decodeUnknownEffect(observation)(
    defined({
      Arn: pipe.Arn,
      Name: pipe.Name,
      CreationTime: Option.getOrUndefined(epochIso(pipe.CreationTime)),
      pipe,
    }),
  );

class PipeStateFailed extends Data.TaggedError("PipeStateFailed")<{
  readonly message: string;
}> {}

class PipeConfigurationRejected extends Data.TaggedError(
  "PipeConfigurationRejected",
)<{
  readonly message: string;
}> {}

const createRequest = CreatePipeRequest.mapFields(
  Struct.assign({
    DesiredState: RequestedPipeState.pipe(
      Schema.withDecodingDefaultKey(Effect.succeed("RUNNING")),
    ),
  }),
);

/**
 * The registry represents the Kinesis start time as an ISO date. CreatePipe
 * sends it as epoch seconds, and DescribePipe reports the same units.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-pipes-pipe.json (StartingPositionTimestamp)
 * @see ../../../../refs/aws-api-models/models/pipes/service/2015-10-07/pipes-2015-10-07.json (PipeSourceKinesisStreamParameters)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (DateTimeUtcFromString)
 */
const createSettings = Effect.fnUntraced(function* (
  props: AWSPipeRequest,
  Name: string,
) {
  const kinesis = props.SourceParameters?.KinesisStreamParameters;
  const date = yield* Option.fromUndefinedOr(
    kinesis?.StartingPositionTimestamp,
  ).pipe(
    Option.map((value) =>
      Schema.decodeEffect(Schema.DateTimeUtcFromString)(value),
    ),
    Effect.transposeOption,
  );
  const source = Option.match(date, {
    onNone: () => props.SourceParameters,
    onSome: (value) => ({
      ...props.SourceParameters,
      KinesisStreamParameters: {
        ...kinesis,
        StartingPositionTimestamp: DateTime.toEpochMillis(value) / 1_000,
      },
    }),
  });

  return yield* Schema.decodeUnknownEffect(createRequest)(
    defined({
      ...props,
      Name,
      SourceParameters: source,
    }),
  );
});

/**
 * DescribePipe includes service defaults in nested settings. A read must
 * contain every requested field, while lists such as filters must match
 * in full so an extra rule cannot silently allow more events.
 *
 * @see ../../../../refs/effect/packages/effect/src/Record.ts (isSubrecordBy)
 */
const containsSettings = (expected: unknown, actual: unknown): boolean =>
  Match.value({ expected, actual }).pipe(
    Match.when(
      { expected: Predicate.isObject, actual: Predicate.isObject },
      ({ expected, actual }) =>
        Record.isSubrecordBy(containsSettings)(expected, actual),
    ),
    Match.orElse(({ expected, actual }) => Equal.equals(expected, actual)),
  );

const updateKeys = Struct.keys(
  Struct.omit(UpdatePipeRequest.fields, [
    "Name",
    "RoleArn",
    "SourceParameters",
  ]),
);
const resets = {
  Description: "",
  Enrichment: "",
  KmsKeyIdentifier: "",
  LogConfiguration: { Level: "OFF" },
} satisfies Partial<UpdatePipeRequest>;

const emptyFilter: FilterCriteria = { Filters: [] };
const sourceKeys = Struct.keys(
  Struct.omit(PipeSourceParameters.fields, ["FilterCriteria"]),
);

/**
 * UpdatePipe leaves omitted fields in place, but sending a service-specific
 * parameters object resets its omitted members. Omit unrelated groups and
 * explicitly send an empty filter list when the stack withdraws its filter.
 *
 * @see ../../../../refs/aws-api-models/models/pipes/service/2015-10-07/pipes-2015-10-07.json (UpdatePipe and FilterCriteria)
 */
const updateSettings = Effect.fnUntraced(function* (
  desired: CreatePipeRequest,
  previous: CreatePipeRequest,
) {
  const source = desired.SourceParameters;
  const priorSource = previous.SourceParameters;
  const removedGroup = sourceKeys.some(
    (name) => priorSource?.[name] !== undefined && source?.[name] === undefined,
  );
  const removedTarget =
    previous.TargetParameters !== undefined &&
    desired.TargetParameters === undefined &&
    desired.Target === previous.Target;
  const removedEnrichment =
    previous.EnrichmentParameters !== undefined &&
    desired.EnrichmentParameters === undefined &&
    desired.Enrichment === previous.Enrichment;

  yield* Effect.fail(
    new PipeConfigurationRejected({
      message:
        "Supply revised source, target, or enrichment parameters when updating that configuration in place.",
    }),
  ).pipe(
    Effect.when(
      Effect.succeed(removedGroup || removedTarget || removedEnrichment),
    ),
  );

  const changed = Struct.pick(
    desired,
    updateKeys.filter((key) => !Equal.equals(desired[key], previous[key])),
  );
  const removed = Struct.pick(
    resets,
    Struct.keys(resets).filter(
      (key) => desired[key] === undefined && previous[key] !== undefined,
    ),
  );

  const sourceChanges = Struct.pick(
    { ...source },
    Struct.keys(PipeSourceParameters.fields).filter(
      (key) => !Equal.equals(source?.[key], priorSource?.[key]),
    ),
  );
  const clearFilter =
    source?.FilterCriteria === undefined &&
    priorSource?.FilterCriteria !== undefined;
  const SourceParameters = Match.value(clearFilter).pipe(
    Match.when(true, () => ({ ...sourceChanges, FilterCriteria: emptyFilter })),
    Match.orElse(() => sourceChanges),
  );

  const request = defined({
    Name: desired.Name,
    RoleArn: desired.RoleArn,
    ...changed,
    ...removed,
    SourceParameters: Option.getOrUndefined(
      Option.liftPredicate(
        SourceParameters,
        (settings) => Struct.keys(settings).length > 0,
      ),
    ),
  });

  return yield* Schema.decodeUnknownEffect(UpdatePipeRequest)(request);
});

const equivalentFilters = Schema.toEquivalence(FilterCriteria);
const matchesFilter = (expected: FilterCriteria, observed?: FilterCriteria) =>
  Option.fromUndefinedOr(observed).pipe(
    Option.filter(({ Filters }) => Filters !== undefined),
    Option.getOrElse(() => emptyFilter),
    (configuration) => equivalentFilters(expected, configuration),
  );

const matchesClearableString = (requested?: string, observed?: string) =>
  requested === undefined ||
  requested === observed ||
  (requested === "" && observed === undefined);

const matches = (
  desired: CreatePipeRequest,
  observed: DescribePipeResponseContent,
  update?: UpdatePipeRequest,
) => {
  const expected = { ...desired, ...update };
  const {
    SourceParameters: _source,
    Tags: _tags,
    Description,
    Enrichment,
    KmsKeyIdentifier,
    LogConfiguration,
    ...fields
  } = expected;

  const filter =
    update?.SourceParameters?.FilterCriteria ??
    desired.SourceParameters?.FilterCriteria;
  const source = Option.fromUndefinedOr(desired.SourceParameters).pipe(
    Option.map(Struct.omit(["FilterCriteria"])),
    Option.filter((settings) => Object.keys(settings).length > 0),
  );
  const logMatches =
    LogConfiguration === undefined ||
    containsSettings(LogConfiguration, observed.LogConfiguration) ||
    (observed.LogConfiguration === undefined &&
      containsSettings(LogConfiguration, { Level: "OFF" }));

  return (
    observed.CurrentState === desired.DesiredState &&
    containsSettings(defined(fields), observed) &&
    matchesClearableString(Description, observed.Description) &&
    matchesClearableString(Enrichment, observed.Enrichment) &&
    matchesClearableString(KmsKeyIdentifier, observed.KmsKeyIdentifier) &&
    logMatches &&
    Option.match(source, {
      onNone: () => true,
      onSome: (settings) =>
        containsSettings(settings, observed.SourceParameters),
    }) &&
    (filter === undefined ||
      matchesFilter(filter, observed.SourceParameters?.FilterCriteria))
  );
};

/**
 * The saved pipe identifies only the connection between the declared source
 * and target. Apply waits until the pipe reaches its requested state, and
 * teardown confirms that DescribePipe can no longer find that connection.
 *
 * @see ../../../../refs/aws-api-models/models/pipes/service/2015-10-07/pipes-2015-10-07.json (DescribePipe, PipeState, and DeletePipe)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (forResource)
 */
export class PipesPipePolicy extends Context.Service<PipesPipePolicy>()(
  "@nomoss/aws-provider/management/pipes/pipe/PipesPipePolicy",
  {
    make: Effect.gen(function* () {
      const pipes = yield* makePipesClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const nameFor = yield* makeAwsResourceName;
      const tags = (yield* AwsResourceTags).forResource({
        declared: tagEntries,
        observed: tagEntries,
        key: ([key]) => key,
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Name }) =>
            pipes.describePipe({ Name }).pipe(
              Effect.flatMap(observe),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: ({ pipe, ...saved }) => ({
            ...saved,
            ...defined({
              CurrentState: pipe?.CurrentState,
              StateReason: pipe?.StateReason,
            }),
            ...Option.match(epochIso(pipe?.LastModifiedTime), {
              onNone: () => ({}),
              onSome: (LastModifiedTime) => ({ LastModifiedTime }),
            }),
          }),
          ownership: {
            matches: (saved, seen) =>
              saved.Name === seen.Name &&
              saved.Arn === seen.Arn &&
              (saved.CreationTime === undefined ||
                saved.CreationTime === seen.CreationTime),
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
          confirmationFailure: ({ Name, pipe }) =>
            Option.liftPredicate(
              pipe?.CurrentState,
              (state) => state?.endsWith("_FAILED") === true,
            ).pipe(
              Option.map(
                (state) =>
                  new PipeStateFailed({
                    message: `Pipe ${Name} reported ${state}: ${pipe?.StateReason ?? "AWS supplied no details"}`,
                  }),
              ),
            ),
        },
        "5 minutes",
      );

      const propsOf = (node: ResourceNode) =>
        model.decodeProps(node, AWSPipeRequestSchema);

      const create = Effect.fn("PipesPipe.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const props = yield* propsOf(node);
        const Name = yield* resolveAwsResourceName(nameFor, node, props.Name);
        const desired = yield* createSettings(props, Name);
        const tagging = tags.reconcile(
          yield* tags.prepare(pairs(desired.Tags)),
        );

        const { observed } = yield* lifecycle.create(
          node,
          pipes.createPipe(desired).pipe(Effect.flatMap(observe)),
          {
            checkpoint: observation,
            definitiveRejection: AwsServiceError.hasCode(
              "ConflictException",
              "ValidationException",
              "AccessDeniedException",
            ),
            matches: (_, { pipe }) =>
              pipe !== undefined &&
              matches(desired, pipe) &&
              tagging.matches(pairs(pipe.Tags)),
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("PipesPipe.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const saved = yield* model.decodeOutputs(current, identity);
        const { desired, request, changes } = yield* Effect.gen(function* () {
          const props = yield* propsOf(node);
          const prior = yield* propsOf(current);
          const desired = yield* createSettings(props, saved.Name);
          const previous = yield* createSettings(prior, saved.Name);
          const request = yield* updateSettings(desired, previous);
          const wanted = yield* tags.prepare(pairs(desired.Tags));
          const owned = yield* tags.prepare(pairs(previous.Tags));

          return { desired, request, changes: tags.reconcile(wanted, owned) };
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const live = yield* lifecycle.readForUpdate(current);
        const resourceArn = saved.Arn;

        yield* pipes
          .updatePipe(request)
          .pipe(
            Effect.when(
              Effect.succeed(
                !live.pipe || !matches(desired, live.pipe, request),
              ),
            ),
          );
        yield* Effect.succeed(pairs(live.pipe?.Tags)).pipe(
          changes.planWrites.incremental,
          Stream.runForEach((write) =>
            Match.value(write).pipe(
              Match.tagsExhaustive({
                RemoveTags: ({ tags }) =>
                  pipes.untagResource({
                    resourceArn,
                    tagKeys: tags.map(([key]) => key),
                  }),
                UpsertTags: ({ tags }) =>
                  pipes.tagResource({
                    resourceArn,
                    tags: Record.fromEntries(tags),
                  }),
              }),
            ),
          ),
        );

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filter(
            ({ outputs: { pipe } }) =>
              pipe !== undefined &&
              matches(desired, pipe, request) &&
              changes.matches(pairs(pipe.Tags)),
          ),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity: { Name }, observed }) =>
        pipes.deletePipe({ Name }).pipe(
          Effect.catchIf(missing, () => Effect.void),
          Effect.when(
            Effect.succeed(observed.pipe?.CurrentState !== "DELETING"),
          ),
          Effect.asVoid,
        ),
      );
      const execute = Effect.fn("ResourceLifecycle.execute")(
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
  static readonly layer = Layer.effect(PipesPipePolicy, PipesPipePolicy.make);
}
