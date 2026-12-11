# Manage Lambda asynchronous invocation settings

## Tracker maintenance

Record the AWS operations and stack behavior verified by each task. Keep workload deployment details in the application repository.

## Scope statement

A Nomoss stack manages a Lambda function's retry limit, maximum event age, and destinations for asynchronous invocation outcomes. The stack can create the SQS queue that receives failure notifications.

## Direction

Use the pinned Lambda Smithy model and the generated CloudFormation declaration. The function and qualifier identify one configuration. Lambda's `PutFunctionEventInvokeConfig` replaces the settings at that identity, so a create must check for an existing configuration before writing. A read must confirm both the identity and the requested settings before Nomoss saves a change.

## Completed work

- [x] The [Lambda client](../providers/aws/sdk/generated/clients/lambda/client.ts) can get, replace, and delete the configuration. The [native policy](../providers/aws/management/lambda/eventInvokeConfig.ts) checks the qualified function before mutation and confirms the effective settings after a write.
- [x] The [live stack test](../tests/aws/native/lambda/eventInvokeConfig.integration.test.ts) created the operator's queue through Nomoss, replaced failure reporting with success reporting, and removed reporting while retaining the worker and queue.

## Tasks

- [ ] Verify that a first apply leaves a configuration already owned outside the stack intact.
