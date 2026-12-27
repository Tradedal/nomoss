import { makeEventBridgeClient } from "@nomoss/aws-sdk/eventbridge";
import * as Api from "@nomoss/aws-sdk/eventbridge/schemas";
import {
  AwsAccountId,
  AwsArn,
  AwsArnFromString,
  AwsServiceError,
} from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  flow,
  Layer,
  Match,
  Option,
  Schema,
  Semaphore,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSEventBusPolicyRequestSchema } from "../../generated/resources/events/eventbuspolicy.js";
import { policyDocument, policyEqual } from "../iam/policyDocument.js";

const identity = Schema.Struct({
  EventBusName: Api.NonPartnerEventBusName,
  StatementId: Api.StatementId,
});

const busPolicy = Schema.Struct({
  Arn: AwsArn,
  partition: Schema.NonEmptyString,
  document: Schema.JsonObject,
  statements: Schema.Array(Schema.JsonObject),
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    bus: Schema.optionalKey(busPolicy),
    statement: Schema.optionalKey(Schema.JsonObject),
    owned: Schema.optionalKey(Schema.Boolean),
  }),
);

const grant = Api.PutPermissionRequest.pipe(
  Schema.fieldsAssign({
    Action: Api.Action,
    Principal: Schema.Union([AwsAccountId, Schema.Literal("*")]),
  }),
);

const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const statements = Schema.ArrayEnsure(Schema.JsonObject);

class EventBusPermissionConflict extends Data.TaggedError(
  "EventBusPermissionConflict",
)<typeof identity.Type> {
  override get message() {
    return `The stack does not own statement ${this.StatementId} on event bus ${this.EventBusName}.`;
  }
}

class InvalidEventBusPermission extends Data.TaggedError(
  "InvalidEventBusPermission",
)<{
  readonly message: string;
}> {}

const sameStatement = (left: Schema.JsonObject, right: Schema.JsonObject) =>
  policyEqual({ Statement: left }, { Statement: right });

/**
 * The Registry also accepts the older account grant properties. EventBridge
 * returns those grants as IAM statements. An account principal names the
 * account root in the bus partition.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-events-eventbuspolicy.json (writeOnlyProperties and propertyTransform)
 * @see ../../../../refs/aws-api-models/models/eventbridge/service/2015-10-07/eventbridge-2015-10-07.json (PutPermissionRequest and Condition)
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-events/test/event-bus.test.ts (can add one event bus policy)
 */
const accountStatement = (
  { Principal: account, Action, Condition }: typeof grant.Type,
  Sid: string,
  bus: typeof busPolicy.Type,
): Schema.JsonObject => {
  const Principal = Match.value(account).pipe(
    Match.when("*", () => "*"),
    Match.orElse((id) => ({
      AWS: `arn:${bus.partition}:iam::${id}:root`,
    })),
  );

  const statement = {
    Sid,
    Effect: "Allow",
    Principal,
    Action,
    Resource: bus.Arn,
  };

  return Option.match(Option.fromUndefinedOr(Condition), {
    onNone: () => statement,
    onSome: ({ Type, Key, Value }) => ({
      ...statement,
      Condition: { [Type]: { [Key]: Value } },
    }),
  });
};

/**
 * The stack owns one statement on one bus. PutPermission accepts a complete
 * policy for a custom statement, so a write retains the other statements and
 * the document's metadata. RemovePermission accepts the statement ID alone.
 *
 * @see ../../../../refs/aws-api-models/models/eventbridge/service/2015-10-07/eventbridge-2015-10-07.json (DescribeEventBus, PutPermission and RemovePermission)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (direct)
 */
