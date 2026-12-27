import { assert, layer } from "@effect/vitest";
import { AWSTable } from "@nomoss/aws-provider/resources/dynamodb/table";
import {
  AWSRole,
  AWSRoleRequestSchema,
} from "@nomoss/aws-provider/resources/iam/role";
import {
  AWSBucketOutputsSchema as BucketOutputsSchema,
  AWSBucketPropsSchema as BucketPropsSchema,
  AWSBucketRequestSchema as BucketRequestSchema,
} from "@nomoss/aws-provider/resources/s3/bucket";
import {
  AWSStorageLensOutputsSchema,
  AWSStorageLensPropsSchema,
  AWSStorageLensRequestSchema,
} from "@nomoss/aws-provider/resources/s3/storagelens";
import {
  AWSQueueOutputsSchema as QueueOutputsSchema,
  AWSQueuePropsSchema as QueuePropsSchema,
} from "@nomoss/aws-provider/resources/sqs/queue";
import { Effect, Graph, Layer, Option, Schema } from "effect";
import {
  ResourceModel,
  ResourceOutput,
} from "../../../../src/core/resource/model.js";
import { resourceGraphBuilderLayer } from "../../../../src/core/resource/resourceGraphBuilder.js";
import { ResourceGraphStore } from "../../../../src/core/resource/resourceGraphStore.js";
import {
  ResourceOutputResolver,
  resourceOutputResolverLayer,
} from "../../../../src/core/resource/resourceOutputResolver.js";

const queueInput = {
  key: { logicalId: "SourceQueue" },
  propsSchema: QueuePropsSchema,
  outputsSchema: QueueOutputsSchema,
  props: { QueueName: "source-queue" },
  outputs: { Arn: "arn:aws:sqs:us-east-1:123456789012:source-queue" },
};

