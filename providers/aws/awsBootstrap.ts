import {
  awsAssumeRoleCredentialsLayer,
  awsClientConfigLayerFromProvider,
  awsDefaultCredentialsLayer,
} from "@nomoss/aws-credentials";
import { awsNodeHttpClientLayer } from "@nomoss/aws-http-node";
import { makeSSMClient } from "@nomoss/aws-sdk/ssm";
import { awsClientLayer } from "@nomoss/aws-sdk-core";
import { AwsRegion } from "@nomoss/aws-sdk-core/config";
import {
  AwsAccountId,
  AwsPartition,
  AwsRegionName,
  AwsServiceError,
} from "@nomoss/aws-sdk-core/model";
import { Context, Data, Effect, Layer, Match, Option, Schema } from "effect";
import { AWSBucketRequestSchema } from "./generated/resources/s3/bucket.js";

const defaultQualifier = "default";
const bootstrapVersions = { roles: 1, assets: 2 } as const;

/**
 * A short qualifier keeps the derived role and bucket names within AWS
 * naming limits. Distinct qualifiers give deployments in one region
 * separate roles, parameters, and ZIP storage.
 *
 * @see ../../refs/aws-cdk/packages/aws-cdk-lib/core/lib/stack-synthesizers/default-synthesizer.ts (DefaultStackSynthesizerProps.qualifier)
 */
export const AwsBootstrapQualifierName = Schema.String.check(
  Schema.isPattern(/^[a-z0-9]{1,9}$/),
);

/**
 * A deployment uses the same qualifier for its role and ZIP storage even
 * though STS supplies the account and partition at runtime.
 *
 * @see ../../refs/effect/packages/effect/src/Context.ts (Reference)
 */
export const AwsBootstrapQualifier = Context.Reference(
  "@nomoss/aws-provider/AwsBootstrapQualifier",
  { defaultValue: () => defaultQualifier },
);
/**
 * The AwsAssetBucketName schema applies the S3 declaration's name constraints
 * to the bucket recorded in SSM. Stack commands use that value in S3 and Lambda
 * requests, and bootstrap also accepts it for an operator's existing bucket.
 */
export const AwsAssetBucketName = Schema.requiredKey(
  AWSBucketRequestSchema.fields.BucketName,
);

/**
 * The AwsTarget schema validates the AWS location independently of the caller's
 * identity. The same location identifies the bootstrap roles and version marker
 * even when the caller uses a profile from another account.
 */
export const AwsTarget = Schema.Struct({
  partition: AwsPartition,
  account: AwsAccountId,
  region: AwsRegionName,
  qualifier: Schema.optionalKey(AwsBootstrapQualifierName),
});

/**
 * Stack commands derive the bootstrap role and parameter names before they
 * obtain credentials for the target. The qualifier selects the installation.
 * The assets parameter lets an operator choose a bucket without changing
 * application declarations.
 *
 * @see ../../refs/aws-cdk/packages/aws-cdk-lib/core/lib/stack-synthesizers/default-synthesizer.ts (DefaultStackSynthesizer role and version parameter naming)
 */
export const awsBootstrap = ({
  partition,
  account,
  region,
  qualifier = defaultQualifier,
}: typeof AwsTarget.Type) => {
  const qualifierTag = "nomoss:bootstrap-qualifier";
  const role = (purpose: "deploy" | "lookup") => {
    const name = `nomoss-${qualifier}-${purpose}-role-${account}-${region}`;
    return {
      name,
      arn: `arn:${partition}:iam::${account}:role/${name}`,
      tags: [
        { Key: qualifierTag, Value: qualifier },
        { Key: "nomoss:bootstrap-role", Value: purpose },
      ],
    };
  };
  const parameterArn = (name: string) =>
    `arn:${partition}:ssm:${region}:${account}:parameter${name}`;
  const versionName = `/nomoss/bootstrap/${qualifier}/version`;
  const assetsName = `/nomoss/bootstrap/${qualifier}/assets-bucket`;
  const tags = { [qualifierTag]: qualifier };

  return {
    target: { partition, account, region, qualifier },
    deploy: role("deploy"),
    lookup: role("lookup"),
    versionParameter: {
      name: versionName,
      arn: parameterArn(versionName),
      tags,
      value: String(bootstrapVersions.assets),
    },
    assetBucketParameter: {
      name: assetsName,
      arn: parameterArn(assetsName),
      tags,
    },
    assetBucketName: `nomoss-${qualifier}-assets-${account}-${region}`,
    assetKeyPrefix: `nomoss/${qualifier}/lambda/`,
    webAssetKeyPrefix: `nomoss/${qualifier}/lambda/web/`,
  };
};

class IncompatibleAwsBootstrap extends Data.TaggedError(
  "IncompatibleAwsBootstrap",
)<{
  readonly message: string;
}> {}

const bootstrapVersion = Schema.String.check(Schema.isPattern(/^\d+$/))
  .pipe(Schema.decodeTo(Schema.FiniteFromString))
  .check(Schema.isInt());

/**
 * The readAwsBootstrapParameter operation distinguishes a target that has yet
 * to publish a parameter from an AWS failure. An authorization failure cannot
 * be used as evidence that the bootstrap stack has no saved configuration.
 *
 * @see ../../refs/aws-api-models/models/ssm/service/2014-11-06/ssm-2014-11-06.json (GetParameter and ParameterNotFound)
 */
