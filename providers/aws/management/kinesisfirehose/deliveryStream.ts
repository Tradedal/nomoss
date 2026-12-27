import { makeFirehoseClient } from "@nomoss/aws-sdk/firehose";
import * as Api from "@nomoss/aws-sdk/firehose/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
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
  collectResourceProperties,
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSDeliveryStreamRequestSchema } from "../../generated/resources/kinesisfirehose/deliverystream.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { containsSettings } from "../resourceRequest.js";
import { AwsResourceTags } from "../resourceTags.js";

const identity = Schema.Struct({
  DeliveryStreamName: Api.DeliveryStreamName.pipe(
    Schema.brand("AwsDeliveryStreamName"),
  ),
  Arn: AwsArn,
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    stream: Schema.optionalKey(Api.DeliveryStreamDescription),
    tags: Schema.optionalKey(Schema.Array(Api.Tag)),
  }),
);

const decode = Schema.decodeUnknownEffect(observation);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

class DeliveryStreamConfigurationRejected extends Data.TaggedError(
  "DeliveryStreamConfigurationRejected",
)<{
  readonly message: string;
}> {}

class DeliveryStreamFailed extends Data.TaggedError("DeliveryStreamFailed")<{
  readonly message: string;
}> {}

const reject = (message: string) =>
  new DeliveryStreamConfigurationRejected({ message });

const createRequest = Api.CreateDeliveryStreamInput.pipe(
  Schema.fieldsAssign({
    IcebergDestinationConfiguration: Schema.optionalKey(
      Api.IcebergDestinationConfiguration.pipe(
        Schema.encodeKeys({ S3BackupMode: "s3BackupMode" }),
      ),
    ),
  }),
);

const decodeCreate = (input: Schema.JsonObject) =>
  Schema.decodeUnknownEffect(createRequest)(input, {
    onExcessProperty: "error",
  }).pipe(
    Effect.mapError(() =>
      reject(
        "The delivery stream properties do not match the Firehose create request.",
      ),
    ),
  );

const configured = (request: Schema.JsonObject, suffix: string) =>
  Record.toEntries(request).filter(([key]) => key.endsWith(suffix));

const settingsPaths = (settings: Schema.Json) =>
  collectResourceProperties(settings, (value, path) =>
    Option.liftPredicate(path, () => !Predicate.isObject(value)),
  );

/**
 * The destination function keeps the destination selected by the declaration
 * across the create, update and describe operations. Firehose merges updates
 * into an existing destination. An omitted setting would remain active.
 *
 * @see ../../../../refs/aws-api-models/models/firehose/service/2015-08-04/firehose-2015-08-04.json (UpdateDestination and DestinationDescription)
 * @see ../../../../refs/effect/packages/effect/src/Record.ts (mapKeys)
 */
const destination = Effect.fnUntraced(function* (
  request: Schema.JsonObject,
  previous: Schema.JsonObject | undefined,
) {
  const candidates = configured(request, "DestinationConfiguration");
  const [key, value] = yield* Arr.head(candidates).pipe(
    Option.filter(() => candidates.length === 1),
    Effect.fromOption(() =>
      reject("Specify exactly one Firehose destination."),
    ),
  );

  const settings = yield* Schema.decodeUnknownEffect(Schema.JsonObject)(value);
  const name = key.replace(/Configuration$/, "");
  const prior = previous?.[key];

  const switching = previous !== undefined && prior === undefined;
  const openSearch = "AmazonopensearchserviceDestinationConfiguration";
  const changesOpenSearch =
    key === openSearch || previous?.[openSearch] !== undefined;

  yield* Effect.fail(
    reject(
      "Firehose cannot switch between OpenSearch Service and another destination type.",
    ),
  ).pipe(Effect.when(Effect.succeed(switching && changesOpenSearch)));

  const removed = Option.fromUndefinedOr(prior).pipe(
    Option.map(settingsPaths),
    Option.exists(
      (before) => Arr.difference(before, settingsPaths(settings)).length > 0,
    ),
  );

  yield* Effect.fail(
    reject(
      "Supply replacement values for previously configured destination settings.",
    ),
  ).pipe(Effect.when(Effect.succeed(removed)));

  const update = Record.mapKeys(
    Struct.omit(settings, ["VpcConfiguration", "SnowflakeVpcConfiguration"]),
    (field) =>
      Match.value(field).pipe(
        Match.when("S3BackupConfiguration", () => "S3BackupUpdate"),
        Match.when("S3Configuration", () =>
          Match.value(name).pipe(
            Match.when("IcebergDestination", () => field),
            Match.orElse(() => "S3Update"),
          ),
        ),
        Match.orElse(() => field),
      ),
  );

  const endpoint = yield* Option.fromUndefinedOr(
    settings.EndpointConfiguration,
  ).pipe(
    Option.map(Schema.decodeUnknownEffect(Api.HttpEndpointDescription)),
    Effect.transposeOption,
  );

  const visible = Record.mapKeys(
    Struct.omit(settings, [
      "Password",
      "PrivateKey",
      "KeyPassphrase",
      "HECToken",
      "EndpointConfiguration",
    ]),
    (field) =>
      Match.value(field).pipe(
        Match.when("S3Configuration", () => "S3DestinationDescription"),
        Match.when("S3BackupConfiguration", () => "S3BackupDescription"),
        Match.when("VpcConfiguration", () => "VpcConfigurationDescription"),
        Match.orElse(() => field),
      ),
  );

  const expected = Option.match(endpoint, {
    onNone: () => visible,
    onSome: (EndpointConfiguration) => ({ ...visible, EndpointConfiguration }),
  });

  return {
    changed: !Equal.equals(prior, settings),
    update: { [`${name}Update`]: update },
    expected: { [`${name}Description`]: expected },
  };
});

