import { assert, it } from "@effect/vitest";
import { makeS3Client } from "@nomoss/aws-sdk/s3";
import { AwsAccountId } from "@nomoss/aws-sdk-core/model";
import { Config, Data, Effect, Layer } from "effect";
import { SecureRandom } from "effect/crypto";
import { FetchHttpClient, HttpClient } from "effect/http";
import { ResourceStackOperations } from "nomoss/core";
import { AWSCertificate } from "../../../../providers/aws/generated/resources/certificatemanager/certificate.js";
import { AWSOriginAccessControl } from "../../../../providers/aws/generated/resources/cloudfront/originaccesscontrol.js";
import { AWSRecordSet } from "../../../../providers/aws/generated/resources/route53/recordset.js";
import { AWSBucket } from "../../../../providers/aws/generated/resources/s3/bucket.js";
import { AWSBucketPolicy } from "../../../../providers/aws/generated/resources/s3/bucketpolicy.js";
import { AwsEnvironment } from "../../../../providers/aws/runtime.js";
import { awsIntegrationStackLayer } from "../../../support/awsResourceIntegrationFixture.js";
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
    const control = yield* AWSOriginAccessControl({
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

    yield* AWSBucketPolicy({
      logicalId: "OriginPermission",
      props: {
        Bucket: bucket,
        PolicyDocument: {
          Version: "2012-10-17",
          Statement: [
            {
              Effect: "Allow",
              Principal: { Service: "cloudfront.amazonaws.com" },
              Action: "s3:GetObject",
              Resource: `arn:aws:s3:::${bucketName}/*`,
              Condition: { StringEquals: { "AWS:SourceArn": distributionArn } },
            },
          ],
        },
      },
    });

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
