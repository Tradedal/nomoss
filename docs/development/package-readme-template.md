# Package README template

Copy this template into the README for a published package or a provider import. Use the exact npm name, including its scope, or the full provider import path as the title. For a provider import, give the parent package's install command and link to the guide from the parent README.

Keep the centered Nomoss logo and slogan below the title. Use a public release URL for `media/nomoss-logo.png`. Verify the examples against the packaged exports and check that the logo and links work on GitHub and npm.

~~~~markdown
# [Full package name or provider import path]

<p align="center"><strong>Rolling infra gathers</strong> <img src="[Public release URL for the Nomoss PNG logo]" alt="Nomoss" width="168" align="middle"></p>

**Status:** [Experimental, beta, or stable]

[State the package's purpose and scope. Link to the provider's official documentation where applicable. Explain the package's role in Nomoss if that helps readers decide when to use it.]

## Support

[State which operations or workflows are fully supported. For an experimental package, distinguish these from features that already work with restrictions. Name the restrictions that affect use and link to detailed coverage if available.]

## Install

[Required runtime and version. Explain how to select a preview release if the example needs one.]

```sh
[Install command for the published package and any required peer dependencies]
```

## Configure

<!-- Keep this section when the example needs credentials or other settings. -->
[Explain where to get the required values and how to supply them. Use placeholders for secrets.]

## Examples

[Introduce the operation both examples demonstrate. Say what it reads or changes and what result to expect.]

### Use with Effect

[Explain one concrete benefit in this example, such as handling a specific failure through Effect's typed error channel or having the compiler check that required services are provided.]

```ts
[Runnable example using the public Effect API with the dependencies it needs.]
```

### Use from TypeScript

[Show how to call the same operation from an async TypeScript application. Use the public Promise API if available, or provide the required services and run the Effect with `Effect.runPromise`. Show how the caller handles a rejection.]

```ts
[Runnable async/await example using public imports.]
```

[Give the filename and run command for each standalone example.]

## Additional features

[Describe features outside the main examples that readers can use today. If the package has a CLI, show one command and explain what it does and what the user sees. Omit this section if there are no additional features.]

## Documentation

[Link to the guides a reader is likely to need next.]

## License

[License name and link. Omit this section for a provider guide covered by its parent package.]
~~~~
