import { makeKinesisClient } from "@nomoss/aws-sdk/kinesis";
import { PutResourcePolicyInput } from "@nomoss/aws-sdk/kinesis/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Layer,
  Option,
  Record,
  Schema,
  Struct,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSResourcePolicyRequestSchema } from "../../generated/resources/kinesis/resourcepolicy.js";
import { policyDocument, policyEqual } from "../iam/policyDocument.js";

const identity = Schema.Struct({ ResourceArn: AwsArn });
const observation = identity.pipe(
  Schema.fieldsAssign({
    document: Schema.optionalKey(Schema.JsonObject),
    declared: Schema.optionalKey(Schema.JsonObject),
  }),
);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const emptyStatements = Schema.is(Schema.Tuple([]));

class KinesisPolicyConflict extends Data.TaggedError("KinesisPolicyConflict")<
  typeof identity.Type
> {}

/**
 * Each stream or consumer has one policy. An existing document blocks creation.
 * Updating and deleting require the permissions last saved by this stack.
 *
 * @see ../../../../refs/aws-api-models/models/kinesis/service/2013-12-02/kinesis-2013-12-02.json (GetResourcePolicy, PutResourcePolicy, DeleteResourcePolicy)
 */
export class KinesisResourcePolicy extends Context.Service<KinesisResourcePolicy>()(
  "@nomoss/aws-provider/management/kinesis/resourcePolicy/KinesisResourcePolicy",
  {
    make: Effect.gen(function* () {
      const client = yield* makeKinesisClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const declared = (node: ResourceNode) =>
        model.decodeProps(node, AWSResourcePolicyRequestSchema);

      const lookup = (key: typeof identity.Type, node: ResourceNode) =>
        client.getResourcePolicy({ ResourceARN: key.ResourceArn }).pipe(
          Effect.flatMap(({ Policy }) =>
            Schema.decodeEffect(policyDocument)(Policy),
          ),
          Effect.zipWith(declared(node), (document, { ResourcePolicy }) => ({
            ...key,
            document,
            declared: ResourcePolicy,
          })),
          Effect.flatMap(Schema.decodeEffect(observation)),
          Effect.map(
            Option.liftPredicate(
              ({ document }: typeof observation.Type) =>
                document !== undefined &&
                !Record.isEmptyRecord(document) &&
                !emptyStatements(document.Statement),
            ),
          ),
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["ResourceArn"]),
        },
        "3 minutes",
      );

      const owns = ({ document, declared }: typeof observation.Type) =>
        document !== undefined &&
        declared !== undefined &&
        policyEqual(document, declared);

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* declared(node);
        const key = yield* Schema.decodeUnknownEffect(identity)(props);

        const Policy = yield* Schema.encodeEffect(policyDocument)(
          props.ResourcePolicy,
        );
        const request = yield* Schema.decodeEffect(PutResourcePolicyInput)({
          ResourceARN: key.ResourceArn,
          Policy,
        });

        return { node, key, request, document: props.ResourcePolicy };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: ({ key, node, request }) =>
          lookup(key, node).pipe(
            Effect.filterOrFail(
              Option.isNone,
              () => new KinesisPolicyConflict(key),
            ),
            Effect.andThen(client.putResourcePolicy(request)),
            Effect.map(() => key),
          ),
        update: ({ key, request, document }, seen) =>
          Effect.succeed(seen).pipe(
            Effect.filterOrFail(
              (actual) =>
                actual.ResourceArn === key.ResourceArn &&
                (owns(actual) || owns({ ...actual, declared: document })),
              () => new KinesisPolicyConflict(key),
            ),
            Effect.andThen(client.putResourcePolicy(request)),
          ),
        matches: ({ document }, seen) =>
          seen.document !== undefined && policyEqual(document, seen.document),
        destroy: ({ ResourceArn }, seen) =>
          Effect.succeed(seen).pipe(
            Effect.filterOrFail(
              owns,
              () => new KinesisPolicyConflict({ ResourceArn }),
            ),
            Effect.andThen(
              client.deleteResourcePolicy({ ResourceARN: ResourceArn }),
            ),
            Effect.catchIf(missing, () => Effect.void),
          ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    KinesisResourcePolicy,
    KinesisResourcePolicy.make,
  );
}
