import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Option, Schema, Struct } from "effect";
import { Base64 } from "effect/encoding";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { AWSConnectionFunctionRequestSchema } from "../../generated/resources/cloudfront/connectionfunction.js";
import { cloudFrontDeployment } from "./deployment.js";
import {
  functionCode,
  functionConfig,
  sameFunctionVersion,
  waitForFunctionVersion,
} from "./functionVersions.js";

const identity = Schema.Struct({
  Id: CloudFront.DeleteConnectionFunctionRequest.fields.Id.pipe(
    Schema.brand("AwsCloudFrontConnectionFunctionId"),
  ),
});
const stage = Schema.toType(
  CloudFront.ConnectionFunctionSummary.mapFields(
    Struct.assign({
      ...identity.fields,
      ConnectionFunctionArn: AwsArn,
      FunctionCode:
        CloudFront.CreateConnectionFunctionRequest.fields
          .ConnectionFunctionCode,
      ETag: CloudFront.PublishConnectionFunctionRequest.fields.IfMatch,
    }),
  ),
);
const observation = Schema.toType(
  CloudFront.ConnectionFunctionSummary.mapFields(
    Struct.omit(["Name", "ConnectionFunctionConfig"]),
  ).mapFields(
    Struct.assign({
      ...identity.fields,
      Arn: AwsArn,
      ConnectionFunctionArn: AwsArn,
      ETag: CloudFront.DescribeConnectionFunctionResult.fields.ETag,
      Development: Schema.optional(stage),
      Live: Schema.optional(stage),
    }),
  ),
);
const revision = Schema.decodeUnknownEffect(
  CloudFront.UpdateConnectionFunctionRequest.fields.IfMatch,
);
const absent = AwsServiceError.hasCode("EntityNotFound");

const content = ({
  ConnectionFunctionConfig: FunctionConfig,
  ConnectionFunctionCode: FunctionCode,
}: CloudFront.CreateConnectionFunctionRequest) => ({
  FunctionConfig,
  FunctionCode,
});
const version = (entry: typeof stage.Type) => ({
  FunctionConfig: entry.ConnectionFunctionConfig,
  FunctionCode: entry.FunctionCode,
});
const sameLiveCode = (
  desired: CloudFront.CreateConnectionFunctionRequest,
  actual: typeof observation.Type,
) =>
  actual.Live !== undefined &&
  sameFunctionVersion(content(desired), version(actual.Live));

/**
 * A distribution associates the function by ID. With AutoPublish enabled,
 * the stack confirms that LIVE has the desired version before giving that
 * ID to a distribution. Publishing newer code keeps the association valid.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (ConnectionFunctionAssociation and PublishConnectionFunction)
 */