export const readAwsBootstrapParameter = Effect.fn(
  "AwsBootstrap.readParameter",
)((arn: string) =>
  makeSSMClient.pipe(
    Effect.flatMap((ssm) => ssm.getParameter({ Name: arn })),
    Effect.map(({ Parameter }) => Option.fromUndefinedOr(Parameter?.Value)),
    Effect.catchIf(
      AwsServiceError.hasCode("ParameterNotFound"),
      () => Effect.succeedNone,
    ),
  ),
);

/**
 * The requireAwsBootstrap operation accepts the first bootstrap version for
 * commands that need roles alone. A command that deploys assets needs version
 * 2. If the marker is absent or too old, the error names the target whose
 * bootstrap stack the operator needs to create or update.
 *
 * @see ../../refs/aws-cdk/packages/aws-cdk-lib/core/lib/stack-synthesizers/default-synthesizer.ts (bootstrapStackVersionSsmParameter)
 */
export const requireAwsBootstrap = Effect.fn("AwsBootstrap.requireVersion")(
  function* (
    bootstrap: ReturnType<typeof awsBootstrap>,
    capability: "roles" | "assets" = "roles",
  ) {
    const { arn, name } = bootstrap.versionParameter;
    const required = bootstrapVersions[capability];
    const { partition, account, region } = bootstrap.target;

    const parameter = yield* readAwsBootstrapParameter(arn);
    const installed = Option.flatMap(
      parameter,
      Schema.decodeUnknownOption(bootstrapVersion),
    );

    yield* Effect.fromOption(
      Option.filter(installed, (version) => version >= required),
      () =>
        new IncompatibleAwsBootstrap({
          message: `AWS target ${account} in ${region} (${partition}) requires bootstrap version ${required} or newer. ${name} reports ${Option.getOrElse(parameter, () => "no version")}. Run create for a new bootstrap stack or update the existing bootstrap stack with its original name and state.`,
        }),
    );
  },
);

/**
 * The resolveAwsAssetBucket operation reads the bucket selected by the
 * operator. Version 2 promises this parameter exists. A missing parameter
 * indicates that the bootstrap stack needs repair before any file is sent.
 *
 * @see ../../refs/aws-api-models/models/ssm/service/2014-11-06/ssm-2014-11-06.json (GetParameter)
 */
export const resolveAwsAssetBucket = Effect.fn(
  "AwsBootstrap.resolveAssetBucket",
)(function* (bootstrap: ReturnType<typeof awsBootstrap>) {
  yield* requireAwsBootstrap(bootstrap, "assets");

  const { arn, name } = bootstrap.assetBucketParameter;
  const bucket = yield* readAwsBootstrapParameter(arn);

  return yield* Option.flatMap(
    bucket,
    Schema.decodeOption(AwsAssetBucketName),
  ).pipe(
    Effect.fromOption(
      () =>
        new IncompatibleAwsBootstrap({
          message: `AWS target ${bootstrap.target.account} in ${bootstrap.target.region} has no valid bucket in ${name}. Repair the assets bucket parameter through the existing bootstrap stack before deploying a ZIP.`,
        }),
    ),
  );
});

/**
 * The awsTargetClientLayer function checks bootstrap in the region and under
 * the assumed role used by the caller. A command that needs the assets bucket
 * can require it before the command evaluates an application declaration.
 *
 * @see ../../refs/effect/packages/effect/src/Layer.ts (provideMerge)
 */
export const awsTargetClientLayer = (
  input: typeof AwsTarget.Encoded,
  role: "lookup" | "deploy",
  capability: keyof typeof bootstrapVersions = "roles",
) =>
  Layer.unwrap(
    Effect.gen(function* () {
      const target = yield* Schema.decodeEffect(AwsTarget)(input);
      const bootstrap = awsBootstrap(target);

      const credentials = awsAssumeRoleCredentialsLayer(target.region, {
        RoleArn: bootstrap[role].arn,
        RoleSessionName: `nomoss-${role}`,
      }).pipe(Layer.provide(awsDefaultCredentialsLayer));

      const configuration = awsClientConfigLayerFromProvider.pipe(
        Layer.provide(credentials),
        Layer.provideMerge(awsNodeHttpClientLayer),
        Layer.provide(Layer.succeed(AwsRegion, Option.some(target.region))),
      );

      const client = awsClientLayer.pipe(Layer.provideMerge(configuration));

      const ready = Match.value(capability).pipe(
        Match.when("assets", () => resolveAwsAssetBucket(bootstrap)),
        Match.orElse(() => requireAwsBootstrap(bootstrap)),
      );

      return Layer.effectDiscard(ready).pipe(
        Layer.provideMerge(client),
        Layer.merge(
          Layer.succeed(AwsBootstrapQualifier, bootstrap.target.qualifier),
        ),
      );
    }),
  );

/**
 * Supply the deploy role to commands that call AWS directly. Provide state
 * separately when a command needs to read a saved resource identity.
 *
 * @see ../../refs/effect/packages/effect/src/cli/Command.ts (provide)
 */
export const awsDeploymentTargetLayer = (target: typeof AwsTarget.Encoded) =>
  awsTargetClientLayer(target, "deploy");
