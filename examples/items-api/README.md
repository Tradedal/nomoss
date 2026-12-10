# Items API on AWS

This example adapts the [AWS CDK TypeScript CRUD sample](https://github.com/aws-samples/aws-cdk-examples/tree/185d0d39d9f94c4c02ba5345c1d88c6900cf246c/typescript/api-cors-lambda-crud-dynamodb). It keeps the sample's five CRUD routes, one Lambda per route, and a DynamoDB table keyed by `itemId`. Both versions use API Gateway HTTP API with a Cognito JWT authorizer. The functions run in an isolated VPC subnet and reach DynamoDB through a gateway. Each function has its own CloudWatch log group and permission for its table operation.

| Method | Path | Result |
| --- | --- | --- |
| GET | `/items` | List items. |
| POST | `/items` | Create an item and return its ID. |
| GET | `/items/{id}` | Read one item. |
| PATCH | `/items/{id}` | Change the item's name. |
| DELETE | `/items/{id}` | Remove the item. |

## Deploy

The [CDK app](cdk/app.ts) uses `aws-cdk-lib` to define the Items API as a CloudFormation stack for comparison with the Nomoss deployment. The [CDK deployment script](cdk/deploy.ts) uses `@aws-cdk/toolkit-lib` to preview changes, deploy, and destroy the stack from TypeScript. The Toolkit declares `@aws-cdk/cli-plugin-contract` as a peer dependency for its credential plugin interface.

Set `AWS_PROFILE` and `AWS_REGION` for the sandbox. Set `ITEMS_ACCOUNT` to its account ID and `ITEMS_ZONE_ID` and `ITEMS_ZONE_NAME` to the existing public Route 53 zone. Give each deployment a unique `ITEMS_STACK` and `ITEMS_DOMAIN`. Set `ITEMS_TOOLKIT_STACK` to the existing CDK bootstrap stack name, such as `CDKToolkit-CICDTarget`.

```sh
node --import tsx examples/items-api/index.ts
node --import tsx examples/items-api/cdk/deploy.ts
```

The stack outputs the user pool and app client IDs. Create a user in that pool, set a permanent password, and use Cognito's `AdminInitiateAuth` with `ADMIN_USER_PASSWORD_AUTH` to get an access token. Send the token as `Authorization: Bearer <token>`.

```sh
curl --fail-with-body "https://${ITEMS_DOMAIN}/items" \
  --header "Authorization: Bearer ${TOKEN}" \
  --header 'Content-Type: application/json' \
  --data '{"name":"Notebook"}'
```

Pass `--diff` to either command to inspect its plan. Set `ITEMS_PATH=/inventory` to change all five route paths. CDK compares templates without a change set.
