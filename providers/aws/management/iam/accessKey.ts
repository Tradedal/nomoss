import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import { AccessKey, UpdateAccessKeyRequest } from "@nomoss/aws-sdk/iam/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Effect,
  Layer,
  Option,
  Schema,
  Stream,
  Struct,
} from "effect";
import type { ResourceNode } from "nomoss/core/resource/model";
import { ResourceModel } from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSAccessKeyRequestSchema } from "../../generated/resources/iam/accesskey.js";

const identity = Schema.Struct({
  Id: AccessKey.fields.AccessKeyId.pipe(Schema.brand("IamAccessKeyId")),
});
const checkpoint = identity.pipe(
  Schema.fieldsAssign({ SecretAccessKey: AccessKey.fields.SecretAccessKey }),
);
const observation = checkpoint.pipe(
  Schema.fieldsAssign({ Status: Schema.optionalKey(AccessKey.fields.Status) }),
);

/**
 * The CreateAccessKey response describes a new active key. A declaration
 * that omits Status retains that setting, or restores it after a previous
 * declaration made the key inactive.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (CreateAccessKey and UpdateAccessKey)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (withDecodingDefaultKey)
 */
const configuration = AWSAccessKeyRequestSchema.mapFields(
  Struct.assign({
    UserName: AccessKey.fields.UserName,
    Status: UpdateAccessKeyRequest.fields.Status.pipe(
      Schema.withDecodingDefaultKey(Effect.succeed("Active")),
    ),
  }),
);

const outputs = (seen: typeof observation.Type) =>
  Struct.omit(seen, ["Status"]);
const missing = AwsServiceError.hasCode("NoSuchEntity");

/**
 * IAM returns the secret only when it creates the access key. The stack
 * checkpoints the secret with the key ID before it applies an inactive
 * status. Later reads use the saved secret and confirm the key through IAM.
 *
 * @see ../../../../refs/aws-api-models/models/iam/service/2010-05-08/iam-2010-05-08.json (CreateAccessKey, ListAccessKeys and UpdateAccessKey)
 */
export class AccessKeyPolicy extends Context.Service<AccessKeyPolicy>()(
  "@nomoss/aws-provider/management/iam/accessKey/AccessKeyPolicy",
  {
    make: Effect.gen(function* () {
      const iam = yield* makeIAMClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const prepare = (node: ResourceNode) =>
        model
          .decodeProps(node, AWSAccessKeyRequestSchema)
          .pipe(Effect.flatMap(Schema.decodeUnknownEffect(configuration)));
      const lookup = Effect.fn("AccessKey.lookup")(
        function* ({ Id }: typeof identity.Type, node: ResourceNode) {
          const { UserName } = yield* prepare(node);

          const { SecretAccessKey } = yield* model.decodeOutputs(
            node,
            checkpoint,
          );
          const { AccessKeyMetadata } = yield* iam.listAccessKeys({ UserName });

          return Arr.findFirst(
            AccessKeyMetadata,
            (key) => key.AccessKeyId === Id,
          ).pipe(
            Option.flatMap(({ Status }) =>
              Schema.decodeOption(observation)({
                Id,
                SecretAccessKey,
                Status,
              }),
            ),
          );
        },
        Effect.catchIf(missing, () => Effect.succeedNone),
      );

      const lifecycle = resources.forResource(
        { identity, lookup, projectOutputs: outputs },
        "2 minutes",
      );

      const create = Effect.fn("AccessKey.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const { UserName, Status } = yield* prepare(node);

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          iam.createAccessKey({ UserName }).pipe(
            Effect.flatMap(({ AccessKey }) =>
              Schema.decodeEffect(observation)({
                Id: AccessKey.AccessKeyId,
                SecretAccessKey: AccessKey.SecretAccessKey,
              }),
            ),
          ),
          { checkpoint },
        );

        yield* iam
          .updateAccessKey({
            UserName,
            AccessKeyId: observed.outputs.Id,
            Status,
          })
          .pipe(
            Effect.when(Effect.succeed(observed.outputs.Status !== Status)),
          );

        return yield* afterConfiguration.pipe(
          Stream.filter(({ outputs }) => outputs.Status === Status),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("AccessKey.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { UserName, Status } = yield* prepare(node).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const saved = yield* lifecycle.readForUpdate(current);

        yield* iam
          .updateAccessKey({
            UserName,
            AccessKeyId: saved.Id,
            Status,
          })
          .pipe(Effect.when(Effect.succeed(saved.Status !== Status)));

        const observations = yield* lifecycle.observeUpdate(
          node,
          outputs(saved),
        );

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => outputs.Status === Status),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity: { Id }, node }) =>
        prepare(node).pipe(
          Effect.flatMap(({ UserName }) =>
            iam.deleteAccessKey({ UserName, AccessKeyId: Id }),
          ),
          Effect.catchIf(missing, () => Effect.void),
          Effect.asVoid,
        ),
      );

      const execute = Effect.fn("AccessKey.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(AccessKeyPolicy, AccessKeyPolicy.make);
}
