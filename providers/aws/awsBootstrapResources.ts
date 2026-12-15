import { AWSRole } from "@nomoss/aws-provider/resources/iam/role";
import { AWSBucket } from "@nomoss/aws-provider/resources/s3/bucket";
import { AWSParameter } from "@nomoss/aws-provider/resources/ssm/parameter";
import { makeS3Client } from "@nomoss/aws-sdk/s3";
import {
  AwsAccountId,
  AwsArnFromString,
  AwsPartition,
} from "@nomoss/aws-sdk-core/model";
import { Array as Arr, Data, Effect, Option, Schema } from "effect";
import { ResourceStackOperations } from "nomoss/core";
import {
  AwsAssetBucketName,
  AwsTarget,
  awsBootstrap,
  readAwsBootstrapParameter,
} from "./awsBootstrap.js";

class InvalidAwsBootstrapPolicy extends Data.TaggedError(
  "InvalidAwsBootstrapPolicy",
)<{ readonly message: string }> {}

class InvalidAwsAssetBucket extends Data.TaggedError("InvalidAwsAssetBucket")<{
  readonly message: string;
}> {}

/**
 * Keep these IDs stable across applies. Saved stack state uses them to identify
 * the roles, parameters, and bucket the installation owns.
 *
 * @see ../../docs/application/resource-operations.md (Replace a resource)
 */
export const awsBootstrapLogicalIds = {
  bucket: "NomossAssets",
  deploy: "NomossDeploy",
  lookup: "NomossLookup",
  assetsParameter: "NomossBootstrapAssetsBucket",
  versionParameter: "NomossBootstrapVersion",
} as const;

/**
 * The deployPolicyArn schema accepts IAM policies supplied by AWS or by the
 * target account. AWS managed policy ARNs use `aws` in the account field.
 */
const deployPolicyArn = Schema.TemplateLiteralParser([
  "arn:",
  AwsPartition,
  ":iam::",
  Schema.Union([Schema.Literal("aws"), AwsAccountId]),
  ":policy/",
  Schema.NonEmptyString,
]);

/**
 * The version marker becomes available after the roles and bucket are ready.
 * A supplied bucket stays under the operator's control. Retain that bucket
 * while any deployment still uses its ZIP versions.
 *
 * @see ../../refs/aws-cdk/packages/aws-cdk-lib/core/lib/stack-synthesizers/default-synthesizer.ts (DefaultStackSynthesizer role and version parameter naming)
 */
