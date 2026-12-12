import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import {
  CreateOriginAccessControlRequest,
  GetOriginAccessControlRequest,
  OriginAccessControlConfig,
} from "@nomoss/aws-sdk/cloudfront/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Schema, Stream, Struct } from "effect";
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
import { AWSOriginAccessControlRequestSchema } from "../../generated/resources/cloudfront/originaccesscontrol.js";

const controlId = GetOriginAccessControlRequest.fields.Id.check(
  Schema.isNonEmpty(),
).pipe(Schema.brand("AwsCloudFrontOriginAccessControlId"));

const identity = Schema.Struct({ Id: controlId });
const version = Schema.NonEmptyString.pipe(
  Schema.brand("AwsCloudFrontOriginAccessControlETag"),
);

const observation = identity.mapFields(
  Struct.assign({
    ETag: Schema.optionalKey(version),
    Config: Schema.optionalKey(OriginAccessControlConfig),
  }),
);
const decodeIdentity = Schema.decodeUnknownEffect(identity);
const decodeObservation = Schema.decodeUnknownEffect(observation);
const decodeVersion = Schema.decodeUnknownEffect(version);
const decodeCreate = Schema.decodeUnknownEffect(
  CreateOriginAccessControlRequest,
);
const equivalent = Schema.toEquivalence(OriginAccessControlConfig);
const missing = AwsServiceError.hasCode("NoSuchOriginAccessControl");

const normalize = (config: OriginAccessControlConfig) =>
  Struct.assign(config, { Description: config.Description ?? "" });

/**
 * CloudFront assigns an ID at creation and returns a new ETag after every
 * update. The stack saves the ID and reads the current ETag before writing
 * so an edit made since that read cannot be overwritten by this operation.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (GetOriginAccessControl and UpdateOriginAccessControl)
 */
export class CloudFrontOriginAccessControlPolicy extends Context.Service<CloudFrontOriginAccessControlPolicy>()(
  "@nomoss/aws-provider/management/cloudfront/originAccessControl/CloudFrontOriginAccessControlPolicy",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const model = yield* ResourceModel;
      const resourceLifecycle = yield* ResourceLifecycle;

      const lookup = ({ Id }: typeof identity.Type) =>
        cloudFront.getOriginAccessControl({ Id }).pipe(
          Effect.flatMap(({ OriginAccessControl, ETag }) =>
            decodeObservation({
              Id: OriginAccessControl?.Id,
              Config: OriginAccessControl?.OriginAccessControlConfig,
              ETag,
            }),
          ),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resourceLifecycle.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["Id"]),
          ownership: {
            matches: (expected, actual) => expected.Id === actual.Id,
            onMismatch: ({ Id }) =>
              new ResourceIdentityMismatch({
                property: "Id",
                expected: Id,
                actual: null,
              }),
          },
        },
        "2 minutes",
      );

      const prepare = (node: ResourceNode) =>
        model.decodeProps(node, AWSOriginAccessControlRequestSchema).pipe(
          Effect.flatMap(decodeCreate),
          Effect.map(({ OriginAccessControlConfig }) =>
            normalize(OriginAccessControlConfig),
          ),
        );

      const matches = (
        desired: OriginAccessControlConfig,
        { Config }: typeof observation.Type,
      ) => Config !== undefined && equivalent(desired, normalize(Config));

      const create = Effect.fn("CloudFrontOriginAccessControl.create")(
        function* ({ node }: { readonly node: ResourceNode }) {
          const desired = yield* prepare(node);
          const { observed } = yield* lifecycle.create(
            node,
            cloudFront
              .createOriginAccessControl({ OriginAccessControlConfig: desired })
              .pipe(
                Effect.flatMap(({ OriginAccessControl }) =>
                  decodeIdentity({ Id: OriginAccessControl?.Id }),
                ),
              ),
            {
              checkpoint: observation,
              matches: (_, actual) => matches(desired, actual),
            },
          );

          return lifecycle.created(observed);
        },
      );

      const update = Effect.fn("CloudFrontOriginAccessControl.update")(
        function* ({ node, current }: ResourceUpdate) {
          const desired = yield* prepare(node).pipe(
            Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
          );
          const observed = yield* lifecycle.readForUpdate(current);

          yield* Effect.gen(function* () {
            const IfMatch = yield* decodeVersion(observed.ETag);

            yield* cloudFront.updateOriginAccessControl({
              Id: observed.Id,
              OriginAccessControlConfig: desired,
              IfMatch,
            });
          }).pipe(Effect.when(Effect.succeed(!matches(desired, observed))));

          const observations = yield* lifecycle.observeUpdate(
            node,
            current.outputs,
          );

          return yield* observations.pipe(
            Stream.filter(({ outputs }) => matches(desired, outputs)),
            lifecycle.confirmUpdate,
          );
        },
      );

      const read = lifecycle.observe;
      const destroy = lifecycle.remove(({ observed }) =>
        decodeVersion(observed.ETag).pipe(
          Effect.flatMap((IfMatch) =>
            cloudFront.deleteOriginAccessControl({ Id: observed.Id, IfMatch }),
          ),
          Effect.catchIf(missing, () => Effect.void),
        ),
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: read,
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
    CloudFrontOriginAccessControlPolicy,
    CloudFrontOriginAccessControlPolicy.make,
  );
}
