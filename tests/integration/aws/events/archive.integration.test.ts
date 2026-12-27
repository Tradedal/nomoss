import { assert, it } from "@effect/vitest";
import { makeEventBridgeClient } from "@nomoss/aws-sdk/eventbridge";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSArchive } from "../../../../providers/aws/generated/resources/events/archive.js";
import { AWSEventBus } from "../../../../providers/aws/generated/resources/events/eventbus.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const orderHistory = Effect.fnUntraced(function* (Name: string, days: number) {
  const bus = yield* AWSEventBus({
    logicalId: "Orders",
    props: { Name, Description: `Order history for ${days} days` },
  });

  const archive = yield* AWSArchive({
    logicalId: "History",
    props: {
      SourceArn: bus,
      EventPattern: { source: ["nomoss.orders"] },
      RetentionDays: days,
    },
  });

  return () => ({
    bus: bus.Arn,
    archive: archive.Arn,
    name: archive.ArchiveName,
  });
});

it.live(
  "Extending order history keeps the same enabled archive on the original EventBridge bus",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("orders");
      const events = yield* makeEventBridgeClient;

      const apply = (days: number) =>
        stacks
          .Stack(name, orderHistory(name, days))
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: original } = yield* apply(1);
      const ArchiveName = yield* Effect.fromNullishOr(original.name);

      const archive = events.describeArchive({ ArchiveName });
      const bus = events.describeEventBus({ Name: name });

      assert.deepInclude(yield* archive, {
        ArchiveArn: original.archive,
        EventSourceArn: original.bus,
        RetentionDays: 1,
        State: "ENABLED",
      });

      const { outputs: revised } = yield* apply(7);

      assert.deepStrictEqual(revised, original);

      assert.deepInclude(yield* bus, {
        Arn: original.bus,
        Description: "Order history for 7 days",
      });

      assert.deepInclude(yield* archive, {
        ArchiveArn: original.archive,
        EventSourceArn: original.bus,
        RetentionDays: 7,
        State: "ENABLED",
      });

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      const missing = AwsServiceError.hasCode("ResourceNotFoundException");

      assert.isTrue(missing(yield* archive.pipe(Effect.flip)));
      assert.isTrue(missing(yield* bus.pipe(Effect.flip)));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
