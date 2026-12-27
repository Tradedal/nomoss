import { assert, it } from "@effect/vitest";
import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import { makeDynamoDBClient } from "@nomoss/aws-sdk/dynamodb";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Layer, Option, Redacted, Schedule, Schema } from "effect";
import { FetchHttpClient, HttpClient, HttpClientRequest } from "effect/http";
import { KeyValueStore } from "effect/persistence";
import { AWSApiKey } from "../../../../providers/aws/generated/resources/appsync/apikey.js";
import { AWSDataSource } from "../../../../providers/aws/generated/resources/appsync/datasource.js";
import { AWSFunctionConfiguration } from "../../../../providers/aws/generated/resources/appsync/functionconfiguration.js";
import { AWSGraphQLApi } from "../../../../providers/aws/generated/resources/appsync/graphqlapi.js";
import { AWSGraphQLSchema } from "../../../../providers/aws/generated/resources/appsync/graphqlschema.js";
import { AWSResolver } from "../../../../providers/aws/generated/resources/appsync/resolver.js";
import { AWSTable } from "../../../../providers/aws/generated/resources/dynamodb/table.js";
import { AWSRole } from "../../../../providers/aws/generated/resources/iam/role.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationConfigLayer,
  makeAwsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const api = (Name: string) =>
  AWSGraphQLApi({
    logicalId: "Tasks",
    props: {
      Name,
      AuthenticationType: "API_KEY",
      Tags: [{ Key: "Workload", Value: "Tasks" }],
    },
  });

const tasks = Effect.fnUntraced(function* ({
  name,
  region,
  field,
  retention,
}: {
  readonly name: string;
  readonly region: string;
  readonly field: string;
  readonly retention?: string;
}) {
  const service = yield* api(name);
  const key = yield* AWSApiKey({
    logicalId: "Client",
    props: { ApiId: service, Description: field },
  });
  const schema = yield* AWSGraphQLSchema({
    logicalId: "Schema",
    props: {
      ApiId: service,
      Definition: `
     type Task { id: ID!, title: String! }
     type Mutation { save(id: ID!, title: String!): Task! }
     type Query { ${field}(id: ID!): Task }
     schema { query: Query, mutation: Mutation }
   `,
    },
  });
  const table = yield* AWSTable({
    logicalId: "Table",
    props: {
      TableName: name,
      BillingMode: "PAY_PER_REQUEST",
      AttributeDefinitions: [{ AttributeName: "id", AttributeType: "S" }],
      KeySchema: [{ AttributeName: "id", KeyType: "HASH" }],
    },
  });

  const log = `${name}-changes`;
  const changes = yield* AWSTable({
    logicalId: "Changes",
    props: {
      TableName: log,
      BillingMode: "PAY_PER_REQUEST",
      AttributeDefinitions: [
        { AttributeName: "ds_pk", AttributeType: "S" },
        { AttributeName: "ds_sk", AttributeType: "S" },
      ],
      KeySchema: [
        { AttributeName: "ds_pk", KeyType: "HASH" },
        { AttributeName: "ds_sk", KeyType: "RANGE" },
      ],
    },
  });

  const role = yield* AWSRole({
    logicalId: "Access",
    props: {
      RoleName: name,
      AssumeRolePolicyDocument: {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Action: "sts:AssumeRole",
            Principal: { Service: "appsync.amazonaws.com" },
          },
        ],
      },
      Policies: [
        {
          PolicyName: "Tasks",
          PolicyDocument: {
            Version: "2012-10-17",
            Statement: [
              {
                Effect: "Allow",
                Action: [
                  "dynamodb:GetItem",
                  "dynamodb:PutItem",
                  "dynamodb:UpdateItem",
                ],
                Resource: [table.output("Arn"), changes.output("Arn")],
              },
            ],
          },
        },
      ],
    },
  });
  const sync = Option.match(Option.fromUndefinedOr(retention), {
    onNone: () => ({}),
    onSome: (minutes) => ({
      Versioned: true,
      DeltaSyncConfig: {
        BaseTableTTL: "0",
        DeltaSyncTableTTL: minutes,
        DeltaSyncTableName: log,
      },
    }),
  });
  const source = yield* AWSDataSource({
    logicalId: "Store",
    props: {
      ApiId: service,
      Name: "Tasks",
      Type: "AMAZON_DYNAMODB",
      ServiceRoleArn: role,
      DynamoDBConfig: { TableName: table, AwsRegion: region, ...sync },
    },
  });

  const response = "$util.toJson($ctx.result)";
  const lookup = yield* AWSFunctionConfiguration({
    logicalId: "Lookup",
    props: {
      ApiId: service,
      Name: "Lookup",
      DataSourceName: source,
      FunctionVersion: "2018-05-29",
      RequestMappingTemplate:
        '{"version":"2018-05-29","operation":"GetItem","key":{"id":$util.dynamodb.toDynamoDBJson($ctx.args.id)},"consistentRead":true}',
      ResponseMappingTemplate: response,
    },
  });

  yield* AWSResolver({
    logicalId: "Read",
    props: {
      ApiId: schema,
      TypeName: "Query",
      FieldName: field,
      Kind: "PIPELINE",
      PipelineConfig: { Functions: [lookup] },
      RequestMappingTemplate: "{}",
      ResponseMappingTemplate: "$util.toJson($ctx.prev.result)",
    },
  });
  yield* AWSResolver({
    logicalId: "Write",
    props: {
      ApiId: schema,
      TypeName: "Mutation",
      FieldName: "save",
      DataSourceName: source,
      RequestMappingTemplate:
        '{"version":"2018-05-29","operation":"PutItem","key":{"id":$util.dynamodb.toDynamoDBJson($ctx.args.id)},"attributeValues":{"title":$util.dynamodb.toDynamoDBJson($ctx.args.title)}}',
      ResponseMappingTemplate: response,
    },
  });

  return () => ({
    apiId: service.ApiId,
    log,
    url: service.GraphQLUrl,
    secret: Redacted.make(key.ApiKey),
  });
});

