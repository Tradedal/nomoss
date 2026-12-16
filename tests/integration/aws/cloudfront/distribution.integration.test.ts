import { getSignedUrl } from "@aws-sdk/cloudfront-signer";
import { assert, it } from "@effect/vitest";
import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import { makeS3Client } from "@nomoss/aws-sdk/s3";
import { AwsAccountId, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Clock, Config, Data, Duration, Effect, Layer } from "effect";
import { Digest, KeyFormat, SecureRandom, Signature } from "effect/crypto";
import { FetchHttpClient, HttpClient } from "effect/http";
import { ResourceStackOperations } from "nomoss/core";
import { AWSCertificate } from "../../../../providers/aws/generated/resources/certificatemanager/certificate.js";
import { AWSDistribution } from "../../../../providers/aws/generated/resources/cloudfront/distribution.js";
import { AWSKeyGroup } from "../../../../providers/aws/generated/resources/cloudfront/keygroup.js";
import { AWSOriginAccessControl } from "../../../../providers/aws/generated/resources/cloudfront/originaccesscontrol.js";
import { AWSPublicKey } from "../../../../providers/aws/generated/resources/cloudfront/publickey.js";
import { AWSRecordSet } from "../../../../providers/aws/generated/resources/route53/recordset.js";
import { AWSBucket } from "../../../../providers/aws/generated/resources/s3/bucket.js";
import { AWSBucketPolicy } from "../../../../providers/aws/generated/resources/s3/bucketpolicy.js";
import { AwsEnvironment } from "../../../../providers/aws/runtime.js";
import { ResourceStabilization } from "../../../../src/core/resource/resourceStabilization.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";
import {
  cloudFrontDistributionFixture,
  cloudFrontFixtureName,
  readCloudFrontDistributionFixture,
} from "../../../support/cloudFrontDistributionFixture.js";

const fixture = cloudFrontFixtureName;
const zoneAliasId = "Z2FDTNDATAQYW2";
const html =
  "<!doctype html><title>Nomoss integration</title><p>Served from S3 through CloudFront.</p>";

class CloudFrontSiteFixtureUnavailable extends Data.TaggedError(
  "CloudFrontSiteFixtureUnavailable",
)<{
  readonly message: string;
}> {}

const originAccessControl = (bucketName: string) =>
  AWSOriginAccessControl({
    logicalId: "OriginAccess",
    props: {
      OriginAccessControlConfig: {
        Name: `${bucketName}-oac`,
        OriginAccessControlOriginType: "s3",
        SigningBehavior: "always",
        SigningProtocol: "sigv4",
      },
    },
  });

const grantOriginRead = (
  Bucket: Parameters<typeof AWSBucketPolicy>[0]["props"]["Bucket"],
  bucketArn: string,
  distributionArn: string,
) =>
  AWSBucketPolicy({
    logicalId: "OriginPermission",
    props: {
      Bucket,
      PolicyDocument: {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: { Service: "cloudfront.amazonaws.com" },
            Action: "s3:GetObject",
            Resource: `${bucketArn}/*`,
            Condition: { StringEquals: { "AWS:SourceArn": distributionArn } },
          },
        ],
      },
    },
  });

const originResources = Effect.fn("CloudFrontIntegration.originResources")(
  function* (
    domain: string,
    hostedZoneId: string,
    bucketName: string,
    distributionArn: string,
  ) {
    const bucket = yield* AWSBucket({
      logicalId: "Origin",
      props: { BucketName: bucketName },
    });
    const control = yield* originAccessControl(bucketName);
    const certificate = yield* AWSCertificate({
      logicalId: "ViewerCertificate",
      props: {
        DomainName: domain,
        ValidationMethod: "DNS",
        DomainValidationOptions: [
          { DomainName: domain, HostedZoneId: hostedZoneId },
        ],
      },
    });

    yield* grantOriginRead(
      bucket,
      `arn:aws:s3:::${bucketName}`,
      distributionArn,
    );

    return () => ({
      origin: bucket.RegionalDomainName,
      originAccessControlId: control.Id,
      certificate: certificate.Id,
    });
  },
);

