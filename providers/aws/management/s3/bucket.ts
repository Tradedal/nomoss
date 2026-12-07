import { AwsArn, awsPartitionDns } from "@nomoss/aws/model";
import { makeS3Client } from "@nomoss/aws/s3";
import {
  CreateBucketRequest,
  type HeadBucketOutput,
  type HeadBucketRequest,
} from "@nomoss/aws/s3/schemas";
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
} from "nomoss/core/resource/model";
import { ResourceCommandStackName } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import {
  AWSBucketOutputsSchema,
  AWSBucketRequestSchema,
  AWSBucketResourceSchema,
} from "../../generated/resources/s3/bucket.js";
import { S3BucketConfiguration } from "./bucketConfiguration.js";
import {
  bucketMissing,
  defined,
  InvalidBucketConfiguration,
  invalidBucketWhen,
} from "./bucketRequests.js";
import { objectLockEnabled } from "./bucketVersioning.js";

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

/**
 * The makeS3BucketManagement Effect gives the stack an S3 policy that uses
 * the saved bucket name and ARN for updates and removal. The requests name
 * the configured AWS account as the expected owner. An owner or identity
 * mismatch fails the command and leaves the saved bucket available for retry.
 *
 * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (HeadBucket.ExpectedBucketOwner)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (readForUpdate and remove)
 */
export const makeS3BucketManagement = Effect.gen(function* () {
  const model = yield* ResourceModel;
  const s3 = yield* makeS3Client;
  const bucketConfiguration = yield* S3BucketConfiguration;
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
  const lookup = Effect.fn("S3Bucket.lookup")(function* (
    saved: typeof identity.Type,
    node: ResourceNode,
  ) {
    const env = yield* resolve;
    const request = yield* target(saved.BucketName);

    const props = yield* model.decodeProps(node, AWSBucketRequestSchema);

    const found = yield* read(request);

    return yield* found.pipe(
      Option.map(
        Effect.fn("S3Bucket.readOutputs")(function* ({
          BucketArn,
          BucketRegion,
        }) {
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

  /**
   * The prepareCreate method validates the bucket settings before S3 can
   * allocate the bucket. When the declaration omits the name, the account,
   * region, stack, declaration ID, and generation select the same name on
   * retry.
   *
   * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (CreateBucketRequest)
   */
  const prepareCreate = Effect.fn("S3Bucket.prepareCreate")(function* (
    node: ResourceNode,
  ) {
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

    const configuration = yield* bucketConfiguration.prepare(
      request,
      props,
      {},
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
        ObjectOwnership: Option.getOrUndefined(configuration.access.ownership),
      }),
    );

    return { request, create, Arn, configuration };
  });

  /**
   * The create method checks the name before it submits the request. In
   * us-east-1, repeating CreateBucket against an existing bucket can succeed
   * and reset its ACL. Nomoss records the accepted identity before applying
   * settings, so a retry can configure the same bucket.
   *
   * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (BucketAlreadyOwnedByYou)
   * @see ../../../../src/core/resource/resourceLifecycle.ts (create checkpoint)
   */
  const create = Effect.fn("S3Bucket.create")(function* (command: {
    readonly node: ResourceNode;
  }) {
    const prepared = yield* prepareCreate(command.node);
    const { request, Arn, configuration } = prepared;

    return yield* lifecycle.create(
      () =>
        Effect.gen(function* () {
          yield* invalidBucketWhen(
            Option.isSome(yield* read(request)),
            `Bucket ${request.Bucket} already exists`,
          );

          const result = yield* s3.createBucket(prepared.create);

          return yield* Schema.decodeUnknownEffect(outputs)({
            BucketName: request.Bucket,
            Arn: result.BucketArn ?? Arn,
          });
        }),
      {
        checkpoint: outputs,
        configure: (_, saved) =>
          bucketConfiguration.apply(request, saved.Arn, configuration),
      },
    )(command);
  });

  return ResourceLifecycle.execute(
    ResourceLifecycle.commands({
      Create: create,
      Read: (command) => lifecycle.observe(command),
      Update: Effect.fn("S3Bucket.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const prepare = (node: ResourceNode) =>
          model.decodeProps(node, AWSBucketRequestSchema);

        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        });

        const observed = yield* lifecycle.readForUpdate(current);
        const request = yield* target(observed.BucketName);

        const configuration = yield* bucketConfiguration.prepare(
          request,
          desired,
          previous,
        );

        const accepts = yield* bucketConfiguration.apply(
          request,
          observed.Arn,
          configuration,
        );

        return yield* lifecycle.confirmUpdate(node, current.outputs, accepts);
      }),
      Destroy: lifecycle.remove(({ identity: saved }) =>
        target(saved.BucketName).pipe(
          Effect.flatMap(s3.deleteBucket),
          Effect.catchIf(bucketMissing, () => Effect.void),
        ),
      ),
    }),
  );
});
