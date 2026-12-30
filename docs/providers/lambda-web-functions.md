# Deploy a private Lambda Web Function

Use a separate `AWSWebFunctionRevision` for each version of your code if you want to move traffic between versions while keeping the same domain. The [routing example](../../tests/unit/aws/lambda/lambdaSdkResources.test.ts) shows how to send all traffic to a new revision.

## Choose the code for a revision

[Bootstrap the account and region](../operations/aws-bootstrap.md) before you deploy local code. Import `Asset` from `nomoss/core` and set the revision's `BuildConfig` to point to your application directory:

```ts
const BuildConfig = {
  codeConfig: Asset.fromPath(new URL("./app/", import.meta.url)),
  runtimeConfig: { runtime: "nodejs24.x" },
};
```

Nomoss packages the directory as a ZIP when it prepares the plan. During deployment it uploads those bytes to the bootstrap bucket and passes the S3 location to Lambda. If you already have a ZIP in S3, use `codeConfig: { s3Object: { bucket, key, versionId } }` instead.

You can also supply the initial build through `AWSWebFunction` at `RevisionConfig.buildConfig`. Changing that configuration replaces the function. To keep the function, publish subsequent builds as separate revisions.

## Allow CloudFront to invoke the function

Set `AuthType: "IamAuth"` on the route. Configure the CloudFront origin access control with `OriginAccessControlOriginType: "lambda"`, `SigningProtocol: "sigv4"` and `SigningBehavior: "always-amz-auth"`. Signing identifies the caller. The function's resource policy determines whether the caller can invoke it.

Declare one [AWSWebFunctionResourcePolicy](../../providers/aws/generated/resources/lambda/webfunctionresourcepolicy.ts) for the function. Set `ResourceArn` to the function declaration and pass the policy as JSON text in `Policy`. Restrict the grant to the intended distribution. Review the plan before you apply it.

If a policy already exists, Nomoss stops instead of taking ownership. For updates and removal, Nomoss checks the live document and sends its revision ID to Lambda. If you see `WebFunctionPolicyConflict`, compare the live policy with the last deployment and your proposed change before you retry.