const dnsResources = (domain: string, HostedZoneId: string, DNSName: string) =>
  AWSRecordSet({
    logicalId: "ViewerAlias",
    props: {
      Name: domain,
      HostedZoneId,
      Type: "A",
      AliasTarget: {
        DNSName,
        HostedZoneId: zoneAliasId,
        EvaluateTargetHealth: false,
      },
    },
  }).pipe(Effect.map(() => () => undefined));

const runtime = Layer.merge(awsIntegrationStackLayer, FetchHttpClient.layer);
const signingRuntime = Layer.merge(
  runtime,
  Signature.layerWebCrypto.pipe(Layer.provide(SecureRandom.layerWebCrypto)),
);

/**
 * CloudFront receives each public key as PEM, and only the viewer signing
 * operation uses its private key.
 *
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-cloudfront/README.md (KeyGroup & PublicKey API)
 * @see ../../../../refs/effect/packages/effect/src/crypto/KeyFormat.ts (encode and pem)
 */
const signingKey = Effect.fnUntraced(function* () {
  const signature = yield* Signature.Signature;
  const key = yield* signature.generateKeyPair(
    Signature.rsaPkcs1v15({ hash: Digest.sha256, modulusLength: 2048 }),
  );

  return yield* Effect.all({
    publicKey: KeyFormat.encode(KeyFormat.pem(KeyFormat.spki), key.publicKey),
    privateKey: KeyFormat.encode(
      KeyFormat.pem(KeyFormat.pkcs8),
      key.privateKey,
    ),
  });
});

/**
 * Fetch a fresh object from the public DNS name so an old cached response
 * cannot hide a broken CloudFront origin or an incorrect bucket grant.
 *
 * @see ../../../../refs/aws-api-models/models/route-53/service/2013-04-01/route-53-2013-04-01.json (AliasTarget.HostedZoneId)
 */
it.live(
  "CloudFront serves private S3 HTML at the integration domain over HTTP and HTTPS",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const environment = yield* AwsEnvironment;
      const s3 = yield* makeS3Client;
      const random = yield* SecureRandom.SecureRandom;
      const domain = yield* Config.NonEmptyString(
        "NOMOSS_AWS_INTEGRATION_DNS_NAME",
      );
      const zone = yield* Config.NonEmptyString(
        "NOMOSS_AWS_INTEGRATION_DNS_ZONE_ID",
      );
      const account = yield* Config.schema(
        AwsAccountId,
        "NOMOSS_AWS_INTEGRATION_ACCOUNT",
      );
      const aws = yield* environment.resolve();

      yield* Effect.fail(
        new CloudFrontSiteFixtureUnavailable({
          message: "Use the isolated AWS integration account in us-east-1.",
        }),
      ).pipe(
        Effect.when(
          Effect.succeed(aws.account !== account || aws.region !== "us-east-1"),
        ),
      );

      const { Id: id } = yield* readCloudFrontDistributionFixture().pipe(
        Effect.flatMap((saved) =>
          Effect.fromOption(
            saved,
            () =>
              new CloudFrontSiteFixtureUnavailable({
                message:
                  "Provision the distribution fixture through Nomoss before running the integration test.",
              }),
          ),
        ),
      );
      const arn = yield* environment.formatArn(aws, {
        service: "cloudfront",
        region: "",
        resource: `distribution/${id}`,
      });
      const Bucket = `nomoss-cloudfront-integration-${account}`;
      const origin = yield* stacks.Stack(
        `${fixture}-origin`,
        originResources(domain, zone, Bucket, arn),
      );
      const { outputs } = yield* stacks.apply(origin);
      const distribution = yield* cloudFrontDistributionFixture({
        Comment: fixture,
        Enabled: true,
        Aliases: [domain],
        Origins: [
          {
            Id: "site",
            DomainName: outputs.origin,
            OriginAccessControlId: outputs.originAccessControlId,
            S3OriginConfig: { OriginAccessIdentity: "" },
          },
        ],
        DefaultCacheBehavior: {
          TargetOriginId: "site",
          ViewerProtocolPolicy: "allow-all",
          ForwardedValues: { QueryString: false },
          MinTTL: 0,
        },
        ViewerCertificate: {
          AcmCertificateArn: outputs.certificate,
          SslSupportMethod: "sni-only",
          MinimumProtocolVersion: "TLSv1.2_2021",
        },
      });
      const dns = yield* stacks.Stack(
        `${fixture}-dns`,
        dnsResources(domain, zone, distribution.DomainName),
      );
      yield* stacks.apply(dns);

      const Key = `integration/${yield* random.uuidV4()}.html`;
      const object = { Bucket, Key };
      yield* Effect.acquireRelease(
        s3.putObject({
          ...object,
          Body: new TextEncoder().encode(html),
          ContentType: "text/html",
        }),
        () => s3.deleteObject(object).pipe(Effect.orDie),
      );

      // The HTTP request must return HTML itself. Fetch follows redirects
      // by default, which would let an HTTPS redirect pass this check.
      // See refs/effect/packages/effect/src/http/FetchHttpClient.ts (RequestInit).
      const plain = yield* HttpClient.get(`http://${domain}/${Key}`).pipe(
        Effect.provideService(FetchHttpClient.RequestInit, {
          redirect: "manual",
        }),
      );
      const secure = yield* HttpClient.get(`https://${domain}/${Key}`);
      const originResponse = yield* HttpClient.get(
        `https://${outputs.origin}/${Key}`,
      );

      assert.strictEqual(distribution.Id, id);
      assert.strictEqual(plain.status, 200);
      assert.strictEqual(yield* plain.text, html);
      assert.strictEqual(secure.status, 200);
      assert.strictEqual(yield* secure.text, html);
      assert.strictEqual(originResponse.status, 403);
    }).pipe(Effect.scoped, Effect.provide(runtime)),
  1_800_000,
);

