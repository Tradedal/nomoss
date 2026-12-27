import { makeSSMClient } from "@nomoss/aws-sdk/ssm";
import * as Api from "@nomoss/aws-sdk/ssm/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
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
import { AWSDocumentRequestSchema } from "../../generated/resources/ssm/document.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { ssmResourceTags } from "./resourceTags.js";

const identity = Schema.Struct({
  Name: Api.DocumentName.pipe(Schema.brand("AwsDocumentName")),
});
const observation = identity.pipe(
  Schema.fieldsAssign({
    document: Schema.optionalKey(Api.GetDocumentResult),
    Tags: Schema.optionalKey(Schema.Array(Api.Tag)),
  }),
);
const missing = AwsServiceError.hasCode("InvalidDocument");
const decode = Schema.decodeUnknownEffect(observation);
const json = Schema.fromJsonString(Schema.Json);
const sameContent = (
  request: Api.CreateDocumentRequest,
  actual: Api.GetDocumentResult,
) => {
  const expected = Schema.decodeOption(json)(request.Content);
  const observed = Schema.decodeOption(json)(actual.Content ?? "");
  const equivalentJson =
    actual.DocumentFormat === "JSON" &&
    Option.isSome(expected) &&
    Equal.equals(expected, observed);

  return request.Content === actual.Content || equivalentJson;
};

const sameVersion = (
  request: Api.CreateDocumentRequest,
  actual: Api.GetDocumentResult,
) =>
  sameContent(request, actual) &&
  (request.VersionName === undefined ||
    request.VersionName === actual.VersionName);

class DocumentReplacementRequired extends Data.TaggedError(
  "DocumentReplacementRequired",
)<{ readonly message: string }> {}

/**
 * Associations that omit a version use the default document content.
 * They can proceed once SSM marks the new default version active.
 *
 * @see ../../../../refs/aws-api-models/models/ssm/service/2014-11-06/ssm-2014-11-06.json (GetDocument, CreateDocument, UpdateDocument, UpdateDocumentDefaultVersion, DeleteDocument)
 */
export class SsmDocumentPolicy extends Context.Service<SsmDocumentPolicy>()(
  "@nomoss/aws-provider/management/ssm/document/SsmDocumentPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeSSMClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const generate = yield* makeAwsResourceName;
      const tags = yield* ssmResourceTags("Document");

      const observe = Effect.fnUntraced(function* (
        document: Api.GetDocumentResult,
      ) {
        const id = yield* Schema.decodeUnknownEffect(identity)(document);

        const Tags = yield* tags.list(id.Name);

        return yield* decode({ ...id, document, Tags });
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Name }) =>
            client.getDocument({ Name, DocumentVersion: "$DEFAULT" }).pipe(
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
              Effect.flatMap((found) =>
                found.pipe(Option.map(observe), Effect.transposeOption),
              ),
            ),
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ Name }) =>
              new ResourceIdentityMismatch({
                property: "Name",
                expected: Name,
                actual: null,
              }),
          },
          projectOutputs: ({ Name }) => ({ Name }),
        },
        "5 minutes",
      );

      const resolve = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(node, AWSDocumentRequestSchema);
        const Name = yield* resolveAwsResourceName(generate, node, props.Name);

        const Content = yield* Match.value(props.Content).pipe(
          Match.when(Match.string, Effect.succeed),
          Match.orElse(Schema.encodeEffect(json)),
        );

        const request = yield* Schema.decodeUnknownEffect(
          Api.CreateDocumentRequest,
        )({ ...props, Name, Content });

        return { request, method: props.UpdateMethod };
      });

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const { request, method } = yield* resolve(node);

        const prior = yield* update.pipe(
          Option.map(({ current }) => resolve(current)),
          Effect.transposeOption,
        );
        const previous = Option.getOrUndefined(prior)?.request;

        const change = yield* tags.reconcile(request.Tags, previous?.Tags);

        const changed =
          previous !== undefined &&
          !Equal.equals(
            Struct.omit(previous, ["Tags"]),
            Struct.omit(request, ["Tags"]),
          );
        const dependenciesChanged = !Equal.equals(
          previous?.Requires,
          request.Requires,
        );
        const needsReplacement =
          changed && (method !== "NewVersion" || dependenciesChanged);

        yield* Effect.fail(
          new DocumentReplacementRequired({
            message:
              "Change the document name to replace it or select NewVersion for content updates.",
          }),
        ).pipe(Effect.when(Effect.succeed(needsReplacement)));

        return { request, change, changed };
      });

      /**
       * A retry can find the new content in the latest version while the
       * previous version remains the default. Publishing the same content
       * again would fail with DuplicateDocumentContent.
       *
       * @see ../../../../refs/aws-api-models/models/ssm/service/2014-11-06/ssm-2014-11-06.json (UpdateDocument, GetDocument, UpdateDocumentDefaultVersion)
       */
      const publishVersion = Effect.fnUntraced(function* (
        request: Api.CreateDocumentRequest,
      ) {
        const { Name } = request;
        const latest = yield* client.getDocument({
          Name,
          DocumentVersion: "$LATEST",
        });

        const settings = yield* Schema.decodeEffect(Api.UpdateDocumentRequest)({
          ...request,
          DocumentVersion: "$LATEST",
        });

        const version = yield* Match.value(sameVersion(request, latest)).pipe(
          Match.when(true, () => Effect.succeed(latest.DocumentVersion)),
          Match.orElse(() =>
            client
              .updateDocument(settings)
              .pipe(
                Effect.map(
                  (result) => result.DocumentDescription?.DocumentVersion,
                ),
              ),
          ),
        );
        const DocumentVersion = yield* Effect.fromNullishOr(version);

        yield* client.updateDocumentDefaultVersion({ Name, DocumentVersion });
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ request }) =>
          client
            .createDocument(request)
            .pipe(
              Effect.flatMap(({ DocumentDescription }) =>
                decode(DocumentDescription),
              ),
            ),
        matches: ({ request, change }, { document, Tags }) =>
          document?.Status === "Active" &&
          sameVersion(request, document) &&
          change.matches(Tags ?? []),
        update: Effect.fnUntraced(function* (
          { request, change, changed },
          { Name, Tags, document },
        ) {
          const needsVersion =
            changed &&
            (document === undefined || !sameVersion(request, document));

          yield* publishVersion(request).pipe(
            Effect.when(Effect.succeed(needsVersion)),
          );

          yield* change.apply(Name, Tags);
        }),
        destroy: (id) =>
          client
            .deleteDocument(id)
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    SsmDocumentPolicy,
    SsmDocumentPolicy.make,
  );
}
