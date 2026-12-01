import { AwsArn, awsPartitionDns } from "@nomoss/aws/model";
import { makeS3Client } from "@nomoss/aws/s3";
import {
  CreateBucketRequest,
  type HeadBucketOutput,
  type HeadBucketRequest,
} from "@nomoss/aws/s3/schemas";
import { makeS3ControlClient } from "@nomoss/aws/s3-control";
import {
  Boolean as Bool,
  Effect,
  Option,
  Schema,
  String as Str,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import {
  ResourceModel,
  type ResourceNode,
  resourceGeneration,
} from "../../../../src/core/resource/model.js";
import { ResourceCommandStackName } from "../../../../src/core/resource/resourceCommandPolicy.js";
import { ResourceLifecycle } from "../../../../src/core/resource/resourceLifecycle.js";
import { AwsEnvironment } from "../../awsEnvironment.js";
import {
  AWSBucketOutputsSchema,
  type AWSBucketRequest,
  AWSBucketRequestSchema,
  AWSBucketResourceSchema,
} from "../../generated/resources/s3/bucket.js";
import {
  bucketMissing,
  bucketOwnership,
  defined,
  InvalidBucketConfiguration,
  invalidBucketWhen,
  objectLockEnabled,
  prepareBucketConfiguration,
} from "./bucketConfiguration.js";

const bucketName = Schema.String.check(
  Schema.isPattern(/^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/),
).pipe(Schema.brand("AwsS3BucketName"));
const identity = Schema.Struct({ BucketName: bucketName, Arn: AwsArn });
const outputs = AWSBucketOutputsSchema.mapFields((fields) =>
  Struct.assign(fields, identity.fields),
);
const nameSeed = Schema.fromJsonString(
  Schema.Tuple([
    Schema.String,
    Schema.String,
    Schema.String,
    Schema.String,
    Schema.Finite,
  ]),
);

const legacyWebsiteRegions = [
  "us-east-1",
  "eu-west-1",
  "us-west-1",
  "ap-southeast-1",
  "ap-northeast-1",
  "us-gov-west-1",
  "us-west-2",
  "sa-east-1",
  "ap-southeast-2",
];

export const makeS3BucketManagement = Effect.gen(function* () {
  const model = yield* ResourceModel;
  const s3 = yield* makeS3Client;
  const control = yield* makeS3ControlClient;
  const environment = yield* AwsEnvironment;
  const digest = yield* Digest.Digest;

  yield* model.registerOutputsSchema(
    AWSBucketResourceSchema,
    AWSBucketOutputsSchema,
  );

  const resolve = yield* Effect.cached(environment.resolve());
  const target = (Bucket: string) =>
    resolve.pipe(
      Effect.map(({ account: ExpectedBucketOwner }) => ({
        Bucket,
        ExpectedBucketOwner,
      })),
    );

  const read = (request: HeadBucketRequest) =>
    s3.headBucket(request).pipe(
      Effect.map(Option.some<HeadBucketOutput>),
      Effect.catchIf(bucketMissing, () =>
        Effect.succeed(Option.none<HeadBucketOutput>()),
      ),
    );

  /**
   * S3 returns an explicit 404 for an absent bucket. A denied read still
   * fails the command, so teardown keeps the saved identity until it can
   * establish that the bucket is gone.
   *
   * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (HeadBucket)
   */
  const lookup = Effect.fnUntraced(function* (
    saved: typeof identity.Type,
    node: ResourceNode,
  ) {
    const env = yield* resolve;
    const request = yield* target(saved.BucketName);
    const props = yield* model.decodeProps(node, AWSBucketRequestSchema);
    const found = yield* read(request);

    return yield* found.pipe(
      Option.map(
        Effect.fnUntraced(function* ({ BucketArn, BucketRegion }) {
          yield* invalidBucketWhen(
            BucketRegion !== undefined && BucketRegion !== env.region,
            `Bucket ${saved.BucketName} is in ${BucketRegion}; the stack uses ${env.region}`,
          );

          const { dnsSuffix: suffix, supportsDualStack } =
            yield* awsPartitionDns(env.partition).pipe(Effect.fromOption);
          const { BucketName } = saved;
          const separator = Bool.match(
            legacyWebsiteRegions.includes(env.region),
            { onTrue: () => "-", onFalse: () => "." },
          );
          const websiteHost = `s3-website${separator}${env.region}.${suffix}`;

          const metadata = yield* Effect.all({
            MetadataConfiguration: s3
              .getBucketMetadataConfiguration(request)
              .pipe(
                Effect.map(({ GetBucketMetadataConfigurationResult }) =>
                  Option.fromUndefinedOr(
                    GetBucketMetadataConfigurationResult,
                  ).pipe(
                    Option.filter(
                      ({ MetadataConfigurationResult }) =>
                        MetadataConfigurationResult.JournalTableConfigurationResult !==
                        undefined,
                    ),
                    Option.map(({ MetadataConfigurationResult: result }) =>
                      defined({
                        Destination: result.DestinationResult,
                        JournalTableConfiguration:
                          result.JournalTableConfigurationResult,
                        InventoryTableConfiguration:
                          result.InventoryTableConfigurationResult,
                        AnnotationTableConfiguration:
                          result.AnnotationTableConfigurationResult,
                      }),
                    ),
                    Option.getOrUndefined,
                  ),
                ),
                Effect.catchIf(bucketMissing, () => Effect.undefined),
                Effect.when(
                  Effect.succeed(props.MetadataConfiguration !== undefined),
                ),
                Effect.map(Option.getOrUndefined),
              ),
          });

          return yield* Schema.decodeUnknownEffect(outputs)(
            defined(
              Struct.assign(metadata, {
                BucketName,
                Arn: BucketArn ?? saved.Arn,
                DomainName: `${BucketName}.s3.${suffix}`,
                RegionalDomainName: `${BucketName}.s3.${env.region}.${suffix}`,
                DualStackDomainName: Option.liftPredicate(
                  supportsDualStack,
                  (value) => value,
                ).pipe(
                  Option.map(
                    () => `${BucketName}.s3.dualstack.${env.region}.${suffix}`,
                  ),
                  Option.getOrUndefined,
                ),
                WebsiteURL:
                  props.WebsiteConfiguration &&
                  `http://${BucketName}.${websiteHost}`,
              }),
            ),
          );
        }),
      ),
      Effect.transposeOption,
    );
  });

  const lifecycle = yield* ResourceLifecycle.make(
    {
      identity,
      lookup,
      ownership: {
        matches: (saved, observed) =>
          saved.BucketName === observed.BucketName &&
          saved.Arn === observed.Arn,
        onMismatch: ({ BucketName }) =>
          new InvalidBucketConfiguration({
            message: `S3 returned a different ARN for bucket ${BucketName}`,
          }),
      },
    },
    "2 minutes",
  );

  const configure = Effect.fnUntraced(function* (
    desired: AWSBucketRequest,
    saved: typeof identity.Type,
    previous?: AWSBucketRequest,
  ) {
    const request = yield* target(saved.BucketName);
    const { apply } = yield* prepareBucketConfiguration(
      s3,
      control,
      request,
      saved.Arn,
      desired,
      previous,
    );

    const confirmConfiguration = yield* apply;

    return (observed: typeof outputs.Type) =>
      confirmConfiguration().pipe(
        Effect.map(
          (ready) =>
            ready &&
            (desired.MetadataConfiguration === undefined ||
              observed.MetadataConfiguration?.JournalTableConfiguration
                .TableArn !== undefined),
        ),
      );
  });

  /**
   * S3 can return success for a repeated CreateBucket call in us-east-1
   * and reset its existing ACL. Check the name before submitting the
   * request. The shared lifecycle records an accepted create before it
   * applies settings, which lets a retry resume from that identity.
   *
   * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (CreateBucket and BucketAlreadyOwnedByYou)
   * @see ../../../../src/core/resource/resourceLifecycle.ts (create checkpoint)
   */
  const submit = Effect.fnUntraced(function* (node: ResourceNode) {
    const props = yield* model.decodeProps(node, AWSBucketRequestSchema);
    const { account, partition, region } = yield* resolve;
    const namespaceSuffix = Bool.match(
      props.BucketNamespace === "account-regional",
      {
        onTrue: () => `-${account}-${region}-an`,
        onFalse: () => "",
      },
    );
    const name = yield* Option.match(Option.fromUndefinedOr(props.BucketName), {
      onNone: () =>
        Effect.gen(function* () {
          const stackName = yield* ResourceCommandStackName.pipe(
            Effect.flatMap(Effect.fromOption),
          );
          const seed = yield* Schema.encodeEffect(nameSeed)([
            account,
            region,
            stackName,
            node.key.logicalId,
            resourceGeneration(node),
          ]);
          const hash = yield* digest.digestHex(
            Digest.sha256,
            new TextEncoder().encode(seed),
          );
          const prefix = props.BucketNamePrefix ?? "nomoss-";
          const available = 63 - namespaceSuffix.length - prefix.length;

          yield* invalidBucketWhen(
            available < 8,
            "BucketNamePrefix must leave room for the generated bucket name",
          );

          return `${prefix}${Str.takeLeft(Math.min(24, available))(hash)}${namespaceSuffix}`;
        }),
      onSome: Effect.succeed,
    });
    const Bucket = yield* Schema.decodeEffect(bucketName)(name);

    yield* invalidBucketWhen(
      !Bucket.endsWith(namespaceSuffix),
      `Account regional bucket names must end with ${namespaceSuffix}`,
    );

    const request = yield* target(Bucket);
    const Arn = yield* Schema.decodeEffect(AwsArn)(
      `arn:${partition}:s3:::${Bucket}`,
    );
    const create = yield* Schema.decodeUnknownEffect(
      Schema.toType(CreateBucketRequest),
    )(
      defined({
        Bucket,
        BucketNamespace: props.BucketNamespace,
        CreateBucketConfiguration: Option.liftPredicate(
          region,
          (value) => value !== "us-east-1",
        ).pipe(
          Option.map((LocationConstraint) => ({ LocationConstraint })),
          Option.getOrUndefined,
        ),
        ObjectLockEnabledForBucket: Option.liftPredicate(
          objectLockEnabled(props),
          (value) => value,
        ).pipe(Option.getOrUndefined),
        ObjectOwnership: bucketOwnership(props),
      }),
    );

    yield* prepareBucketConfiguration(s3, control, request, Arn, props).pipe(
      Effect.asVoid,
    );

    yield* invalidBucketWhen(
      Option.isSome(yield* read(request)),
      `Bucket ${Bucket} already exists`,
    );

    const result = yield* s3.createBucket(create);

    return yield* Schema.decodeUnknownEffect(outputs)({
      BucketName: Bucket,
      Arn: result.BucketArn ?? Arn,
    });
  });

  return ResourceLifecycle.execute(
    ResourceLifecycle.commands({
      Create: lifecycle.create(submit, {
        checkpoint: outputs,
        configure: (node, saved) =>
          model
            .decodeProps(node, AWSBucketRequestSchema)
            .pipe(Effect.flatMap((desired) => configure(desired, saved))),
      }),
      Read: (command) => lifecycle.observe(command),
      Update: lifecycle.update(
        lifecycle.observedUpdate(
          (node, current) =>
            Effect.all({
              desired: model.decodeProps(node, AWSBucketRequestSchema),
              previous: model.decodeProps(current, AWSBucketRequestSchema),
            }),
          (saved, { desired, previous }) => configure(desired, saved, previous),
        ),
      ),
      Destroy: lifecycle.remove(
        (saved) =>
          target(saved.BucketName).pipe(
            Effect.flatMap(s3.deleteBucket),
            Effect.catchIf(bucketMissing, () => Effect.void),
          ),
        { cleanup: () => Effect.void },
      ),
    }),
  );
});
