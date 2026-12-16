import { assert, it } from "@effect/vitest";
import { makePipesClient } from "@nomoss/aws-sdk/pipes";
import { makeSQSClient } from "@nomoss/aws-sdk/sqs";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Match, Schema } from "effect";
import { AWSRole } from "../../../../providers/aws/generated/resources/iam/role.js";
import { AWSPipe } from "../../../../providers/aws/generated/resources/pipes/pipe.js";
import { AWSQueue } from "../../../../providers/aws/generated/resources/sqs/queue.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const eventBody = Schema.fromJsonString(
  Schema.Struct({ category: Schema.String, id: Schema.String }),
);
const filterPattern = Schema.fromJsonString(
  Schema.Struct({
    body: Schema.Struct({ category: Schema.Array(Schema.String) }),
  }),
);

const queues = Effect.fnUntraced(function* () {
  const source = yield* AWSQueue({ logicalId: "Incoming", props: {} });
  const target = yield* AWSQueue({ logicalId: "Delivered", props: {} });

  return () => ({
    sourceArn: source.Arn,
    sourceUrl: source.QueueUrl,
    targetArn: target.Arn,
    targetUrl: target.QueueUrl,
  });
});

const deliveryRole = Effect.fnUntraced(function* (
  sourceArn: string,
  targetArn: string,
) {
  const role = yield* AWSRole({
    logicalId: "Delivery",
    props: {
      AssumeRolePolicyDocument: {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: { Service: "pipes.amazonaws.com" },
            Action: "sts:AssumeRole",
          },
        ],
      },
      Policies: [
        {
          PolicyName: "PipeDelivery",
          PolicyDocument: {
            Version: "2012-10-17",
            Statement: [
              {
                Effect: "Allow",
                Action: [
                  "sqs:ReceiveMessage",
                  "sqs:DeleteMessage",
                  "sqs:GetQueueAttributes",
                ],
                Resource: sourceArn,
              },
              {
                Effect: "Allow",
                Action: "sqs:SendMessage",
                Resource: targetArn,
              },
            ],
          },
        },
      ],
    },
  });

  return () => role.Arn;
});

const deliveryPipe = Effect.fnUntraced(function* (
  Name: string,
  Source: string,
  Target: string,
  RoleArn: string,
  category: string,
) {
  const Pattern = yield* Schema.encodeEffect(filterPattern)({
    body: { category: [category] },
  });
  const pipe = yield* AWSPipe({
    logicalId: "Delivery",
    props: {
      Name,
      Source,
      Target,
      RoleArn,
      SourceParameters: {
        FilterCriteria: {
          Filters: [{ Pattern }],
        },
        SqsQueueParameters: { BatchSize: 1 },
      },
      TargetParameters: { InputTemplate: "<$.body.id>" },
    },
  });

  return () => pipe.Arn;
});

/**
 * Changing the accepted event category must change what reaches the target
 * queue. Removing the pipe must leave both queues available to the application.
 *
 * @see ../../../../refs/aws-cdk/packages/@aws-cdk/aws-pipes-alpha/README.md (Input transformation)
 * @see ../../../../refs/aws-api-models/models/pipes/service/2015-10-07/pipes-2015-10-07.json (UpdatePipe and DeletePipe)
 */
