import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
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
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { AWSTrustStoreRequestSchema } from "../../generated/resources/cloudfront/truststore.js";
import { cloudFrontDeployment } from "./deployment.js";

const identity = Schema.Struct({
  Id: CloudFront.DeleteTrustStoreRequest.fields.Id.pipe(
    Schema.brand("AwsCloudFrontTrustStoreId"),
  ),
});
const observation = Schema.toType(
  CloudFront.TrustStore.mapFields(
    Struct.assign({
      ...identity.fields,
      Arn: AwsArn,
      ETag: CloudFront.GetTrustStoreResult.fields.ETag,
    }),
  ),
);
const revision = Schema.decodeUnknownEffect(
  CloudFront.UpdateTrustStoreRequest.fields.IfMatch,
);
const decode = ({ TrustStore, ETag }: CloudFront.GetTrustStoreResult) =>
  Schema.decodeUnknownEffect(observation)({ ...TrustStore, ETag });

class TrustStoreDeploymentFailed extends Data.TaggedError(
  "TrustStoreDeploymentFailed",
)<{
  readonly message: string;
}> {}

/**
 * A distribution can verify client certificates after the trust store
 * reaches active status. A new bundle uses the existing trust store ID;
 * the stack waits for its revision to change and become active.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (TrustStoreStatus and UpdateTrustStore)
 */
export class CloudFrontTrustStorePolicy extends Context.Service<CloudFrontTrustStorePolicy>()(
  "@nomoss/aws-provider/management/cloudfront/trustStore/CloudFrontTrustStorePolicy",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const model = yield* ResourceModel;
      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const { Tags, ...config } = yield* model.decodeProps(
          node,
          AWSTrustStoreRequestSchema,
        );
        const desired = yield* Schema.decodeUnknownEffect(
          Schema.toType(CloudFront.CreateTrustStoreRequest),
        )(
          Struct.assign(config, {
            UseClientCertificateOCSPEndpoint:
              config.UseClientCertificateOCSPEndpoint ?? false,
          }),
        );

        return { desired, tags: Tags };
      });
      const sameRevocationCheck = (
        desired: CloudFront.CreateTrustStoreRequest,
        actual: typeof observation.Type,
      ) =>
        (desired.UseClientCertificateOCSPEndpoint ?? false) ===
        (actual.UseClientCertificateOCSPEndpoint ?? false);

      return yield* cloudFrontDeployment({
        identity,
        checkpoint: observation,
        read: ({ Id }) =>
          cloudFront
            .getTrustStore({ Identifier: Id })
            .pipe(Effect.flatMap(decode)),
        // TrustStoreStatus uses lowercase text in the SDK response. The
        // Registry declares the same states in uppercase for stack outputs.
        // See refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (TrustStoreStatus)
        // and refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-cloudfront-truststore.json (Status).
        project: ({
          Id,
          Arn,
          Status,
          ETag,
          LastModifiedTime,
          NumberOfCaCertificates,
        }) =>
          Record.filter(
            {
              Id,
              Arn,
              Status: Status?.toUpperCase(),
              ETag,
              LastModifiedTime,
              NumberOfCaCertificates,
            },
            Predicate.isNotUndefined,
          ),
        prepare,
        create: (desired, Items) =>
          cloudFront
            .createTrustStore(Struct.assign(desired, { Tags: { Items } }))
            .pipe(Effect.flatMap(decode)),
        matches: (desired, actual) =>
          actual.Status === "active" && sameRevocationCheck(desired, actual),
        failed: ({ Status, Id, Reason }) =>
          Option.liftPredicate(
            new TrustStoreDeploymentFailed({
              message: `CloudFront could not deploy trust store ${Id}: ${Reason ?? "no reason returned"}.`,
            }),
            () => Status === "failed",
          ),
        update: (desired, previous, live) =>
          revision(live.ETag).pipe(
            Effect.flatMap((IfMatch) =>
              cloudFront.updateTrustStore({
                Id: live.Id,
                IfMatch,
                CaCertificatesBundleSource: desired.CaCertificatesBundleSource,
                UseClientCertificateOCSPEndpoint:
                  desired.UseClientCertificateOCSPEndpoint ?? false,
              }),
            ),
            Effect.when(
              Effect.succeed(
                !sameRevocationCheck(desired, live) ||
                  !Equal.equals(
                    desired.CaCertificatesBundleSource,
                    previous.CaCertificatesBundleSource,
                  ),
              ),
            ),
            Effect.map(
              Option.match({
                onSome: () => (actual: typeof observation.Type) =>
                  actual.ETag !== live.ETag,
                onNone: () => () => true,
              }),
            ),
          ),
        destroy: ({ Id }, live) =>
          revision(live.ETag).pipe(
            Effect.flatMap((IfMatch) =>
              cloudFront.deleteTrustStore({ Id, IfMatch }),
            ),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudFrontTrustStorePolicy,
    CloudFrontTrustStorePolicy.make,
  );
}
