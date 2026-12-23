# Nomoss roadmap

Nomoss is experimental. You can deploy resources with the [AWS and Stripe providers](docs/providers/provider-packages.md#stack-providers) today. The [AWS coverage guide](docs/providers/aws-resource-coverage.md) identifies the resources you can deploy for each service.

## Proof of concept (complete)

The [AWS workflow](examples/state-machine/README.md) and [Stripe billing stack](examples/stripe-billing/README.md) demonstrate how to deploy resources that depend on one another. You can review the plan before deployment and use the identifiers the provider returns afterward.

## Experimental

The goal is to manage the full range of AWS and Stripe resources through TypeScript. Applications need to pass one resource to another, grant permissions through resource methods and update nested Stripe resources across deployments.

## Beta

Applications that call a service directly can install its SDK separately from the deployment engine. For beta, the AWS runtime must handle requests with its own clients and no external AWS SDK. Nomoss generates clients and protocol code from Smithy models. Its credential providers obtain and refresh credentials, and its SigV4 implementation signs requests.

## Stable

A stable release must protect applications that already have deployed resources. Automated tests must cover the public TypeScript API and CLI. Provider integration tests must exercise resource creation, updates and deletion. Regression tests must check that applications can still use generated types, read saved state and recover from an interrupted deployment.
