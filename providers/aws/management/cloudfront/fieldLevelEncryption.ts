import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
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
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSFieldLevelEncryptionConfigRequestSchema } from "../../generated/resources/cloudfront/fieldlevelencryptionconfig.js";
import { AWSFieldLevelEncryptionProfileRequestSchema } from "../../generated/resources/cloudfront/fieldlevelencryptionprofile.js";
import { encryptionRequests } from "./encryptionRequests.js";

const identity = Schema.Struct({
  Id: CloudFront.GetFieldLevelEncryptionRequest.fields.Id.check(
    Schema.isNonEmpty(),
  ).pipe(Schema.brand("AwsCloudFrontEncryptionResourceId")),
});
const observation = identity.mapFields(
  Struct.assign({
    LastModifiedTime: Schema.optionalKey(
      CloudFront.FieldLevelEncryption.fields.LastModifiedTime,
    ),
    ETag: CloudFront.GetFieldLevelEncryptionResult.fields.ETag,
    Configuration: Schema.optionalKey(
      Schema.Union([
        Schema.toType(CloudFront.FieldLevelEncryptionProfileConfig),
        Schema.toType(CloudFront.FieldLevelEncryptionConfig),
      ]),
    ),
  }),
);
const revision = Schema.decodeUnknownEffect(
  Schema.requiredKey(
    CloudFront.DeleteFieldLevelEncryptionConfigRequest.fields.IfMatch,
  ),
);
const decode = Schema.decodeUnknownEffect(observation);
const normalize = <
  A extends
    | CloudFront.FieldLevelEncryptionConfig
    | CloudFront.FieldLevelEncryptionProfileConfig,
>(
  config: A,
) => Struct.assign(config, { Comment: config.Comment ?? "" });

/**
 * A cache behavior can retain its encryption configuration ID while the
 * stack changes the profiles that select and encrypt request fields. CloudFront
 * checks the revision of each profile or configuration before replacing it.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (UpdateFieldLevelEncryptionConfig and UpdateFieldLevelEncryptionProfile)
 */