/**
 * The DeliveryStreamPolicy service confirms an active stream and the
 * selected destination before CloudWatch can use the ARN. An update must
 * use the live version and destination IDs because Firehose rejects a
 * write based on an older description.
 *
 * @see ../../../../refs/aws-api-models/models/firehose/service/2015-08-04/firehose-2015-08-04.json (CreateDeliveryStream, UpdateDestination and DeleteDeliveryStream)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class DeliveryStreamPolicy extends Context.Service<DeliveryStreamPolicy>()(
  "@nomoss/aws-provider/management/kinesisfirehose/deliveryStream/DeliveryStreamPolicy",
  {
    make: Effect.gen(function* () {
      const firehose = yield* makeFirehoseClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const generate = yield* makeAwsResourceName;
      const tags = (yield* AwsResourceTags).forResource({
        declared: Schema.Array(Api.Tag),
        observed: Schema.Array(Api.Tag),
        key: ({ Key }) => Key,
      });

      const observe = Effect.fnUntraced(function* ({
        DeliveryStreamDescription: stream,
      }: Api.DescribeDeliveryStreamOutput) {
        const { DeliveryStreamName } = stream;

        const listed = yield* firehose
          .listTagsForDeliveryStream({
            DeliveryStreamName,
            Limit: 50,
          })
          .pipe(
            Effect.when(
              Effect.succeed(stream.DeliveryStreamStatus === "ACTIVE"),
            ),
          );

        yield* Effect.fail(
          reject("Firehose returned an incomplete tag list."),
        ).pipe(
          Effect.when(
            Effect.succeed(
              Option.exists(listed, ({ HasMoreTags }) => HasMoreTags),
            ),
          ),
        );

        return yield* decode({
          DeliveryStreamName,
          Arn: stream.DeliveryStreamARN,
          stream,
          tags: Option.getOrUndefined(listed)?.Tags ?? [],
        });
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ DeliveryStreamName }) =>
            firehose.describeDeliveryStream({ DeliveryStreamName }).pipe(
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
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
          projectOutputs: ({ DeliveryStreamName, Arn }) => ({
            DeliveryStreamName,
            Arn,
          }),
          confirmationFailure: ({ DeliveryStreamName, stream }) =>
            Arr.findFirst(
              [
                stream?.DeliveryStreamStatus,
                stream?.DeliveryStreamEncryptionConfiguration?.Status,
              ],
              (status) => status?.endsWith("_FAILED") === true,
            ).pipe(
              Option.map(
                (status) =>
                  new DeliveryStreamFailed({
                    message: `Firehose reported ${status} for ${DeliveryStreamName}.`,
                  }),
              ),
            ),
        },
        "10 minutes",
      );

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const props = yield* model.decodeProps(
          node,
          AWSDeliveryStreamRequestSchema,
        );
        const DeliveryStreamName = yield* resolveAwsResourceName(
          generate,
          node,
          props.DeliveryStreamName,
        );
        const DeliveryStreamType = props.DeliveryStreamType ?? "DirectPut";

        const request = yield* decodeCreate({
          ...props,
          DeliveryStreamName,
          DeliveryStreamType,
        });

        const source = configured(request, "SourceConfiguration");
        const required = `${DeliveryStreamType.replace(/AsSource$/, "")}SourceConfiguration`;
        const direct = DeliveryStreamType === "DirectPut";
        const missingSource = !direct && source.length === 0;
        const incompatibleSource = source.some(([key]) => key !== required);
        const encryption = request.DeliveryStreamEncryptionConfigurationInput;

        yield* Effect.fail(
          reject(`Select the source configuration for ${DeliveryStreamType}.`),
        ).pipe(
          Effect.when(Effect.succeed(missingSource || incompatibleSource)),
        );

        yield* Effect.fail(
          reject("Stream encryption requires DirectPut."),
        ).pipe(
          Effect.when(Effect.succeed(!direct && encryption !== undefined)),
        );

        const previous = yield* update.pipe(
          Option.map(({ current }) =>
            model
              .decodeProps(current, AWSDeliveryStreamRequestSchema)
              .pipe(
                Effect.flatMap((prior) =>
                  decodeCreate({ ...prior, DeliveryStreamName }),
                ),
              ),
          ),
          Effect.transposeOption,
          Effect.map(Option.getOrUndefined),
        );

        const target = yield* destination(request, previous);
        const desired = yield* tags.prepare(request.Tags ?? []);
        const prior = yield* tags.prepare(previous?.Tags ?? []);
        const change = tags.reconcile(desired, prior);
        const disable =
          previous?.DeliveryStreamEncryptionConfigurationInput !== undefined &&
          encryption === undefined;

        return { request, target, change, encryption, disable };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ request }) =>
          firehose.createDeliveryStream(request).pipe(
            Effect.flatMap(({ DeliveryStreamARN }) =>
              decode({
                DeliveryStreamName: request.DeliveryStreamName,
                Arn: DeliveryStreamARN,
              }),
            ),
          ),
        update: Effect.fnUntraced(function* (
          { target, change, encryption, disable },
          { DeliveryStreamName, stream, tags: current },
        ) {
          const live = yield* Effect.fromNullishOr(stream).pipe(
            Effect.filterOrFail(
              (value) =>
                value.DeliveryStreamStatus === "ACTIVE" &&
                !value.HasMoreDestinations &&
                value.Destinations.length === 1,
              () =>
                reject(
                  "An update requires an active stream with one destination.",
                ),
            ),
          );

          const destination = yield* Schema.decodeEffect(
            Api.UpdateDestinationInput,
          )(
            {
              DeliveryStreamName,
              CurrentDeliveryStreamVersionId: live.VersionId,
              DestinationId: live.Destinations[0].DestinationId,
              ...target.update,
            },
            { onExcessProperty: "error" },
          ).pipe(
            Effect.mapError(() =>
              reject(
                "The selected destination does not support these update settings.",
              ),
            ),
          );

          yield* firehose
            .updateDestination(destination)
            .pipe(Effect.when(Effect.succeed(target.changed)));

          yield* Option.fromUndefinedOr(encryption).pipe(
            Option.filter(
              (desired) =>
                !containsSettings(
                  desired,
                  live.DeliveryStreamEncryptionConfiguration,
                ),
            ),
            Option.map((DeliveryStreamEncryptionConfigurationInput) =>
              firehose.startDeliveryStreamEncryption({
                DeliveryStreamName,
                DeliveryStreamEncryptionConfigurationInput,
              }),
            ),
            Effect.transposeOption,
          );

          yield* firehose
            .stopDeliveryStreamEncryption({ DeliveryStreamName })
            .pipe(Effect.when(Effect.succeed(disable)));

          yield* change.planWrites
            .incremental(Effect.succeed(current ?? []))
            .pipe(
              Stream.runForEach((action) =>
                Match.value(action).pipe(
                  Match.tagsExhaustive({
                    RemoveTags: ({ tags }) =>
                      firehose.untagDeliveryStream({
                        DeliveryStreamName,
                        TagKeys: tags.map(({ Key }) => Key),
                      }),
                    UpsertTags: ({ tags }) =>
                      firehose.tagDeliveryStream({
                        DeliveryStreamName,
                        Tags: tags,
                      }),
                  }),
                ),
              ),
            );
        }),
        matches: (
          { request, target, change, encryption, disable },
          { stream, tags },
        ) => {
          const active =
            stream?.DeliveryStreamStatus === "ACTIVE" &&
            stream.DeliveryStreamType === request.DeliveryStreamType;
          const encrypted = stream?.DeliveryStreamEncryptionConfiguration;
          const encryptionMatches = Option.match(
            Option.fromUndefinedOr(encryption),
            {
              onNone: () => !disable || encrypted?.Status === "DISABLED",
              onSome: (settings) =>
                encrypted?.Status === "ENABLED" &&
                containsSettings(settings, encrypted),
            },
          );

          return (
            active &&
            encryptionMatches &&
            containsSettings(target.expected, stream?.Destinations[0]) &&
            change.matches(tags ?? [])
          );
        },
        destroy: ({ DeliveryStreamName }) =>
          firehose
            .deleteDeliveryStream({ DeliveryStreamName })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    DeliveryStreamPolicy,
    DeliveryStreamPolicy.make,
  );
}
