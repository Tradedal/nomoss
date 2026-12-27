import { assert, it } from "@effect/vitest";
import { makeEventBridgeClient } from "@nomoss/aws-sdk/eventbridge";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Schema } from "effect";
import { AWSEventBus } from "../../../../providers/aws/generated/resources/events/eventbus.js";
import { AWSEventBusPolicy } from "../../../../providers/aws/generated/resources/events/eventbuspolicy.js";
import { policyDocument } from "../../../../providers/aws/management/iam/policyDocument.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const orders = (Name: string) =>
  AWSEventBus({ logicalId: "Orders", props: { Name } });

const denySource = <BusArn>(Sid: string, Resource: BusArn, source: string) => ({
  Sid,
  Resource,
  Effect: "Deny",
  Principal: "*",
  Action: "events:PutEvents",
  Condition: { StringEquals: { "events:source": source } },
});

const restriction = Effect.fnUntraced(function* (Name: string, source: string) {
  const bus = yield* orders(Name);

  const policy = yield* AWSEventBusPolicy({
    logicalId: "Invoices",
    props: {
      EventBusName: bus,
      StatementId: "Invoices",
      Statement: denySource("Invoices", bus.output("Arn"), source),
    },
  });

  return () => ({
    EventBusName: policy.EventBusName,
    StatementId: policy.StatementId,
  });
});

it.live(
  "Editing and withdrawing one bus restriction preserves the others and refuses to replace an external edit",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("event-policy");
      const events = yield* makeEventBridgeClient;
      const state = yield* ResourceStateStore;

      const busOnly = yield* stacks.Stack(
        name,
        orders(name).pipe(Effect.map((bus) => () => bus.Arn)),
      );
      const { outputs: Resource } = yield* stacks.apply(busOnly);

      const independent = denySource("Audit", Resource, "orders.audit");
      const invoices = (source: string) =>
        denySource("Invoices", Resource, source);

      const external = (Statement: readonly Schema.JsonObject[]) =>
        Schema.encodeEffect(policyDocument)({
          Version: "2012-10-17",
          Statement,
        }).pipe(
          Effect.flatMap((Policy) =>
            events.putPermission({ EventBusName: name, Policy }),
          ),
        );

      const read = Effect.fnUntraced(function* () {
        const { Policy } = yield* events.describeEventBus({ Name: name });

        const document =
          yield* Schema.decodeUnknownEffect(policyDocument)(Policy);

        const statements = yield* Schema.decodeUnknownEffect(
          Schema.ArrayEnsure(Schema.JsonObject),
        )(document.Statement);

        return Array.from(statements);
      });

      const apply = (source: string) =>
        stacks
          .Stack(name, restriction(name, source))
          .pipe(Effect.flatMap(stacks.apply));

      yield* external([independent]);

      const { outputs: original } = yield* apply("invoices.draft");

      assert.deepStrictEqual(original, {
        EventBusName: name,
        StatementId: "Invoices",
      });
      assert.sameDeepMembers(yield* read(), [
        independent,
        invoices("invoices.draft"),
      ]);

      const { outputs: revised } = yield* apply("invoices.voided");

      assert.deepStrictEqual(revised, original);
      assert.sameDeepMembers(yield* read(), [
        independent,
        invoices("invoices.voided"),
      ]);

      const edited = [independent, invoices("invoices.rejected")];

      const verifyConflict = Effect.fnUntraced(function* () {
        yield* external(edited);

        const update = yield* apply("invoices.draft").pipe(Effect.flip);

        assert.nestedPropertyVal(
          update,
          "cause.cause._tag",
          "EventBusPermissionConflict",
        );
        assert.sameDeepMembers(yield* read(), edited);

        const removal = yield* stacks.apply(busOnly).pipe(Effect.flip);

        assert.nestedPropertyVal(
          removal,
          "cause._tag",
          "EventBusPermissionConflict",
        );
        assert.sameDeepMembers(yield* read(), edited);

        const saved = yield* state.loadResources(name);

        assert.deepInclude(
          saved.find((node) => node.key.logicalId === "Invoices")?.outputs,
          original,
        );
      });

      yield* verifyConflict().pipe(
        Effect.ensuring(
          external([independent, invoices("invoices.voided")]).pipe(
            Effect.orDie,
          ),
        ),
      );

      yield* stacks.apply(busOnly);

      assert.sameDeepMembers(yield* read(), [independent]);

      yield* events.removePermission({
        EventBusName: name,
        StatementId: independent.Sid,
      });

      yield* stacks.destroy(busOnly);

      const removed = yield* events
        .describeEventBus({ Name: name })
        .pipe(Effect.flip);

      assert.isTrue(
        AwsServiceError.hasCode("ResourceNotFoundException")(removed),
      );
      assert.isEmpty(yield* state.loadResources(name));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  180_000,
);