it.live.runIf(process.env.NOMOSS_LONG_INTEGRATION === "1")(
  "Applying a new pipe filter switches SQS delivery from orders to invoices without replacing the pipe",
  () =>
    Effect.gen(function* () {
      const support = yield* openAwsIntegrationStack("pipe-queues");
      const role = yield* openAwsIntegrationStack("pipe-role");
      const connection = yield* openAwsIntegrationStack("pipe-filter");
      const pipes = yield* makePipesClient;
      const sqs = yield* makeSQSClient;

      const {
        outputs: { sourceArn, sourceUrl, targetArn, targetUrl },
      } = yield* support.stacks
        .Stack(support.name, queues())
        .pipe(Effect.flatMap(support.stacks.apply));
      const { outputs: roleArn } = yield* role.stacks
        .Stack(role.name, deliveryRole(sourceArn, targetArn))
        .pipe(Effect.flatMap(role.stacks.apply));

      const apply = (category: string) =>
        connection.stacks
          .Stack(
            connection.name,
            deliveryPipe(
              connection.name,
              sourceArn,
              targetArn,
              roleArn,
              category,
            ),
          )
          .pipe(Effect.flatMap(connection.stacks.apply));

      const send = (category: string, id: string) =>
        Schema.encodeEffect(eventBody)({ category, id }).pipe(
          Effect.flatMap((MessageBody) =>
            sqs.sendMessage({ QueueUrl: sourceUrl, MessageBody }),
          ),
        );
      const receive = Effect.fnUntraced(function* (WaitTimeSeconds: number) {
        const { Messages } = yield* sqs.receiveMessage({
          QueueUrl: targetUrl,
          WaitTimeSeconds,
          MaxNumberOfMessages: 1,
        });

        return yield* Match.value(Messages?.[0]).pipe(
          Match.when(undefined, () => Effect.undefined),
          Match.orElse((message) =>
            Effect.fromNullishOr(message.ReceiptHandle).pipe(
              Effect.flatMap((ReceiptHandle) =>
                sqs.deleteMessage({ QueueUrl: targetUrl, ReceiptHandle }),
              ),
              Effect.map(() => message.Body),
            ),
          ),
        );
      });

      const expectQuiet = (allowed: (id: string) => boolean) =>
        receive(5).pipe(
          Effect.map((id) => {
            assert.isTrue(id === undefined || allowed(id), id);

            return id;
          }),
          Effect.repeat({ until: (id) => id === undefined, times: 5 }),
          Effect.tap((id) =>
            Effect.sync(() => {
              assert.isUndefined(id);
            }),
          ),
        );

      const original = yield* apply("order");
      yield* send("invoice", "initial-invoice");
      yield* send("order", "initial-order");

      assert.strictEqual(yield* receive(20), "initial-order");
      yield* expectQuiet((id) => id === "initial-order");

      const changed = yield* apply("invoice");

      assert.strictEqual(changed.outputs, original.outputs);

      // The target can receive invoices while some consumers still forward
      // orders. Wait for a full SQS long poll without an order before checking
      // the next pair of messages.
      // See refs/effect/packages/effect/src/Effect.ts (repeat).
      const probe = Effect.fnUntraced(function* () {
        yield* send("order", "order-probe");
        yield* send("invoice", "invoice-probe");

        const first = yield* receive(20);
        const second = yield* receive(20);

        return first === "invoice-probe" && second === undefined;
      });
      const ready = yield* probe().pipe(
        Effect.repeat({ until: (accepted) => accepted, times: 3 }),
      );

      assert.isTrue(ready);

      yield* send("order", "updated-order");
      yield* send("invoice", "updated-invoice");

      assert.strictEqual(yield* receive(20), "updated-invoice");
      yield* expectQuiet((id) => id === "updated-invoice");

      const empty = yield* connection.stacks.Stack(
        connection.name,
        Effect.succeed(() => undefined),
      );
      yield* connection.stacks.destroy(empty);

      const removed = yield* pipes
        .describePipe({ Name: connection.name })
        .pipe(Effect.flip);
      const surviving = yield* Effect.forEach(
        [sourceUrl, targetUrl],
        (QueueUrl) =>
          sqs.getQueueAttributes({ QueueUrl, AttributeNames: ["QueueArn"] }),
      );

      assert.isTrue(AwsServiceError.hasCode("NotFoundException")(removed));
      assert.deepEqual(
        surviving.map(({ Attributes }) => Attributes?.QueueArn),
        [sourceArn, targetArn],
      );
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  { tags: ["long"], timeout: 300_000 },
);
