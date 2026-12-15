# Check AWS credentials

From the Nomoss checkout, select a configured AWS profile and run the identity probe. Use a profile with a region or set `AWS_REGION` for the command.

```sh
AWS_PROFILE=deployment node --import tsx examples/aws/cli.ts whoami
```

The probe prints the caller ARN, account, and region through the same environment service that Nomoss stacks use. For a role profile, compare the ARN to the expected `assumed-role` ARN. The probe calls STS and changes no managed resources. Sign in with the AWS CLI first if the source profile uses IAM Identity Center.

Run the local credential suite to verify that an application using a role profile signs as that role, renews a session for concurrent calls, and rejects invalid profile references before sending an AWS request. It needs no AWS sign-in.

```sh
yarn exec vitest run tests/unit/aws/credentials/awsRoleProfiles.test.ts tests/unit/aws/credentials/awsNativeCredentials.test.ts tests/unit/aws/sdk/awsClient.test.ts --pool forks
```

## Create a role for live verification

Set `NOMOSS_AWS_TEST_TRUSTED_ROLE_ARN` to the full IAM ARN of the role your source profile uses, including its path. Select an AWS profile that can manage IAM roles in the test account. The stack grants the specified IAM role permission to assume the test role. It attaches no permissions policies to the test role because `GetCallerIdentity` needs none.

```sh
export AWS_PROFILE=your-admin-profile
export NOMOSS_AWS_TEST_TRUSTED_ROLE_ARN=arn:aws:iam::123456789012:role/teams/CredentialTester
node --import tsx examples/aws/cli.ts test-role diff --detailed
node --import tsx examples/aws/cli.ts test-role create
```

Add a shared profile that uses the role ARN printed by `create`. Its `source_profile` must resolve to the IAM role you put in the trust policy, and that principal must be allowed to call `sts:AssumeRole` on the test role.

```ini
[profile nomoss-credential-test]
region = us-east-1
source_profile = your-source-profile
role_arn = arn:aws:iam::123456789012:role/replace-with-arn-from-create
```

Run `AWS_PROFILE=nomoss-credential-test node --import tsx examples/aws/cli.ts whoami` and compare the returned assumed role ARN with the test role. Run `node --import tsx examples/aws/cli.ts test-role delete` with the provisioning profile to remove the role from AWS and clear its Nomoss state.
