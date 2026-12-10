# Repository tools

Run compiler commands from the repository root. The commands select inputs and supply runtime dependencies. Provider directories contain the generation services.

| Directory | What belongs there |
| --- | --- |
| [codegen](codegen) | Shared schema compilation, TypeScript emission, and validation before writing generated modules. |
| [awsCloudControl](awsCloudControl) and [awsServiceResources](awsServiceResources) | Smithy and OpenAPI conversion, AWS client generation, and the SDK package registry. |
| [awsResources](awsResources) | AWS resource definitions, integration setup commands, and the local performance report server. |
| [stripe](stripe) and [tastytrade](tastytrade) | Provider models and client generation. |
| [docs](docs) | Commands that derive documentation from repository source. |

Run `node --import tsx tools/awsResources/serveAwsPerformance.ts` from the repository root, then open the [AWS performance report](http://127.0.0.1:3005/).
