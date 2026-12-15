import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Equal, Layer, Schema, Struct } from "effect";
import { Digest } from "effect/crypto";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
  resourceInstanceKey,
} from "nomoss/core/resource/model";
import { ResourceCommandStackName } from "nomoss/core/resource/resourceCommandPolicy";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSCloudFrontOriginAccessIdentityRequestSchema } from "../../generated/resources/cloudfront/cloudfrontoriginaccessidentity.js";

const identity = Schema.Struct({
  Id: CloudFront.GetCloudFrontOriginAccessIdentityRequest.fields.Id.check(
    Schema.isNonEmpty(),
  ).pipe(Schema.brand("AwsCloudFrontOriginAccessIdentityId")),
});
const observation = identity.mapFields(
  Struct.assign({
    S3CanonicalUserId:
      CloudFront.CloudFrontOriginAccessIdentity.fields.S3CanonicalUserId,
    Configuration:
      CloudFront.CloudFrontOriginAccessIdentity.fields
        .CloudFrontOriginAccessIdentityConfig,
    ETag: CloudFront.GetCloudFrontOriginAccessIdentityResult.fields.ETag,
  }),
);
const seed = Schema.fromJsonString(
  Schema.Tuple([Schema.String, Schema.String]),
);
const decodeRevision = Schema.decodeUnknownEffect(
  Schema.requiredKey(
    CloudFront.DeleteCloudFrontOriginAccessIdentityRequest.fields.IfMatch,
  ),
);
const missing = AwsServiceError.hasCode("NoSuchCloudFrontOriginAccessIdentity");

/**
 * S3 can keep its permission for the canonical user while the stack changes
 * the identity's comment. CloudFront's caller reference also lets the stack
 * retry the same creation request if the first response is lost.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (CloudFrontOriginAccessIdentityConfig.CallerReference and UpdateCloudFrontOriginAccessIdentity)
 */
export class CloudFrontOriginAccessIdentityPolicy extends Context.Service<CloudFrontOriginAccessIdentityPolicy>()(
  "@nomoss/aws-provider/management/cloudfront/originAccessIdentity/CloudFrontOriginAccessIdentityPolicy",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const digest = yield* Digest.Digest;
      const decodeResult = ({
        CloudFrontOriginAccessIdentity,
        ETag,
      }: CloudFront.GetCloudFrontOriginAccessIdentityResult) =>
        Effect.fromNullishOr(CloudFrontOriginAccessIdentity).pipe(
          Effect.flatMap(
            ({
              Id,
              S3CanonicalUserId,
              CloudFrontOriginAccessIdentityConfig: Configuration,
            }) =>
              Schema.decodeUnknownEffect(observation)({
                Id,
                S3CanonicalUserId,
                Configuration,
                ETag,
              }),
          ),
        );
      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Id }: typeof identity.Type) =>
            cloudFront.getCloudFrontOriginAccessIdentity({ Id }).pipe(
              Effect.flatMap(decodeResult),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: (saved, actual) => saved.Id === actual.Id,
            onMismatch: ({ Id }) =>
              new ResourceIdentityMismatch({
                property: "Id",
                expected: Id,
                actual: null,
              }),
          },
          projectOutputs: Struct.pick(["Id", "S3CanonicalUserId"]),
        },
        "2 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const {
          CloudFrontOriginAccessIdentityConfig: { Comment },
        } = yield* model.decodeProps(
          node,
          AWSCloudFrontOriginAccessIdentityRequestSchema,
        );
        const stack = yield* ResourceCommandStackName.pipe(
          Effect.flatMap(Effect.fromOption),
        );
        const encoded = yield* Schema.encodeEffect(seed)([
          stack,
          resourceInstanceKey(node),
        ]);
        const CallerReference = yield* digest.digestHex(
          Digest.sha256,
          new TextEncoder().encode(encoded),
        );

        return yield* Schema.decodeEffect(
          Schema.toType(CloudFront.CloudFrontOriginAccessIdentityConfig),
        )({
          CallerReference,
          Comment,
        });
      });
      const matches = (
        desired: CloudFront.CloudFrontOriginAccessIdentityConfig,
        live: typeof observation.Type,
      ) => Equal.equals(desired, live.Configuration);

      return lifecycle.direct({
        checkpoint: observation,
        prepare,
        create: (CloudFrontOriginAccessIdentityConfig) =>
          cloudFront
            .createCloudFrontOriginAccessIdentity({
              CloudFrontOriginAccessIdentityConfig,
            })
            .pipe(Effect.flatMap(decodeResult)),
        update: (CloudFrontOriginAccessIdentityConfig, live) =>
          decodeRevision(live.ETag).pipe(
            Effect.flatMap((IfMatch) =>
              cloudFront.updateCloudFrontOriginAccessIdentity({
                Id: live.Id,
                IfMatch,
                CloudFrontOriginAccessIdentityConfig,
              }),
            ),
            Effect.when(
              Effect.succeed(
                !matches(CloudFrontOriginAccessIdentityConfig, live),
              ),
            ),
          ),
        matches,
        destroy: ({ Id }, live) =>
          decodeRevision(live.ETag).pipe(
            Effect.flatMap((IfMatch) =>
              cloudFront.deleteCloudFrontOriginAccessIdentity({ Id, IfMatch }),
            ),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudFrontOriginAccessIdentityPolicy,
    CloudFrontOriginAccessIdentityPolicy.make,
  );
}