export const awsBootstrapResources = Effect.fn("AwsBootstrap.resources")(
  function* (
    input: typeof AwsTarget.Encoded,
    policy: {
      readonly trustedRoleArn: string;
      readonly deployPolicyArn: string;
      readonly assetBucketName?: string;
    },
  ) {
    const target = yield* Schema.decodeEffect(AwsTarget)(input);
    const trustedRole = yield* Schema.decodeUnknownEffect(AwsArnFromString)(
      policy.trustedRoleArn,
    );
    const [, policyPartition, , policyAccount] =
      yield* Schema.decodeUnknownEffect(deployPolicyArn)(
        policy.deployPolicyArn,
      );

    yield* Effect.fail(
      new InvalidAwsBootstrapPolicy({
        message:
          "Supply a trusted IAM role and a deploy policy available in the target partition and account.",
      }),
    ).pipe(
      Effect.when(
        Effect.succeed(
          trustedRole.partition !== target.partition ||
            trustedRole.service !== "iam" ||
            trustedRole.region !== "" ||
            trustedRole.account === "" ||
            !trustedRole.resource.startsWith("role/") ||
            policyPartition !== target.partition ||
            (policyAccount !== "aws" && policyAccount !== target.account),
        ),
      ),
    );

    const bootstrap = awsBootstrap(target);
    const suppliedBucket = Option.fromUndefinedOr(policy.assetBucketName);
    const bucketName = yield* Schema.decodeEffect(AwsAssetBucketName)(
      Option.getOrElse(suppliedBucket, () => bootstrap.assetBucketName),
    );

    const installedBucket = yield* readAwsBootstrapParameter(
      bootstrap.assetBucketParameter.arn,
    );
    yield* Option.filter(installedBucket, (name) => name !== bucketName).pipe(
      Option.map((name) =>
        Effect.fail(
          new InvalidAwsAssetBucket({
            message: `Keep the existing bootstrap bucket ${name}. Changing it to ${bucketName} would move deployments away from ZIPs already stored there.`,
          }),
        ),
      ),
      Effect.transposeOption,
    );

    /**
     * The HeadBucket operation checks the owner and region before a supplied
     * bucket becomes part of the bootstrap contract. Lambda reads its ZIP from
     * a bucket in the function's region.
     *
     * @see ../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (HeadBucket)
     * @see ../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (FunctionCode.S3Bucket)
     */
    yield* makeS3Client.pipe(
      Effect.flatMap((s3) =>
        s3.headBucket({
          Bucket: bucketName,
          ExpectedBucketOwner: target.account,
        }),
      ),
      Effect.filterOrFail(
        ({ BucketRegion, BucketLocationType }) =>
          BucketRegion === target.region && BucketLocationType === undefined,
        ({ BucketRegion }) =>
          new InvalidAwsAssetBucket({
            message: `AWS bootstrap needs a general purpose bucket in ${target.region}. S3 reported ${BucketRegion ?? "no region"} for ${bucketName}.`,
          }),
      ),
      Effect.when(Effect.succeed(Option.isSome(suppliedBucket))),
    );

    const bucket = yield* AWSBucket({
      logicalId: awsBootstrapLogicalIds.bucket,
      retainOnDelete: true,
      props: {
        BucketName: bucketName,
        PublicAccessBlockConfiguration: {
          BlockPublicAcls: true,
          BlockPublicPolicy: true,
          IgnorePublicAcls: true,
          RestrictPublicBuckets: true,
        },
        OwnershipControls: {
          Rules: [{ ObjectOwnership: "BucketOwnerEnforced" }],
        },
        BucketEncryption: {
          ServerSideEncryptionConfiguration: [
            {
              ServerSideEncryptionByDefault: { SSEAlgorithm: "AES256" },
            },
          ],
        },
        VersioningConfiguration: { Status: "Enabled" },
        LifecycleConfiguration: {
          Rules: [
            {
              Id: "AbortIncompleteNomossUploads",
              Prefix: bootstrap.assetKeyPrefix,
              Status: "Enabled",
              AbortIncompleteMultipartUpload: { DaysAfterInitiation: 1 },
            },
          ],
        },
      },
    }).pipe(Effect.when(Effect.succeed(Option.isNone(suppliedBucket))));

    const trust = {
      Version: "2012-10-17",
      Statement: [
        {
          Effect: "Allow",
          Action: "sts:AssumeRole",
          Principal: { AWS: policy.trustedRoleArn },
        },
      ],
    };

    const deploy = yield* AWSRole({
      logicalId: awsBootstrapLogicalIds.deploy,
      props: {
        RoleName: bootstrap.deploy.name,
        Tags: bootstrap.deploy.tags,
        AssumeRolePolicyDocument: trust,
        ManagedPolicyArns: [policy.deployPolicyArn],
        Policies: [
          {
            PolicyName: "ReadNomossBootstrapVersion",
            PolicyDocument: {
              Version: "2012-10-17",
              Statement: [
                {
                  Effect: "Allow",
                  Action: "ssm:GetParameter",
                  Resource: [
                    bootstrap.versionParameter.arn,
                    bootstrap.assetBucketParameter.arn,
                  ],
                },
              ],
            },
          },
          {
            PolicyName: "PublishNomossAssets",
            PolicyDocument: {
              Version: "2012-10-17",
              Statement: [
                {
                  Effect: "Allow",
                  Action: [
                    "s3:GetObject",
                    "s3:GetObjectVersion",
                    "s3:PutObject",
                  ],
                  Resource: `arn:${target.partition}:s3:::${bucketName}/${bootstrap.assetKeyPrefix}*`,
                },
              ],
            },
          },
        ],
      },
    });

    const bucketParameter = yield* AWSParameter({
      logicalId: awsBootstrapLogicalIds.assetsParameter,
      props: {
        Name: bootstrap.assetBucketParameter.name,
        Type: "String",
        Value: bucketName,
        Tags: bootstrap.assetBucketParameter.tags,
      },
    });

    const lookup = yield* AWSRole({
      logicalId: awsBootstrapLogicalIds.lookup,
      props: {
        RoleName: bootstrap.lookup.name,
        Tags: bootstrap.lookup.tags,
        AssumeRolePolicyDocument: trust,
        ManagedPolicyArns: [
          `arn:${target.partition}:iam::aws:policy/ReadOnlyAccess`,
        ],
        Policies: [
          {
            PolicyName: "DenyKeyDecryption",
            PolicyDocument: {
              Version: "2012-10-17",
              Statement: [
                { Effect: "Deny", Action: "kms:Decrypt", Resource: "*" },
              ],
            },
          },
        ],
      },
    });

    const version = yield* AWSParameter({
      logicalId: awsBootstrapLogicalIds.versionParameter,
      props: {
        Name: bootstrap.versionParameter.name,
        Type: "String",
        Value: bootstrap.versionParameter.value,
        Tags: bootstrap.versionParameter.tags,
      },
    });

    const operations = yield* ResourceStackOperations;
    yield* Option.map(bucket, (managed) =>
      operations.requireBefore(
        managed.key,
        bucketParameter.key,
        "Publish the bucket name after S3 accepts its configuration.",
      ),
    ).pipe(Effect.transposeOption);

    yield* Effect.forEach(
      Arr.make(deploy.key, lookup.key, bucketParameter.key),
      (key) =>
        operations.requireBefore(
          key,
          version.key,
          "Publish the bootstrap version after its prerequisites are ready.",
        ),
      { discard: true },
    );

    return () => ({
      deployRoleArn: deploy.Arn,
      lookupRoleArn: lookup.Arn,
      versionParameter: bootstrap.versionParameter.name,
      assetBucketName: bucketName,
    });
  },
);
