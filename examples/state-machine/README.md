# Deploy a Step Functions workflow with an IAM execution role

The [stack](application.ts) deploys a workflow that waits five seconds and returns `{"status":"ready"}`. The workflow needs an execution role, but AWS assigns the role’s Amazon Resource Name (ARN) only after it creates the role. The declaration `RoleArn: executionRole` tells Nomoss to create the role first and supply its ARN to Step Functions.

## Deploy the role and state machine

Complete the [repository setup](../../docs/cli/stack-commands.md#repository-setup) and install the AWS CLI. Set `AWS_PROFILE` to a sandbox profile that can manage the workflow and its IAM role, pass the role to Step Functions and start and inspect executions. Set `AWS_REGION` to a region where `nomoss-example-handoff` is unused.

```sh
yarn examples state-machine dependencies
yarn examples state-machine diff
```

Look for `HandoffWorkflow depends on ExecutionRole` and a plan to create both resources. Deploy the stack and inspect the state machine's saved properties and outputs:

```sh
yarn examples state-machine create
yarn examples state-machine state read HandoffWorkflow
```

## Run the workflow and check its output

`RoleArn` identifies the role Step Functions assumes. To start an execution, copy the state machine's own `arn` from the deployment outputs into `WORKFLOW_ARN`. The execution has a separate ARN that identifies the run whose result you want to check.

```sh
WORKFLOW_ARN='replace-with-workflow-arn'
EXECUTION_ARN=$(aws stepfunctions start-execution --state-machine-arn "$WORKFLOW_ARN" --query executionArn --output text)
aws stepfunctions describe-execution --execution-arn "$EXECUTION_ARN" --query '[status,output]'
```

The workflow waits five seconds. Repeat the last command after that wait. A successful execution reports `SUCCEEDED` and returns `{"status":"ready"}`.

## Delete the stack

Run `yarn examples state-machine delete`. Nomoss removes the workflow before its role. Check `yarn examples state-machine state list` for an empty stack.

The [Items API](../items-api/README.md) uses the same approach to give five Lambda functions access to one DynamoDB table.
