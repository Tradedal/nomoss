# Check AWS credentials

From the Nomoss checkout, select a configured AWS profile and run the identity probe. Use a profile with a region or set `AWS_REGION` for the command.

```sh
AWS_PROFILE=deployment node --import tsx examples/aws/cli.ts whoami
```

The probe prints the caller ARN, account, and region through the same environment service that Nomoss stacks use. For a role profile, compare the ARN to the expected `assumed-role` ARN. The probe calls STS and changes no managed resources. Sign in with the AWS CLI first if the source profile uses IAM Identity Center.

Run the local credential suite to verify that an application using a role profile signs as that role, renews a session for concurrent calls, and rejects invalid profile references before sending an AWS request. It needs no AWS sign-in.

```sh
yarn exec vitest run tests/aws/awsRoleProfiles.test.ts tests/aws/awsNativeCredentials.test.ts tests/aws/awsClient.test.ts --pool forks
```
