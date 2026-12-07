# Resource integration protocol

## Tracker maintenance

Keep this section at the top of each tracker. Consolidate completed tasks into delivered outcomes and combine overlapping tasks as the work progresses.

State the result each task must deliver and the behavior that establishes completion. Include acceptance conditions in the task. Follow repository validation guidance.

Before marking a task complete, compare the requested result and initial behavior with what the affected workflow now delivers. Confirm that it preserves the required existing behavior.

## Scope statement

An application that sends S3 events to SQS needs the queue, permission for S3 to send messages, and a bucket notification. The integration protocol should let the application declare that relationship once and have the stack manage the AWS changes in the right order.

## Direction

This work is planned and requires a separate instruction to implement. Resource declarations describe resources. Provider services own decisions such as where a grant belongs, and integrations use those capabilities through the application's Effect Layers. References must use canonical schemas and stable resource keys. Building a reference must leave AWS unchanged.

Use the [pinned provider descriptions](../tools/awsServiceResources/sources/resources.json) for Registry and Smithy facts. The shared stack graph must receive the prerequisites, the changes it owns, and typed failures. Use reviewed mappings for direct AWS calls and retain the existing Cloud Control client.

## Completed work

- [x] The graph records both property references and ordering requirements. Core resolves upstream values before it sends dependent requests. Registry generation preserves the identifiers and property classifications those requests use.

## Tasks

### Let applications compose resource capabilities

Applications should be able to grant access or configure encryption using the same contract for a declared resource and one that already exists.

- [ ] Define schema-derived references that provider capabilities accept for declared and imported resources. Supply permission and encryption through provider services and resource-specific facades selected by Layers. Keep base declarations independent of those relationship operations.
- [ ] Let an integration return the prerequisites and changes a stack will own. Use the graph to order them and the lifecycle to save their outcomes and handle retry. Exercise different providers and consumers through public operations to establish that their references and failures fit the same contract.

### Make S3 event delivery work through the stack

S3 must be authorized before the bucket starts sending messages. During teardown, delivery must stop before the stack removes its grant.

- [ ] Manage S3 notification, queue permission, and any required KMS grant together. Base the AWS grant on reviewed policy placement, actions, ARN scope, encryption, and conditions. Give specialized grant inputs an explicit declaration contract and reject combinations outside it before publishing generated support.
