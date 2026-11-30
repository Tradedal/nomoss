# AWS provider resource coverage

The [declaration manifest](../../tools/awsServiceResources/sources/resources.json) lists the AWS resources with generated TypeScript declarations. Applications can import these types and use their declared inputs and output references. Deploying a stack resource also requires a management registration. The sections below distinguish verified lifecycle behavior from declaration availability.

## Core AWS declarations

The [generated resource modules](../../providers/aws/generated/resources/) provide 168 declarations across 28 AWS services. Import a declaration from `nomoss/providers/aws/<service>/<resource>`, for example `nomoss/providers/aws/dynamodb/table`. The manifest gives the exact selection and pinned Registry source for each type.

| Application need | Services with declarations |
| --- | --- |
| Run APIs and serverless workloads | API Gateway, API Gateway V2, AppSync, Lambda, Step Functions, and EventBridge with Scheduler, Pipes, and Schemas |
| Store data and deliver messages | S3, DynamoDB, RDS, SQS, and SNS |
| Run containers and instances | ECS, ECR, and EC2 |
| Connect and publish services | VPC resources in EC2, Elastic Load Balancing V2, CloudFront, Route 53, and ACM |
| Manage access, configuration, and telemetry | IAM, Cognito, KMS, Secrets Manager, Systems Manager, CloudWatch, and CloudWatch Logs |

## API Gateway V2

The generated declarations include API, API mapping, authorizer, deployment, domain name, integration, integration response, model, route, route response, routing rule, stage, and VPC link. The API Gateway catalog also includes the API key, usage plan, and usage plan key used by WebSocket applications.

The [live WebSocket cases](../../tests/aws/native/apigatewayv2/) verify that a stack creates and updates a route or model, reads the changed values at the original ID, and removes the resource after its declaration is gone. The route case changes the target and checks that another route stays active. The model case changes the JSON document that defines acceptable payloads.

The [live HTTP case](../../tests/aws/native/apigatewayv2/httpApi.integration.test.ts) deploys an API, Lambda integration, route, and automatic stage. An IAM role grants API Gateway permission to invoke the declared function. The test invokes the same route after removing a Lambda environment variable and again after clearing the environment. It confirms that the API and function disappear after teardown.

The remaining API Gateway V2 declarations await management. Workflows such as adding a JWT authorizer or routing through a private load balancer also need the relevant relationships and permissions. The [AWS development tracker](../../attempts/dev-attempts_aws-smithy-resource-generation.md#tasks) tracks those workflows.

## Lambda

To create a function, supply the bucket and key of a ZIP package in the function's region, its runtime, handler, and execution role. Supply `Code.S3ObjectVersion` to select a version of the package. The stack can update the configuration, clear the environment, and remove the function. Updating deployed code and managing a separate Lambda permission declaration are pending.

## AppSync, Systems Manager, and EventBridge

The catalog includes all 12 pinned AppSync types for GraphQL and Events. A GraphQL schema can refer directly to a GraphQL API declaration, and a channel namespace can refer directly to an Events API declaration. Data sources, API keys, and custom domain associations accept either API type.

Systems Manager includes all nine pinned `AWS::SSM` declarations. Applications can refer to a document from an association and to a maintenance window from its targets and tasks. The catalog also includes Parameter Store, patch baselines, resource data sync, and resource policies.

EventBridge includes all 14 pinned declarations across Events, EventSchemas, Scheduler, and Pipes. The catalog includes global routing and schema discovery as well as event buses, rules, schedules, and pipes. A schema or registry policy can refer directly to its schema registry.

These three groups have generated declarations. Their native management registrations are still pending.

## IAM

Nomoss generates declarations for all 16 IAM types. The native integration suite verifies that a stack can create each type, read it from saved state, and remove it from AWS. The policy cases also verify changes to documents and principals.

| Resource type | Coverage |
| --- | --- |
| `AWS::IAM::Group` | The stack manages a group with a name and path. Separate declarations manage its inline policies and selected memberships. |
| `AWS::IAM::Role` | The stack creates a role with a trust policy and reads the trust document from IAM. |
| `AWS::IAM::User` | The stack manages a user with a name and path. Separate declarations manage its inline policies, access keys, and group memberships. |
| `AWS::IAM::GroupPolicy` | The stack applies an inline policy to one group and verifies its document. |
| `AWS::IAM::RolePolicy` | The stack applies an inline permissions policy to one role. The live STS case verifies that the source role is denied before the grant, can assume the target role after apply, and runs a signed request as the target session. |
| `AWS::IAM::UserPolicy` | The stack applies an inline policy to one user and verifies its document. |
| `AWS::IAM::AccessKey` | The stack issues a key for a declared user and confirms the requested inactive status. |
| `AWS::IAM::InstanceProfile` | The stack attaches a declared role after IAM creates the profile. Teardown removes that role from the profile before it deletes the profile. |
| `AWS::IAM::ManagedPolicy` | The stack confirms the default policy document and the attached principals. The live case changes both and continues to publish revisions after IAM reaches its five-version limit. |
| `AWS::IAM::OIDCProvider` | The stack verifies the issuer URL, client ID list, and thumbprints. |
| `AWS::IAM::Policy` | The stack manages inline copies on selected principals. The live cases confirm that a policy can move from a user to a group and a role, and that a conflicting create leaves the original document intact. |
| `AWS::IAM::SAMLProvider` | The stack creates a provider with SAML metadata and verifies its encryption mode. |
| `AWS::IAM::ServerCertificate` | The stack uploads a certificate and verifies the name and path in IAM's certificate metadata. |
| `AWS::IAM::ServiceLinkedRole` | The stack waits for IAM to confirm that its deletion task succeeded. |
| `AWS::IAM::UserToGroupAddition` | The stack verifies the selected users in their group and removes those memberships on teardown. |
| `AWS::IAM::VirtualMFADevice` | The stack manages an unassigned virtual MFA device. Enrollment requires authenticator codes and takes place separately. |
