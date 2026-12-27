import { makeEventBridgeClient } from "@nomoss/aws-sdk/eventbridge";
import * as Api from "@nomoss/aws-sdk/eventbridge/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Effect,
  Equal,
  Layer,
  Option,
  Schema,
  String as Str,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSArchiveRequestSchema } from "../../generated/resources/events/archive.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";

const identity = Schema.Struct({
  ArchiveName: Api.ArchiveName.pipe(Schema.brand("AwsArchiveName")),
  Arn: AwsArn,
});
const observation = identity.pipe(
  Schema.fieldsAssign({
    archive: Schema.optionalKey(Api.DescribeArchiveResponse),
  }),
);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const pattern = Schema.fromJsonString(Schema.JsonObject);
const decode = Schema.decodeUnknownEffect(observation);

/**
 * The archive request codec accepts SourceArn from the declaration.
 * EventBridge identifies the same source as EventSourceArn on writes and reads.
 *
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys)
 * @see ../../../../refs/aws-api-models/models/eventbridge/service/2015-10-07/eventbridge-2015-10-07.json (CreateArchiveRequest.EventSourceArn)
 */
const archiveRequest = Api.CreateArchiveRequest.pipe(
  Schema.encodeKeys({ EventSourceArn: "SourceArn" }),
);

/**
 * Dependent resources receive the archive ARN once EventBridge reports
 * the archive enabled on the requested bus.
 *
 * @see ../../../../refs/aws-api-models/models/eventbridge/service/2015-10-07/eventbridge-2015-10-07.json (CreateArchive, DescribeArchive, UpdateArchive, DeleteArchive)
 */
export class EventBridgeArchivePolicy extends Context.Service<EventBridgeArchivePolicy>()(
  "@nomoss/aws-provider/management/events/archive/EventBridgeArchivePolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeEventBridgeClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const generate = yield* makeAwsResourceName;

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ ArchiveName }) =>
            client.describeArchive({ ArchiveName }).pipe(
              Effect.flatMap((archive) =>
                decode({
                  ArchiveName: archive.ArchiveName,
                  Arn: archive.ArchiveArn,
                  archive,
                }),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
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
          projectOutputs: ({ ArchiveName, Arn }) => ({ ArchiveName, Arn }),
        },
        "5 minutes",
      );

      const generatedName = (node: ResourceNode) =>
        generate(node).pipe(Effect.map(Str.takeLeft(48)));

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(node, AWSArchiveRequestSchema);

        const ArchiveName = yield* resolveAwsResourceName(
          generatedName,
          node,
          props.ArchiveName,
        );

        const expectedPattern = props.EventPattern ?? {};
        const EventPattern =
          yield* Schema.encodeEffect(pattern)(expectedPattern);

        const request = yield* Schema.decodeEffect(archiveRequest)({
          ...props,
          ArchiveName,
          EventPattern,
          Description: props.Description ?? "",
          RetentionDays: props.RetentionDays ?? 0,
        });

        return { request, expectedPattern };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ request }) =>
          client
            .createArchive(request)
            .pipe(
              Effect.flatMap(({ ArchiveArn }) =>
                decode({ ArchiveName: request.ArchiveName, Arn: ArchiveArn }),
              ),
            ),
        matches: ({ request, expectedPattern }, { archive }) => {
          const sourceReady =
            archive?.State === "ENABLED" &&
            archive.EventSourceArn === request.EventSourceArn;

          const patternMatches = Option.exists(
            Schema.decodeOption(pattern)(archive?.EventPattern ?? "{}"),
            (actual) => Equal.equals(expectedPattern, actual),
          );

          const retainsForRequestedPeriod =
            (archive?.RetentionDays ?? 0) === request.RetentionDays;
          const usesRequestedKey =
            request.KmsKeyIdentifier === archive?.KmsKeyIdentifier;

          return (
            sourceReady &&
            patternMatches &&
            retainsForRequestedPeriod &&
            usesRequestedKey &&
            (archive?.Description ?? "") === request.Description
          );
        },
        update: ({ request }) =>
          Schema.decodeEffect(Api.UpdateArchiveRequest)(request).pipe(
            Effect.flatMap(client.updateArchive),
          ),
        destroy: ({ ArchiveName }) =>
          client
            .deleteArchive({ ArchiveName })
            .pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    EventBridgeArchivePolicy,
    EventBridgeArchivePolicy.make,
  );
}
