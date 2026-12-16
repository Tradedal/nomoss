import { makeKMSClient, makeReplicateKey } from "@nomoss/aws-sdk/kms";
import {
  CreateKeyRequest,
  GetKeyRotationStatusResponse,
  KeyMetadata,
  ReplicateKeyRequest,
  Tag,
} from "@nomoss/aws-sdk/kms/schemas";
import {
  AwsArn,
  AwsArnFromString,
  AwsRegionName,
  AwsServiceError,
} from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import {
  type AWSKeyRequest,
  AWSKeyRequestSchema,
} from "../../generated/resources/kms/key.js";
import {
  type AWSReplicaKeyRequest,
  AWSReplicaKeyRequestSchema,
} from "../../generated/resources/kms/replicakey.js";
import { makeAwsRegionalClients } from "../regionalClient.js";
import { AwsResourceTags } from "../resourceTags.js";

const missing = AwsServiceError.hasCode("NotFoundException");
const identity = Schema.Struct({
  KeyId: KeyMetadata.fields.KeyId.pipe(Schema.brand("AwsKmsKeyId")),
  Arn: AwsArn,
});
const observedMetadata = KeyMetadata.mapFields((fields) => ({
  ...fields,
  Description: fields.Description.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed("")),
  ),
}));
const observation = identity.pipe(
  Schema.fieldsAssign({ metadata: Schema.optionalKey(observedMetadata) }),
);
const fromMetadata = (metadata: KeyMetadata | undefined) =>
  Schema.decodeUnknownEffect(observation)({ ...metadata, metadata });
const pendingDeletion = ({ metadata }: typeof observation.Type) =>
  metadata?.KeyState === "PendingDeletion" ||
  metadata?.KeyState === "PendingReplicaDeletion";

const policyDocument = Schema.fromJsonString(Schema.JsonObject);
const parsePolicy = Schema.decodeEffect(policyDocument);
const encodePolicy = Schema.encodeEffect(policyDocument);
const policyEquals = Schema.toEquivalence(policyDocument);
const readPolicy = (policy: AWSKeyRequest["KeyPolicy"]) =>
  Match.value(policy).pipe(
    Match.when(Match.string, parsePolicy),
    Match.orElse((document) => Effect.succeed(document)),
  );
const isPrimary = (
  props: AWSKeyRequest | AWSReplicaKeyRequest,
): props is AWSKeyRequest => !("PrimaryKeyArn" in props);
const primaryConfiguration = Schema.Struct({
  KeySpec: CreateKeyRequest.fields.KeySpec.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed("SYMMETRIC_DEFAULT")),
  ),
  KeyUsage: CreateKeyRequest.fields.KeyUsage.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed("ENCRYPT_DECRYPT")),
  ),
  Origin: CreateKeyRequest.fields.Origin.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed("AWS_KMS")),
  ),
  MultiRegion: CreateKeyRequest.fields.MultiRegion.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed(false)),
  ),
});
const primaryEquals = Schema.toEquivalence(primaryConfiguration);
const decodePrimary = Schema.decodeEffect(primaryConfiguration);
const rotationStatus = GetKeyRotationStatusResponse.mapFields((fields) => ({
  ...fields,
  KeyRotationEnabled: fields.KeyRotationEnabled.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed(false)),
  ),
  RotationPeriodInDays: fields.RotationPeriodInDays.schema.pipe(
    Schema.withDecodingDefaultKey(Effect.succeed(365)),
  ),
}));
const rotationSettings = rotationStatus.mapFields(
  Struct.pick(["KeyRotationEnabled", "RotationPeriodInDays"]),
);
const decodeRotationSettings = Schema.decodeEffect(rotationSettings);
const arrayOfTags = Schema.Array(Tag);
const tagList = Schema.withDecodingDefault<typeof arrayOfTags>(
  Effect.succeed([]),
)(arrayOfTags);

class InvalidKeyConfiguration extends Data.TaggedError(
  "InvalidKeyConfiguration",
)<{
  readonly message: string;
}> {}

const requireConfiguration = (condition: boolean, message: string) =>
  Effect.fail(new InvalidKeyConfiguration({ message })).pipe(
    Effect.when(Effect.succeed(!condition)),
  );

