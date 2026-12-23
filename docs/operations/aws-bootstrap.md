# Bootstrap an AWS account and region

Bootstrap an AWS account and region before a stack relies on Nomoss roles to inspect or change infrastructure there. The bootstrap creates a lookup role for reads and a deploy role for changes. Version 2 also creates an S3 bucket for Lambda deployment packages.

Choose credentials that can manage IAM roles, S3 and Systems Manager parameters in the target account. Identify the role that will assume the bootstrap roles and the managed IAM policy that will grant the deploy role the permissions your applications need. You can install these resources with the Nomoss CLI or through CloudFormation.

## Nomoss bootstrap command

From the [checkout root](../cli/stack-commands.md#repository-setup), replace the profile, account and region below. Set `--trusted-role-arn` to the role that will assume the bootstrap roles and `--deploy-policy-arn` to the policy that grants deployment permissions:

```sh
AWS_PROFILE=my-deploy-profile yarn nomoss bootstrap \
  --account 123456789012 --region us-east-1 \
  --trusted-role-arn arn:aws:iam::123456789012:role/DeploymentOperator \
  --deploy-policy-arn arn:aws:iam::123456789012:policy/NomossDeployment
```

Check the reported deploy role, lookup role and Lambda ZIP bucket against the intended target. If installation stops, rerun the command with the same configuration and state store.

For targets outside the standard AWS partition, pass `--partition`. Pass `--qualifier staging` to create a separate installation in the same account and region, and set `qualifier: "staging"` on the application stack's AWS target to use it. A qualifier contains at most nine lowercase letters or digits. The named installation uses the stack name `nomoss-bootstrap-staging-ACCOUNT-REGION` and saves its state in `.nomoss/state`. The command refuses to change an installation owned by another state store.

To use an existing general purpose bucket, pass `--asset-bucket` when you first install version 2. Nomoss verifies the bucket's owner and region. Repeat the same bucket on subsequent runs so earlier deployments can still read their ZIP versions. For a programmatic installation, set `assetBucketName`. The deploy role receives access to the Nomoss ZIP prefix. You control the settings of a supplied bucket. When Nomoss manages the bucket, it retains the bucket and its objects after stack removal.

## CloudFormation deployment

Use the [bootstrap template](../../providers/aws/bootstrap.template.yaml) to install a bootstrap through CloudFormation. Set `TrustedRoleArn` and `DeployPolicyArn` to the same role and policy ARNs described above. Set the `Qualifier` parameter to the qualifier in your application stack's AWS target. If you supply `ExistingAssetBucket`, confirm its account with `aws s3api head-bucket --bucket BUCKET --expected-bucket-owner ACCOUNT` and verify that the returned `BucketRegion` matches the bootstrap region. Keep the same bucket on subsequent deployments of the template.

In the CloudFormation console, upload the template, select the parameters, and acknowledge that CloudFormation may create IAM resources with custom names. Review the change set before you execute it. The stack outputs show the roles and the bucket name.

## Remove unused Lambda deployment packages from S3

The private bucket managed by Nomoss aborts incomplete multipart uploads after one day and retains complete ZIPs. A ZIP's age does not indicate whether a deployment still uses it. Each release can share a ZIP with other stacks, and an older version may be needed for a rollback.

Before you retire a version, pause deployments to the target. Check the saved state and rollback declarations for every stack that can use the bucket, including stacks that keep state in a different checkout or store. Compare the exact bucket, key and version ID. Keep the object whenever any deployment or rollback can still select the version or when you cannot account for every consumer.

After you confirm that the version is unused, verify the target and object with the S3 object version listing. Use an account with permission to delete the version and pass the exact version ID so other versions of the same ZIP remain available:

```sh
aws s3api delete-object --profile my-deploy-profile --region us-east-1 \
  --bucket nomoss-default-assets-123456789012-us-east-1 \
  --expected-bucket-owner 123456789012 \
  --key 'nomoss/default/lambda/EXACT-OBJECT-KEY.zip' --version-id 'EXACT-VERSION-ID'
```

A supplied bucket without versioning has a single object at each key. Verify that no stack or rollback refers to the key before you remove the object. Use the same account check. Keep automatic age rules away from the Nomoss ZIP prefix on either kind of bucket.
