# Change an authenticated API route without losing inventory data

The Items API stores inventory records in DynamoDB. When the API path changes from `/items` to `/inventory`, callers still need to retrieve those records by ID. Save an item through the original route, then read it through the new route to verify that the deployment preserved the data.

API Gateway checks the caller's Cognito access token before it invokes a Lambda function. For `POST /items`, the [handler](handler.ts) assigns an ID to the new item and writes it to DynamoDB.

The [stack](index.ts) gives each of the [five routes](workload.ts) its own Lambda function. Each function runs in an isolated subnet and reaches DynamoDB through a VPC gateway. Two [outputs from the same table](../../docs/stacks.md#values-for-dependent-requests) connect the functions to the inventory data. The function reads the table name from its environment, and its IAM policy grants access to the table by ARN.

## Sandbox configuration

Complete the [repository setup](../../docs/cli/stack-commands.md#repository-setup) and install the AWS CLI, curl and jq. Choose a sandbox with a public Route 53 hosted zone. The deployment creates billable resources. Your profile needs permission to manage the resources in the plan and administer the example Cognito pool.

Replace the sample values with the sandbox account, region, hosted zone ID and an unused hostname in that zone. Keep the same stack name and directory through deletion.

```sh
export AWS_PROFILE=your-sandbox AWS_REGION=us-east-1
export ITEMS_ACCOUNT=123456789012 ITEMS_ZONE_ID=ZEXAMPLE
export ITEMS_STACK=notebook-demo ITEMS_DOMAIN=notebook.example.org
export ITEMS_PATH=/items
yarn nomoss items-api diff
```

When you run `diff`, Nomoss checks the AWS account and region and bundles the Lambda handler. Check that the plan lists the certificate and DNS record for the hostname you chose. If the account, region or hostname differs from your sandbox settings, correct the settings before you deploy.

## Deploy the API

Deploy from the same shell. Confirm that `url` ends in `/items` on the hostname you selected. Save `userPoolId` and `clientId` for sign-in.

```sh
yarn nomoss items-api create
```

<a id="cognito-authentication"></a>

## Sign in with Amazon Cognito

Copy the returned `userPoolId` and `clientId` into the variables below. The pool requires an administrator to create the user. Supply a fresh password through `ITEMS_PASSWORD` that meets the pool’s password policy. Set a permanent password so the user can sign in immediately.

```sh
POOL_ID='replace-with-user-pool-id'
CLIENT_ID='replace-with-client-id'
aws cognito-idp admin-create-user --user-pool-id "$POOL_ID" --username notebook --message-action SUPPRESS
aws cognito-idp admin-set-user-password --user-pool-id "$POOL_ID" --username notebook --password "$ITEMS_PASSWORD" --permanent
TOKEN=$(aws cognito-idp admin-initiate-auth --user-pool-id "$POOL_ID" --client-id "$CLIENT_ID" --auth-flow ADMIN_USER_PASSWORD_AUTH --auth-parameters "USERNAME=notebook,PASSWORD=$ITEMS_PASSWORD" --query AuthenticationResult.AccessToken --output text)
```

<a id="item-creation-and-retrieval"></a>

## Create and retrieve an item

Once the hostname resolves, use the access token for both calls. The first response supplies the ID for the second request.

```sh
URL="https://${ITEMS_DOMAIN}/items"
ITEM_ID=$(curl --fail-with-body "$URL" -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' --data '{"name":"Notebook"}' | jq -er .itemId)
curl --fail-with-body "$URL/$ITEM_ID" -H "Authorization: Bearer $TOKEN"
```

The response should contain the same `itemId` and the name `Notebook`. `GET /items` lists items. `PATCH /items/{id}` renames an item and `DELETE /items/{id}` removes it. Keep `Notebook` intact for the next read.

## Change the API path and verify the stored item

The API currently serves all five routes under `/items`. Change the common path to `/inventory` and review the plan before you apply it. Keep `ITEM_ID` and the access token in your shell so you can repeat the same read afterward.

```sh
export ITEMS_PATH=/inventory
yarn nomoss items-api diff --detailed
```

Expect changes to the five routes. If the plan would delete or replace the DynamoDB table, stop and check that only `ITEMS_PATH` changed. Once the plan keeps the existing table, deploy the routes and look up the item at its new URL:

```sh
yarn nomoss items-api update
curl --fail-with-body "https://${ITEMS_DOMAIN}/inventory/$ITEM_ID" -H "Authorization: Bearer $TOKEN"
```

The response should contain the same `itemId` and `Notebook`. That read checks that the new route reaches the table that received the original write.

## Delete the stack

Run `yarn nomoss items-api delete` from the original checkout. This removes the stack’s resources, including the table and user pool. Use `yarn nomoss items-api state list` to confirm the stack is empty. Run `unset ITEMS_PATH ITEMS_PASSWORD TOKEN` to clear the route override and sign-in values from this shell.

The [CDK comparison](cdk/README.md) deploys the same workload under a separate name.