export class CloudFrontConnectionFunctionPolicy extends Context.Service<CloudFrontConnectionFunctionPolicy>()(
  "@nomoss/aws-provider/management/cloudfront/connectionFunction/CloudFrontConnectionFunctionPolicy",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const model = yield* ResourceModel;
      const waitForVersion = yield* waitForFunctionVersion;
      const decode = Schema.decodeUnknownEffect(observation);
      const readStage = Effect.fnUntraced(function* (
        Identifier: string,
        Stage: CloudFront.FunctionStage,
      ) {
        const request = { Identifier, Stage };
        const { ConnectionFunctionSummary, ETag } =
          yield* cloudFront.describeConnectionFunction(request);
        const { ConnectionFunctionCode } =
          yield* cloudFront.getConnectionFunction(request);
        const bytes = yield* Schema.decodeUnknownEffect(
          Schema.requiredKey(
            CloudFront.GetConnectionFunctionResult.fields
              .ConnectionFunctionCode,
          ),
        )(ConnectionFunctionCode);

        return yield* Schema.decodeUnknownEffect(stage)({
          ...ConnectionFunctionSummary,
          FunctionCode: Base64.encode(bytes),
          ETag,
        });
      });
      const read = Effect.fnUntraced(function* ({ Id }: typeof identity.Type) {
        const Development = yield* readStage(Id, "DEVELOPMENT");
        const Live = yield* readStage(Id, "LIVE").pipe(
          Effect.asSome,
          Effect.catchIf(absent, () =>
            Effect.succeed(Option.none<typeof stage.Type>()),
          ),
          Effect.map(Option.getOrUndefined),
        );
        const current = Live ?? Development;

        return yield* decode(
          Struct.assign(current, {
            Arn: current.ConnectionFunctionArn,
            Development,
            Live,
          }),
        );
      });
      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(
          node,
          AWSConnectionFunctionRequestSchema,
        );
        const request = yield* Schema.decodeUnknownEffect(
          Schema.toType(CloudFront.CreateConnectionFunctionRequest),
        )({
          Name: props.Name,
          ConnectionFunctionConfig: functionConfig(
            props.ConnectionFunctionConfig,
          ),
          ConnectionFunctionCode: functionCode(props.ConnectionFunctionCode),
        });

        return {
          desired: { request, publish: props.AutoPublish === true },
          tags: props.Tags,
        };
      });
      type Desired = Effect.Success<ReturnType<typeof prepare>>["desired"];
      const matches = (desired: Desired, actual: typeof observation.Type) =>
        actual.Development !== undefined &&
        sameFunctionVersion(
          content(desired.request),
          version(actual.Development),
        );
      const publish = Effect.fnUntraced(function* (
        desired: Desired,
        live: typeof observation.Type,
      ) {
        yield* waitForVersion(
          readStage(live.Id, "DEVELOPMENT").pipe(Effect.map(Option.some)),
          (entry) =>
            sameFunctionVersion(content(desired.request), version(entry)),
        ).pipe(
          Effect.tap((entry) =>
            Effect.fail(
              new ResourceIdentityMismatch({
                property: "Id",
                expected: live.Id,
                actual: entry.Id,
              }),
            ).pipe(Effect.when(Effect.succeed(entry.Id !== live.Id))),
          ),
          Effect.flatMap(({ Id, ETag: IfMatch }) =>
            cloudFront.publishConnectionFunction({ Id, IfMatch }),
          ),
          Effect.when(
            Effect.succeed(
              desired.publish && !sameLiveCode(desired.request, live),
            ),
          ),
        );

        return (result: typeof observation.Type) =>
          !desired.publish ||
          ((result.Live?.Status === "DEPLOYED" ||
            result.Live?.Status === "UNASSOCIATED") &&
            sameLiveCode(desired.request, result));
      });

      return yield* cloudFrontDeployment({
        identity,
        checkpoint: observation,
        read,
        project: Struct.pick([
          "Id",
          "Arn",
          "ConnectionFunctionArn",
          "Stage",
          "Status",
          "ETag",
          "CreatedTime",
          "LastModifiedTime",
        ]),
        prepare,
        create: ({ request }, Items) =>
          cloudFront
            .createConnectionFunction(
              Struct.assign(request, { Tags: { Items } }),
            )
            .pipe(
              Effect.flatMap(({ ConnectionFunctionSummary, ETag }) =>
                decode({
                  ...ConnectionFunctionSummary,
                  Arn: ConnectionFunctionSummary?.ConnectionFunctionArn,
                  ETag,
                }),
              ),
            ),
        configure: publish,
        matches,
        update: (desired, _, live) =>
          revision(live.Development?.ETag).pipe(
            Effect.flatMap((IfMatch) =>
              cloudFront.updateConnectionFunction(
                Struct.assign(Struct.omit(desired.request, ["Name", "Tags"]), {
                  Id: live.Id,
                  IfMatch,
                }),
              ),
            ),
            Effect.when(Effect.succeed(!matches(desired, live))),
            Effect.flatMap(() => publish(desired, live)),
          ),
        destroy: ({ Id }, live) =>
          revision(live.Development?.ETag).pipe(
            Effect.flatMap((IfMatch) =>
              cloudFront.deleteConnectionFunction({ Id, IfMatch }),
            ),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudFrontConnectionFunctionPolicy,
    CloudFrontConnectionFunctionPolicy.make,
  );
}
