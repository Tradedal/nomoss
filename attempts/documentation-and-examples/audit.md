# Where the Nomoss learning path breaks

The structural audit covers all 19 repository READMEs, all 18 files in [examples](../../examples) and all 43 files in [docs](../../docs), including the TypeScript design walkthroughs. The counts overlap. The review compared navigation, local links, instructions and example source. Deployment results and published package links require separate verification during the rebuild.

## The first run changes subject three times

The [project README](../../README.md) sends readers to package choices and SDK benchmarks before they see a plan. Its first preview requires a Stripe sandbox key and two files. The CLI section then switches to an SQS queue in a repository checkout. The demo shows a Lambda function on a custom domain. A reader who just previewed a product has to work out which settings, commands and saved state carry over.

The original documentation index starts with package selection and engine requirements. The [CLI guide](../../docs/cli/stack-commands.md) contains the beginnings of a better introduction: changing one queue setting from 30 to 60 seconds produces an update, and a subsequent preview shows the queue is unchanged. The guide leaves the source edit implicit. It also interrupts the deployment instructions with asset preparation and later explains how to build a CLI.

## The example catalog disagrees with the applications

The original example catalog promised 31 seconds. The [queue](../../examples/queue/application.ts) sets 30 and selects us-east-1. The catalog describes native deployment as unavailable for both the queue and the workflow. The [coverage table](../../docs/providers/aws-resource-coverage.md) lists management policies for both. The [queue policy](../../providers/aws/management/sqs/queue.ts) implements create, update and deletion. The [command tree](../../examples/commands.ts) registers the queue. The [workflow](../../examples/state-machine/application.ts) exports a stack with an execution role but has no corresponding example command. Readers need to know which operations they can actually run from each directory.

The original AWS introduction combined a caller identity check with a procedure to provision a test role. The [credential tests](../../docs/development/testing.md) use that role to verify profile selection. The [bootstrap procedure](../../docs/operations/aws-bootstrap.md) explains when applications need deployment roles and storage for Lambda archives.

The [Items API guide](../../examples/items-api/README.md) puts two deployment commands together before mentioning preview. The [Nomoss program](../../examples/items-api/index.ts) applies by default. The [CDK program](../../examples/items-api/cdk/deploy.ts) reads additional zone and toolkit settings. Both accept `--destroy`, which the guide omits. Readers also have to translate a paragraph about Cognito into the token needed for the first request.

The [billing stack](../../examples/stripe-billing/application.ts) shows how prices depend on a product and how a portal uses both prices. Its commands originally appeared in both the catalog and the provider README. The original Tastytrade example combined account access with SDK generation.

## The reader loses the thread after the first change

The [lifecycle contract](../../docs/design/resource-lifecycle.md) explains what survives a failed operation. The CLI guide explains how to inspect a resource and when to continue with `update`. The examples never take a reader from a specific failure through inspection to a successful second run. The root preview catches a rejected promise but leaves the reader to discover how a typed failure informs the next action.

Five local links lead to missing files. [Resource outputs](../../docs/stacks.md#output-values-after-apply) and [Effect development](../../docs/development/effect-native-development.md) each link twice to `infrastructure-application-api.md`. [Generation architecture](../../docs/design/generation-architecture.md) links to the missing Stripe file `src/providers/stripe/client/generated/resourceCatalog.ts`. The first four links mix examples of current usage with proposals for future APIs.

## Package and contributor guidance compete for the same space

The [package template](../../docs/development/spec-writing.md#package-readmes) asks every package to demonstrate the same operation twice. The [AWS provider](../../providers/aws/README.md) instead sends readers to a versioned source file for their first declaration. The [AWS SDK](../../providers/aws/sdk/README.md) puts performance measurements before installation. Its core, credentials and Node transport packages explain narrower configuration choices. A reader needs the [package guide](../../docs/providers/provider-packages.md) at the point where they choose between managing infrastructure and calling an API directly.

The original documentation index linked one of eight TypeScript design walkthroughs. The tools index organized generation by directory, while the documentation index mixed generation with stack usage. The media catalog included diagrams and recordings.
