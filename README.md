<h1 align="center">Rolling infra gathers <img src="media/nomoss-logo.svg" alt="Nomoss" width="168" align="middle"></h1>

<p align="center">Declare cloud infrastructure in TypeScript and manage it with Effect.</p>

## How it works

Nomoss is an infrastructure management tool. It generates TypeScript resource declarations and clients from provider specifications so applications use the provider's types and validation rules.

The stack uses shared lifecycle services to apply the declarations. A resource definition selects the provider operations and supplies the mappings those operations need. A provider rule that requires its own decisions or sequence can use a typed [Effect](https://effect.website/) operation. When the provider specification changes, contributors can regenerate the corresponding types and validators together.

![Nomoss generates TypeScript resource definitions and API clients from provider specifications. You write a stack using those definitions, and Nomoss deploys it through the clients.](media/nomoss-stack-flow.png)

## Demo

![Nomoss HTTP terminal demo](media/nomoss-http-demo.gif)

## CLI

Run `yarn nomoss --help` to list the example stacks. Pass the stack name before the command.

```sh
yarn nomoss queue diff
```

For stacks that support deployment, use `create` to deploy, `update` to apply changes, `reconcile` to refresh saved state, and `delete` to remove managed resources. The [example guide](examples/README.md) lists the commands each example supports. The [CLI guide](docs/application/cli-workflow.md) explains plan review, progress, and saved state.

## Provider coverage

Nomoss is experimental. It manages [AWS VPC networks, IAM roles, S3 buckets, and Lambda functions](docs/application/aws-resource-coverage.md) and [Stripe products, prices, and billing portals](examples/stripe-billing/application.ts).

## Documentation

- [Run an AWS or Stripe example](examples/README.md)
- [Use one resource in another declaration](docs/application/resource-graph.md)
- [Read resource outputs after deployment](docs/application/resource-outputs.md)
- [How Nomoss generates clients and resources](docs/application/generation-architecture.md)
- [Documentation index](docs/README.md)

## Roadmap

[Planned features](ROADMAP.md)

## License

MIT
