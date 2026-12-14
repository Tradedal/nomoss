import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Order,
  Schema,
  Struct,
} from "effect";
import {
  type ResourceCommand,
  ResourceCommandUnsupported,
} from "nomoss/core/resource/lifecycle";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSKeyGroupRequestSchema } from "../../generated/resources/cloudfront/keygroup.js";
import { AWSPublicKeyRequestSchema } from "../../generated/resources/cloudfront/publickey.js";

const identity = Schema.Struct({
  Id: CloudFront.GetKeyGroupRequest.fields.Id.check(Schema.isNonEmpty()).pipe(
    Schema.brand("CloudFrontKeyResourceId"),
  ),
});
const observation = identity.mapFields(
  Struct.assign({
    ETag: CloudFront.GetKeyGroupResult.fields.ETag,
    Config: Schema.optionalKey(
      Schema.Union([
        Schema.toType(CloudFront.KeyGroupConfig),
        Schema.toType(CloudFront.PublicKeyConfig),
      ]),
    ),
    LastModifiedTime: Schema.optionalKey(
      CloudFront.KeyGroup.fields.LastModifiedTime,
    ),
    CreatedTime: Schema.optionalKey(CloudFront.PublicKey.fields.CreatedTime),
  }),
);
const revision = Schema.decodeUnknownEffect(
  Schema.requiredKey(CloudFront.DeleteKeyGroupRequest.fields.IfMatch),
);
const decodeObservation = Schema.decodeUnknownEffect(observation);
const groupConfiguration = (config: CloudFront.KeyGroupConfig) =>
  Struct.assign(config, {
    Comment: config.Comment ?? "",
    Items: Arr.sort(config.Items, Order.String),
  });
const publicKeyConfiguration = (config: CloudFront.PublicKeyConfig) =>
  Struct.assign(config, { Comment: config.Comment ?? "" });

class ImmutablePublicKeyUpdate extends Data.TaggedError(
  "ImmutablePublicKeyUpdate",
)<{
  readonly message: string;
}> {}

/**
 * A cache behavior can keep its key group ID as the stack rotates keys.
 * CloudFront replaces the full member list on each group update and uses
 * the ETag to reject a write based on an older version of that list.
 * Apply the membership change before removing a retired key's declaration.
 * CloudFront rejects deletion while any key group still trusts that key.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (UpdateKeyGroup and DeletePublicKey)
 */
