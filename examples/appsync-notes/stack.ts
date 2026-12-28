import { AwsEnvironment } from "@nomoss/aws-provider";
import { AWSDataSource } from "@nomoss/aws-provider/resources/appsync/datasource";
import { AWSGraphQLApi } from "@nomoss/aws-provider/resources/appsync/graphqlapi";
import { AWSGraphQLSchema } from "@nomoss/aws-provider/resources/appsync/graphqlschema";
import { AWSResolver } from "@nomoss/aws-provider/resources/appsync/resolver";
import { AWSUserPool } from "@nomoss/aws-provider/resources/cognito/userpool";
import { AWSUserPoolClient } from "@nomoss/aws-provider/resources/cognito/userpoolclient";
import { AWSUserPoolGroup } from "@nomoss/aws-provider/resources/cognito/userpoolgroup";
import { AWSTable } from "@nomoss/aws-provider/resources/dynamodb/table";
import { AWSRole } from "@nomoss/aws-provider/resources/iam/role";
import { Console, Effect, FileSystem } from "effect";

/**
 * The notes stack reads its schema and resolvers from the repository root.
 * After deployment the caller can sign authors in with the pool and client
 * IDs and send their requests to the GraphQL URL. Membership in the returned
 * group grants read access to drafts written by other authors.
 *
 * @see ../../docs/stacks.md (Read stack outputs after deployment)
 * @see ../../refs/effect/packages/effect/src/FileSystem.ts (readFileString)
 */
export const notes = Effect.fn("Notes.stack")(function* (
  name: string,
  region: string,
) {
  const fs = yield* FileSystem.FileSystem;
  const pool = yield* AWSUserPool({
    logicalId: "Authors",
    props: {
      UserPoolName: name,
      AdminCreateUserConfig: { AllowAdminCreateUserOnly: true },
    },
  });

  const client = yield* AWSUserPoolClient({
    logicalId: "NotesClient",
    props: {
      ClientName: name,
      UserPoolId: pool,
      GenerateSecret: false,
      ExplicitAuthFlows: ["ALLOW_ADMIN_USER_PASSWORD_AUTH"],
      PreventUserExistenceErrors: "ENABLED",
    },
  });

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

  const schema = yield* AWSGraphQLSchema({
    logicalId: "Schema",
    props: {
      ApiId: api,
      Definition: yield* fs.readFileString(
        "examples/appsync-notes/schema.graphql",
      ),
    },
  });

  const table = yield* AWSTable({
    logicalId: "Notes",
    props: {
      TableName: name,
      BillingMode: "PAY_PER_REQUEST",
      AttributeDefinitions: [{ AttributeName: "id", AttributeType: "S" }],
      KeySchema: [{ AttributeName: "id", KeyType: "HASH" }],
    },
  });

  const access = yield* AWSRole({
    logicalId: "NoteAccess",
    props: {
      RoleName: name,
      AssumeRolePolicyDocument: {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: { Service: "appsync.amazonaws.com" },
            Action: "sts:AssumeRole",
          },
        ],
      },
      Policies: [
        {
          PolicyName: "Notes",
          PolicyDocument: {
            Version: "2012-10-17",
            Statement: [
              {
                Effect: "Allow",
                Action: ["dynamodb:GetItem", "dynamodb:PutItem"],
                Resource: table.output("Arn"),
              },
            ],
          },
        },
      ],
    },
  });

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

  yield* Effect.forEach(
    [
      { TypeName: "Query", FieldName: "getNote" },
      { TypeName: "Mutation", FieldName: "saveNote" },
    ],
    Effect.fnUntraced(function* ({ TypeName, FieldName }) {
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
    }),
    { discard: true },
  );

  return () => ({
    apiId: api.ApiId,
    url: api.GraphQLUrl,
    UserPoolId: pool.UserPoolId,
    ClientId: client.ClientId,
    GroupName: reviewers.GroupName,
  });
});

const name = "nomoss-appsync-notes";

export const notesStack = {
  name,
  resources: Effect.gen(function* () {
    const environment = yield* AwsEnvironment;
    const { region } = yield* environment.resolve();

    return yield* notes(name, region);
  }),
  renderOutputs: Console.log,
};
