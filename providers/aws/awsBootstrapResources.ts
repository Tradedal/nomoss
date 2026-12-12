import { AWSRole } from "@nomoss/aws-provider/resources/iam/role";
import { AWSParameter } from "@nomoss/aws-provider/resources/ssm/parameter";
import {
  AwsAccountId,
  AwsArnFromString,
  AwsPartition,
} from "@nomoss/aws-sdk-core/model";
import { Data, Effect, Schema } from "effect";
import { ResourceStackOperations } from "nomoss/core";
import { AwsTarget, awsBootstrap } from "./awsBootstrap.js";

class InvalidAwsBootstrapPolicy extends Data.TaggedError(
  "InvalidAwsBootstrapPolicy",
)<{ readonly message: string }> {}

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
 * The awsBootstrapResources function declares the roles and version marker for
 * a bootstrap stack. Keep the existing stack name and state store when adopting
 * this declaration so Nomoss can retain the resource identities. The version
 * marker becomes eligible for creation after both roles are ready.
 *
 * @see ../../refs/aws-cdk/packages/aws-cdk-lib/core/lib/stack-synthesizers/default-synthesizer.ts (DefaultStackSynthesizer role and version parameter naming)
 */
export const awsBootstrapResources = Effect.fn("AwsBootstrap.resources")(
  function* (
    input: typeof AwsTarget.Encoded,
    policy: {
      readonly trustedRoleArn: string;
      readonly deployPolicyArn: string;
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
      logicalId: "NomossDeploy",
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
                  Resource: bootstrap.versionParameter.arn,
                },
              ],
            },
          },
        ],
      },
    });

    const lookup = yield* AWSRole({
      logicalId: "NomossLookup",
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
      logicalId: "NomossBootstrapVersion",
      props: {
        Name: bootstrap.versionParameter.name,
        Type: "String",
        Value: bootstrap.versionParameter.value,
        Tags: bootstrap.versionParameter.tags,
      },
    });

    const operations = yield* ResourceStackOperations;
    yield* operations.requireBefore(
      deploy.key,
      version.key,
      "Publish the bootstrap version after the deploy role exists.",
    );
    yield* operations.requireBefore(
      lookup.key,
      version.key,
      "Publish the bootstrap version after the lookup role exists.",
    );

    return () => ({
      deployRoleArn: deploy.Arn,
      lookupRoleArn: lookup.Arn,
      versionParameter: bootstrap.versionParameter.name,
    });
  },
);
