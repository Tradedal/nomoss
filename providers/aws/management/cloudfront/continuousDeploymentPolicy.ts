import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Effect,
  Equal,
  Layer,
  Option,
  Predicate,
  Record,
  Schema,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSContinuousDeploymentPolicyRequestSchema } from "../../generated/resources/cloudfront/continuousdeploymentpolicy.js";

const identity = Schema.Struct({
  Id: CloudFront.GetContinuousDeploymentPolicyRequest.fields.Id.check(
    Schema.isNonEmpty(),
  ).pipe(Schema.brand("AwsCloudFrontContinuousDeploymentPolicyId")),
});
const observation = identity.mapFields(
  Struct.assign({
    LastModifiedTime: Schema.optionalKey(
      CloudFront.ContinuousDeploymentPolicy.fields.LastModifiedTime,
    ),
    Configuration: Schema.optionalKey(
      Schema.toType(CloudFront.ContinuousDeploymentPolicyConfig),
    ),
    ETag: CloudFront.GetContinuousDeploymentPolicyResult.fields.ETag,
  }),
);
const decodeRevision = Schema.decodeUnknownEffect(
  Schema.requiredKey(
    CloudFront.DeleteContinuousDeploymentPolicyRequest.fields.IfMatch,
  ),
);
const missing = AwsServiceError.hasCode("NoSuchContinuousDeploymentPolicy");

/**
 * The attached policy can shift more traffic to the same staging
 * distribution or switch to a different staging distribution while retaining
 * its policy ID. Create the staging distribution before applying its policy.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (CreateContinuousDeploymentPolicy and UpdateContinuousDeploymentPolicy)
 */
export class CloudFrontContinuousDeploymentPolicy extends Context.Service<CloudFrontContinuousDeploymentPolicy>()(
  "@nomoss/aws-provider/management/cloudfront/continuousDeploymentPolicy/CloudFrontContinuousDeploymentPolicy",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const decode = Schema.decodeUnknownEffect(observation);
      const decodeResult = ({
        ContinuousDeploymentPolicy,
        ETag,
      }: CloudFront.GetContinuousDeploymentPolicyResult) =>
        Effect.fromNullishOr(ContinuousDeploymentPolicy).pipe(
          Effect.flatMap(
            ({
              Id,
              LastModifiedTime,
              ContinuousDeploymentPolicyConfig: Configuration,
            }) => decode({ Id, LastModifiedTime, Configuration, ETag }),
          ),
        );
      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Id }: typeof identity.Type) =>
            cloudFront.getContinuousDeploymentPolicy({ Id }).pipe(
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
          projectOutputs: Struct.pick(["Id", "LastModifiedTime"]),
        },
        "2 minutes",
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const { ContinuousDeploymentPolicyConfig: config } =
          yield* model.decodeProps(
            node,
            AWSContinuousDeploymentPolicyRequestSchema,
          );
        const {
          StagingDistributionDnsNames: Items,
          Enabled,
          Type,
          SingleHeaderPolicyConfig,
          SingleWeightPolicyConfig,
        } = config;
        // The Registry exposes the older traffic settings alongside TrafficConfig.
        // CloudFront reads both routing modes through the SDK's TrafficConfig field.
        // See refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (ContinuousDeploymentPolicyConfig and TrafficConfig).
        const TrafficConfig =
          config.TrafficConfig ??
          Option.fromUndefinedOr(Type).pipe(
            Option.map((Type) =>
              Record.filter(
                {
                  Type,
                  SingleHeaderConfig: SingleHeaderPolicyConfig,
                  SingleWeightConfig: SingleWeightPolicyConfig,
                },
                Predicate.isNotUndefined,
              ),
            ),
            Option.getOrUndefined,
          );

        return yield* Schema.decodeUnknownEffect(
          Schema.toType(CloudFront.ContinuousDeploymentPolicyConfig),
        )(
          Record.filter(
            {
              Enabled,
              StagingDistributionDnsNames: { Quantity: Items.length, Items },
              TrafficConfig,
            },
            Predicate.isNotUndefined,
          ),
        );
      });
      const matches = (
        desired: CloudFront.ContinuousDeploymentPolicyConfig,
        live: typeof observation.Type,
      ) => Equal.equals(desired, live.Configuration);

      return lifecycle.direct({
        checkpoint: observation,
        prepare,
        create: (ContinuousDeploymentPolicyConfig) =>
          cloudFront
            .createContinuousDeploymentPolicy({
              ContinuousDeploymentPolicyConfig,
            })
            .pipe(Effect.flatMap(decodeResult)),
        update: (ContinuousDeploymentPolicyConfig, live) =>
          decodeRevision(live.ETag).pipe(
            Effect.flatMap((IfMatch) =>
              cloudFront.updateContinuousDeploymentPolicy({
                Id: live.Id,
                IfMatch,
                ContinuousDeploymentPolicyConfig,
              }),
            ),
            Effect.when(
              Effect.succeed(!matches(ContinuousDeploymentPolicyConfig, live)),
            ),
          ),
        matches,
        destroy: ({ Id }, live) =>
          decodeRevision(live.ETag).pipe(
            Effect.flatMap((IfMatch) =>
              cloudFront.deleteContinuousDeploymentPolicy({ Id, IfMatch }),
            ),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudFrontContinuousDeploymentPolicy,
    CloudFrontContinuousDeploymentPolicy.make,
  );
}
