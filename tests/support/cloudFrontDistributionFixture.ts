import { AwsAccountId } from "@nomoss/aws-sdk-core/model";
import { Array as Arr, Config, Data, Effect, Option, Schema } from "effect";
import { ResourceStackOperations } from "nomoss/core";
import { AwsEnvironment } from "../../providers/aws/awsEnvironment.js";
import {
  AWSDistribution,
  type AWSDistributionProps,
} from "../../providers/aws/generated/resources/cloudfront/distribution.js";
import { ResourceStateStore } from "../../src/core/state/stateStore.js";

export const cloudFrontFixtureName = "nomoss-cloudfront-integration-v1";
const fixture = cloudFrontFixtureName;
const fixtureTag = { Key: "nomoss:fixture", Value: fixture };

const initial: AWSDistributionProps["DistributionConfig"] = {
  Comment: fixture,
  Enabled: false,
  Origins: [
    {
      Id: "placeholder",
      DomainName: "example.com",
      CustomOriginConfig: {
        HTTPPort: 80,
        HTTPSPort: 443,
        OriginProtocolPolicy: "https-only",
      },
    },
  ],
  DefaultCacheBehavior: {
    TargetOriginId: "placeholder",
    ViewerProtocolPolicy: "redirect-to-https",
    ForwardedValues: { QueryString: false, Cookies: { Forward: "none" } },
    MinTTL: 0,
  },
  ViewerCertificate: { CloudFrontDefaultCertificate: true },
};

class CloudFrontFixtureAccountMismatch extends Data.TaggedError(
  "CloudFrontFixtureAccountMismatch",
)<{
  readonly message: string;
}> {}

const declaration = Effect.fn("CloudFrontIntegration.declaration")(function* (
  configuration: AWSDistributionProps["DistributionConfig"],
  account: AwsAccountId,
  adoptedId: Option.Option<string>,
) {
  const stacks = yield* ResourceStackOperations;
  const distribution = yield* AWSDistribution({
    logicalId: "Distribution",
    props: { DistributionConfig: configuration, Tags: [fixtureTag] },
  });

  yield* Option.match(adoptedId, {
    onNone: () => Effect.void,
    onSome: (id) => stacks.requireAdoption(distribution.key, { account, id }),
  });

  return () => ({ Id: distribution.Id, DomainName: distribution.DomainName });
});

const fixtureOutputs = Schema.Struct({
  Id: Schema.NonEmptyString,
  DomainName: Schema.NonEmptyString,
});

export const readCloudFrontDistributionFixture = Effect.fn(
  "CloudFrontIntegration.readDistributionFixture",
)(function* () {
  const state = yield* ResourceStateStore;
  const resources = yield* state.loadResources(fixture);

  return yield* Arr.findFirst(
    resources,
    ({ key }) => key.logicalId === "Distribution",
  ).pipe(
    Option.map(({ outputs }) =>
      Schema.decodeUnknownEffect(fixtureOutputs)(outputs),
    ),
    Effect.transposeOption,
  );
});

/**
 * Keep this stack and its state between live tests. Its initial declaration
 * also describes the disabled fixture created before CloudFront had a policy.
 * Pass that fixture's ID on each apply to retain the original adoption choice.
 *
 * @see ../../docs/development/testing.md (Serve S3 content through the CloudFront fixture)
 */
export const cloudFrontDistributionFixture = Effect.fn(
  "CloudFrontIntegration.distributionFixture",
)(function* (configuration?: AWSDistributionProps["DistributionConfig"]) {
  const stacks = yield* ResourceStackOperations;
  const environment = yield* AwsEnvironment;
  const expected = yield* Config.schema(
    AwsAccountId,
    "NOMOSS_AWS_INTEGRATION_ACCOUNT",
  );
  const adoptedId = yield* Config.option(
    Config.NonEmptyString("NOMOSS_AWS_INTEGRATION_CLOUDFRONT_DISTRIBUTION_ID"),
  );
  const caller = yield* environment.resolve();

  yield* Effect.fail(
    new CloudFrontFixtureAccountMismatch({
      message:
        "Select the isolated AWS integration account before applying the CloudFront fixture.",
    }),
  ).pipe(Effect.when(Effect.succeed(caller.account !== expected)));

  const saved = yield* readCloudFrontDistributionFixture().pipe(
    Effect.when(Effect.succeed(configuration === undefined)),
    Effect.map(Option.flatten),
  );

  const apply = () =>
    stacks
      .Stack(
        fixture,
        declaration(configuration ?? initial, expected, adoptedId),
      )
      .pipe(
        Effect.flatMap(stacks.apply),
        Effect.map(({ outputs }) => outputs),
      );

  return yield* Option.match(saved, { onSome: Effect.succeed, onNone: apply });
});
