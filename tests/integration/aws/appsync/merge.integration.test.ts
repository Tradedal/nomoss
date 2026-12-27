import { assert, it } from "@effect/vitest";
import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSGraphQLApi } from "../../../../providers/aws/generated/resources/appsync/graphqlapi.js";
import { AWSGraphQLSchema } from "../../../../providers/aws/generated/resources/appsync/graphqlschema.js";
import { AWSSourceApiAssociation } from "../../../../providers/aws/generated/resources/appsync/sourceapiassociation.js";
import { AWSRole } from "../../../../providers/aws/generated/resources/iam/role.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationConfigLayer,
  makeAwsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const catalog = Effect.fnUntraced(function* (name: string) {
  const source = yield* AWSGraphQLApi({
    logicalId: "Catalog",
    props: { Name: name, AuthenticationType: "AWS_IAM" },
  });

  const schema = yield* AWSGraphQLSchema({
    logicalId: "Types",
    props: {
      ApiId: source,
      Definition: "type Query { products: [String] } schema { query: Query }",
    },
  });

  return { source, schema };
});

const storefront = Effect.fnUntraced(function* (
  name: string,
  sourceArn: string,
  Description: string,
) {
  const { schema } = yield* catalog(name);
  const access = yield* AWSRole({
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
          PolicyName: "Catalog",
          PolicyDocument: {
            Version: "2012-10-17",
            Statement: [
              {
                Effect: "Allow",
                Action: "appsync:SourceGraphQL",
                Resource: [sourceArn, `${sourceArn}/*`],
              },
            ],
          },
        },
      ],
    },
  });

  const graph = yield* AWSGraphQLApi({
    logicalId: "Storefront",
    props: {
      Name: `${name}-store`,
      AuthenticationType: "AWS_IAM",
      ApiType: "MERGED",
      MergedApiExecutionRoleArn: access,
    },
  });

  const association = yield* AWSSourceApiAssociation({
    logicalId: "Products",
    props: {
      MergedApiIdentifier: graph,
      SourceApiIdentifier: schema,
      SourceApiAssociationConfig: { MergeType: "MANUAL_MERGE" },
      Description,
    },
  });

  return () => ({
    apiId: graph.ApiId,
    associationId: association.AssociationId,
  });
});

it.live(
  "A merged API serves its source fields and releases the source when the association is withdrawn",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("merge");
      const client = yield* makeAppSyncClient;
      const state = yield* ResourceStateStore;
      const original = yield* stacks.Stack(
        name,
        catalog(name).pipe(
          Effect.map(({ source }) => () => ({
            arn: source.Arn,
            apiId: source.ApiId,
          })),
        ),
      );
      const { outputs: source } = yield* stacks.apply(original);

      const deploy = (description: string) =>
        stacks
          .Stack(name, storefront(name, source.arn, description))
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: merged } = yield* deploy("Products");
      const { type } = yield* client.getType({
        apiId: merged.apiId,
        typeName: "Query",
        format: "SDL",
      });
      assert.include(type?.definition, "products");

      const { outputs: updated } = yield* deploy("Published products");
      assert.deepStrictEqual(updated, merged);
      const current = yield* client.getSourceApiAssociation({
        mergedApiIdentifier: merged.apiId,
        associationId: merged.associationId,
      });
      assert.strictEqual(
        current.sourceApiAssociation?.description,
        "Published products",
      );

      const retained = yield* stacks.Stack(
        name,
        catalog(name).pipe(
          Effect.map(
            ({ source }) =>
              () =>
                source.ApiId,
          ),
        ),
      );
      assert.strictEqual((yield* stacks.apply(retained)).outputs, source.apiId);
      assert.isTrue(
        AwsServiceError.hasCode("NotFoundException")(
          yield* client
            .getGraphqlApi({ apiId: merged.apiId })
            .pipe(Effect.flip),
        ),
      );
      yield* stacks.destroy(retained);
      assert.isTrue(
        AwsServiceError.hasCode("NotFoundException")(
          yield* client
            .getGraphqlApi({ apiId: source.apiId })
            .pipe(Effect.flip),
        ),
      );
      assert.isEmpty(yield* state.loadResources(name));
    }).pipe(
      Effect.scoped,
      Effect.provide(makeAwsIntegrationStackLayer(awsIntegrationConfigLayer)),
    ),
  { tags: ["long"], timeout: 600_000 },
);
