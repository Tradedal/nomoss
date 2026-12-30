# Identity-based access to notes in AWS AppSync

## The Nomoss stack

The [notes stack](stack.ts) connects an AppSync GraphQL API to a Cognito user pool and a DynamoDB table. Any signed-in user can create a note. The first write establishes who owns it.

| Caller for an existing note | Read with `getNote` | Edit with `saveNote` |
| --- | --- | --- |
| Note owner | Allowed | Allowed |
| Another user in `Reviewers` | Allowed | Denied |
| Another user outside `Reviewers` | Denied | Denied |

The [schema](schema.graphql) accepts the note ID and text. The caller cannot supply an owner or claim group membership through a GraphQL argument.

```graphql
type Query {
  getNote(id: ID!): Note
}

type Mutation {
  saveNote(id: ID!, body: String!): Note!
}
```

### Authenticate callers with Cognito

The stack creates the app client and the `Reviewers` group in the same user pool. AppSync uses `UserPoolId` to identify the pool and `AppIdClientRegex` to check the app client ID in the token.

```ts
const reviewers = yield* AWSUserPoolGroup({
  logicalId: "Reviewers",
  props: { UserPoolId: pool, GroupName: "Reviewers" },
});

const api = yield* AWSGraphQLApi({
  logicalId: "NotesApi",
  props: {
    Name: name,
    AuthenticationType: "AMAZON_COGNITO_USER_POOLS",
    UserPoolConfig: {
      UserPoolId: pool,
      AwsRegion: region,
      AppIdClientRegex: client,
      DefaultAction: "ALLOW",
    },
  },
});
```

`DefaultAction: "ALLOW"` lets authenticated callers invoke the fields in this schema. Each resolver still checks whether the caller can access the requested note. The group name `Reviewers` matters because the read resolver explicitly checks for it.

### Give AppSync access to DynamoDB

AppSync assumes the `NoteAccess` IAM role to call `GetItem` and `PutItem` on the table identified by `table.output("Arn")`. Both authors and reviewers reach DynamoDB through this same data source:

```ts
const store = yield* AWSDataSource({
  logicalId: "Store",
  props: {
    ApiId: api,
    Name: "Notes",
    Type: "AMAZON_DYNAMODB",
    ServiceRoleArn: access,
    DynamoDBConfig: { TableName: table, AwsRegion: region },
  },
});
```

## Enforce permissions in the AppSync resolvers

The stack pairs `Query.getNote` with [getNote.js](getNote.js) and `Mutation.saveNote` with [saveNote.js](saveNote.js). For each pair, Nomoss deploys the JavaScript as the field's resolver on the same DynamoDB data source:

```ts
const Code = yield* fs.readFileString(
  `examples/appsync-notes/${FieldName}.js`,
);

yield* AWSResolver({
  logicalId: FieldName,
  props: {
    ApiId: schema,
    TypeName,
    FieldName,
    DataSourceName: store,
    Runtime: { Name: "APPSYNC_JS", RuntimeVersion: "1.0.0" },
    Code,
  },
});
```

The [client](client.ts) sends a Cognito ID token in the `Authorization` header. AppSync verifies the token and makes the caller's user ID and group memberships available to the resolvers as `ctx.identity.sub` and `ctx.identity.groups`.

### Only the author can edit

The [saveNote resolver](saveNote.js) takes `owner` from the verified token and `body` from the mutation. DynamoDB accepts the write if the ID is new or the stored owner matches the caller's ID. It checks ownership and writes the note in one operation.

```js
export function request(ctx) {
  const owner = ctx.identity.sub;

  return {
    operation: "PutItem",
    key: util.dynamodb.toMapValues({ id: ctx.args.id }),
    attributeValues: util.dynamodb.toMapValues({ owner, body: ctx.args.body }),
    condition: {
      expression: "attribute_not_exists(id) OR #owner = :subject",
      expressionNames: { "#owner": "owner" },
      expressionValues: util.dynamodb.toMapValues({ ":subject": owner }),
    },
  };
}
```

If the condition fails, the resolver returns `Unauthorized`. The stored text stays intact.

### The author and reviewers can read

The [getNote resolver](getNote.js) checks the note that DynamoDB returns. It denies access when the caller is neither the owner nor a member of `Reviewers`:

```js
const groups = ctx.identity.groups ?? [];

if (
  ctx.result &&
  ctx.result.owner !== ctx.identity.sub &&
  groups.indexOf("Reviewers") === -1
) {
  util.unauthorized();
}

return ctx.result;
```

## Deploy the stack

Complete the [repository setup](../../docs/cli/stack-commands.md#repository-setup). Select an AWS sandbox where you can create the resources in the plan, pass the IAM role to AppSync and administer Cognito users and groups. Run these commands from the repository root:

```sh
yarn nomoss whoami
yarn examples appsync-notes diff
```

Check the account and region. For a first deployment, expect ten resources. The IAM role and DynamoDB table both use the name `nomoss-appsync-notes`. Confirm that the name is available before you run the application:

```sh
yarn exec node --import tsx examples/appsync-notes/main.ts
```

The [application](main.ts) deploys the stack and passes the [outputs](../../docs/stacks.md#read-stack-outputs-after-deployment) directly to the [notes example](review.ts). It uses the deployed pool and app client to sign in two temporary users and sends their requests to the GraphQL URL that AppSync returned.

```ts
const stacks = yield* ResourceStackOperations;
const stack = yield* stacks.Stack(notesStack.name, notesStack.resources);
const { outputs } = yield* stacks.apply(stack);

const result = yield* reviewNotes(outputs);
```

## Which requests succeed and which AppSync denies

The author saves `First draft` and revises it to `Ready for review`. The table shows the expected results for that same note throughout the run.

| Caller | Request | Result |
| --- | --- | --- |
| Author | `saveNote` with the revised text | `Ready for review` |
| Colleague | `getNote` | `Unauthorized` |
| Colleague | `saveNote` | `Unauthorized` |
| Same colleague after joining `Reviewers` and signing in again | `getNote` | `Ready for review` |
| Reviewer | `saveNote` | `Unauthorized` |
| Author | `getNote` after the rejected edit | `Ready for review` |

### Grant the colleague read access

The [application](review.ts) passes the deployed group's name to Cognito. After the colleague signs in again, AppSync reads the new token and includes `Reviewers` in `ctx.identity.groups`. The colleague's `ctx.identity.sub` stays the same, so it still differs from the note's stored owner.

```ts
yield* cognito.adminAddUserToGroup({
  ...colleague.user,
  GroupName: outputs.GroupName,
});
const reviewer = asUser((yield* colleague.signIn()).IdToken);
```

### Allowed: the reviewer reads the note

```ts
yield* client.GetNote(key, reviewer);
```

Expected [GraphQL client](generated/operations.graphql) result with a sample note ID:

```json
{
  "getNote": {
    "id": "ac95aeda-f271-4ee0-8c3c-77bb4525b125",
    "body": "Ready for review",
    "__typename": "Note"
  }
}
```

### Denied: the same reviewer tries to overwrite the note

```ts
yield* client.SaveNote(note, reviewer);
```

The example checks these fields in the AppSync error:

```json
{
  "errorType": "Unauthorized",
  "path": ["saveNote"]
}
```

## Delete the stack

The application removes the temporary accounts when it finishes. Each run leaves one note in DynamoDB. From the same checkout, delete the stack and its notes. The final command should list no resources.

```sh
yarn examples appsync-notes delete
yarn examples appsync-notes state list
```