export class CloudFrontFieldLevelEncryption extends Context.Service<CloudFrontFieldLevelEncryption>()(
  "@nomoss/aws-provider/management/cloudfront/fieldLevelEncryption/CloudFrontFieldLevelEncryption",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;

      const configurationResult = ({
        FieldLevelEncryption,
        ETag,
      }: CloudFront.GetFieldLevelEncryptionResult) =>
        Effect.fromNullishOr(FieldLevelEncryption).pipe(
          Effect.flatMap(
            ({ Id, LastModifiedTime, FieldLevelEncryptionConfig }) =>
              decode({
                Id,
                LastModifiedTime,
                ETag,
                Configuration: normalize(FieldLevelEncryptionConfig),
              }),
          ),
        );
      const profileResult = ({
        FieldLevelEncryptionProfile,
        ETag,
      }: CloudFront.GetFieldLevelEncryptionProfileResult) =>
        Effect.fromNullishOr(FieldLevelEncryptionProfile).pipe(
          Effect.flatMap(
            ({ Id, LastModifiedTime, FieldLevelEncryptionProfileConfig }) =>
              decode({
                Id,
                LastModifiedTime,
                ETag,
                Configuration: normalize(FieldLevelEncryptionProfileConfig),
              }),
          ),
        );
      const configuration = (node: ResourceNode) =>
        model
          .decodeProps(node, AWSFieldLevelEncryptionConfigRequestSchema)
          .pipe(
            Effect.flatMap(
              Schema.decodeUnknownEffect(encryptionRequests.config),
            ),
            Effect.map(({ FieldLevelEncryptionConfig }) =>
              normalize(FieldLevelEncryptionConfig),
            ),
          );
      const profile = (node: ResourceNode) =>
        model
          .decodeProps(node, AWSFieldLevelEncryptionProfileRequestSchema)
          .pipe(
            Effect.flatMap(
              Schema.decodeUnknownEffect(encryptionRequests.profile),
            ),
            Effect.map(({ FieldLevelEncryptionProfileConfig }) =>
              normalize(FieldLevelEncryptionProfileConfig),
            ),
          );
      const configDefinition = {
        absent: AwsServiceError.hasCode("NoSuchFieldLevelEncryptionConfig"),
        read: (key: typeof identity.Type) =>
          cloudFront
            .getFieldLevelEncryption(key)
            .pipe(Effect.flatMap(configurationResult)),
        destroy: cloudFront.deleteFieldLevelEncryptionConfig,
        prepare: (node: ResourceNode) =>
          configuration(node).pipe(
            Effect.map((config) => ({
              config,
              create: cloudFront
                .createFieldLevelEncryptionConfig({
                  FieldLevelEncryptionConfig: config,
                })
                .pipe(Effect.flatMap(configurationResult)),
              write: (Id: string, IfMatch: string) =>
                cloudFront.updateFieldLevelEncryptionConfig({
                  Id,
                  IfMatch,
                  FieldLevelEncryptionConfig: config,
                }),
            })),
          ),
      };
      const profileDefinition = {
        absent: AwsServiceError.hasCode("NoSuchFieldLevelEncryptionProfile"),
        read: (key: typeof identity.Type) =>
          cloudFront
            .getFieldLevelEncryptionProfile(key)
            .pipe(Effect.flatMap(profileResult)),
        destroy: cloudFront.deleteFieldLevelEncryptionProfile,
        prepare: (node: ResourceNode) =>
          profile(node).pipe(
            Effect.map((config) => ({
              config,
              create: cloudFront
                .createFieldLevelEncryptionProfile({
                  FieldLevelEncryptionProfileConfig: config,
                })
                .pipe(Effect.flatMap(profileResult)),
              write: (Id: string, IfMatch: string) =>
                cloudFront.updateFieldLevelEncryptionProfile({
                  Id,
                  IfMatch,
                  FieldLevelEncryptionProfileConfig: config,
                }),
            })),
          ),
      };
      type Definition = typeof configDefinition | typeof profileDefinition;
      type Desired = Effect.Success<ReturnType<Definition["prepare"]>>;
      const matches = (desired: Desired, actual: typeof observation.Type) =>
        Equal.equals(desired.config, actual.Configuration);

      const manage = (definition: Definition) => {
        const lifecycle = resources.forResource(
          {
            identity,
            lookup: (key: typeof identity.Type) =>
              definition.read(key).pipe(
                Effect.asSome,
                Effect.catchIf(definition.absent, () =>
                  Effect.succeed(Option.none<typeof observation.Type>()),
                ),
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
            projectOutputs: Struct.pick(["Id", "LastModifiedTime"]),
          },
          "2 minutes",
        );

        return lifecycle.direct<Desired>({
          checkpoint: observation,
          prepare: definition.prepare,
          create: (desired) => desired.create,
          update: (desired, actual) =>
            revision(actual.ETag).pipe(
              Effect.flatMap((IfMatch) => desired.write(actual.Id, IfMatch)),
              Effect.when(Effect.succeed(!matches(desired, actual))),
            ),
          matches,
          destroy: ({ Id }, actual) =>
            revision(actual.ETag).pipe(
              Effect.flatMap((IfMatch) => definition.destroy({ Id, IfMatch })),
              Effect.catchIf(definition.absent, () => Effect.void),
            ),
        });
      };
      const configurations = manage(configDefinition);
      const profiles = manage(profileDefinition);

      return {
        execute: Effect.fn("CloudFrontFieldLevelEncryption.execute")(
          (command: ResourceCommand) => {
            const type = Match.value(command).pipe(
              Match.tag(
                "Apply",
                ({ decision }) => decision.node.schema.resource,
              ),
              Match.orElse(({ node }) => node.schema.resource),
            );

            return Match.value(type).pipe(
              Match.when("fieldlevelencryptionconfig", () =>
                configurations.execute(command),
              ),
              Match.when("fieldlevelencryptionprofile", () =>
                profiles.execute(command),
              ),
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
    CloudFrontFieldLevelEncryption,
    CloudFrontFieldLevelEncryption.make,
  );
}
