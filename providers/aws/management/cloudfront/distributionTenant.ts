import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
  Function as Fn,
  Layer,
  Option,
  Order,
  Predicate,
  Record,
  Schema,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import { AWSDistributionTenantRequestSchema } from "../../generated/resources/cloudfront/distributiontenant.js";
import { cloudFrontDeployment } from "./deployment.js";
import { cloudFrontDisable } from "./disable.js";

const identity = Schema.Struct({
  Id: CloudFront.DeleteDistributionTenantRequest.fields.Id.check(
    Schema.isNonEmpty(),
  ).pipe(Schema.brand("AwsCloudFrontDistributionTenantId")),
});
const observation = Schema.toType(
  CloudFront.DistributionTenant.mapFields(
    Struct.assign({
      ...identity.fields,
      Arn: AwsArn,
      ETag: CloudFront.GetDistributionTenantResult.fields.ETag,
    }),
  ),
);
const revision = Schema.decodeUnknownEffect(
  CloudFront.UpdateDistributionTenantRequest.fields.IfMatch,
);
const decode = ({
  DistributionTenant,
  ETag,
}: CloudFront.GetDistributionTenantResult) =>
  Schema.decodeUnknownEffect(observation)({ ...DistributionTenant, ETag });

class TenantConnectionGroupRequired extends Data.TaggedError(
  "TenantConnectionGroupRequired",
)<{
  readonly message: string;
}> {}

/**
 * CloudFront returns the configured domains independently of certificate
 * validation. The stack can publish DNS for a new tenant while a managed
 * certificate request waits for its domain validation.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (DistributionTenant, ManagedCertificateRequest and DeleteDistributionTenant)
 */
export class CloudFrontDistributionTenantPolicy extends Context.Service<CloudFrontDistributionTenantPolicy>()(
  "@nomoss/aws-provider/management/cloudfront/distributionTenant/CloudFrontDistributionTenantPolicy",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const model = yield* ResourceModel;
      const disable = yield* cloudFrontDisable;
      const read = ({ Id }: typeof identity.Type) =>
        cloudFront
          .getDistributionTenant({ Identifier: Id })
          .pipe(Effect.flatMap(decode));
      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const { Tags, Domains, ...props } = yield* model.decodeProps(
          node,
          AWSDistributionTenantRequestSchema,
        );
        const desired = yield* Schema.decodeUnknownEffect(
          Schema.toType(CloudFront.CreateDistributionTenantRequest),
        )({
          ...props,
          Domains: Arr.map(Domains, (Domain) => ({ Domain })),
        });

        return { desired, tags: Tags };
      });
      const domains = (
        observed: ReadonlyArray<CloudFront.DomainItem> | undefined,
      ) =>
        Arr.sort(
          Arr.map(observed ?? [], ({ Domain }) => Domain),
          Order.String,
        );
      const matches = (
        desired: CloudFront.CreateDistributionTenantRequest,
        actual: typeof observation.Type,
      ) =>
        desired.Name === actual.Name &&
        desired.DistributionId === actual.DistributionId &&
        Equal.equals(domains(desired.Domains), domains(actual.Domains)) &&
        (desired.ConnectionGroupId === undefined ||
          desired.ConnectionGroupId === actual.ConnectionGroupId) &&
        (desired.Enabled === undefined || desired.Enabled === actual.Enabled) &&
        Equal.equals(
          new Set(desired.Parameters ?? []),
          new Set(actual.Parameters ?? []),
        ) &&
        Equal.equals(desired.Customizations ?? {}, actual.Customizations ?? {});

      return yield* cloudFrontDeployment({
        identity,
        checkpoint: observation,
        read,
        project: ({
          Domains,
          Arn,
          CreatedTime,
          ETag,
          Id,
          LastModifiedTime,
          Status,
        }) =>
          Record.filter(
            {
              Arn,
              CreatedTime,
              ETag,
              Id,
              LastModifiedTime,
              Status,
              DomainResults: Domains,
            },
            Predicate.isNotUndefined,
          ),
        prepare,
        create: (desired, Items) =>
          cloudFront
            .createDistributionTenant(
              Struct.assign(desired, { Tags: { Items } }),
            )
            .pipe(Effect.flatMap(decode)),
        matches,
        update: (desired, previous, live) =>
          Effect.gen(function* () {
            yield* Effect.fail(
              new ResourceUpdateRejected({
                cause: new TenantConnectionGroupRequired({
                  message:
                    "Select the target connection group explicitly when moving an existing distribution tenant.",
                }),
              }),
            ).pipe(
              Effect.when(
                Effect.succeed(
                  previous.ConnectionGroupId !== undefined &&
                    desired.ConnectionGroupId === undefined,
                ),
              ),
            );
            const certificateChanged = !Equal.equals(
              desired.ManagedCertificateRequest,
              previous.ManagedCertificateRequest,
            );

            // A managed certificate request is write-only in the Registry.
            // Send it when the declaration changes and confirm the new revision
            // while DNS validation proceeds separately.
            // See refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-cloudfront-distributiontenant.json (writeOnlyProperties)
            // and refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (UpdateDistributionTenant).
            const changed = yield* revision(live.ETag).pipe(
              Effect.flatMap((IfMatch) =>
                Schema.decodeUnknownEffect(
                  Schema.toType(CloudFront.UpdateDistributionTenantRequest),
                )(
                  Record.filter(
                    {
                      Id: live.Id,
                      IfMatch,
                      DistributionId: desired.DistributionId,
                      Domains: desired.Domains,
                      Customizations: desired.Customizations ?? {},
                      Parameters: desired.Parameters ?? [],
                      ConnectionGroupId: desired.ConnectionGroupId,
                      Enabled: desired.Enabled,
                      ManagedCertificateRequest:
                        desired.ManagedCertificateRequest,
                    },
                    (value, field) =>
                      value !== undefined &&
                      (field !== "ManagedCertificateRequest" ||
                        certificateChanged),
                  ),
                ),
              ),
              Effect.flatMap(cloudFront.updateDistributionTenant),
              Effect.when(
                Effect.succeed(
                  !matches(desired, live) ||
                    (certificateChanged &&
                      desired.ManagedCertificateRequest !== undefined),
                ),
              ),
            );

            return Option.match(changed, {
              onNone: () => Fn.constTrue,
              onSome: () => (actual: typeof observation.Type) =>
                actual.ETag !== live.ETag,
            });
          }),
        destroy: (key, live) =>
          disable(
            live,
            revision(live.ETag).pipe(
              Effect.flatMap((IfMatch) =>
                cloudFront.updateDistributionTenant({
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
              cloudFront.deleteDistributionTenant({ Id: key.Id, IfMatch }),
            ),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudFrontDistributionTenantPolicy,
    CloudFrontDistributionTenantPolicy.make,
  );
}
