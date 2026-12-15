import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Function as Fn,
  Layer,
  Schema,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import { AWSConnectionGroupRequestSchema } from "../../generated/resources/cloudfront/connectiongroup.js";
import { cloudFrontDeployment } from "./deployment.js";
import { cloudFrontDisable } from "./disable.js";

const identity = Schema.Struct({
  Id: CloudFront.DeleteConnectionGroupRequest.fields.Id.check(
    Schema.isNonEmpty(),
  ).pipe(Schema.brand("AwsCloudFrontConnectionGroupId")),
});
const observation = Schema.toType(
  CloudFront.ConnectionGroup.mapFields(
    Struct.assign({
      ...identity.fields,
      Arn: AwsArn,
      ETag: CloudFront.GetConnectionGroupResult.fields.ETag,
    }),
  ),
);
const revision = Schema.decodeUnknownEffect(
  CloudFront.UpdateConnectionGroupRequest.fields.IfMatch,
);
const decode = ({
  ConnectionGroup,
  ETag,
}: CloudFront.GetConnectionGroupResult) =>
  Schema.decodeUnknownEffect(observation)({ ...ConnectionGroup, ETag });

class AnycastAssociationRequired extends Data.TaggedError(
  "AnycastAssociationRequired",
)<{
  readonly message: string;
}> {}

/**
 * Tenant DNS can use the routing hostname returned by the connection group.
 * IPv6 is enabled when the declaration leaves that setting out. Removing the
 * group disables it before CloudFront will accept deletion.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (ConnectionGroup, CreateConnectionGroupRequest and DeleteConnectionGroup)
 */
export class CloudFrontConnectionGroupPolicy extends Context.Service<CloudFrontConnectionGroupPolicy>()(
  "@nomoss/aws-provider/management/cloudfront/connectionGroup/CloudFrontConnectionGroupPolicy",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const model = yield* ResourceModel;
      const disable = yield* cloudFrontDisable;
      const read = ({ Id }: typeof identity.Type) =>
        cloudFront
          .getConnectionGroup({ Identifier: Id })
          .pipe(Effect.flatMap(decode));
      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const { Tags, ...props } = yield* model.decodeProps(
          node,
          AWSConnectionGroupRequestSchema,
        );
        const desired = yield* Schema.decodeEffect(
          Schema.toType(CloudFront.CreateConnectionGroupRequest),
        )(Struct.assign(props, { Ipv6Enabled: props.Ipv6Enabled ?? true }));

        return { desired, tags: Tags };
      });
      const matches = (
        desired: CloudFront.CreateConnectionGroupRequest,
        actual: typeof observation.Type,
      ) =>
        actual.Name === desired.Name &&
        actual.Ipv6Enabled === desired.Ipv6Enabled &&
        actual.AnycastIpListId === desired.AnycastIpListId &&
        (desired.Enabled === undefined || actual.Enabled === desired.Enabled);
      return yield* cloudFrontDeployment({
        identity,
        checkpoint: observation,
        read,
        project: Struct.pick([
          "Id",
          "Arn",
          "CreatedTime",
          "ETag",
          "IsDefault",
          "LastModifiedTime",
          "RoutingEndpoint",
          "Status",
        ]),
        prepare,
        create: (desired, Items) =>
          cloudFront
            .createConnectionGroup(Struct.assign(desired, { Tags: { Items } }))
            .pipe(Effect.flatMap(decode)),
        matches: (desired, live) =>
          live.RoutingEndpoint !== undefined && matches(desired, live),
        update: (desired, previous, live) =>
          Effect.gen(function* () {
            yield* Effect.fail(
              new ResourceUpdateRejected({
                cause: new AnycastAssociationRequired({
                  message:
                    "Select an Anycast IP list explicitly when changing a connection group that already declares one.",
                }),
              }),
            ).pipe(
              Effect.when(
                Effect.succeed(
                  previous.AnycastIpListId !== undefined &&
                    desired.AnycastIpListId === undefined,
                ),
              ),
            );

            yield* revision(live.ETag).pipe(
              Effect.flatMap((IfMatch) =>
                cloudFront.updateConnectionGroup(
                  Struct.assign(Struct.omit(desired, ["Name", "Tags"]), {
                    Id: live.Id,
                    IfMatch,
                  }),
                ),
              ),
              Effect.when(Effect.succeed(!matches(desired, live))),
            );

            return Fn.constTrue;
          }),
        destroy: (key, live) =>
          disable(
            live,
            revision(live.ETag).pipe(
              Effect.flatMap((IfMatch) =>
                cloudFront.updateConnectionGroup({
                  Id: key.Id,
                  IfMatch,
                  Enabled: false,
                }),
              ),
            ),
            read(key),
          ).pipe(
            Effect.flatMap((actual) => revision(actual.ETag)),
            Effect.flatMap((IfMatch) =>
              cloudFront.deleteConnectionGroup({ Id: key.Id, IfMatch }),
            ),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudFrontConnectionGroupPolicy,
    CloudFrontConnectionGroupPolicy.make,
  );
}
