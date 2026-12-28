import { assert, it } from "@effect/vitest";
import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSApiCache } from "../../../../providers/aws/generated/resources/appsync/apicache.js";
import { AWSDomainName } from "../../../../providers/aws/generated/resources/appsync/domainname.js";
import { AWSDomainNameApiAssociation } from "../../../../providers/aws/generated/resources/appsync/domainnameapiassociation.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import { awsResourceTestLayer } from "../../../support/awsResourceTestLayer.js";

const domainName = "reports.example.org";
const reports = Effect.fnUntraced(function* (ApiId: string) {
  const domain = yield* AWSDomainName({
    logicalId: "Reports",
    props: {
      DomainName: domainName,
      CertificateArn: "arn:aws:acm:us-east-1:123456789012:certificate/reports",
    },
  });

  yield* AWSDomainNameApiAssociation({
    logicalId: "Target",
    props: { DomainName: domain, ApiId },
  });

  return () => ({ dns: domain.AppSyncDomainName, zone: domain.HostedZoneId });
});

it.effect(
  "A domain keeps its DNS target when moved to another API and teardown preserves a subsequent external reassignment",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const client = yield* makeAppSyncClient;
      const apply = (target: string) =>
        stacks
          .Stack("reports", reports(target))
          .pipe(Effect.flatMap(stacks.apply));
      const read = client.getApiAssociation({ domainName });
      const original = yield* apply("first");
      const updated = yield* apply("second");

      assert.deepStrictEqual(updated.outputs, original.outputs);
      assert.strictEqual((yield* read).apiAssociation?.apiId, "second");

      yield* client.associateApi({ domainName, apiId: "external" });
      const rejected = yield* apply("third").pipe(Effect.flip);

      assert.nestedPropertyVal(rejected, "cause._tag", "AppSyncFailure");
      assert.strictEqual((yield* read).apiAssociation?.apiId, "external");

      const empty = yield* stacks.Stack(
        "reports",
        Effect.succeed(() => undefined),
      );
      const failure = yield* stacks.destroy(empty).pipe(Effect.flip);

      assert.nestedPropertyVal(failure, "cause._tag", "AppSyncFailure");
      assert.strictEqual((yield* read).apiAssociation?.apiId, "external");

      yield* client.associateApi({ domainName, apiId: "second" });
      yield* stacks.destroy(empty);

      assert.isTrue(
        AwsServiceError.hasCode("NotFoundException")(
          yield* read.pipe(Effect.flip),
        ),
      );
      assert.isTrue(
        AwsServiceError.hasCode("NotFoundException")(
          yield* client.getDomainName({ domainName }).pipe(Effect.flip),
        ),
      );
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

it.effect(
  "An API cache keeps the revised expiry when encryption requires replacement and is released on withdrawal",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const client = yield* makeAppSyncClient;
      const state = yield* ResourceStateStore;
      const read = client.getApiCache({ apiId: "reports" });
      const apply = (Ttl: number, AtRestEncryptionEnabled: boolean) =>
        stacks
          .Stack(
            "reports",
            AWSApiCache({
              logicalId: "Cache",
              props: {
                ApiId: "reports",
                Ttl,
                AtRestEncryptionEnabled,
                Type: "SMALL",
                ApiCachingBehavior: "FULL_REQUEST_CACHING",
              },
            }).pipe(Effect.map((cache) => () => cache.Id)),
          )
          .pipe(Effect.flatMap(stacks.apply));

      yield* apply(60, false);
      yield* apply(120, false);

      assert.deepInclude((yield* read).apiCache, {
        ttl: 120,
        atRestEncryptionEnabled: false,
      });

      yield* apply(120, true);

      assert.deepInclude((yield* read).apiCache, {
        ttl: 120,
        atRestEncryptionEnabled: true,
      });

      const empty = yield* stacks.Stack(
        "reports",
        Effect.succeed(() => undefined),
      );
      yield* stacks.apply(empty);

      assert.isTrue(
        AwsServiceError.hasCode("NotFoundException")(
          yield* read.pipe(Effect.flip),
        ),
      );
      assert.isEmpty(yield* state.loadResources("reports"));
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
