# nomoss

<p align="center"><strong>Rolling infra gathers</strong> <img src="https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.7/media/nomoss-logo.png" alt="Nomoss" width="168" align="middle"></p>

Nomoss is an experimental infrastructure as code engine built on Effect. Developers declare infrastructure in TypeScript alongside the application code that depends on it.

TypeScript checks resource references as part of the application build. Nomoss compares the declarations with the last deployment and shows what it will create, update, replace or delete. The same deployment operations run through the [CLI](docs/cli/stack-commands.md) or as part of an Effect program.

[Preview your first deployment](examples/stripe-billing/preview.md)

## Deployment demo: a Lambda function on a custom HTTPS domain

![Deploy a Lambda function on a custom HTTPS domain, call it with curl and remove the stack](https://raw.githubusercontent.com/Tradedal/nomoss/fe49149bafdfa3636455fb16cf38160ef8b503f7/media/nomoss-http-demo.gif)

## Providers and SDKs

Nomoss generates the Effect-native SDKs that power its infrastructure providers. Each API call is an Effect with a typed result and typed errors. Providers compose these calls to carry out the deployment plan and verify that each change took effect.

Nomoss derives both the SDK clients and resource definitions from provider specifications. The definitions describe which properties a resource accepts and which outputs other resources can reference. The clients validate requests and decode responses against the service's API contract.

![Provider specifications supply the types for infrastructure declarations and the API clients that Nomoss calls during deployment.](https://raw.githubusercontent.com/Tradedal/nomoss/v0.0.12/media/nomoss-stack-flow.png)

The [AWS provider](providers/aws/README.md#first-project) manages cloud infrastructure. The [Stripe provider](src/providers/stripe/README.md#first-project) manages billing resources.

Applications can use the [standalone SDKs](docs/providers/provider-packages.md#direct-api-calls) to call AWS, Stripe and Tastytrade directly. The [dxFeed SDK](src/providers/dxfeed/README.md) delivers historical and live market data as Effect streams. Try the [quote monitor and terminal price chart](examples/dxfeed/README.md) with the public dxFeed demo.

[AWS coverage](docs/providers/aws-resource-coverage.md) · [Deployment recovery](docs/cli/stack-commands.md#resume-an-interrupted-deployment) · [Roadmap](ROADMAP.md) · [MIT license](LICENSE)