export class CloudFrontKeyGroups extends Context.Service<CloudFrontKeyGroups>()(
  "@nomoss/aws-provider/management/cloudfront/keyGroups/CloudFrontKeyGroups",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const groupResult = ({ KeyGroup, ETag }: CloudFront.GetKeyGroupResult) =>
        Effect.fromNullishOr(KeyGroup).pipe(
          Effect.flatMap(({ Id, LastModifiedTime, KeyGroupConfig }) =>
            decodeObservation({
              Id,
              LastModifiedTime,
              ETag,
              Config: groupConfiguration(KeyGroupConfig),
            }),
          ),
        );
      const keyResult = ({ PublicKey, ETag }: CloudFront.GetPublicKeyResult) =>
        Effect.fromNullishOr(PublicKey).pipe(
          Effect.flatMap(({ Id, CreatedTime, PublicKeyConfig }) =>
            decodeObservation({
              Id,
              CreatedTime,
              ETag,
              Config: publicKeyConfiguration(PublicKeyConfig),
            }),
          ),
        );

      const group = {
        absent: AwsServiceError.hasCode("NoSuchResource"),
        read: (key: typeof identity.Type) =>
          cloudFront.getKeyGroup(key).pipe(Effect.flatMap(groupResult)),
        remove: cloudFront.deleteKeyGroup,
        prepare: Effect.fnUntraced(function* (node: ResourceNode) {
          const props = yield* model.decodeProps(
            node,
            AWSKeyGroupRequestSchema,
          );
          const KeyGroupConfig = groupConfiguration(
            yield* Schema.decodeUnknownEffect(
              Schema.toType(CloudFront.KeyGroupConfig),
            )(props.KeyGroupConfig),
          );

          return {
            config: KeyGroupConfig,
            create: cloudFront
              .createKeyGroup({ KeyGroupConfig })
              .pipe(Effect.flatMap(groupResult)),
            update: (key: Required<CloudFront.DeleteKeyGroupRequest>) =>
              cloudFront.updateKeyGroup(Struct.assign(key, { KeyGroupConfig })),
          };
        }),
      };

      const key = {
        absent: AwsServiceError.hasCode("NoSuchPublicKey"),
        read: (key: typeof identity.Type) =>
          cloudFront.getPublicKey(key).pipe(Effect.flatMap(keyResult)),
        remove: cloudFront.deletePublicKey,
        prepare: Effect.fnUntraced(function* (
          node: ResourceNode,
          update: Option.Option<ResourceUpdate>,
        ) {
          const props = yield* model.decodeProps(
            node,
            AWSPublicKeyRequestSchema,
          );
          const PublicKeyConfig = publicKeyConfiguration(
            yield* Schema.decodeEffect(
              Schema.toType(CloudFront.PublicKeyConfig),
            )(props.PublicKeyConfig),
          );

          // UpdatePublicKey accepts changes to Comment. A new key can join
          // the group while viewers still rely on the previous key.
          // See refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (UpdatePublicKey and UpdateKeyGroup).
          yield* update.pipe(
            Option.map(({ current }) =>
              model.decodeProps(current, AWSPublicKeyRequestSchema).pipe(
                Effect.flatMap(({ PublicKeyConfig: previous }) =>
                  Effect.fail(
                    new ImmutablePublicKeyUpdate({
                      message:
                        "Declare a new CloudFront public key to change the key material, name, or caller reference. Update its key group before removing the old key.",
                    }),
                  ).pipe(
                    Effect.when(
                      Effect.succeed(
                        !Equal.equals(
                          Struct.omit(PublicKeyConfig, ["Comment"]),
                          Struct.omit(previous, ["Comment"]),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
            Effect.transposeOption,
          );

          return {
            config: PublicKeyConfig,
            create: cloudFront
              .createPublicKey({ PublicKeyConfig })
              .pipe(Effect.flatMap(keyResult)),
            update: (key: Required<CloudFront.DeletePublicKeyRequest>) =>
              cloudFront.updatePublicKey(
                Struct.assign(key, { PublicKeyConfig }),
              ),
          };
        }),
      };

      type Definition = typeof group | typeof key;
      type Desired = Effect.Success<ReturnType<Definition["prepare"]>>;
      const matches = (desired: Desired, observed: typeof observation.Type) =>
        Equal.equals(desired.config, observed.Config);

      const manage = (definition: Definition) => {
        const lifecycle = resources.forResource(
          {
            identity,
            lookup: (id) =>
              definition.read(id).pipe(
                Effect.asSome,
                Effect.catchIf(definition.absent, () => Effect.succeedNone),
              ),
            ownership: {
              matches: (saved, actual) => saved.Id === actual.Id,
              onMismatch: ({ Id }) =>
                new ResourceIdentityMismatch({
                  property: "Id",
                  expected: Id,
                  actual: null,
                }),
            },
            projectOutputs: Struct.pick([
              "Id",
              "CreatedTime",
              "LastModifiedTime",
            ]),
          },
          "2 minutes",
        );

        return lifecycle.direct<Desired>({
          checkpoint: observation,
          prepare: definition.prepare,
          create: (desired) => desired.create,
          update: (desired, observed) =>
            revision(observed.ETag).pipe(
              Effect.flatMap((IfMatch) =>
                desired.update({ Id: observed.Id, IfMatch }),
              ),
              Effect.when(Effect.succeed(!matches(desired, observed))),
            ),
          matches,
          destroy: ({ Id }, observed) =>
            revision(observed.ETag).pipe(
              Effect.flatMap((IfMatch) => definition.remove({ Id, IfMatch })),
              Effect.catchIf(definition.absent, () => Effect.void),
            ),
        });
      };
      const groups = manage(group);
      const keys = manage(key);

      return {
        execute: Effect.fn("CloudFrontKeyGroups.execute")(
          (command: ResourceCommand) => {
            const type = Match.value(command).pipe(
              Match.tag(
                "Apply",
                ({ decision }) => decision.node.schema.resource,
              ),
              Match.orElse(({ node }) => node.schema.resource),
            );

            return Match.value(type).pipe(
              Match.when("keygroup", () => groups.execute(command)),
              Match.when("publickey", () => keys.execute(command)),
              Match.orElse(() =>
                Effect.fail(new ResourceCommandUnsupported({ command })),
              ),
            );
          },
        ),
      };
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudFrontKeyGroups,
    CloudFrontKeyGroups.make,
  );
}
