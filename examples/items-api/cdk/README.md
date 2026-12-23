# Items API comparison with AWS CDK

To compare Nomoss with AWS CDK, deploy a separate copy of the Items API through CloudFormation. Both versions use the same Lambda handler and routes, so you can test them with the same authenticated write and read. Each deployment owns its own table and user pool.

The [CDK app](app.ts) adapts the [AWS CRUD sample](https://github.com/aws-samples/aws-cdk-examples/tree/185d0d39d9f94c4c02ba5345c1d88c6900cf246c/typescript/api-cors-lambda-crud-dynamodb).

## Configure a separate stack and hostname

Open a fresh shell in the repository root. Set `AWS_PROFILE`, `AWS_REGION`, `ITEMS_ACCOUNT` and `ITEMS_ZONE_ID` as in [sandbox configuration](../README.md#sandbox-configuration). Keep the default `/items` path for the request examples. Choose a separate stack name and hostname before you run any deployment commands. Supply the zone name and the existing CDK bootstrap stack for this region.

```sh
export ITEMS_STACK=notebook-cdk ITEMS_DOMAIN=notebook-cdk.example.org
export ITEMS_ZONE_NAME=example.org ITEMS_TOOLKIT_STACK=CDKToolkit
node --import tsx examples/items-api/cdk/deploy.ts --diff
```

## Deploy and test the CDK stack

Check that the template diff targets the separate stack and hostname. Run `node --import tsx examples/items-api/cdk/deploy.ts` to [deploy through CDK](deploy.ts). Use the CDK outputs `UserPoolId` and `ClientId` to [sign in](../README.md#cognito-authentication) and [write and read an item](../README.md#item-creation-and-retrieval). Return here after you verify the item. The route update and stack deletion in the main exercise target Nomoss.

## Remove the CDK stack

Run `node --import tsx examples/items-api/cdk/deploy.ts --destroy` with the CDK settings to remove the comparison stack.
