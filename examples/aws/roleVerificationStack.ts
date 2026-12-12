import { AwsProviderLive } from "@nomoss/aws-provider";
import { awsClientConfigurationLayerLive } from "@nomoss/aws-provider/client-configuration";
import { AWSRole } from "@nomoss/aws-provider/resources/iam/role";
import { AwsArnFromString } from "@nomoss/aws-sdk-core/model";
import { Config, Console, Effect, Layer, Schema } from "effect";
import { localState } from "nomoss/core";

/**
 * The trustedRoleArn schema requires the IAM role ARN, including its path,
 * so the trust policy refers to the role across STS sessions.
 *
 * @see ../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (Role.Arn and CreateRoleRequest.AssumeRolePolicyDocument)
 * @see ../../refs/effect/packages/effect/src/Config.ts (schema)
 */
const trustedRoleArn = AwsArnFromString.check(
  Schema.makeFilter(
    ({ service, region, account, resource }) =>
      (service === "iam" &&
        region === "" &&
        account !== "" &&
        resource.startsWith("role/") &&
        resource.length > "role/".length &&
        !resource.includes("*") &&
        !resource.includes("?")) ||
      "Supply the complete IAM role ARN to trust, including its role path.",
  ),
);

/**
 * The roleVerificationStack definition gives the configured source role a
 * target for STS `GetCallerIdentity`. The target requires no permissions
 * policy because AWS accepts that operation for any authenticated principal.
 *
 * @see ../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-iam-role.json (AssumeRolePolicyDocument)
 * @see ../../refs/aws-api-models/models/sts/service/2011-06-15/sts-2011-06-15.json (GetCallerIdentity)
 */
export const roleVerificationStack = {
  name: "aws-credential-verification",
  providers: AwsProviderLive.pipe(
    Layer.provide(awsClientConfigurationLayerLive),
  ),
  state: localState(),
  resources: Effect.gen(function* () {
    const trustedRole = yield* Config.schema(
      trustedRoleArn,
      "NOMOSS_AWS_TEST_TRUSTED_ROLE_ARN",
    );
    const principal = yield* Schema.encodeEffect(AwsArnFromString)(trustedRole);

    const role = yield* AWSRole({
      logicalId: "CredentialVerificationRole",
      props: {
        Description: "Target role for Nomoss AWS credential verification",
        AssumeRolePolicyDocument: {
          Version: "2012-10-17",
          Statement: [
            {
              Effect: "Allow",
              Principal: { AWS: principal },
              Action: "sts:AssumeRole",
            },
          ],
        },
      },
    });

    return () => ({ roleArn: role.Arn });
  }),
  renderCreateOutputs: ({ roleArn }: { readonly roleArn: string }) =>
    Console.log(`Role ARN: ${roleArn}`),
};
