import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Equal, Layer, Schema, Struct } from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { AWSVpcOriginRequestSchema } from "../../generated/resources/cloudfront/vpcorigin.js";
import { cloudFrontDeployment } from "./deployment.js";

const identity = Schema.Struct({
  Id: CloudFront.GetVpcOriginRequest.fields.Id.check(Schema.isNonEmpty()).pipe(
    Schema.brand("AwsCloudFrontVpcOriginId"),
  ),
});
const observation = Schema.toType(
  CloudFront.VpcOrigin.mapFields(
    Struct.assign({
      ...identity.fields,
      Arn: AwsArn,
      ETag: CloudFront.GetVpcOriginResult.fields.ETag,
    }),
  ),
);
const revision = Schema.decodeUnknownEffect(
  CloudFront.UpdateVpcOriginRequest.fields.IfMatch,
);
const decode = ({ VpcOrigin, ETag }: CloudFront.GetVpcOriginResult) =>
  Schema.decodeUnknownEffect(observation)({ ...VpcOrigin, ETag });

/**
 * A distribution can reference the origin after CloudFront reports Deployed.
 * AWS can reject connection changes while a distribution uses the origin.
 * A stack can release the association before changing those settings.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (GetVpcOrigin and UpdateVpcOrigin)
 */
export class CloudFrontVpcOriginPolicy extends Context.Service<CloudFrontVpcOriginPolicy>()(
  "@nomoss/aws-provider/management/cloudfront/vpcOrigin/CloudFrontVpcOriginPolicy",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const model = yield* ResourceModel;
      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const { Tags, VpcOriginEndpointConfig: config } =
          yield* model.decodeProps(node, AWSVpcOriginRequestSchema);
        const {
          HTTPPort = 80,
          HTTPSPort = 443,
          OriginProtocolPolicy = "match-viewer",
          OriginSSLProtocols: Items = ["TLSv1.2"],
          IpAddressType = "ipv4",
          ...address
        } = config;

        // The VPC origin declaration can omit the connection settings.
        // The SDK requires ports and a protocol, and CloudFront expects a count
        // beside the supplied TLS protocol list.
        // See refs/aws-cdk/packages/aws-cdk-lib/aws-cloudfront/lib/vpc-origin.ts (VpcOriginOptions)
        // and refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (VpcOriginEndpointConfig and OriginSslProtocols).
        const desired = yield* Schema.decodeUnknownEffect(
          Schema.toType(CloudFront.VpcOriginEndpointConfig),
        )({
          ...address,
          HTTPPort,
          HTTPSPort,
          OriginProtocolPolicy,
          IpAddressType,
          OriginSslProtocols: { Items, Quantity: Items.length },
        });

        return { desired, tags: Tags };
      });
      const sameConfiguration = (
        desired: CloudFront.VpcOriginEndpointConfig,
        live: CloudFront.VpcOrigin,
      ) => {
        const current = live.VpcOriginEndpointConfig;
        return Equal.equals(
          desired,
          Struct.assign(current, {
            IpAddressType: current.IpAddressType ?? "ipv4",
          }),
        );
      };

      return yield* cloudFrontDeployment({
        identity,
        checkpoint: observation,
        read: (key) =>
          cloudFront.getVpcOrigin(key).pipe(Effect.flatMap(decode)),
        project: Struct.pick([
          "Id",
          "Arn",
          "AccountId",
          "Status",
          "CreatedTime",
          "LastModifiedTime",
        ]),
        prepare,
        create: (VpcOriginEndpointConfig, Items) =>
          cloudFront
            .createVpcOrigin({
              VpcOriginEndpointConfig,
              Tags: { Items },
            })
            .pipe(Effect.flatMap(decode)),
        matches: (desired, live) =>
          live.Status === "Deployed" && sameConfiguration(desired, live),
        update: (VpcOriginEndpointConfig, _, live) =>
          revision(live.ETag).pipe(
            Effect.flatMap((IfMatch) =>
              cloudFront.updateVpcOrigin({
                Id: live.Id,
                IfMatch,
                VpcOriginEndpointConfig,
              }),
            ),
            Effect.when(
              Effect.succeed(!sameConfiguration(VpcOriginEndpointConfig, live)),
            ),
            Effect.map(() => () => true),
          ),
        destroy: ({ Id }, live) =>
          revision(live.ETag).pipe(
            Effect.flatMap((IfMatch) =>
              cloudFront.deleteVpcOrigin({ Id, IfMatch }),
            ),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudFrontVpcOriginPolicy,
    CloudFrontVpcOriginPolicy.make,
  );
}