const runtime = Layer.merge(
  makeAwsIntegrationStackLayer(
    awsIntegrationConfigLayer,
    KeyValueStore.layerMemory,
  ),
  FetchHttpClient.layer,
);

it.live(
  "A versioned mutation records the task and a renamed query still reads it after versioning ends",
  () =>
    Effect.gen(function* () {
      const { name, aws, stacks } = yield* openAwsIntegrationStack("gql");
      const client = yield* makeAppSyncClient;
      const dynamodb = yield* makeDynamoDBClient;
      const state = yield* ResourceStateStore;
      const apply = (config: {
        readonly field: string;
        readonly retention?: string;
      }) =>
        stacks
          .Stack(name, tasks({ name, region: aws.region, ...config }))
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs } = yield* apply({ field: "task", retention: "30" });
      const { url, apiId, secret, log } = outputs;
      const source = client.getDataSource({ apiId, name: "Tasks" });
      const shape = Schema.Struct({
        data: Schema.Struct({
          task: Schema.Struct({ id: Schema.String, title: Schema.String }),
        }),
      });
      const request = Effect.fnUntraced(function* (query: string) {
        const result = yield* HttpClientRequest.post(url).pipe(
          HttpClientRequest.setHeader("x-api-key", Redacted.value(secret)),
          HttpClientRequest.bodyJson({ query }),
          Effect.flatMap(HttpClient.execute),
          Effect.flatMap((response) => response.json),
          Effect.flatMap(Schema.decodeUnknownEffect(shape)),
        );

        return result.data.task;
      });

      const saved = yield* request(
        'mutation { task: save(id:"1",title:"Ship") { id title } }',
      ).pipe(
        Effect.retry({ times: 10, schedule: Schedule.spaced("2 seconds") }),
      );

      assert.deepStrictEqual(saved, { id: "1", title: "Ship" });
      const { Items } = yield* dynamodb
        .scan({
          TableName: log,
          ConsistentRead: true,
        })
        .pipe(
          Effect.repeat({
            until: ({ Count }) => Count === 1,
            times: 10,
            schedule: Schedule.spaced("1 second"),
          }),
        );

      assert.deepStrictEqual(Items?.[0]?.id, { S: saved.id });
      assert.deepStrictEqual(Items?.[0]?.title, { S: saved.title });
      assert.deepStrictEqual(
        yield* request('query { task(id:"1") { id title } }'),
        saved,
      );

      const { outputs: updated } = yield* apply({
        field: "byId",
        retention: "60",
      });

      assert.strictEqual(updated.apiId, apiId);
      assert.strictEqual(
        (yield* source).dataSource?.dynamodbConfig?.deltaSyncConfig
          ?.deltaSyncTableTTL,
        60,
      );

      yield* apply({ field: "byId" });
      const config = (yield* source).dataSource?.dynamodbConfig;

      assert.isFalse(config?.versioned);
      assert.isUndefined(config?.deltaSyncConfig);
      assert.deepStrictEqual(
        yield* request('query { task: byId(id:"1") { id title } }'),
        saved,
      );

      const standalone = yield* stacks.Stack(
        name,
        api(name).pipe(Effect.map((graph) => () => graph.ApiId)),
      );

      yield* stacks.apply(standalone);

      const { type } = yield* client.getType({
        apiId,
        typeName: "Query",
        format: "SDL",
      });
      const records = yield* state.loadResources(name);

      assert.include(type?.definition, "byId");
      assert.deepStrictEqual(
        records.map(({ key }) => key.logicalId),
        ["Tasks"],
      );

      yield* stacks.destroy(standalone);

      assert.isTrue(
        AwsServiceError.hasCode("NotFoundException")(
          yield* client.getGraphqlApi({ apiId }).pipe(Effect.flip),
        ),
      );
      assert.isEmpty(yield* state.loadResources(name));
    }).pipe(Effect.scoped, Effect.provide(runtime)),
  { tags: ["long"], timeout: 600_000 },
);
