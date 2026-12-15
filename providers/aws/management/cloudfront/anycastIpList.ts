import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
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
import { AWSAnycastIpListRequestSchema } from "../../generated/resources/cloudfront/anycastiplist.js";
import { cloudFrontDeployment } from "./deployment.js";

const identity = Schema.Struct({
  Id: CloudFront.GetAnycastIpListRequest.fields.Id.check(
    Schema.isNonEmpty(),
  ).pipe(Schema.brand("AwsCloudFrontAnycastIpListId")),
});
const observation = Schema.toType(
  CloudFront.AnycastIpList.mapFields(
    Struct.assign({
      ...identity.fields,
      Arn: AwsArn,
      ETag: CloudFront.GetAnycastIpListResult.fields.ETag,
    }),
  ),
);
const revision = Schema.decodeUnknownEffect(
  CloudFront.UpdateAnycastIpListRequest.fields.IfMatch,
);
const decode = ({ AnycastIpList, ETag }: CloudFront.GetAnycastIpListResult) =>
  Schema.decodeUnknownEffect(observation)({ ...AnycastIpList, ETag });

class AnycastDeploymentFailed extends Data.TaggedError(
  "AnycastDeploymentFailed",
)<{
  readonly message: string;
}> {}

/**
 * A distribution can use the allocated addresses after CloudFront deploys
 * the list. The provider returns the allocated addresses and IPAM results
 * separately from the CIDR requests that caused those allocations.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (AnycastIpList and IpamCidrConfig)
 */
export class CloudFrontAnycastIpListPolicy extends Context.Service<CloudFrontAnycastIpListPolicy>()(
  "@nomoss/aws-provider/management/cloudfront/anycastIpList/CloudFrontAnycastIpListPolicy",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const model = yield* ResourceModel;
      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const { Tags, IpamCidrConfigs, IpAddressType, Name, IpCount } =
          yield* model.decodeProps(node, AWSAnycastIpListRequestSchema);
        const desired = yield* Schema.decodeUnknownEffect(
          Schema.toType(CloudFront.CreateAnycastIpListRequest),
        )(
          Record.filter(
            {
              Name,
              IpCount,
              IpAddressType,
              IpamCidrConfigs,
            },
            Predicate.isNotUndefined,
          ),
        );

        return { desired, tags: Tags?.Items };
      });
      const matches = (
        desired: CloudFront.CreateAnycastIpListRequest,
        live: typeof observation.Type,
      ) =>
        desired.Name === live.Name &&
        desired.IpCount === live.IpCount &&
        (desired.IpAddressType ?? "ipv4") === (live.IpAddressType ?? "ipv4") &&
        Equal.equals(
          new Set(desired.IpamCidrConfigs ?? []),
          new Set(
            Arr.map(
              live.IpamConfig?.IpamCidrConfigs ?? [],
              Struct.pick(["Cidr", "IpamPoolArn"]),
            ),
          ),
        );

      return yield* cloudFrontDeployment({
        identity,
        checkpoint: observation,
        read: (key) =>
          cloudFront.getAnycastIpList(key).pipe(Effect.flatMap(decode)),
        project: ({ ETag, IpamConfig, ...AnycastIpList }) =>
          Record.filter(
            {
              Id: AnycastIpList.Id,
              ETag,
              AnycastIpList: Struct.assign(AnycastIpList, {
                IpamCidrConfigResults: IpamConfig?.IpamCidrConfigs ?? [],
              }),
              IpamCidrConfigResults: IpamConfig?.IpamCidrConfigs ?? [],
            },
            Predicate.isNotUndefined,
          ),
        prepare,
        create: (desired, Items) =>
          cloudFront
            .createAnycastIpList(Struct.assign(desired, { Tags: { Items } }))
            .pipe(Effect.flatMap(decode)),
        matches: (desired, actual) =>
          actual.Status === "Deployed" && matches(desired, actual),
        failed: ({ Status, Id }) =>
          Option.liftPredicate(
            new AnycastDeploymentFailed({
              message: `CloudFront could not deploy Anycast static IP list ${Id}.`,
            }),
            () => Status === "Failed",
          ),
        update: (desired, _, live) =>
          revision(live.ETag).pipe(
            Effect.flatMap((IfMatch) =>
              cloudFront.updateAnycastIpList({
                Id: live.Id,
                IfMatch,
                IpAddressType: desired.IpAddressType ?? "ipv4",
                IpamCidrConfigs: desired.IpamCidrConfigs ?? [],
              }),
            ),
            Effect.when(Effect.succeed(!matches(desired, live))),
            Effect.map(() => () => true),
          ),
        destroy: ({ Id }, live) =>
          revision(live.ETag).pipe(
            Effect.flatMap((IfMatch) =>
              cloudFront.deleteAnycastIpList({ Id, IfMatch }),
            ),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudFrontAnycastIpListPolicy,
    CloudFrontAnycastIpListPolicy.make,
  );
}
