import { makeKMSClient } from "@nomoss/aws-sdk/kms";
import { makeSecretsManagerClient } from "@nomoss/aws-sdk/secrets-manager";
import {
  CreateSecretRequest,
  DescribeSecretResponse,
  GetRandomPasswordRequest,
  SecretStringType,
  Tag,
  UpdateSecretRequest,
} from "@nomoss/aws-sdk/secrets-manager/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import {
  type AWSSecretRequest,
  AWSSecretRequestSchema,
} from "../../generated/resources/secretsmanager/secret.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { AwsResourceTags } from "../resourceTags.js";

const identity = Schema.Struct({
  Id: AwsArn,
  VersionId: Schema.optionalKey(Schema.String),
});

const decodeIdentity = Schema.decodeUnknownEffect(identity);

const encodeTokenSeed = Schema.encodeEffect(
  Schema.fromJsonString(
    Schema.Tuple([Schema.String, Schema.NullOr(Schema.String)]),
  ),
);

const tag = Tag.pipe(
  Schema.fieldsAssign({ Key: Schema.requiredKey(Tag.fields.Key) }),
);

const tagList = Schema.Array(tag);
const decodeTags = Schema.decodeUnknownEffect(tagList);

const observation = identity.pipe(
  Schema.fieldsAssign({
    secret: Schema.optionalKey(DescribeSecretResponse),
    tags: Schema.optionalKey(tagList),
    managedReplicaRegions: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
);

const creationTag = "nomoss:creation-id";
const json = Schema.fromJsonString(Schema.JsonObject);
const missing = AwsServiceError.hasCode("ResourceNotFoundException");

const versionId = (secret: DescribeSecretResponse) =>
  Object.entries(secret.VersionIdsToStages ?? {}).find(([, stages]) =>
    stages.includes("AWSCURRENT"),
  )?.[0];

const replicaRegions = (secret: DescribeSecretResponse) =>
  secret.ReplicationStatus ?? [];

const compareCredential = Schema.toEquivalence(
  AWSSecretRequestSchema.mapFields(
    Struct.pick(["SecretString", "GenerateSecretString"]),
  ),
);

class SecretConfigurationRejected extends Data.TaggedError(
  "SecretConfigurationRejected",
)<{
  readonly message: string;
}> {}

const reject = (message: string) =>
  new SecretConfigurationRejected({ message });

const present = <A>(values: Readonly<Record<string, A | undefined>>) =>
  Record.filter(values, Predicate.isNotUndefined);

/**
 * Secret values are submitted to Secrets Manager only during creation or a
 * credential change. The stack confirms the version identifier through
 * DescribeSecret and schedules deletion with the AWS recovery window.
 *
 * @see ../../../../refs/aws-api-models/models/secrets-manager/service/2017-10-17/secrets-manager-2017-10-17.json (CreateSecret, UpdateSecret, DescribeSecret, and DeleteSecret)
 */
export class SecretsManagerSecretPolicy extends Context.Service<SecretsManagerSecretPolicy>()(
  "@nomoss/aws-provider/management/secretsmanager/secret/SecretsManagerSecretPolicy",
  {
    make: Effect.gen(function* () {
      const secrets = yield* makeSecretsManagerClient;
      const kms = yield* makeKMSClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;
      const nameFor = yield* makeAwsResourceName;
      const digest = yield* Digest.Digest;

      const tags = (yield* AwsResourceTags).forResource({
        declared: tagList,
        observed: tagList,
        key: ({ Key }) => Key,
      });

      const propsOf = (node: ResourceNode) =>
        model.decodeProps(node, AWSSecretRequestSchema);

      const lookup = ({ Id }: typeof identity.Type, node: ResourceNode) =>
        secrets.describeSecret({ SecretId: Id }).pipe(
          Effect.flatMap((secret) =>
            Option.liftPredicate(
              secret,
              ({ DeletedDate }) => DeletedDate === undefined,
            ).pipe(
              Option.map((secret) =>
                decodeIdentity(
                  present({ Id: secret.ARN, VersionId: versionId(secret) }),
                ).pipe(
                  Effect.flatMap((key) =>
                    Effect.zipWith(
                      decodeTags(secret.Tags ?? []),
                      propsOf(node),
                      (tags, props): typeof observation.Type => ({
                        ...key,
                        secret,
                        tags,
                        managedReplicaRegions: (props.ReplicaRegions ?? []).map(
                          ({ Region }) => Region,
                        ),
                      }),
                    ),
                  ),
                ),
              ),
              Effect.transposeOption,
            ),
          ),
          Effect.catchIf(missing, () => Effect.succeedNone),
        );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["Id", "VersionId"]),

          ownership: {
            matches: (saved, seen) => saved.Id === seen.Id,
            onMismatch: ({ Id }) =>
              new ResourceIdentityMismatch({
                property: "Id",
                expected: Id,
                actual: null,
              }),
          },
        },
        "5 minutes",
      );

      const keyArn = (KeyId: string) =>
        kms
          .describeKey({ KeyId })
          .pipe(
            Effect.flatMap(({ KeyMetadata }) =>
              Schema.decodeUnknownEffect(AwsArn)(KeyMetadata?.Arn),
            ),
          );

      const generate = Effect.fn("SecretsManagerSecretPolicy.generate")(
        function* (
          settings: NonNullable<AWSSecretRequest["GenerateSecretString"]>,
        ) {
          const { GenerateStringKey, SecretStringTemplate, ...options } =
            settings;

          const pairing =
            (GenerateStringKey === undefined) ===
            (SecretStringTemplate === undefined);

          yield* Effect.fail(
            reject(
              "GenerateStringKey and SecretStringTemplate must be supplied together.",
            ),
          ).pipe(Effect.when(Effect.succeed(!pairing)));

          const template = yield* Option.fromUndefinedOr(
            SecretStringTemplate,
          ).pipe(
            Option.map((value) =>
              Schema.decodeEffect(json)(value).pipe(
                Effect.mapError(() =>
                  reject("SecretStringTemplate must contain a JSON object."),
                ),
              ),
            ),
            Effect.transposeOption,
          );

          const request = yield* Schema.decodeEffect(GetRandomPasswordRequest)(
            options,
          );

          const { RandomPassword } = yield* secrets.getRandomPassword(request);

          const password = yield* Schema.decodeUnknownEffect(SecretStringType)(
            RandomPassword,
          ).pipe(
            Effect.mapError(() =>
              reject("Secrets Manager returned no generated password."),
            ),
          );

          const encodeTemplate = (document: Schema.JsonObject) =>
            Schema.decodeUnknownEffect(Schema.NonEmptyString)(
              GenerateStringKey,
            ).pipe(
              Effect.flatMap((key) =>
                Schema.encodeEffect(json)({ ...document, [key]: password }),
              ),
              Effect.mapError(() =>
                reject(
                  "Secrets Manager could not encode the generated secret document.",
                ),
              ),
            );

          return yield* Option.match(template, {
            onNone: () => Effect.succeed(password),
            onSome: encodeTemplate,
          });
        },
      );

      const credential = Effect.fnUntraced(function* (props: AWSSecretRequest) {
        const value = yield* Option.match(
          Option.fromUndefinedOr(props.GenerateSecretString),
          {
            onNone: () => Effect.succeed(props.SecretString),
            onSome: generate,
          },
        );

        return yield* Schema.decodeEffect(Schema.UndefinedOr(SecretStringType))(
          value,
        ).pipe(
          Effect.mapError(() =>
            reject(
              "The secret value exceeds the Secrets Manager input contract.",
            ),
          ),
        );
      });

      const prepare = Effect.fn("SecretsManagerSecretPolicy.prepare")(
        function* (node: ResourceNode, update: Option.Option<ResourceUpdate>) {
          const props = yield* propsOf(node);

          const Name = yield* resolveAwsResourceName(nameFor, node, props.Name);
          const creationId = yield* nameFor(node);

          const previous = yield* Option.map(update, ({ current }) =>
            propsOf(current),
          ).pipe(Effect.transposeOption);

          const saved = yield* Option.map(update, ({ current }) =>
            model.decodeOutputs(current, identity),
          ).pipe(Effect.transposeOption);

          const hasCredential =
            props.SecretString !== undefined ||
            props.GenerateSecretString !== undefined;
          const ambiguous =
            props.SecretString !== undefined &&
            props.GenerateSecretString !== undefined;

          const removedCredential =
            !hasCredential &&
            Option.exists(
              previous,
              (old) =>
                old.SecretString !== undefined ||
                old.GenerateSecretString !== undefined,
            );

          const removedType =
            props.Type === undefined &&
            Option.exists(previous, (old) => old.Type !== undefined);

          const desiredRegions = props.ReplicaRegions ?? [];
          const priorRegions = Option.map(
            previous,
            ({ ReplicaRegions }) => ReplicaRegions ?? [],
          ).pipe(Option.getOrElse(() => []));

          const changedReplicaKey = desiredRegions.some((next) =>
            priorRegions.some(
              (before) =>
                before.Region === next.Region &&
                before.KmsKeyId !== next.KmsKeyId,
            ),
          );

          yield* Effect.fail(
            reject(
              "Choose one credential source, preserve a declared external secret type, and use a separate operation to change an existing replica's KMS key.",
            ),
          ).pipe(
            Effect.when(
              Effect.succeed(
                ambiguous ||
                  removedCredential ||
                  removedType ||
                  changedReplicaKey,
              ),
            ),
          );

          yield* Effect.fail(
            reject(
              "The nomoss:creation-id tag is reserved for resource ownership.",
            ),
          ).pipe(
            Effect.when(
              Effect.succeed(
                props.Tags?.some(({ Key }) => Key === creationTag) === true,
              ),
            ),
          );

          const oldVersion = Option.flatMap(saved, ({ VersionId }) =>
            Option.fromUndefinedOr(VersionId),
          );

          const tokenSeed = yield* encodeTokenSeed([
            creationId,
            Option.getOrNull(oldVersion),
          ]);

          const ClientRequestToken = yield* digest.digestHex(
            Digest.sha256,
            new TextEncoder().encode(tokenSeed),
          );

          const writeCredential =
            hasCredential &&
            !Option.exists(previous, (old) => compareCredential(props, old));

          const owned = yield* tags.prepare([
            ...(props.Tags ?? []),
            { Key: creationTag, Value: creationId },
          ]);

          const priorTags = yield* tags.prepare(
            Option.map(previous, ({ Tags }) => Tags ?? []).pipe(
              Option.getOrElse(() => []),
            ),
          );

          const defaults = {
            Description: "",
            KmsKeyId: "alias/aws/secretsmanager",
          };

          const resets = Record.filter(defaults, (_, key) =>
            Option.exists(previous, (prior) => Object.hasOwn(prior, key)),
          );

          const KmsKeyId = yield* Option.fromUndefinedOr(props.KmsKeyId).pipe(
            Option.map(keyArn),
            Effect.transposeOption,
          );

          const metadata = present({
            Description: props.Description,
            KmsKeyId: Option.getOrUndefined(KmsKeyId),
            Type: props.Type,
          });

          const request = yield* Schema.decodeUnknownEffect(
            CreateSecretRequest,
          )(
            present({
              ...resets,
              ...metadata,
              Name,
              ClientRequestToken,
              Tags: Record.values(owned),
            }),
          );

          const add = desiredRegions.filter(
            ({ Region }) =>
              !priorRegions.some((replica) => replica.Region === Region),
          );

          const remove = priorRegions
            .filter(
              ({ Region }) =>
                !desiredRegions.some((replica) => replica.Region === Region),
            )
            .map(({ Region }) => Region);

          return {
            props,
            request,
            changes: tags.reconcile(owned, priorTags),
            writeCredential,
            creationId,
            desiredRegions,
            add,
            remove,
            ClientRequestToken,
          };
        },
      );

      return lifecycle.direct({
        checkpoint: observation,
        prepare,

        create: ({ props, request, desiredRegions, creationId }) => {
          const recover = (secret: DescribeSecretResponse) =>
            decodeIdentity(
              present({ Id: secret.ARN, VersionId: versionId(secret) }),
            ).pipe(
              Effect.filterOrFail(
                () =>
                  secret.DeletedDate === undefined &&
                  secret.Tags?.some(
                    ({ Key, Value }) =>
                      Key === creationTag && Value === creationId,
                  ) === true,
                () => reject("A secret with that name already exists."),
              ),
            );

          const submit = () =>
            credential(props).pipe(
              Effect.flatMap((SecretString) =>
                Schema.decodeUnknownEffect(CreateSecretRequest)(
                  present({
                    ...request,
                    SecretString,
                    AddReplicaRegions: Option.getOrUndefined(
                      Option.liftPredicate(
                        desiredRegions,
                        (regions) => regions.length > 0,
                      ),
                    ),
                  }),
                ).pipe(
                  Effect.mapError(() =>
                    reject(
                      "The secret does not satisfy the CreateSecret input contract.",
                    ),
                  ),
                ),
              ),
              Effect.flatMap(secrets.createSecret),
              Effect.flatMap(({ ARN, VersionId }) =>
                decodeIdentity(present({ Id: ARN, VersionId })),
              ),
            );

          return secrets.describeSecret({ SecretId: request.Name }).pipe(
            Effect.asSome,
            Effect.catchIf(missing, () => Effect.succeedNone),
            Effect.flatMap((existing) =>
              Option.match(existing, {
                onSome: recover,
                onNone: submit,
              }),
            ),
          );
        },

        update: (
          {
            props,
            request,
            changes,
            writeCredential,
            ClientRequestToken,
            add,
            remove,
          },
          { Id, secret },
        ) => {
          const alreadyWritten =
            secret?.VersionIdsToStages?.[ClientRequestToken] !== undefined;

          const liveReplicas = secret?.ReplicationStatus ?? [];

          const addReplicas = add.filter(
            ({ Region }) =>
              !liveReplicas.some((replica) => replica.Region === Region),
          );

          const removeReplicas = remove.filter((region) =>
            liveReplicas.some((replica) => replica.Region === region),
          );

          return Effect.when(
            credential(props),
            Effect.succeed(writeCredential && !alreadyWritten),
          ).pipe(
            Effect.flatMap((value) =>
              Schema.decodeUnknownEffect(UpdateSecretRequest)(
                present({
                  Description: request.Description,
                  KmsKeyId: request.KmsKeyId,
                  Type: request.Type,
                  SecretId: Id,
                  ClientRequestToken,
                  SecretString: Option.getOrUndefined(
                    Option.flatten(Option.map(value, Option.fromUndefinedOr)),
                  ),
                }),
              ).pipe(
                Effect.mapError(() =>
                  reject(
                    "The secret does not satisfy the UpdateSecret input contract.",
                  ),
                ),
                Effect.flatMap(secrets.updateSecret),
              ),
            ),

            Effect.andThen(
              Effect.succeed(secret?.Tags ?? []).pipe(
                changes.planWrites.incremental,
                Stream.runForEach((write) =>
                  Match.value(write).pipe(
                    Match.tagsExhaustive({
                      UpsertTags: ({ tags: Tags }) =>
                        secrets.tagResource({ SecretId: Id, Tags }),

                      RemoveTags: ({ tags }) =>
                        secrets.untagResource({
                          SecretId: Id,
                          TagKeys: tags.flatMap(({ Key }) =>
                            Option.toArray(Option.fromUndefinedOr(Key)),
                          ),
                        }),
                    }),
                  ),
                ),
              ),
            ),

            Effect.andThen(
              secrets
                .replicateSecretToRegions({
                  SecretId: Id,
                  AddReplicaRegions: addReplicas,
                })
                .pipe(Effect.when(Effect.succeed(addReplicas.length > 0))),
            ),

            Effect.andThen(
              secrets
                .removeRegionsFromReplication({
                  SecretId: Id,
                  RemoveReplicaRegions: removeReplicas,
                })
                .pipe(Effect.when(Effect.succeed(removeReplicas.length > 0))),
            ),
          );
        },

        matches: (
          {
            request,
            desiredRegions,
            changes,
            writeCredential,
            ClientRequestToken,
            remove,
          },
          { secret, tags },
        ) =>
          secret !== undefined &&
          (request.Description === undefined ||
            request.Description === (secret.Description ?? "")) &&
          (request.KmsKeyId === undefined ||
            request.KmsKeyId ===
              (secret.KmsKeyId ?? "alias/aws/secretsmanager")) &&
          (request.Type === undefined || request.Type === secret.Type) &&
          (!writeCredential ||
            secret.VersionIdsToStages?.[ClientRequestToken]?.includes(
              "AWSCURRENT",
            ) === true) &&
          desiredRegions.every(({ Region }) =>
            replicaRegions(secret).some(
              (replica) =>
                Region === replica.Region && replica.Status === "InSync",
            ),
          ) &&
          remove.every(
            (Region) =>
              !replicaRegions(secret).some(
                (replica) => Region === replica.Region,
              ),
          ) &&
          changes.matches(tags ?? []),

        destroy: ({ Id }, { secret, managedReplicaRegions }) => {
          const live = secret?.ReplicationStatus ?? [];
          const regions = live.flatMap(({ Region }) =>
            Option.toArray(Option.fromUndefinedOr(Region)),
          );

          const containsExternal =
            live.length !== regions.length ||
            regions.some(
              (region) => managedReplicaRegions?.includes(region) !== true,
            );

          return Effect.fail(
            reject("Remove external replicas before deleting this secret."),
          ).pipe(
            Effect.when(Effect.succeed(containsExternal)),

            Effect.andThen(
              secrets
                .removeRegionsFromReplication({
                  SecretId: Id,
                  RemoveReplicaRegions: regions,
                })
                .pipe(
                  Effect.andThen(
                    secrets
                      .describeSecret({ SecretId: Id })
                      .pipe(
                        stabilization.waitFor(
                          (secret: DescribeSecretResponse) =>
                            replicaRegions(secret).length === 0,
                          "4 minutes",
                        ),
                      ),
                  ),
                  Effect.when(Effect.succeed(regions.length > 0)),
                ),
            ),

            Effect.andThen(secrets.deleteSecret({ SecretId: Id })),
            Effect.catchIf(missing, () => Effect.void),
          );
        },
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    SecretsManagerSecretPolicy,
    SecretsManagerSecretPolicy.make,
  );
}