/**
 * AWS issues the replica's ARN in the target region, but ReplicateKey
 * addresses the primary key in its own region. The request uses the current
 * runtime's credentials and AWS client options when signing for that region.
 *
 * @see ../../../../refs/aws-api-models/models/kms/service/2014-11-01/kms-2014-11-01.json (ReplicateKey and ReplicateKeyRequest)
 * @see ../../sdk/client-core/awsClientLayer.ts (makeAwsClientLayer)
 */
const makeKeyManagement = Effect.fnUntraced(function* () {
  const kms = yield* makeKMSClient;
  const regions = yield* makeAwsRegionalClients;
  const environment = yield* AwsEnvironment;
  const model = yield* ResourceModel;
  const resources = yield* ResourceLifecycle;
  const tags = (yield* AwsResourceTags).forResource({
    declared: tagList,
    observed: tagList,
    key: ({ TagKey }) => TagKey,
  });

  const replicate = (region: AwsRegionName, request: ReplicateKeyRequest) =>
    regions.contextEffect(region).pipe(
      Effect.flatMap((context) =>
        makeReplicateKey().pipe(
          Effect.flatMap((replicateKey) => replicateKey(request)),
          Effect.provideContext(context),
        ),
      ),
      Effect.scoped,
    );

  const lifecycle = resources.forResource(
    {
      identity,
      lookup: (saved) =>
        kms.describeKey({ KeyId: saved.Arn }).pipe(
          Effect.flatMap(({ KeyMetadata }) => fromMetadata(KeyMetadata)),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        ),
      projectOutputs: ({ Arn, KeyId }) => ({ Arn, KeyId }),
      ownership: {
        matches: (saved, found) =>
          saved.Arn === found.Arn && saved.KeyId === found.KeyId,
        onMismatch: ({ Arn }) =>
          new ResourceIdentityMismatch({
            property: "Arn",
            expected: Arn,
            actual: null,
          }),
      },
    },
    "3 minutes",
  );

  const prepare = Effect.fnUntraced(function* (
    props: AWSKeyRequest | AWSReplicaKeyRequest,
    previous?: AWSKeyRequest | AWSReplicaKeyRequest,
  ) {
    const policy = yield* readPolicy(props.KeyPolicy);
    const policyUpdate = yield* Option.fromUndefinedOr(policy).pipe(
      Option.map((document) =>
        encodePolicy(document).pipe(
          Effect.map((Policy) => ({ document, Policy })),
        ),
      ),
      Effect.transposeOption,
    );
    const owned = yield* tags.prepare(props.Tags);
    const priorTags = yield* tags.prepare(previous?.Tags);

    const keyProps = Option.liftPredicate(props, isPrimary);
    const previousPrimary = Option.fromUndefinedOr(previous).pipe(
      Option.filter(isPrimary),
    );
    const primary = yield* keyProps.pipe(
      Option.map(decodePrimary),
      Effect.transposeOption,
    );
    const priorPrimary = yield* previousPrimary.pipe(
      Option.map(decodePrimary),
      Effect.transposeOption,
    );

    const period = Option.flatMap(keyProps, ({ RotationPeriodInDays }) =>
      Option.fromUndefinedOr(RotationPeriodInDays),
    );
    const declaredRotation = Option.flatMap(keyProps, ({ EnableKeyRotation }) =>
      Option.fromUndefinedOr(EnableKeyRotation),
    );
    const rotation = declaredRotation.pipe(
      Option.orElse(() => Option.map(period, () => true)),
    );
    const controlsRotation =
      Option.isSome(rotation) ||
      Option.exists(
        previousPrimary,
        ({ EnableKeyRotation, RotationPeriodInDays }) =>
          EnableKeyRotation !== undefined || RotationPeriodInDays !== undefined,
      );
    const supportsRotation = Option.exists(
      primary,
      ({ KeySpec, Origin }) =>
        KeySpec === "SYMMETRIC_DEFAULT" && Origin === "AWS_KMS",
    );
    const preservesIdentity = Option.match(priorPrimary, {
      onNone: () => true,
      onSome: (previous) =>
        Option.exists(primary, (next) => primaryEquals(previous, next)),
    });
    const bypass = Option.flatMap(
      keyProps,
      ({ BypassPolicyLockoutSafetyCheck }) =>
        Option.fromUndefinedOr(BypassPolicyLockoutSafetyCheck),
    );

    yield* requireConfiguration(
      previous?.KeyPolicy === undefined || policy !== undefined,
      "KMS requires a replacement policy document when changing a key policy.",
    );
    yield* requireConfiguration(
      preservesIdentity,
      "KMS KeySpec, KeyUsage, Origin, and MultiRegion are fixed after creation.",
    );
    yield* requireConfiguration(
      Option.isNone(period) || Option.contains(rotation, true),
      "KMS requires automatic rotation when a rotation period is declared.",
    );
    yield* requireConfiguration(
      !Option.contains(rotation, true) || supportsRotation,
      "KMS automatic rotation requires a symmetric AWS_KMS key.",
    );

    const rotationRequest = yield* decodeRotationSettings(
      Struct.assign(
        Option.match(rotation, {
          onNone: () => ({}),
          onSome: (KeyRotationEnabled) => ({ KeyRotationEnabled }),
        }),
        Option.match(period, {
          onNone: () => ({}),
          onSome: (RotationPeriodInDays) => ({ RotationPeriodInDays }),
        }),
      ),
    ).pipe(Effect.when(Effect.succeed(controlsRotation && supportsRotation)));
    const request = yield* Schema.decodeUnknownEffect(CreateKeyRequest)(
      Record.filter(
        {
          Policy: Option.map(policyUpdate, ({ Policy }) => Policy).pipe(
            Option.getOrUndefined,
          ),
          Description: props.Description,
          BypassPolicyLockoutSafetyCheck: Option.getOrUndefined(bypass),
          Tags: Option.liftPredicate(
            Record.values(owned),
            () => props.Tags !== undefined,
          ).pipe(Option.getOrUndefined),
        },
        (value) => value !== undefined,
      ),
    );

    return {
      request,
      primary,
      policyUpdate,
      rotationRequest,
      description:
        props.Description ??
        Option.liftPredicate(
          "",
          () => previous?.Description !== undefined,
        ).pipe(Option.getOrUndefined),
      enabled:
        props.Enabled ??
        Option.liftPredicate(
          true,
          () => previous === undefined || previous.Enabled !== undefined,
        ).pipe(Option.getOrUndefined),
      changes: tags.reconcile(owned, priorTags),
    };
  });

  /**
   * KMS reads description and enabled state through DescribeKey. Policy,
   * rotation, and tags each have separate read operations. Confirm only
   * settings managed by the current or preceding declaration.
   *
   * @see ../../../../refs/aws-api-models/models/kms/service/2014-11-01/kms-2014-11-01.json (DescribeKey, GetKeyPolicy, GetKeyRotationStatus, and ListResourceTags)
   * @see ../../../../refs/effect/packages/effect/src/Stream.ts (filterEffect and runForEach)
   */
  const configure = Effect.fnUntraced(function* (
    live: typeof observation.Type,
    desired: Effect.Success<ReturnType<typeof prepare>>,
  ) {
    const key = { KeyId: live.Arn };
    const metadata = yield* Effect.fromNullishOr(live.metadata);
    const {
      description,
      enabled,
      policyUpdate,
      request,
      rotationRequest,
      changes,
    } = desired;
    const listTags = () =>
      kms.listResourceTagsPages(key).pipe(
        Stream.mapEffect(({ Tags }) => Schema.decodeEffect(tagList)(Tags)),
        Stream.flatMap(Stream.fromIterable),
        Stream.runCollect,
      );
    const readDocument = () =>
      kms.getKeyPolicy(key).pipe(
        Effect.flatMap(({ Policy }) => Effect.fromNullishOr(Policy)),
        Effect.flatMap(parsePolicy),
      );
    const rotationMatches = () =>
      rotationRequest.pipe(
        Option.map((expected) =>
          kms.getKeyRotationStatus(key).pipe(
            Effect.flatMap(Schema.decodeEffect(rotationStatus)),
            Effect.map(
              ({ KeyRotationEnabled, RotationPeriodInDays }) =>
                KeyRotationEnabled === expected.KeyRotationEnabled &&
                (!expected.KeyRotationEnabled ||
                  RotationPeriodInDays === expected.RotationPeriodInDays),
            ),
          ),
        ),
        Effect.transposeOption,
        Effect.map(Option.getOrElse(() => true)),
      );

    yield* kms
      .enableKey(key)
      .pipe(
        Effect.when(
          Effect.succeed(enabled === true && metadata.Enabled === false),
        ),
      );
    yield* Option.fromUndefinedOr(description).pipe(
      Option.filter((value) => value !== metadata.Description),
      Option.map((Description) =>
        kms.updateKeyDescription({ ...key, Description }),
      ),
      Effect.transposeOption,
    );

    const rotationConfirmed = yield* rotationMatches();
    yield* rotationRequest.pipe(
      Option.filter(() => !rotationConfirmed),
      Option.map((settings) =>
        Match.value(settings).pipe(
          Match.when({ KeyRotationEnabled: true }, ({ RotationPeriodInDays }) =>
            kms.enableKeyRotation({ ...key, RotationPeriodInDays }),
          ),
          Match.orElse(() => kms.disableKeyRotation(key)),
        ),
      ),
      Effect.transposeOption,
    );

    yield* listTags().pipe(
      changes.planWrites.incremental,
      Stream.runForEach((write) =>
        Match.value(write).pipe(
          Match.tagsExhaustive({
            RemoveTags: ({ tags }) =>
              kms.untagResource({
                ...key,
                TagKeys: tags.map(({ TagKey }) => TagKey),
              }),
            UpsertTags: ({ tags }) => kms.tagResource({ ...key, Tags: tags }),
          }),
        ),
      ),
      Effect.when(Effect.succeed(changes.managed)),
    );

    yield* kms
      .disableKey(key)
      .pipe(
        Effect.when(
          Effect.succeed(enabled === false && metadata.Enabled === true),
        ),
      );
    yield* policyUpdate.pipe(
      Option.map(({ Policy, document }) =>
        readDocument().pipe(
          Effect.flatMap((current) =>
            kms
              .putKeyPolicy({
                ...key,
                Policy,
                ...Struct.pick(request, ["BypassPolicyLockoutSafetyCheck"]),
              })
              .pipe(
                Effect.when(Effect.succeed(!policyEquals(current, document))),
              ),
          ),
        ),
      ),
      Effect.transposeOption,
    );

    return Effect.fnUntraced(function* ({
      outputs,
    }: {
      readonly outputs: typeof observation.Type;
    }) {
      const seen = yield* Effect.fromNullishOr(outputs.metadata);
      const matchesPolicy = yield* policyUpdate.pipe(
        Option.map(({ document }) =>
          readDocument().pipe(
            Effect.map((current) => policyEquals(document, current)),
          ),
        ),
        Effect.transposeOption,
        Effect.map(Option.getOrElse(() => true)),
      );

      return (
        (description === undefined || description === seen.Description) &&
        (enabled === undefined || enabled === seen.Enabled) &&
        matchesPolicy &&
        (yield* rotationMatches()) &&
        (yield* changes.confirm(listTags()))
      );
    });
  });

  const forKey = <P extends AWSKeyRequest | AWSReplicaKeyRequest>(
    propsOf: (node: ResourceNode) => ReturnType<typeof model.decodeProps<P>>,
  ) => {
    const create = Effect.fn("KmsKey.create")(function* ({
      node,
    }: {
      readonly node: ResourceNode;
    }) {
      const props = yield* propsOf(node);
      const desired = yield* prepare(props);
      const submit = Match.value<AWSKeyRequest | AWSReplicaKeyRequest>(
        props,
      ).pipe(
        Match.when(
          (input): input is AWSReplicaKeyRequest => "PrimaryKeyArn" in input,
          (replica) => createReplica(replica, desired),
        ),
        Match.orElse(() => createPrimary(desired)),
      );
      const { observed, afterConfiguration } = yield* lifecycle.create(
        node,
        submit,
        {
          checkpoint: observation,
          matches: (_, { metadata }) =>
            metadata?.KeyState === "Enabled" ||
            metadata?.KeyState === "Disabled",
        },
      );
      const configured = yield* configure(observed.outputs, desired);

      return yield* afterConfiguration.pipe(
        Stream.filterEffect(configured),
        lifecycle.confirmCreated,
      );
    });

    const update = Effect.fn("KmsKey.update")(function* ({
      node,
      current,
    }: ResourceUpdate) {
      const desired = yield* Effect.gen(function* () {
        const props = yield* propsOf(node);
        const previous = yield* propsOf(current);

        return yield* prepare(props, previous);
      }).pipe(
        Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
      );
      const live = yield* lifecycle.readForUpdate(current);
      const configured = yield* configure(live, desired);
      const changes = yield* lifecycle.observeUpdate(node, current.outputs);

      return yield* changes.pipe(
        Stream.filterEffect(configured),
        lifecycle.confirmUpdate,
      );
    });

    const destroy = lifecycle.remove(
      ({ identity, node }) =>
        propsOf(node).pipe(
          Effect.flatMap(({ PendingWindowInDays }) => {
            const KeyId = identity.Arn;
            const request = Option.match(
              Option.fromUndefinedOr(PendingWindowInDays),
              {
                onSome: (PendingWindowInDays) => ({
                  KeyId,
                  PendingWindowInDays,
                }),
                onNone: () => ({ KeyId }),
              },
            );

            return kms.scheduleKeyDeletion(request);
          }),
          Effect.catchIf(missing, () => Effect.void),
          Effect.asVoid,
        ),
      pendingDeletion,
    );

    const execute = Effect.fn("ResourceLifecycle.execute")(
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
  };

  const createPrimary = ({
    request,
    primary,
  }: Effect.Success<ReturnType<typeof prepare>>) =>
    Effect.fromOption(primary).pipe(
      Effect.flatMap((configuration) =>
        kms.createKey({ ...request, ...configuration }),
      ),
      Effect.flatMap(({ KeyMetadata }) => fromMetadata(KeyMetadata)),
    );

  const createReplica = Effect.fnUntraced(function* (
    { PrimaryKeyArn }: AWSReplicaKeyRequest,
    { request }: Effect.Success<ReturnType<typeof prepare>>,
  ) {
    const primary =
      yield* Schema.decodeUnknownEffect(AwsArnFromString)(PrimaryKeyArn);
    const source = yield* Schema.decodeEffect(AwsRegionName)(primary.region);
    const { region, account, partition } = yield* environment.resolve();

    yield* requireConfiguration(
      primary.service === "kms" &&
        primary.account === account &&
        primary.partition === partition &&
        source !== region,
      "A KMS replica needs a primary KMS key in another region of the same account and partition.",
    );
    const input = yield* Schema.decodeEffect(ReplicateKeyRequest)({
      ...request,
      KeyId: PrimaryKeyArn,
      ReplicaRegion: region,
    });
    const { ReplicaKeyMetadata } = yield* replicate(source, input);

    return yield* fromMetadata(ReplicaKeyMetadata);
  });

  return {
    primary: forKey((node) => model.decodeProps(node, AWSKeyRequestSchema)),
    replica: forKey((node) =>
      model.decodeProps(node, AWSReplicaKeyRequestSchema),
    ),
  };
});

/**
 * The policy keeps the key's ARN when its writable settings change. Teardown
 * confirms PendingDeletion or PendingReplicaDeletion before releasing the
 * saved key, since AWS retains a scheduled key for at least seven days.
 *
 * @see ../../../../refs/aws-api-models/models/kms/service/2014-11-01/kms-2014-11-01.json (ScheduleKeyDeletion)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (remove)
 */
export class KmsKeyPolicy extends Context.Service<KmsKeyPolicy>()(
  "@nomoss/aws-provider/management/kms/keys/KmsKeyPolicy",
  { make: makeKeyManagement().pipe(Effect.map(({ primary }) => primary)) },
) {
  static readonly layer = Layer.effect(KmsKeyPolicy, KmsKeyPolicy.make);
}

/**
 * A replica has the same key ID as its primary. The replica ARN identifies
 * which regional key the stack can update or schedule for deletion.
 *
 * @see ../../../../refs/aws-api-models/models/kms/service/2014-11-01/kms-2014-11-01.json (ReplicateKey, DescribeKey, and ScheduleKeyDeletion)
 */
export class KmsReplicaKeyPolicy extends Context.Service<KmsReplicaKeyPolicy>()(
  "@nomoss/aws-provider/management/kms/keys/KmsReplicaKeyPolicy",
  { make: makeKeyManagement().pipe(Effect.map(({ replica }) => replica)) },
) {
  static readonly layer = Layer.effect(
    KmsReplicaKeyPolicy,
    KmsReplicaKeyPolicy.make,
  );
}
