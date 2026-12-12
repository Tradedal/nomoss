import { makeS3Client } from "@nomoss/aws-sdk/s3";
import {
  CreateBucketRequest,
  type HeadBucketOutput,
  type HeadBucketRequest,
} from "@nomoss/aws-sdk/s3/schemas";
import { AwsArn, awsPartitionDns } from "@nomoss/aws-sdk-core/model";
import {
  Boolean as Bool,
  Context,
  Effect,
  Layer,
  Option,
  Schema,
  String as Str,
  Stream,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import {
  ResourceModel,
  type ResourceNode,
  resourceGeneration,
} from "nomoss/core/resource/model";
import {
  ResourceCommandStackName,
  ResourceUpdateRejected,
} from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import {
  AWSBucketOutputsSchema,
  AWSBucketRequestSchema,
} from "../../generated/resources/s3/bucket.js";
import {
  S3BucketConfiguration,
  s3BucketConfigurationLayer,
} from "./bucketConfiguration.js";
import {
  bucketMetadataObservation,
  S3BucketMetadata,
} from "./bucketMetadata.js";
import {
  bucketMissing,
  defined,
  InvalidBucketConfiguration,
  invalidBucketWhen,
} from "./bucketRequests.js";
import { objectLockEnabled } from "./bucketVersioning.js";

/**
 * The bucketNamePattern expression checks the length and character rules for
 * a general purpose bucket name. It accepts `team-reports` and rejects
 * `Team_Reports` before the policy can submit a creation request.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-s3-bucket.json (BucketName)
 */
const bucketNamePattern = /^[a-z0-9][a-z0-9.-]{1,61}[a-z0-9]$/;
const bucketName = Schema.String.check(
  Schema.isPattern(bucketNamePattern),
).pipe(Schema.brand("AwsS3BucketName"));
const identity = Schema.Struct({ BucketName: bucketName, Arn: AwsArn });
const outputs = AWSBucketOutputsSchema.mapFields((fields) =>
  Struct.assign(fields, identity.fields),
);
const observation = outputs.mapFields((fields) =>
  Struct.assign(fields, {
    metadata: Schema.optionalKey(bucketMetadataObservation),
  }),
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
 * The S3BucketPolicy service sends the configured account as the expected
 * owner when it reads a saved bucket by name. A different ARN or a reported
 * region that conflicts with the stack's region stops the policy before a write.
 *
 * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (HeadBucket.ExpectedBucketOwner)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (readForUpdate and remove)
 */
export class S3BucketPolicy extends Context.Service<S3BucketPolicy>()(
  "@nomoss/aws-provider/management/s3/bucket/S3BucketPolicy",
  {
    make: Effect.gen(function* () {
      const model = yield* ResourceModel;
      const s3 = yield* makeS3Client;
      const bucketConfiguration = yield* S3BucketConfiguration;
      const metadata = yield* S3BucketMetadata;
      const environment = yield* AwsEnvironment;
      const digest = yield* Digest.Digest;

      const resolve = yield* Effect.cached(environment.resolve());

      const target = (Bucket: string) =>
        resolve.pipe(
          Effect.map(({ account: ExpectedBucketOwner }) => ({
            Bucket,
            ExpectedBucketOwner,
          })),
        );

      const headBucket = (request: HeadBucketRequest) =>
        s3.headBucket(request).pipe(
          Effect.map(Option.some<HeadBucketOutput>),
          Effect.catchIf(bucketMissing, () =>
            Effect.succeed(Option.none<HeadBucketOutput>()),
          ),
        );

      /**
       * The lookup function gives the lifecycle enough information to verify
       * the saved ARN before returning outputs. HeadBucket can confirm absence,
       * while an authorization failure requires the caller to restore access
       * before retrying the command.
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

        const found = yield* headBucket(request);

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

              const observedMetadata = yield* metadata.observe(request, props);

              return yield* Schema.decodeUnknownEffect(observation)(
                defined({
                  MetadataConfiguration: metadata.outputs(observedMetadata),
                  metadata: Option.getOrUndefined(observedMetadata),
                  BucketName,
                  Arn: BucketArn ?? saved.Arn,
                  DomainName: `${BucketName}.s3.${suffix}`,
                  RegionalDomainName: `${BucketName}.s3.${env.region}.${suffix}`,
                  DualStackDomainName: Option.liftPredicate(
                    supportsDualStack,
                    (value) => value,
                  ).pipe(
                    Option.map(
                      () =>
                        `${BucketName}.s3.dualstack.${env.region}.${suffix}`,
                    ),
                    Option.getOrUndefined,
                  ),
                  WebsiteURL:
                    props.WebsiteConfiguration &&
                    `http://${BucketName}.${websiteHost}`,
                }),
              );
            }),
          ),
          Effect.transposeOption,
        );
      });

      const resourceLifecycle = yield* ResourceLifecycle;
      const lifecycle = resourceLifecycle.forResource(
        {
          identity,
          lookup,
          projectOutputs: (observed) => Struct.omit(observed, ["metadata"]),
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

        const name = yield* Option.match(
          Option.fromUndefinedOr(props.BucketName),
          {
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
          },
        );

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
          "Create",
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
            ObjectOwnership: Option.getOrUndefined(configuration.ownership),
          }),
        );

        return { request, create, Arn, configuration };
      });

      /**
       * The create service method checks the name before it submits the request. In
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

        const { observed, afterConfiguration } = yield* lifecycle.create(
          command.node,
          Effect.gen(function* () {
            yield* invalidBucketWhen(
              Option.isSome(yield* headBucket(request)),
              `Bucket ${request.Bucket} already exists`,
            );

            const result = yield* s3.createBucket(prepared.create);

            return yield* Schema.decodeUnknownEffect(observation)({
              BucketName: request.Bucket,
              Arn: result.BucketArn ?? Arn,
            });
          }),
          {
            checkpoint: observation,
          },
        );

        const accepts = yield* configuration.apply(observed.outputs.Arn);

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) => accepts(outputs)),
          lifecycle.confirmCreated,
        );
      });

      /**
       * The update service method prepares settings before any write, so the
       * caller can correct a rejected declaration and retry. After S3 may have
       * changed the bucket, the stack retains the request for recovery.
       *
       * @see ../../../../docs/application/resource-operations.md (Update a resource)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (mapError)
       */
      const update = Effect.fn("S3Bucket.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous } = yield* Effect.all({
          desired: model.decodeProps(node, AWSBucketRequestSchema),
          previous: model.decodeProps(current, AWSBucketRequestSchema),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const observed = yield* lifecycle.readForUpdate(current);
        const request = yield* target(observed.BucketName);

        const configuration = yield* bucketConfiguration
          .prepare(request, desired, previous, "Update")
          .pipe(
            Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
          );

        const accepts = yield* configuration.apply(observed.Arn);
        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filterEffect(({ outputs }) => accepts(outputs)),
          lifecycle.confirmUpdate,
        );
      });

      /**
       * The read service method returns absence only for an S3 404.
       * An authorization failure leaves the saved identity available for retry.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (HeadBucket)
       * @see ../../../../docs/application/resource-operations.md (Read a saved resource)
       */
      const read = lifecycle.observe;

      /**
       * The destroy service method waits for S3 to confirm that the bucket
       * is gone. A caller can empty a bucket after a BucketNotEmpty rejection
       * and retry removal with the same saved identity.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (DeleteBucket)
       * @see ../../../../docs/application/resource-operations.md (Remove a resource)
       */
      const destroy = lifecycle.remove(({ identity: saved }) =>
        target(saved.BucketName).pipe(
          Effect.flatMap(s3.deleteBucket),
          Effect.catchIf(bucketMissing, () => Effect.void),
        ),
      );

      /**
       * The execute service method keeps the stack command available on
       * failures, including when it requests an unsupported action.
       *
       * @see ../../../../src/core/resource/resourceLifecycle.ts (commandAction)
       */
      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: read,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { create, read, update, destroy, execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    S3BucketPolicy,
    S3BucketPolicy.make,
  ).pipe(Layer.provide(s3BucketConfigurationLayer));
}