export class EventBridgePermissionPolicy extends Context.Service<EventBridgePermissionPolicy>()(
  "@nomoss/aws-provider/management/events/eventBusPolicy/EventBridgePermissionPolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeEventBridgeClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(
          node,
          AWSEventBusPolicyRequestSchema,
        );
        const key = yield* Schema.decodeEffect(identity)({
          ...props,
          EventBusName: props.EventBusName ?? "default",
        });

        const { Statement, Principal, Action, Condition } = props;
        const usesGrant =
          Principal !== undefined ||
          Action !== undefined ||
          Condition !== undefined;

        yield* Effect.fail(
          new InvalidEventBusPermission({
            message:
              "Use Statement or the Action and Principal properties, without mixing them.",
          }),
        ).pipe(
          Effect.when(Effect.succeed(Statement !== undefined && usesGrant)),
        );

        yield* Effect.fail(
          new InvalidEventBusPermission({
            message: "Statement.Sid must match StatementId.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              Statement?.Sid !== undefined && Statement.Sid !== key.StatementId,
            ),
          ),
        );

        const legacy = yield* Schema.decodeUnknownEffect(grant)({
          ...props,
          ...key,
        }).pipe(Effect.when(Effect.succeed(Statement === undefined)));

        const expected = (bus: typeof busPolicy.Type) =>
          Option.match(legacy, {
            onNone: () => ({ ...Statement, Sid: key.StatementId }),
            onSome: (permission) =>
              accountStatement(permission, key.StatementId, bus),
          });

        return { key, expected, legacy };
      });

      const read = Effect.fnUntraced(function* (key: typeof identity.Type) {
        const bus = yield* client.describeEventBus({ Name: key.EventBusName });

        yield* Effect.fail(new EventBusPermissionConflict(key)).pipe(
          Effect.when(Effect.succeed(bus.Name !== key.EventBusName)),
        );

        const Arn = yield* Schema.decodeUnknownEffect(AwsArn)(bus.Arn);
        const { partition } = yield* Schema.decodeEffect(AwsArnFromString)(Arn);

        const document = yield* Option.match(
          Option.fromUndefinedOr(bus.Policy),
          {
            onNone: () =>
              Effect.succeed<Schema.JsonObject>({ Version: "2012-10-17" }),
            onSome: Schema.decodeEffect(policyDocument),
          },
        );
        const entries = yield* Schema.decodeUnknownEffect(statements)(
          document.Statement ?? [],
        );

        return { Arn, partition, document, statements: entries };
      });

      const lookup = Effect.fnUntraced(function* (
        key: typeof identity.Type,
        node: ResourceNode,
      ) {
        const bus = yield* read(key);
        const { expected } = yield* prepare(node);

        return yield* Arr.findFirst(
          bus.statements,
          ({ Sid }) => Sid === key.StatementId,
        ).pipe(
          Option.map((statement) =>
            Schema.decodeEffect(observation)({
              ...key,
              bus,
              statement,
              owned: sameStatement(expected(bus), statement),
            }),
          ),
          Effect.transposeOption,
        );
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (key, node) =>
            lookup(key, node).pipe(
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: ({ EventBusName, StatementId }) => ({
            EventBusName,
            StatementId,
          }),
        },
        "3 minutes",
      );

      const write = Effect.fnUntraced(function* (
        { key, expected, legacy }: Effect.Success<ReturnType<typeof prepare>>,
        bus: typeof busPolicy.Type,
      ) {
        const statement = expected(bus);
        const Statement = Arr.findFirstIndex(
          bus.statements,
          ({ Sid }) => Sid === key.StatementId,
        ).pipe(
          Option.flatMap((index) =>
            Arr.replace(bus.statements, index, statement),
          ),
          Option.getOrElse(() => Arr.append(bus.statements, statement)),
        );

        const replaceDocument = Effect.fnUntraced(function* () {
          const Policy = yield* Schema.encodeEffect(policyDocument)({
            ...bus.document,
            Statement,
          });

          return yield* Schema.decodeEffect(Api.PutPermissionRequest)({
            EventBusName: key.EventBusName,
            Policy,
          });
        });

        const request = yield* Option.match(legacy, {
          onSome: Effect.succeed,
          onNone: replaceDocument,
        });

        yield* client.putPermission(request);

        return key;
      });

      const { execute } = lifecycle.direct({
        checkpoint: identity,
        definitiveRejection: (error) =>
          error instanceof EventBusPermissionConflict,
        prepare,
        create: (desired) =>
          read(desired.key).pipe(
            Effect.filterOrFail(
              (bus) =>
                !bus.statements.some(
                  ({ Sid }) => Sid === desired.key.StatementId,
                ),
              () => new EventBusPermissionConflict(desired.key),
            ),
            Effect.flatMap((bus) => write(desired, bus)),
          ),
        matches: (_, seen) => seen.owned === true,
        update: Effect.fnUntraced(function* (desired, seen) {
          const bus = yield* Effect.fromNullishOr(seen.bus);
          const statement = yield* Effect.fromNullishOr(seen.statement);
          const applied = sameStatement(desired.expected(bus), statement);
          const sameKey =
            desired.key.EventBusName === seen.EventBusName &&
            desired.key.StatementId === seen.StatementId;

          yield* Effect.fail(
            new ResourceUpdateRejected({
              cause: new EventBusPermissionConflict(desired.key),
            }),
          ).pipe(
            Effect.when(Effect.succeed(!sameKey || (!seen.owned && !applied))),
          );

          yield* write(desired, bus).pipe(
            Effect.when(Effect.succeed(!applied)),
          );
        }),
        destroy: (key, { owned }) =>
          Effect.succeed(key).pipe(
            Effect.filterOrFail(
              () => owned === true,
              () => new EventBusPermissionConflict(key),
            ),
            Effect.flatMap(client.removePermission),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });

      // Concurrent stack edits must read the document confirmed by the previous
      // write. PutPermission has no revision condition for a document update.
      // See refs/effect/packages/effect/src/Semaphore.ts (withPermit).
      const writes = yield* Semaphore.make(1);

      return { execute: flow(execute, writes.withPermit) };
    }),
  },
) {
  static readonly layer = Layer.effect(
    EventBridgePermissionPolicy,
    EventBridgePermissionPolicy.make,
  );
}
