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
} from "@nomoss/aws-sdk-core/model";
import { Data, Effect, Layer, Option, Schema } from "effect";

const qualifier = "default";
const version = 1;

/**
 * The AwsTarget schema validates the AWS location independently of the caller's
 * identity. The same location identifies the bootstrap roles and version marker
 * even when the caller uses a profile from another account.
 */
export const AwsTarget = Schema.Struct({
  partition: AwsPartition,
  account: AwsAccountId,
  region: AwsRegionName,
});

/**
 * The awsBootstrap function supplies the names shared by provisioning and
 * stack commands. A stack can derive these identifiers from its target before
 * it obtains credentials for that target.
 *
 * @see ../../refs/aws-cdk/packages/aws-cdk-lib/core/lib/stack-synthesizers/default-synthesizer.ts (DefaultStackSynthesizer role and version parameter naming)
 */
export const awsBootstrap = ({
  partition,
  account,
  region,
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
  const name = `/nomoss/bootstrap/${qualifier}/version`;

  return {
    deploy: role("deploy"),
    lookup: role("lookup"),
    versionParameter: {
      name,
      arn: `arn:${partition}:ssm:${region}:${account}:parameter${name}`,
      tags: { [qualifierTag]: qualifier },
      value: String(version),
    },
  };
};

class IncompatibleAwsBootstrap extends Data.TaggedError(
  "IncompatibleAwsBootstrap",
)<{
  readonly message: string;
}> {}

/**
 * The bootstrapVersion pattern accepts a decimal version such as "1". It
 * rejects values such as "1.0" before the version check compares numbers.
 */
const bootstrapVersion = /^\d+$/;

/**
 * The requireAwsBootstrap effect checks whether the target supports the
 * stack runtime. A missing marker, an unreadable marker, or an older version
 * prevents the caller from proceeding with resource commands.
 *
 * @see ../../refs/aws-cdk/packages/aws-cdk-lib/core/lib/stack-synthesizers/default-synthesizer.ts (bootstrapStackVersionSsmParameter)
 */
export const requireAwsBootstrap = Effect.fn("AwsBootstrap.requireVersion")(
  function* (bootstrap: ReturnType<typeof awsBootstrap>) {
    const ssm = yield* makeSSMClient;
    const { arn, name } = bootstrap.versionParameter;
    const { Parameter } = yield* ssm.getParameter({ Name: arn });
    const deployedVersion = Parameter?.Value ?? "";

    yield* Effect.fail(
      new IncompatibleAwsBootstrap({
        message: `Expected AWS bootstrap version ${version} or newer in ${name}; found ${deployedVersion || "an empty value"}.`,
      }),
    ).pipe(
      Effect.when(
        Effect.succeed(
          !bootstrapVersion.test(deployedVersion) ||
            Number(deployedVersion) < version,
        ),
      ),
    );
  },
);

/**
 * The version check uses the same region and assumed role as the caller's
 * AWS requests. A failed assumption or version check prevents the Layer from
 * providing AWS client configuration.
 *
 * @see ../../refs/effect/packages/effect/src/Layer.ts (provideMerge)
 */
export const awsTargetClientLayer = (
  input: typeof AwsTarget.Encoded,
  role: "lookup" | "deploy",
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

      return Layer.effectDiscard(requireAwsBootstrap(bootstrap)).pipe(
        Layer.provideMerge(client),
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
