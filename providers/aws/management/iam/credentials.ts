import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import {
  ListServerCertificateTagsResponse,
  ServerCertificateMetadata,
  Tag,
  UploadServerCertificateRequest,
} from "@nomoss/aws-sdk/iam/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Match,
  Option,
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
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSServerCertificateRequestSchema } from "../../generated/resources/iam/servercertificate.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { AwsResourceTags } from "../resourceTags.js";

const certificateIdentity = Schema.Struct({
  ServerCertificateName:
    ServerCertificateMetadata.fields.ServerCertificateName.pipe(
      Schema.brand("IamServerCertificateName"),
    ),
  ServerCertificateId:
    ServerCertificateMetadata.fields.ServerCertificateId.pipe(
      Schema.brand("IamServerCertificateId"),
    ),
  Arn: AwsArn,
});
const certificateObservation = certificateIdentity.mapFields(
  Struct.assign({
    Path: ServerCertificateMetadata.fields.Path,
    Tags: Schema.optionalKey(
      Schema.toType(ListServerCertificateTagsResponse.fields.Tags),
    ),
  }),
);
const observe = Schema.decodeUnknownEffect(certificateObservation);
const makeUpload = Schema.decodeUnknownEffect(
  Schema.toType(UploadServerCertificateRequest),
);
/**
 * When a declaration omits Path, IAM uploads the certificate to the root.
 * The same default restores the root path when an update withdraws an
 * explicit path.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (UploadServerCertificate and UpdateServerCertificate)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (withDecodingDefaultKey)
 */
const certificateProps = AWSServerCertificateRequestSchema.mapFields(
  Struct.assign({
    Path: ServerCertificateMetadata.fields.Path.pipe(
      Schema.withDecodingDefaultKey(Effect.succeed("/")),
    ),
    Tags: Schema.Array(Tag).pipe(
      Schema.withDecodingDefaultKey(Effect.succeed(Arr.empty())),
    ),
  }),
);

const missing = AwsServiceError.hasCode(
  "NoSuchEntity",
  "NoSuchEntityException",
);

/**
 * The ServerCertificatePolicy service saves IAM's certificate ID because
 * a path change can change the certificate ARN, and IAM can reuse a deleted
 * certificate's name. The saved ID stops the stack from updating or removing
 * a different certificate that uses the same name.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (ServerCertificateMetadata and UpdateServerCertificate)
 */
export class ServerCertificatePolicy extends Context.Service<ServerCertificatePolicy>()(
  "@nomoss/aws-provider/management/iam/credentials/ServerCertificatePolicy",
  {
    make: Effect.gen(function* () {
      const iam = yield* makeIAMClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const nameFor = yield* makeAwsResourceName;
      const resourceTags = yield* AwsResourceTags;

      const tags = resourceTags.forResource({
        declared: Schema.Array(Tag),
        observed: Schema.Array(Tag),
        key: ({ Key }) => Key,
      });

      const readTags = (ServerCertificateName: string) =>
        iam.listServerCertificateTagsPages({ ServerCertificateName }).pipe(
          Stream.flatMap(({ Tags }) => Stream.fromIterable(Tags)),
          Stream.runCollect,
        );

      const lifecycle = resources.forResource(
        {
          identity: certificateIdentity,
          lookup: ({
            ServerCertificateName,
          }: typeof certificateIdentity.Type) =>
            iam.getServerCertificate({ ServerCertificateName }).pipe(
              Effect.flatMap(
                ({ ServerCertificate: { ServerCertificateMetadata } }) =>
                  readTags(ServerCertificateName).pipe(
                    Effect.flatMap((Tags) =>
                      observe({ ...ServerCertificateMetadata, Tags }),
                    ),
                  ),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) => Struct.omit(seen, ["Path", "Tags"]),
          ownership: {
            matches: (saved, seen) =>
              saved.ServerCertificateId === seen.ServerCertificateId,
            onMismatch: ({ ServerCertificateId }) =>
              new ResourceIdentityMismatch({
                property: "ServerCertificateId",
                expected: ServerCertificateId,
                actual: null,
              }),
          },
        },
        "2 minutes",
      );

      const readProps = (node: ResourceNode) =>
        model
          .decodeProps(node, AWSServerCertificateRequestSchema)
          .pipe(Effect.flatMap(Schema.decodeEffect(certificateProps)));
      const prepareOwnedTags = (node: ResourceNode) =>
        readProps(node).pipe(Effect.flatMap(({ Tags }) => tags.prepare(Tags)));

      const prepare = Effect.fn("ServerCertificatePolicy.prepare")(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const props = yield* readProps(node);
        const {
          Path,
          Tags,
          ServerCertificateName: declaredName,
          ...settings
        } = props;
        const ServerCertificateName = yield* resolveAwsResourceName(
          nameFor,
          node,
          declaredName,
        );

        const request = yield* makeUpload({
          ...settings,
          ServerCertificateName,
          Path,
        });

        const ownedTags = yield* tags.prepare(Tags);
        const priorTags = yield* Option.match(update, {
          onNone: () => Effect.succeed(Record.empty<string, Tag>()),
          onSome: ({ current }) => prepareOwnedTags(current),
        });

        return {
          request,
          Path,
          ownedTags,
          changes: tags.reconcile(ownedTags, priorTags),
        };
      });

      return lifecycle.direct({
        checkpoint: certificateObservation,
        prepare,
        create: ({ request, ownedTags }) =>
          iam
            .uploadServerCertificate({
              ...request,
              Tags: Record.values(ownedTags),
            })
            .pipe(
              Effect.flatMap(({ ServerCertificateMetadata }) =>
                observe(ServerCertificateMetadata),
              ),
            ),
        update: Effect.fn("ServerCertificatePolicy.update")(function* (
          { Path, changes }: Effect.Success<ReturnType<typeof prepare>>,
          seen: typeof certificateObservation.Type,
        ) {
          const { ServerCertificateName, Tags } = seen;
          const observedTags = yield* Effect.fromOption(
            Option.fromUndefinedOr(Tags),
          );
          const samePath = Path === seen.Path;

          yield* iam
            .updateServerCertificate({ ServerCertificateName, NewPath: Path })
            .pipe(
              Effect.when(Effect.succeed(!samePath)),
              Effect.andThen(() =>
                Effect.succeed(observedTags).pipe(
                  changes.planWrites.incremental,
                  Stream.runForEach((change) =>
                    Match.value(change).pipe(
                      Match.tagsExhaustive({
                        UpsertTags: ({ tags: Tags }) =>
                          iam.tagServerCertificate({
                            ServerCertificateName,
                            Tags,
                          }),
                        RemoveTags: ({ tags }) =>
                          iam.untagServerCertificate({
                            ServerCertificateName,
                            TagKeys: Arr.map(tags, ({ Key }) => Key),
                          }),
                      }),
                    ),
                  ),
                ),
              ),
            );
        }),
        matches: ({ Path, changes }, seen) =>
          seen.Path === Path &&
          Option.exists(Option.fromUndefinedOr(seen.Tags), changes.matches),
        destroy: ({ ServerCertificateName }) =>
          iam
            .deleteServerCertificate({ ServerCertificateName })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    ServerCertificatePolicy,
    ServerCertificatePolicy.make,
  );
}
