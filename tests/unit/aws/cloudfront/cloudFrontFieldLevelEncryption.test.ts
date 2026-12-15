import { assert, it } from "@effect/vitest";
import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import { Effect } from "effect";
import { AWSDistribution } from "../../../../providers/aws/generated/resources/cloudfront/distribution.js";
import { AWSFieldLevelEncryptionConfig } from "../../../../providers/aws/generated/resources/cloudfront/fieldlevelencryptionconfig.js";
import { AWSFieldLevelEncryptionProfile } from "../../../../providers/aws/generated/resources/cloudfront/fieldlevelencryptionprofile.js";
import { AWSPublicKey } from "../../../../providers/aws/generated/resources/cloudfront/publickey.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import {
  advanceAwsFixtureClock,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

const encryptedForm = Effect.fnUntraced(function* (fields: readonly string[]) {
  const key = yield* AWSPublicKey({
    logicalId: "RequestKey",
    props: {
      PublicKeyConfig: {
        CallerReference: "forms-key",
        Name: "forms-key",
        EncodedKey: "test-form-public-key",
      },
    },
  });
  const profile = yield* AWSFieldLevelEncryptionProfile({
    logicalId: "EncryptFormFields",
    props: {
      FieldLevelEncryptionProfileConfig: {
        CallerReference: "forms-profile",
        Name: "encrypted-form",
        EncryptionEntities: {
          Quantity: 1,
          Items: [
            {
              PublicKeyId: key,
              ProviderId: "form-origin",
              FieldPatterns: { Quantity: fields.length, Items: fields },
            },
          ],
        },
      },
    },
  });
  const encryption = yield* AWSFieldLevelEncryptionConfig({
    logicalId: "FormEncryption",
    props: {
      FieldLevelEncryptionConfig: {
        CallerReference: "forms-config",
        ContentTypeProfileConfig: {
          ForwardWhenContentTypeIsUnknown: false,
          ContentTypeProfiles: {
            Quantity: 1,
            Items: [
              {
                Format: "URLEncoded",
                ContentType: "application/x-www-form-urlencoded",
                ProfileId: profile,
              },
            ],
          },
        },
      },
    },
  });
  const site = yield* AWSDistribution({
    logicalId: "Forms",
    props: {
      DistributionConfig: {
        Comment: "Protect form inputs before sending requests to the origin",
        Enabled: true,
        Origins: [
          {
            Id: "forms",
            DomainName: "forms.example.com",
            CustomOriginConfig: { OriginProtocolPolicy: "https-only" },
          },
        ],
        DefaultCacheBehavior: {
          TargetOriginId: "forms",
          ViewerProtocolPolicy: "https-only",
          CachePolicyId: "4135ea2d-6df8-44a3-9df3-4b5a84be39ad",
          AllowedMethods: [
            "GET",
            "HEAD",
            "OPTIONS",
            "PUT",
            "PATCH",
            "POST",
            "DELETE",
          ],
          FieldLevelEncryptionId: encryption,
        },
      },
    },
  });

  return () => ({
    key: key.Id,
    profile: profile.Id,
    encryption: encryption.Id,
    site: site.Id,
  });
});

/**
 * REVIEW_Q: Use the native CloudFront distribution suite with a real RSA key and a
 * controlled form origin. Apply the extra field pattern, read the original
 * profile ID and distribution association, and POST fresh form values to check
 * which fields reach the origin encrypted before and after the change.
 */
it.effect(
  "Adding a field pattern to a CloudFront encryption profile preserves the distribution association and resource IDs",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const cloudFront = yield* makeCloudFrontClient;
      const name = "encrypted-forms";
      const current = yield* stacks.Stack(name, encryptedForm(["memberId"]));
      const { outputs } = yield* stacks.apply(current);
      const profile = cloudFront.getFieldLevelEncryptionProfile({
        Id: outputs.profile,
      });
      const distribution = cloudFront.getDistribution({ Id: outputs.site });
      const encryptedFields = () =>
        profile.pipe(
          Effect.map(
            ({ FieldLevelEncryptionProfile }) =>
              FieldLevelEncryptionProfile?.FieldLevelEncryptionProfileConfig
                .EncryptionEntities.Items?.[0]?.FieldPatterns.Items,
          ),
        );

      assert.deepEqual(yield* encryptedFields(), ["memberId"]);

      const revised = yield* stacks.Stack(
        name,
        encryptedForm(["memberId", "accountReference"]),
      );
      const updated = yield* stacks.apply(revised);
      assert.deepEqual(updated.outputs, outputs);
      assert.deepEqual(yield* encryptedFields(), [
        "memberId",
        "accountReference",
      ]);
      assert.strictEqual(
        (yield* distribution).Distribution?.DistributionConfig
          .DefaultCacheBehavior?.FieldLevelEncryptionId,
        outputs.encryption,
      );
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsResourceTestLayer),
    ),
);
