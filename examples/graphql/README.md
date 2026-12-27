# Generate an Effect client from a GraphQL schema

When someone adds a task to a list, the application needs to know whether to show it as complete. In the [task schema](schema.graphql), `saveTask` gives `done` a default value of `false`. You can change that default and see how it affects a TypeScript caller that supplies only the task ID and title.

## Save a task and read it back

The [example](main.ts) starts a local GraphQL server and keeps the tasks in memory until the program exits. The first command after installation generates the client. The next command runs the example.

Use Node.js 24 and Yarn 4. From the repository root, run:

```sh
yarn install --immutable
yarn generate:graphql examples/graphql/schema.graphql
yarn exec node --import tsx examples/graphql/main.ts
```

The client sends `SaveTask` with the title `Pack lunch`, then uses the ID from the response to request the saved task with `GetTask`. The program prints the result of that second request:

```text
{ id: '1', title: 'Pack lunch', done: false, __typename: 'Task' }
```

## Change the default for new tasks

Open the [generated mutation](generated/operations.graphql). Its variable declaration, `$done: Boolean! = false`, supplies a value even when the TypeScript caller omits `done`. The mutation passes that value to the server.

Change the default for `done` in [schema.graphql](schema.graphql) to `true`. Run the generation command again to update the variable declaration, then run the example. The same call to `SaveTask` now creates a completed task. Look for `done: true` in the output.

## Generate operations for another schema

Pass a GraphQL schema file or an introspection response in a `.json` file to `yarn generate:graphql`. The command writes [named operations](generated/operations.graphql) for each query, mutation and subscription to the schema’s `generated` directory. Effect generates the [typed operations](generated/operations.graphql.ts) and their [shared types](generated/schema.graphql.ts) there. Keep each schema in its own directory.

Use `--depth 2` to select fields on the root result and its immediate children. The default depth is three. A nested field that requires an argument without a default needs a value from the caller, so the generator skips it.