type DownloadSigner = "Original" | "Replacement";

const signedDownloadOrigin = Effect.fnUntraced(function* (name: string) {
  const bucket = yield* AWSBucket({
    logicalId: "Downloads",
    props: { BucketName: name },
  });
  const control = yield* originAccessControl(name);

  return () => ({
    bucket: bucket.BucketName,
    domain: bucket.RegionalDomainName,
    accessControlId: control.Id,
  });
});

const signedDownloadResources = Effect.fnUntraced(function* (
  name: string,
  trusted: ReadonlyArray<DownloadSigner>,
  keys: Readonly<Record<DownloadSigner, { readonly publicKey: string }>>,
  origin: { readonly domain: string; readonly accessControlId: string },
) {
  const publicKeys = yield* Effect.forEach(trusted, (key) =>
    AWSPublicKey({
      logicalId: key,
      props: {
        PublicKeyConfig: {
          CallerReference: `${name}-${key}`,
          Name: `${name}-${key}`,
          EncodedKey: keys[key].publicKey,
        },
      },
    }),
  );
  const group = yield* AWSKeyGroup({
    logicalId: "DownloadSigners",
    props: {
      KeyGroupConfig: {
        Name: name,
        Items: publicKeys,
      },
    },
  });
  const distribution = yield* AWSDistribution({
    logicalId: "SignedDownloads",
    props: {
      DistributionConfig: {
        Comment: name,
        Enabled: true,
        Origins: [
          {
            Id: "downloads",
            DomainName: origin.domain,
            OriginAccessControlId: origin.accessControlId,
            S3OriginConfig: { OriginAccessIdentity: "" },
          },
        ],
        DefaultCacheBehavior: {
          TargetOriginId: "downloads",
          ViewerProtocolPolicy: "https-only",
          ForwardedValues: { QueryString: false },
          MinTTL: 0,
          TrustedKeyGroups: [group],
        },
      },
    },
  });

  return () => ({
    distribution: distribution.Id,
    domain: distribution.DomainName,
    group: group.Id,
    keyIds: publicKeys.map((key) => key.Id),
  });
});

/**
 * Viewers can keep using previously issued download links while a replacement
 * key joins the trusted group. The same links must fail after the old key is
 * withdrawn, while viewers with replacement links still receive the object.
 *
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-cloudfront/README.md (Validating signed URLs or signed cookies with Trusted Key Groups)
 * @see ../../../../refs/aws-sdk-js-v3/packages/cloudfront-signer/README.md (Sign a URL)
 */