layer(Layer.mergeAll(resourceGraphBuilderLayer, resourceOutputResolverLayer), {
  buildPerTest: true,
})("ResourceOutputResolver", (it) => {
  it.effect(
    "A bucket tag receives its queue's ARN without losing the bucket's identity",
    () =>
      Effect.gen(function* () {
        const model = yield* ResourceModel;
        const resolver = yield* ResourceOutputResolver;

        const queue = yield* model.nodeFromResource(queueInput);

        const bucket = yield* model.nodeFromResource({
          key: { logicalId: "TaggedBucket" },
          propsSchema: BucketPropsSchema,
          requestSchema: BucketRequestSchema,
          outputsSchema: BucketOutputsSchema,
          props: { Tags: [{ Key: "queue", Value: "pending" }] },
          outputs: {},
        });

        const resolved = yield* resolver.resolveNode(
          { ...bucket, cloudControlIdentifier: "managed-bucket" },
          [queue],
          [
            {
              source: queue.key,
              target: bucket.key,
              edge: {
                kind: "property",
                property: ["Tags", "0", "Value"],
                sourceProperty: "Arn",
              },
            },
            {
              source: { logicalId: "AbsentResource" },
              target: { logicalId: "OtherBucket" },
              edge: {
                kind: "property",
                property: ["Tags"],
                sourceProperty: "Arn",
              },
            },
            {
              source: { logicalId: "OrderingOnly" },
              target: bucket.key,
              edge: { kind: "prerequisite", reason: "Provider setup" },
            },
          ],
        );

        assert.deepStrictEqual(resolved.props, {
          Tags: [
            {
              Key: "queue",
              Value: "arn:aws:sqs:us-east-1:123456789012:source-queue",
            },
          ],
        });
        assert.strictEqual(resolved.cloudControlIdentifier, "managed-bucket");
        assert.deepStrictEqual(resolved.outputs, bucket.outputs);
      }),
  );

  it.effect(
    "The Items read role grants GetItem on the applied table's ARN",
    () =>
      Effect.gen(function* () {
        const model = yield* ResourceModel;
        const graph = yield* ResourceGraphStore;
        const resolver = yield* ResourceOutputResolver;
        const table = yield* AWSTable({
          logicalId: "Items",
          props: {
            BillingMode: "PAY_PER_REQUEST",
            AttributeDefinitions: [
              { AttributeName: "itemId", AttributeType: "S" },
            ],
            KeySchema: [{ AttributeName: "itemId", KeyType: "HASH" }],
          },
        });
        const role = yield* AWSRole({
          logicalId: "ItemsReader",
          props: {
            AssumeRolePolicyDocument: {
              Version: "2012-10-17",
              Statement: [
                {
                  Effect: "Allow",
                  Principal: { Service: "lambda.amazonaws.com" },
                  Action: "sts:AssumeRole",
                },
              ],
            },
            Policies: [
              {
                PolicyName: "ReadItem",
                PolicyDocument: {
                  Version: "2012-10-17",
                  Statement: [
                    {
                      Effect: "Allow",
                      Action: "dynamodb:GetItem",
                      Resource: table.output("Arn"),
                    },
                  ],
                },
              },
            ],
          },
        });

        const declaration = yield* graph.snapshot;
        const declaredNode = (logicalId: string) =>
          Graph.findNode(
            declaration,
            (node) => node.key.logicalId === logicalId,
          ).pipe(
            Option.flatMap((index) => Graph.getNode(declaration, index)),
            Effect.fromOption,
          );
        const Arn =
          "arn:aws:dynamodb:us-east-1:123456789012:table/items-allocated-by-aws";
        const currentTable = yield* declaredNode(table.key.logicalId).pipe(
          Effect.flatMap((node) =>
            model.withOutputs(node, {
              Arn,
              TableName: "items-allocated-by-aws",
            }),
          ),
        );
        const roleNode = yield* declaredNode(role.key.logicalId);
        const dependencies = yield* graph.dependencyEdgesOf(
          declaration,
          role.key,
        );

        const request = yield* resolver
          .resolveNode(roleNode, [currentTable], dependencies)
          .pipe(
            Effect.flatMap((node) =>
              model.decodeProps(node, AWSRoleRequestSchema),
            ),
          );

        assert.deepEqual(request.Policies, [
          {
            PolicyName: "ReadItem",
            PolicyDocument: {
              Version: "2012-10-17",
              Statement: [
                { Effect: "Allow", Action: "dynamodb:GetItem", Resource: Arn },
              ],
            },
          },
        ]);
      }),
  );

  it.effect(
    "A Storage Lens read can add its ARN but cannot change its configuration ID",
    () =>
      Effect.gen(function* () {
        const model = yield* ResourceModel;
        const Id = "inventory";
        const saved = yield* model.nodeFromResource({
          key: { logicalId: "Inventory" },
          propsSchema: AWSStorageLensPropsSchema,
          requestSchema: AWSStorageLensRequestSchema,
          outputsSchema: AWSStorageLensOutputsSchema,
          props: {
            StorageLensConfiguration: {
              Id,
              AccountLevel: { BucketLevel: {} },
              IsEnabled: true,
            },
          },
          outputs: { StorageLensConfiguration: { Id } },
        });

        const StorageLensArn =
          "arn:aws:s3:us-east-1:000000000000:storage-lens/inventory";
        const observed = yield* model.withObservedOutputs(saved, {
          StorageLensConfiguration: { Id, StorageLensArn },
        });
        const mismatch = yield* model
          .withObservedOutputs(observed, {
            StorageLensConfiguration: { Id: "another" },
          })
          .pipe(Effect.flip);

        assert.deepStrictEqual(observed.outputs, {
          StorageLensConfiguration: { Id, StorageLensArn },
        });
        assert.strictEqual(mismatch._tag, "ResourceIdentityMismatch");
      }),
  );

  it.effect("A missing queue ARN prevents output resolution", () =>
    Effect.gen(function* () {
      const model = yield* ResourceModel;
      const resolver = yield* ResourceOutputResolver;
      const queue = yield* model.nodeFromResource({
        ...queueInput,
        outputs: {},
      });

      const reference = new ResourceOutput(queue.key, "Arn", Schema.String);

      const missingSource = yield* resolver
        .resolveOutput(reference, [], Schema.String)
        .pipe(Effect.flip);
      const missingField = yield* resolver
        .resolveOutput(reference, [queue], Schema.String)
        .pipe(Effect.flip);

      assert.strictEqual(missingSource._tag, "ResourceOutputResolutionMissing");
      assert.strictEqual(missingField._tag, "ResourceOutputResolutionMissing");
    }),
  );

  it.effect("A reference to a missing bucket tag is rejected", () =>
    Effect.gen(function* () {
      const model = yield* ResourceModel;
      const resolver = yield* ResourceOutputResolver;
      const queue = yield* model.nodeFromResource(queueInput);
      const bucket = yield* model.nodeFromResource({
        key: { logicalId: "Bucket" },
        propsSchema: BucketPropsSchema,
        outputsSchema: BucketOutputsSchema,
        props: { Tags: [] },
        outputs: {},
      });

      const failure = yield* resolver
        .resolveNode(
          bucket,
          [queue],
          [
            {
              source: queue.key,
              target: bucket.key,
              edge: {
                kind: "property",
                property: ["Tags", "0", "Value"],
                sourceProperty: "Arn",
              },
            },
          ],
        )
        .pipe(Effect.flip);

      assert.strictEqual(failure._tag, "ResourceOutputPropertyPathInvalid");
    }),
  );
});
