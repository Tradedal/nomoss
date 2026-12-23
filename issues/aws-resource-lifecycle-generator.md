# AWS resource lifecycle generator

## Problem

A Step Functions workflow needs the ARN of its execution role. An application should be able to declare both resources together and let Nomoss supply the ARN after AWS creates the role. [The workflow example](../examples/state-machine/application.ts) illustrates the kind of integration requested in issue 19.

To plan that deployment, Nomoss needs to know which property accepts the role, which output supplies its ARN and which operation must finish first. AWS already publishes much of that information. If contributors copy those details into a separate contract for each resource, they must update every copy each time AWS changes the specification.

The generator must carry those definitions into the TypeScript declarations, dependency graph and saved state that the provider uses during deployment. Nomoss must specify how it decides whether to update or replace a resource and how to recover from a failed operation.

## Required behavior

The generator must derive schema-backed resource modules from CloudFormation Registry schemas and relationship metadata. Each module must expose property and output schemas, typed output references, graph registration, and lifecycle hints. Required properties, read-only and write-only values, primary identifiers, create-only properties, and relationships must reach the generated contract without manually copied schemas.

An application must be able to declare a generated resource and pass its output references to other declarations. Generated property-reference metadata must establish the corresponding graph dependencies. The planner, state store and output resolver must all use the same contracts. Future integration services must be able to reuse them.

The generic Cloud Control lifecycle service must create, update, read, and destroy supported resources through the normal Effect service graph. Mutations must track accepted requests to completion and read the resource model that AWS returns. The implementation must demonstrate this flow for supported resource types and validate generated metadata, schema decoding, dependency ordering, and provider lifecycle behavior under the [testing contract](../docs/development/testing.md).

This issue describes the requested Cloud Control integration. For the operations the current provider supports, see [native AWS resource management](../docs/design/aws-resource-lifecycle-management.md) and the [coverage table](../docs/providers/aws-resource-coverage.md).

## Scope and delivery

The [AWS resource specification](../docs/design/aws-resource-lifecycle-management.md) must explain the external sources, generated contracts, execution path, and lifecycle decisions that Nomoss supplies explicitly. CloudFormation templates, generated resource classes, and Cloud Control do not establish all Nomoss planning or recovery policies.

Resource-specific grants, bindings, integrations, and permission placement remain separate work. CLI interactivity, live progress, and terminal rendering also remain outside this generator task.

The pull request must explain the sources used, the generated resource contract, the Cloud Control execution path, and the demonstrated resource types. It must identify the lifecycle decisions that remain explicit in Nomoss.
