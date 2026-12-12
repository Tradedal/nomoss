import { makeS3Client } from "@nomoss/aws-sdk/s3";
import * as S3 from "@nomoss/aws-sdk/s3/schemas";
import { Context, Effect, Equal, Layer, Match, Option, Schema } from "effect";
import type { AWSBucketRequest } from "../../generated/resources/s3/bucket.js";
import {
  type BucketTarget,
  bucketMissing,
  checksumAlgorithm,
  errorCode,
  InvalidBucketConfiguration,
  invalidBucketWhen,
} from "./bucketRequests.js";

const cannedAcl = {
  Private: "private",
  PublicRead: "public-read",
  PublicReadWrite: "public-read-write",
  AuthenticatedRead: "authenticated-read",
} as const satisfies Readonly<Record<string, S3.BucketCannedACL>>;

const ownershipRule = Schema.Tuple([S3.OwnershipControlsRule]);

/**
 * A bucket can accept an ACL only when the application enables ACLs in
 * its ownership controls. The service owns the order of changes to access
 * rules on the saved bucket.
 *
 * @see ../../../../refs/effect/packages/effect/src/Context.ts (Service)
 */
export class S3BucketAccess extends Context.Service<S3BucketAccess>()(
  "@nomoss/aws-provider/management/s3/bucketAccess/S3BucketAccess",
  {
    make: Effect.gen(function* () {
      const s3 = yield* makeS3Client;

      const setLogDeliveryAcl = Effect.fn("S3BucketAccess.setLogDeliveryAcl")(
        function* ({ Bucket, ExpectedBucketOwner }: BucketTarget) {
          const { Owner } = yield* s3.getBucketAcl({
            Bucket,
            ExpectedBucketOwner,
          });
          const ID = yield* Effect.fromOption(
            Option.fromUndefinedOr(Owner?.ID),
          );

          const logDelivery = {
            Type: "Group",
            URI: "http://acs.amazonaws.com/groups/s3/LogDelivery",
          } as const;

          yield* s3.putBucketAcl({
            Bucket,
            ExpectedBucketOwner,
            ChecksumAlgorithm: checksumAlgorithm,
            AccessControlPolicy: {
              Owner: { ID },
              Grants: [
                {
                  Grantee: { Type: "CanonicalUser", ID },
                  Permission: "FULL_CONTROL",
                },
                { Grantee: logDelivery, Permission: "WRITE" },
                { Grantee: logDelivery, Permission: "READ_ACP" },
              ],
            },
          });
        },
      );

      /**
       * The prepare service method rejects an ACL that grants access unless
       * the declaration enables ACLs. It keeps the app's ownership mode intact and
       * prepares a private ACL only to set it explicitly or withdraw a grant that
       * the app previously declared.
       *
       * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-s3-bucket.json (AccessControl and OwnershipControls)
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (ObjectOwnership, PutBucketAcl)
       */
      const prepare = Effect.fn("S3BucketAccess.prepare")(function* (
        target: BucketTarget,
        desired: AWSBucketRequest,
        previous: AWSBucketRequest,
      ) {
        const { Bucket, ExpectedBucketOwner } = target;

        const ownership = yield* Option.fromUndefinedOr(
          desired.OwnershipControls,
        ).pipe(
          Option.map(({ Rules }) =>
            Schema.decodeUnknownEffect(ownershipRule)(Rules).pipe(
              Effect.map(([rule]) => rule.ObjectOwnership),
            ),
          ),
          Effect.transposeOption,
        );

        const aclEnabled = Option.exists(
          ownership,
          (mode) => mode !== "BucketOwnerEnforced",
        );

        const access = desired.AccessControl;
        const managedGrant =
          previous.AccessControl !== undefined &&
          previous.AccessControl !== "Private";

        yield* invalidBucketWhen(
          access !== undefined && access !== "Private" && !aclEnabled,
          "Set OwnershipControls to BucketOwnerPreferred or ObjectWriter before granting access through AccessControl",
        );

        const acl: Option.Option<S3.BucketCannedACL> = yield* Match.value(
          access,
        ).pipe(
          Match.when(
            Match.is(
              "AwsExecRead",
              "BucketOwnerFullControl",
              "BucketOwnerRead",
            ),
            (value) =>
              Effect.fail(
                new InvalidBucketConfiguration({
                  message: `S3 accepts ${value} for an object ACL but not for a bucket ACL`,
                }),
              ),
          ),
          Match.when("LogDeliveryWrite", () => Effect.succeedNone),
          Match.when(undefined, () =>
            Effect.succeed(
              Option.liftPredicate(
                cannedAcl.Private,
                () => aclEnabled && managedGrant,
              ),
            ),
          ),
          Match.when("Private", () =>
            Effect.succeed(
              Option.liftPredicate(cannedAcl.Private, () => aclEnabled),
            ),
          ),
          Match.orElse((value) => Effect.succeedSome(cannedAcl[value])),
        );

        const ownershipChanged = !Equal.equals(
          desired.OwnershipControls,
          previous.OwnershipControls,
        );
        const ownershipRequest = yield* ownership.pipe(
          Option.filter(() => ownershipChanged),
          Option.map((ObjectOwnership) =>
            Schema.decodeEffect(
              Schema.toType(S3.PutBucketOwnershipControlsRequest),
            )({
              Bucket,
              ExpectedBucketOwner,
              ChecksumAlgorithm: checksumAlgorithm,
              OwnershipControls: { Rules: [{ ObjectOwnership }] },
            }),
          ),
          Effect.transposeOption,
        );

        const publicAccessChanged = !Equal.equals(
          desired.PublicAccessBlockConfiguration,
          previous.PublicAccessBlockConfiguration,
        );
        const publicAccessRequest = yield* Option.fromUndefinedOr(
          desired.PublicAccessBlockConfiguration,
        ).pipe(
          Option.filter(() => publicAccessChanged),
          Option.map((PublicAccessBlockConfiguration) =>
            Schema.decodeEffect(Schema.toType(S3.PutPublicAccessBlockRequest))({
              Bucket,
              ExpectedBucketOwner,
              ChecksumAlgorithm: checksumAlgorithm,
              PublicAccessBlockConfiguration,
            }),
          ),
          Effect.transposeOption,
        );

        return {
          ownership,
          ownershipRequest,
          clearOwnership: ownershipChanged && Option.isNone(ownership),
          clearManagedGrant: managedGrant && !aclEnabled,
          acl,
          logDelivery: access === "LogDeliveryWrite",
          publicAccessRequest,
          clearPublicAccess:
            publicAccessChanged &&
            desired.PublicAccessBlockConfiguration === undefined,
        };
      });

      type BucketAccess = Effect.Success<ReturnType<typeof prepare>>;

      /**
       * The apply service method applies the app's access rules to an
       * existing bucket. S3 requires the policy to withdraw a previously declared
       * grant before it disables ACLs. The live ownership mode lets a retry skip
       * that ACL write after S3 has already disabled ACLs.
       *
       * @see ../../../../refs/aws-api-models/models/s3/service/2006-03-01/s3-2006-03-01.json (PutBucketAcl, PutBucketOwnershipControls)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (when and transposeOption)
       */
      const apply = Effect.fn("S3BucketAccess.apply")(function* (
        target: BucketTarget,
        access: BucketAccess,
      ) {
        const { Bucket, ExpectedBucketOwner } = target;

        yield* access.publicAccessRequest.pipe(
          Option.map(s3.putPublicAccessBlock),
          Effect.transposeOption,
        );

        yield* s3.deletePublicAccessBlock(target).pipe(
          Effect.catchIf(bucketMissing, () => Effect.void),
          Effect.when(Effect.succeed(access.clearPublicAccess)),
        );

        yield* s3.getBucketOwnershipControls(target).pipe(
          Effect.map(
            ({ OwnershipControls }) =>
              OwnershipControls?.Rules.some(
                ({ ObjectOwnership }) =>
                  ObjectOwnership === "BucketOwnerEnforced",
              ) === true,
          ),
          Effect.catchIf(errorCode("OwnershipControlsNotFoundError"), () =>
            Effect.succeed(false),
          ),
          Effect.flatMap((enforced) =>
            s3
              .putBucketAcl({
                Bucket,
                ExpectedBucketOwner,
                ACL: cannedAcl.Private,
              })
              .pipe(Effect.when(Effect.succeed(!enforced))),
          ),
          Effect.when(Effect.succeed(access.clearManagedGrant)),
        );

        yield* access.ownershipRequest.pipe(
          Option.map(s3.putBucketOwnershipControls),
          Effect.transposeOption,
        );

        yield* s3.deleteBucketOwnershipControls(target).pipe(
          Effect.catchIf(bucketMissing, () => Effect.void),
          Effect.when(Effect.succeed(access.clearOwnership)),
        );

        yield* access.acl.pipe(
          Option.map((ACL) =>
            s3.putBucketAcl({ Bucket, ExpectedBucketOwner, ACL }),
          ),
          Effect.transposeOption,
        );

        yield* setLogDeliveryAcl(target).pipe(
          Effect.when(Effect.succeed(access.logDelivery)),
        );
      });

      return { prepare, apply };
    }),
  },
) {}

export const s3BucketAccessLayer = Layer.effect(
  S3BucketAccess,
  S3BucketAccess.make,
);