it.live.runIf(process.env.NOMOSS_LONG_INTEGRATION === "1")(
  "CloudFront serves downloads signed by either key during rotation and rejects the retired key afterward",
  () =>
    Effect.gen(function* () {
      const originStack = yield* openAwsIntegrationStack("download-origin");
      const { aws, name, stacks } = yield* openAwsIntegrationStack("signing");
      const environment = yield* AwsEnvironment;
      const random = yield* SecureRandom.SecureRandom;
      const stabilization = yield* ResourceStabilization;
      const cloudFront = yield* makeCloudFrontClient;
      const s3 = yield* makeS3Client;
      const keys = yield* Effect.all({
        Original: signingKey(),
        Replacement: signingKey(),
      });

      const { outputs: origin } = yield* stacks.apply(
        yield* stacks.Stack(
          originStack.name,
          signedDownloadOrigin(originStack.name),
        ),
      );
      const declare = (trusted: ReadonlyArray<DownloadSigner>) =>
        stacks.Stack(
          name,
          signedDownloadResources(name, trusted, keys, origin),
        );

      const { outputs: initial } = yield* stacks.apply(
        yield* declare(["Original"]),
      );
      const distributionArn = yield* environment.formatArn(aws, {
        service: "cloudfront",
        region: "",
        resource: `distribution/${initial.distribution}`,
      });

      const grant = yield* openAwsIntegrationStack("origin-grant");
      yield* stacks.apply(
        yield* stacks.Stack(
          grant.name,
          grantOriginRead(
            origin.bucket,
            `arn:${aws.partition}:s3:::${origin.bucket}`,
            distributionArn,
          ).pipe(Effect.map(() => () => undefined)),
        ),
      );

      const Key = `integration/${yield* random.uuidV4()}.html`;
      const object = { Bucket: origin.bucket, Key };
      yield* Effect.acquireRelease(
        s3.putObject({
          ...object,
          Body: new TextEncoder().encode(html),
          ContentType: "text/html",
        }),
        () => s3.deleteObject(object).pipe(Effect.orDie),
      );

      const url = `https://${initial.domain}/${Key}`;
      const dateLessThan =
        (yield* Clock.currentTimeMillis) + Duration.toMillis("1 hour");
      const sign = (key: keyof typeof keys, keyPairId: string) =>
        getSignedUrl({
          url,
          keyPairId,
          dateLessThan,
          privateKey: keys[key].privateKey,
        });
      const expectDownload = Effect.fnUntraced(function* (signed: string) {
        const response = yield* HttpClient.get(signed).pipe(
          stabilization.waitFor(({ status }) => status !== 403, "5 minutes"),
        );
        assert.strictEqual(response.status, 200);
        assert.strictEqual(yield* response.text, html);
      });
      const originalId = yield* Effect.fromNullishOr(initial.keyIds[0]);
      const original = sign("Original", originalId);

      yield* expectDownload(original);
      assert.strictEqual((yield* HttpClient.get(url)).status, 403);

      const { outputs: overlap } = yield* stacks.apply(
        yield* declare(["Original", "Replacement"]),
      );
      const replacementId = yield* Effect.fromNullishOr(overlap.keyIds[1]);
      const replacement = sign("Replacement", replacementId);
      assert.strictEqual(overlap.group, initial.group);
      yield* expectDownload(replacement);
      yield* expectDownload(original);

      const { outputs: retired } = yield* stacks.apply(
        yield* declare(["Replacement"]),
      );
      assert.strictEqual(retired.group, initial.group);
      const denied = yield* HttpClient.get(original).pipe(
        stabilization.waitFor(({ status }) => status !== 200, "5 minutes"),
      );
      assert.strictEqual(denied.status, 403);
      yield* expectDownload(replacement);

      const removed = yield* cloudFront
        .getPublicKey({ Id: originalId })
        .pipe(Effect.flip);
      assert.isTrue(AwsServiceError.hasCode("NoSuchPublicKey")(removed));
    }).pipe(Effect.scoped, Effect.provide(signingRuntime)),
  { tags: ["long"], timeout: 3_600_000 },
);
