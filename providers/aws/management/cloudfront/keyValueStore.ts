import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Equal,
  Layer,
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
import { AWSKeyValueStoreRequestSchema } from "../../generated/resources/cloudfront/keyvaluestore.js";
import { cloudFrontTags } from "./tags.js";

const identity = Schema.Struct({
  Name: CloudFront.DescribeKeyValueStoreRequest.fields.Name,
  Id: CloudFront.KeyValueStore.fields.Id.check(Schema.isNonEmpty()).pipe(
    Schema.brand("AwsCloudFrontKeyValueStoreId"),
  ),
});
const observation = identity.mapFields(
  Struct.assign({
    Arn: AwsArn,
    Status: CloudFront.KeyValueStore.fields.Status,
    Comment: Schema.optionalKey(CloudFront.KeyValueStore.fields.Comment),
    ETag: CloudFront.DescribeKeyValueStoreResult.fields.ETag,
  }),
);
const missing = AwsServiceError.hasCode("EntityNotFound");
const readRevision = Schema.decodeUnknownEffect(
  CloudFront.UpdateKeyValueStoreRequest.fields.IfMatch,
);
const decodeResult = ({
  KeyValueStore,
  ETag,
}: CloudFront.DescribeKeyValueStoreResult) =>
  Effect.fromNullishOr(KeyValueStore).pipe(
    Effect.flatMap(({ ARN, ...store }) =>
      Schema.decodeUnknownEffect(observation)({
        ...store,
        Arn: ARN,
        ETag,
      }),
    ),
  );

class KeyValueStoreImportChanged extends Data.TaggedError(
  "KeyValueStoreImportChanged",
)<{
  readonly message: string;
}> {}

/**
 * A function can use the store ARN after CloudFront reports READY. Updating
 * the comment or tags keeps that ARN. The optional S3 import seeds a new
 * store, while later key changes belong to the KeyValueStore data API.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (CreateKeyValueStore, DescribeKeyValueStore and UpdateKeyValueStore)
 */
export class CloudFrontKeyValueStorePolicy extends Context.Service<CloudFrontKeyValueStorePolicy>()(
  "@nomoss/aws-provider/management/cloudfront/keyValueStore/CloudFrontKeyValueStorePolicy",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const tags = yield* cloudFrontTags();

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Name }: typeof identity.Type) =>
            cloudFront.describeKeyValueStore({ Name }).pipe(
              Effect.flatMap(decodeResult),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: (saved, actual) =>
              saved.Name === actual.Name && saved.Id === actual.Id,
            onMismatch: ({ Id }) =>
              new ResourceIdentityMismatch({
                property: "Id",
                expected: Id,
                actual: null,
              }),
          },
          projectOutputs: Struct.pick(["Name", "Id", "Arn", "Status"]),
        },
        "5 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(
          node,
          AWSKeyValueStoreRequestSchema,
        );
        const owned = yield* tags.prepare(props.Tags ?? []);
        const { Name, ImportSource, Comment } = props;
        const source = Option.fromUndefinedOr(ImportSource).pipe(
          Option.map(({ SourceType, SourceArn: SourceARN }) => ({
            SourceType,
            SourceARN,
          })),
          Option.getOrUndefined,
        );
        const request = yield* Schema.decodeUnknownEffect(
          Schema.toType(CloudFront.CreateKeyValueStoreRequest),
        )(
          Record.filter(
            {
              Name,
              Comment: Comment ?? "",
              ImportSource: source,
              Tags: { Items: Record.values(owned) },
            },
            Predicate.isNotUndefined,
          ),
        );

        return { request, owned };
      });
      const matches = (
        desired: CloudFront.CreateKeyValueStoreRequest,
        actual: typeof observation.Type,
      ) => actual.Status === "READY" && actual.Comment === desired.Comment;

      const create = Effect.fnUntraced(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          cloudFront
            .createKeyValueStore(desired.request)
            .pipe(Effect.flatMap(decodeResult)),
          {
            checkpoint: observation,
            matches: (_, actual) => matches(desired.request, actual),
          },
        );
        const tagged = yield* tags.reconcile(
          observed.outputs.Arn,
          desired.owned,
        );

        return yield* afterConfiguration.pipe(
          Stream.filter(({ outputs }) => matches(desired.request, outputs)),
          Stream.filterEffect(tagged.confirm),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fnUntraced(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous } = yield* Effect.gen(function* () {
          const desired = yield* prepare(node);
          const previous = yield* prepare(current);

          yield* Effect.fail(
            new KeyValueStoreImportChanged({
              message:
                "CloudFront imports an S3 object only when creating a key value store. Declare a new store to import a different object.",
            }),
          ).pipe(
            Effect.when(
              Effect.succeed(
                !Equal.equals(
                  desired.request.ImportSource,
                  previous.request.ImportSource,
                ),
              ),
            ),
          );

          return { desired, previous };
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const live = yield* lifecycle.readForUpdate(current);

        yield* readRevision(live.ETag).pipe(
          Effect.flatMap((IfMatch) =>
            cloudFront.updateKeyValueStore({
              Name: live.Name,
              Comment: desired.request.Comment ?? "",
              IfMatch,
            }),
          ),
          Effect.when(Effect.succeed(desired.request.Comment !== live.Comment)),
        );
        const tagged = yield* tags.reconcile(
          live.Arn,
          desired.owned,
          previous.owned,
        );
        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => matches(desired.request, outputs)),
          Stream.filterEffect(tagged.confirm),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity: { Name }, observed }) =>
        readRevision(observed.ETag).pipe(
          Effect.flatMap((IfMatch) =>
            cloudFront.deleteKeyValueStore({ Name, IfMatch }),
          ),
          Effect.catchIf(missing, () => Effect.void),
        ),
      );

      return {
        execute: Effect.fn("ResourceLifecycle.execute")(
          ResourceLifecycle.commandAction,
          Effect.flatMap(
            ResourceLifecycle.commands({
              Create: create,
              Read: lifecycle.observe,
              Update: update,
              Destroy: destroy,
            }),
          ),
        ),
      };
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudFrontKeyValueStorePolicy,
    CloudFrontKeyValueStorePolicy.make,
  );
}
