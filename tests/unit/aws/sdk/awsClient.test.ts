import { expect, it, layer } from "@effect/vitest";
import {
  awsAssumeRoleCredentialsLayer,
  awsClientConfigLayerFromProvider,
} from "@nomoss/aws-credentials";
import { makeAcceptPrimaryEmailUpdate } from "@nomoss/aws-sdk/account";
import {
  AccessDeniedException,
  ConflictException,
} from "@nomoss/aws-sdk/account/schemas";
import { makeACMClient } from "@nomoss/aws-sdk/acm";
import { makeAPIGatewayClient } from "@nomoss/aws-sdk/apigateway";
import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import { makeAutoScalingClient } from "@nomoss/aws-sdk/auto-scaling";
import { makeCloudControlClient } from "@nomoss/aws-sdk/cloudcontrol";
import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import { makeGetPackageVersionAsset } from "@nomoss/aws-sdk/codeartifact";
import { makeVerifySession } from "@nomoss/aws-sdk/codecatalyst";
import { makeCognitoIdentityClient } from "@nomoss/aws-sdk/cognito-identity";
import { makeSendApiAsset } from "@nomoss/aws-sdk/dataexchange";
import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import { makeOrganizationsClient } from "@nomoss/aws-sdk/organizations";
import { makeS3Client } from "@nomoss/aws-sdk/s3";
import { awsClientLayer } from "@nomoss/aws-sdk-core";
import {
  AwsBearerToken,
  AwsCredentials,
  AwsRegion,
  AwsRetryOptions,
  awsCredentialProviderLayer,
} from "@nomoss/aws-sdk-core/config";
import { AwsRegionName } from "@nomoss/aws-sdk-core/model";
import {
  Clock,
  ConfigProvider,
  DateTime,
  Deferred,
  Effect,
  Layer,
  Match,
  Option,
  Record,
  Redacted,
  Ref,
  Schema,
  String as Str,
  Stream,
  Struct,
} from "effect";
import {
  Headers,
  HttpClient,
  HttpClientRequest,
  HttpClientResponse,
} from "effect/http";
import { TestClock } from "effect/testing";

const identifier = "https://sqs.us-west-2.amazonaws.com/123456789012/created";
const role = "arn:aws:iam::123456789012:role/Deployment";

const recoveryLayer = Layer.unwrap(
  Effect.gen(function* () {
    const acceptedPayload = yield* Ref.make(Option.none<string>());
    const source = awsCredentialProviderLayer(() =>
      Effect.succeed(
        Schema.decodeSync(AwsCredentials)({
          accessKeyId: "AKIDSOURCE",
          secretAccessKey: "fixture-source-secret",
        }),
      ),
    );

    const assumeRole = Effect.fnUntraced(function* (
      payload: string,
      authorization: string,
      renewed: boolean,
    ) {
      const form = new URLSearchParams(payload);
      const allowed =
        authorization.startsWith("AWS4-HMAC-SHA256 Credential=AKIDSOURCE/") &&
        form.get("Action") === "AssumeRole" &&
        form.get("RoleArn") === role;
      const session = Match.value(renewed).pipe(
        Match.when(true, () => ({
          key: "AKIDSECONDREQUEST",
          token: "renewed-session",
          seconds: 3600,
        })),
        Match.orElse(() => ({
          key: "AKIDFIRSTREQUEST",
          token: "initial-session",
          seconds: 1,
        })),
      );
      const expiration = DateTime.formatIso(
        DateTime.add(yield* DateTime.now, { seconds: session.seconds }),
      );

      return Match.value(allowed).pipe(
        Match.when(
          true,
          () =>
            new Response(
              `<AssumeRoleResponse><AssumeRoleResult><Credentials><AccessKeyId>${session.key}</AccessKeyId><SecretAccessKey>fixture-secret</SecretAccessKey><SessionToken>${session.token}</SessionToken><Expiration>${expiration}</Expiration></Credentials></AssumeRoleResult></AssumeRoleResponse>`,
            ),
        ),
        Match.orElse(() => new Response(null, { status: 403 })),
      );
    });

    // The service commits the creation before returning an unavailable
    // response. It returns the existing resource only for the same request
    // signed with the renewed session.
    const http = HttpClient.make((request, url) =>
      Effect.gen(function* () {
        const payload = Match.value(request.body).pipe(
          Match.tag("Uint8Array", ({ body }) => new TextDecoder().decode(body)),
          Match.orElse(() => ""),
        );
        const previous = yield* Ref.get(acceptedPayload);
        const authorization = request.headers.authorization ?? "";
        const reply = yield* Match.value(url.hostname).pipe(
          Match.when("sts.us-west-2.amazonaws.com", () =>
            assumeRole(payload, authorization, Option.isSome(previous)),
          ),
          Match.orElse(() =>
            recover(
              payload,
              request.headers["x-amz-security-token"],
              authorization,
              previous,
            ),
          ),
        );

        return HttpClientResponse.fromWeb(request, reply);
      }),
    );

    const recover = Effect.fnUntraced(function* (
      payload: string,
      sessionToken: string | undefined,
      authorization: string,
      previous: Option.Option<string>,
    ) {
      const status = Option.match(previous, {
        onNone: () =>
          Match.value(
            authorization.startsWith(
              "AWS4-HMAC-SHA256 Credential=AKIDFIRSTREQUEST/",
            ) &&
              sessionToken === "initial-session" &&
              /"ClientToken":"[^"]+"/.test(payload),
          ).pipe(
            Match.when(true, () => 503),
            Match.orElse(() => 400),
          ),
        onSome: (previousPayload) =>
          Match.value(
            authorization.startsWith(
              "AWS4-HMAC-SHA256 Credential=AKIDSECONDREQUEST/",
            ) &&
              authorization.includes("/us-west-2/") &&
              sessionToken === "renewed-session" &&
              payload === previousPayload,
          ).pipe(
            Match.when(true, () => 200),
            Match.orElse(() => 409),
          ),
      });
      yield* Ref.set(acceptedPayload, Option.some(payload)).pipe(
        Effect.when(Effect.succeed(status === 503)),
      );

      return Match.value(status).pipe(
        Match.when(200, () =>
          Response.json({
            ProgressEvent: {
              TypeName: "AWS::SQS::Queue",
              Identifier: identifier,
              OperationStatus: "SUCCESS",
            },
          }),
        ),
        Match.when(503, () =>
          Response.json(
            {},
            {
              status: 503,
              headers: { "retry-after": "1" },
            },
          ),
        ),
        Match.orElse((status) => Response.json({}, { status })),
      );
    });

    const configuration = awsClientConfigLayerFromProvider.pipe(
      Layer.provide([
        awsAssumeRoleCredentialsLayer("us-west-2", {
          RoleArn: role,
          RoleSessionName: "deployment",
        }).pipe(Layer.provide(source)),
        Layer.succeed(AwsRegion, Option.some(AwsRegionName.make("us-west-2"))),
      ]),
    );

    return awsClientLayer.pipe(
      Layer.provide(configuration),
      Layer.provide(Layer.succeed(HttpClient.HttpClient, http)),
    );
  }),
);

layer(recoveryLayer, { excludeTestServices: true })(
  "AWS credential renewal",
  (it) => {
    it.effect(
      "A resource creation recovers its accepted result after STS renews the assumed role",
      () =>
        Effect.gen(function* () {
          const client = yield* makeCloudControlClient;
          const result = yield* client.createResource({
            TypeName: "AWS::SQS::Queue",
            DesiredState: '{"QueueName":"created"}',
          });

          expect(result.ProgressEvent).toMatchObject({
            Identifier: identifier,
            OperationStatus: "SUCCESS",
          });
        }),
    );
  },
);

const previewConfiguration = Layer.provide(awsClientConfigLayerFromProvider, [
  awsCredentialProviderLayer(() =>
    Effect.succeed(
      Schema.decodeSync(AwsCredentials)({
        accessKeyId: "AKIDREPORTS",
        secretAccessKey: "fixture-reports-secret",
      }),
    ),
  ),
  Layer.succeed(AwsRegion, Option.some(AwsRegionName.make("us-west-2"))),
]);

const adaptiveConfiguration = previewConfiguration.pipe(
  Layer.provide(
    Layer.succeed(AwsRetryOptions, {
      retryMode: "adaptive",
      maxAttempts: 8,
    }),
  ),
);

const pool = {
  IdentityPoolId: "us-west-2:11111111-1111-1111-1111-111111111111",
  MaxResults: 60,
};

// These calls run in sequence. The test clock advances by each requested
// delay so the HTTP fixture observes the time of every signed attempt.
// See refs/effect/packages/effect/src/testing/TestClock.ts (adjust).
const retryClock = TestClock.testClockWith((clock) =>
  Effect.succeed({
    currentTimeMillis: clock.currentTimeMillis,
    currentTimeMillisUnsafe: () => clock.currentTimeMillisUnsafe(),
    currentTimeNanos: clock.currentTimeNanos,
    currentTimeNanosUnsafe: () => clock.currentTimeNanosUnsafe(),
    monotonicTimeNanos: clock.monotonicTimeNanos,
    monotonicTimeNanosUnsafe: () => clock.monotonicTimeNanosUnsafe(),
    sleep: clock.adjust.bind(clock),
  }),
);

const cognitoFixture = Effect.fnUntraced(function* (
  reply: (attempt: number) => Response,
  firstResponseDelay = 0,
) {
  const sends = yield* Ref.make<ReadonlyArray<number>>([]);

  const http = HttpClient.make((request) =>
    Effect.gen(function* () {
      const now = yield* Clock.currentTimeMillis;
      const attempts = yield* Ref.updateAndGet(sends, (times) => [
        ...times,
        now,
      ]);

      yield* Effect.sleep(firstResponseDelay).pipe(
        Effect.when(Effect.succeed(attempts.length === 1)),
      );

      const response = Match.value(request.headers["x-amz-target"]).pipe(
        Match.when("AWSCognitoIdentityService.ListIdentities", () =>
          reply(attempts.length),
        ),
        Match.when("AWSCognitoIdentityService.DeleteIdentities", () =>
          Response.json({}),
        ),
        Match.orElse(() => new Response(null, { status: 404 })),
      );

      return HttpClientResponse.fromWeb(request, response);
    }),
  );

  const runtime = Layer.provide(awsClientLayer, [
    adaptiveConfiguration,
    Layer.succeed(HttpClient.HttpClient, http),
  ]);

  return { runtime, sends };
});

it.effect(
  "A Cognito throttle delays retries and deletes for one pool until successful calls restore its rate",
  () =>
    Effect.gen(function* () {
      const { runtime, sends } = yield* cognitoFixture(
        (attempt) =>
          Match.value(attempt).pipe(
            Match.when(1, () =>
              Response.json(
                { __type: "TooManyRequestsException" },
                { status: 429 },
              ),
            ),
            Match.when(2, () => Response.json({ NextToken: "page2" })),
            Match.orElse(() => Response.json({})),
          ),
        2000,
      );

      const [client, other] = yield* Effect.all([
        makeCognitoIdentityClient,
        makeCognitoIdentityClient,
      ]).pipe(Effect.provide(runtime));

      const page = yield* client.listIdentities(pool);

      expect(page.NextToken).toBe("page2");

      yield* other.listIdentities({
        ...pool,
        IdentityPoolId: "us-west-2:22222222-2222-2222-2222-222222222222",
      });

      yield* client.deleteIdentities({
        IdentityIdsToDelete: ["us-west-2:aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa"],
      });

      yield* client.listIdentities({ ...pool, NextToken: page.NextToken });

      const [first, retry, independent, deletion, nextPage] =
        yield* Ref.get(sends);

      expect(first).toBe(0);
      expect(retry).toBeGreaterThanOrEqual(4000);
      expect(independent).toBe(retry);

      expect(deletion).toBeGreaterThan(retry);
      expect(nextPage - deletion).toBeLessThan(deletion - retry);
    }).pipe(Effect.provideServiceEffect(Clock.Clock, retryClock)),
);

it.effect(
  "Cognito honors Retry-After and returns the eighth throttle even when only the error name identifies it",
  () =>
    Effect.gen(function* () {
      const { runtime, sends } = yield* cognitoFixture((attempt) =>
        Response.json(
          { __type: "TooManyRequestsException", message: "slow down" },
          {
            status: 400,
            headers: {
              "retry-after": "4",
              "x-amzn-requestid": String(attempt),
            },
          },
        ),
      );

      const client = yield* makeCognitoIdentityClient.pipe(
        Effect.provide(runtime),
      );

      const error = yield* client.listIdentities(pool).pipe(Effect.flip);

      expect(error).toMatchObject({
        _tag: "AwsServiceError",
        code: "TooManyRequestsException",
        message: "slow down",
        requestId: "8",
      });

      const attempts = yield* Ref.get(sends);

      expect(attempts).toHaveLength(8);
      expect(attempts[1]).toBeGreaterThanOrEqual(4000);
    }).pipe(Effect.provideServiceEffect(Clock.Clock, retryClock)),
);

it.effect(
  "Organization policy inventory recovers from an AWS HTTP 400 throttle",
  () =>
    Effect.gen(function* () {
      const requests = yield* Ref.make(0);
      const policy = {
        Id: "p-abcdefgh",
        Arn: "arn:aws:organizations::123456789012:policy/o-exampleorgid/service_control_policy/p-abcdefgh",
        Name: "AccountRestrictions",
        Type: "SERVICE_CONTROL_POLICY",
        AwsManaged: false,
      };
      const http = HttpClient.make((request) =>
        Ref.updateAndGet(requests, (count) => count + 1).pipe(
          Effect.map((count) =>
            Match.value(count).pipe(
              Match.when(1, () =>
                Response.json(
                  { __type: "TooManyRequestsException", message: "slow down" },
                  { status: 400 },
                ),
              ),
              Match.orElse(() => Response.json({ Policies: [policy] })),
            ),
          ),
          Effect.map((response) =>
            HttpClientResponse.fromWeb(request, response),
          ),
        ),
      );
      const runtime = awsClientLayer.pipe(
        Layer.provide(previewConfiguration),
        Layer.provide(Layer.succeed(HttpClient.HttpClient, http)),
      );
      const client = yield* makeOrganizationsClient.pipe(
        Effect.provide(runtime),
      );

      const result = yield* client.listPolicies({
        Filter: "SERVICE_CONTROL_POLICY",
      });

      expect(result.Policies).toEqual([policy]);
    }).pipe(Effect.provideServiceEffect(Clock.Clock, retryClock)),
);

it.effect("Cognito returns a permanent rejection on the first attempt", () =>
  Effect.gen(function* () {
    const { runtime, sends } = yield* cognitoFixture(() =>
      Response.json({ __type: "NotAuthorizedException" }, { status: 400 }),
    );

    const client = yield* makeCognitoIdentityClient.pipe(
      Effect.provide(runtime),
    );

    const error = yield* client.listIdentities(pool).pipe(Effect.flip);

    expect(error).toMatchObject({ code: "NotAuthorizedException" });
    expect(yield* Ref.get(sends)).toEqual([0]);
  }).pipe(Effect.provideServiceEffect(Clock.Clock, retryClock)),
);

it.effect("CodeCatalyst requires the token supplied for the call", () =>
  Effect.gen(function* () {
    const http = HttpClient.make((request) =>
      Effect.sync(() => {
        expect(request.headers.authorization).toBe("Bearer session-token");
        return HttpClientResponse.fromWeb(
          request,
          Response.json({ identity: "member" }),
        );
      }),
    );
    const verify = yield* makeVerifySession().pipe(
      Effect.provide(
        Layer.provide(awsClientLayer, [
          previewConfiguration,
          Layer.succeed(HttpClient.HttpClient, http),
        ]),
      ),
    );

    const missing = yield* verify({}).pipe(Effect.flip);
    expect(missing._tag).toBe("AwsClientConfigurationError");

    const result = yield* verify({}).pipe(
      Effect.provideService(
        AwsBearerToken,
        Option.some(Redacted.make("session-token")),
      ),
    );
    expect(result.identity).toBe("member");
  }),
);

it.effect(
  "Data Exchange forwards the API asset headers, query and raw text",
  () =>
    Effect.gen(function* () {
      const http = HttpClient.make((request, url) =>
        Effect.sync(() => {
          expect(url.hostname).toBe(
            "api-fulfill.dataexchange.us-west-2.amazonaws.com",
          );
          expect(url.searchParams.get("filter")).toBe("a+b");
          expect(request.headers["x-amzn-dataexchange-asset-id"]).toBe("asset");
          expect(request.headers["x-amzn-dataexchange-header-x-report"]).toBe(
            "sales",
          );
          expect(request.headers.authorization).toContain(
            "x-amzn-dataexchange-header-x-report",
          );
          expect(
            request.body._tag === "Uint8Array" &&
              new TextDecoder().decode(request.body.body),
          ).toBe("raw request");
          return HttpClientResponse.fromWeb(
            request,
            new Response("raw response", {
              headers: { "x-page": "2" },
            }),
          );
        }),
      );
      const send = yield* makeSendApiAsset().pipe(
        Effect.provide(
          Layer.provide(awsClientLayer, [
            previewConfiguration,
            Layer.succeed(HttpClient.HttpClient, http),
          ]),
        ),
      );
      const result = yield* send({
        AssetId: "asset",
        DataSetId: "dataset",
        RevisionId: "revision",
        QueryStringParameters: { filter: "a+b" },
        RequestHeaders: { "X-Report": "sales" },
        Body: "raw request",
      });

      expect(result.Body).toBe("raw response");
      expect(result.ResponseHeaders?.["x-page"]).toBe("2");
    }),
);

it.effect(
  "A CodeArtifact download exposes the package revision before reading the file",
  () =>
    Effect.gen(function* () {
      const readFile = yield* Deferred.make<void>();
      const bytes = Uint8Array.of(0, 255, 10);
      const http = HttpClient.make((request) =>
        Stream.fromEffect(
          Deferred.await(readFile).pipe(Effect.map(() => bytes)),
        ).pipe(
          Stream.toReadableStreamEffect<Uint8Array>(),
          Effect.map((body) =>
            HttpClientResponse.fromWeb(
              request,
              new Response(body, {
                headers: {
                  "content-type": "application/octet-stream",
                  "x-assetname": "bundle.tgz",
                  "x-packageversionrevision": "rev-1",
                },
              }),
            ),
          ),
        ),
      );

      const getAsset = yield* makeGetPackageVersionAsset().pipe(
        Effect.provide(
          Layer.provide(awsClientLayer, [
            previewConfiguration,
            Layer.succeed(HttpClient.HttpClient, http),
          ]),
        ),
      );
      const result = yield* getAsset({
        domain: "packages",
        repository: "internal",
        format: "npm",
        package: "bundle",
        packageVersion: "1.0.0",
        asset: "bundle.tgz",
      });

      expect(result.assetName).toBe("bundle.tgz");
      expect(result.packageVersionRevision).toBe("rev-1");
      yield* Deferred.succeed(readFile, undefined);
      expect(yield* result.asset.pipe(Stream.runCollect)).toEqual([bytes]);
    }).pipe(Effect.scoped),
);

it.effect(
  "An Account email update distinguishes denied access and conflicts and preserves validation details",
  () =>
    Effect.forEach(
      [
        {
          code: "AccessDeniedException",
          status: 403,
          fields: {},
        },
        {
          code: "ConflictException",
          status: 409,
          fields: {},
        },
        {
          code: "ValidationException",
          status: 400,
          fields: {
            fieldList: [{ name: "Otp", message: "The code has expired." }],
          },
        },
      ],
      ({ code, status, fields }) =>
        Effect.gen(function* () {
          const http = HttpClient.make((request) =>
            Effect.succeed(
              HttpClientResponse.fromWeb(
                request,
                Response.json(
                  {
                    message: "The primary email update was rejected.",
                    errorType: null,
                    ...fields,
                  },
                  {
                    status,
                    headers: {
                      "x-amzn-errortype": `com.amazonaws.account#${code}:client`,
                    },
                  },
                ),
              ),
            ),
          );
          const acceptUpdate = yield* makeAcceptPrimaryEmailUpdate().pipe(
            Effect.provide(
              Layer.provide(awsClientLayer, [
                previewConfiguration,
                Layer.succeed(HttpClient.HttpClient, http),
              ]),
            ),
          );

          const failure = yield* acceptUpdate({
            AccountId: "123456789012",
            PrimaryEmail: "billing@example.com",
            Otp: "ABC123",
          }).pipe(Effect.flip);

          expect(failure).toMatchObject({
            _tag: "AwsServiceError",
            operation: "AcceptPrimaryEmailUpdate",
            modeledName: code,
          });
          expect(failure).toHaveProperty("details", {
            message: "The primary email update was rejected.",
            ...fields,
          });
        }),
      { discard: true },
    ).pipe(
      Effect.tap(() =>
        Effect.sync(() => {
          expect(ConflictException).toBe(AccessDeniedException);
        }),
      ),
    ),
);

const addressFlags = ["AWS_USE_FIPS_ENDPOINT", "AWS_USE_DUALSTACK_ENDPOINT"];

it.effect(
  "A certificate operator can read the expiry policy at a custom URL with FIPS or dual stack enabled",
  () =>
    Effect.gen(function* () {
      const customUrl = "https://example.com";
      const http = HttpClient.make((request, url) => {
        const accepted =
          url.origin === customUrl &&
          request.headers.authorization?.includes(
            "/us-west-2/acm/aws4_request",
          );
        const response = Match.value(Boolean(accepted)).pipe(
          Match.when(true, () =>
            Response.json({ ExpiryEvents: { DaysBeforeExpiry: 30 } }),
          ),
          Match.orElse(() => new Response(null, { status: 403 })),
        );

        return Effect.succeed(HttpClientResponse.fromWeb(request, response));
      });
      const client = yield* makeACMClient.pipe(
        Effect.provide(
          Layer.provide(awsClientLayer, [
            previewConfiguration,
            Layer.succeed(HttpClient.HttpClient, http),
          ]),
        ),
      );

      yield* Effect.forEach(
        addressFlags,
        (flag) =>
          client.getAccountConfiguration({}).pipe(
            Effect.provideService(
              ConfigProvider.ConfigProvider,
              ConfigProvider.fromUnknown({
                AWS_ENDPOINT_URL: customUrl,
                [flag]: "true",
              }),
            ),
            Effect.map((result) =>
              expect(result.ExpiryEvents?.DaysBeforeExpiry).toBe(30),
            ),
          ),
        { discard: true },
      );
    }),
);

it.effect(
  "An IAM administrator can read the global account summary and a custom URL with either flag is rejected",
  () =>
    Effect.gen(function* () {
      const requests = yield* Ref.make(0);
      const http = HttpClient.make((request, url) =>
        Effect.gen(function* () {
          yield* Ref.update(requests, (count) => count + 1);

          const accepted =
            url.origin === "https://iam.amazonaws.com" &&
            request.headers.authorization?.includes(
              "/us-east-1/iam/aws4_request",
            );
          const response = Match.value(Boolean(accepted)).pipe(
            Match.when(
              true,
              () =>
                new Response(
                  "<GetAccountSummaryResponse><GetAccountSummaryResult><SummaryMap><entry><key>Users</key><value>3</value></entry></SummaryMap></GetAccountSummaryResult></GetAccountSummaryResponse>",
                ),
            ),
            Match.orElse(() => new Response(null, { status: 403 })),
          );

          return HttpClientResponse.fromWeb(request, response);
        }),
      );
      const client = yield* makeIAMClient.pipe(
        Effect.provide(
          Layer.provide(awsClientLayer, [
            previewConfiguration,
            Layer.succeed(HttpClient.HttpClient, http),
          ]),
        ),
      );

      const summary = yield* client
        .getAccountSummary({})
        .pipe(
          Effect.provideService(
            ConfigProvider.ConfigProvider,
            ConfigProvider.fromUnknown({}),
          ),
        );
      expect(summary.SummaryMap?.Users).toBe(3);

      yield* Effect.forEach(
        addressFlags,
        (flag) =>
          client.getAccountSummary({}).pipe(
            Effect.provideService(
              ConfigProvider.ConfigProvider,
              ConfigProvider.fromUnknown({
                AWS_ENDPOINT_URL: "https://example.com",
                [flag]: "true",
              }),
            ),
            Effect.flip,
            Effect.map((failure) =>
              expect(failure).toMatchObject({ _tag: "AwsRequestError" }),
            ),
          ),
        { discard: true },
      );
      expect(yield* Ref.get(requests)).toBe(1);
    }),
);

it.effect(
  "A distribution owner can read CloudFront ownership tags by ARN",
  () =>
    Effect.gen(function* () {
      const distributionArn =
        "arn:aws:cloudfront::123456789012:distribution/E1REPORTS";
      const http = HttpClient.make((request, url) => {
        const accepted =
          url.origin === "https://cloudfront.amazonaws.com" &&
          url.pathname === "/2020-05-31/tagging" &&
          url.searchParams.get("Resource") === distributionArn &&
          request.headers.authorization?.includes(
            "/us-east-1/cloudfront/aws4_request",
          );
        const reply = Match.value(Boolean(accepted)).pipe(
          Match.when(
            true,
            () =>
              new Response(
                "<Tags><Items><Tag><Key>Owner</Key><Value>Reports</Value></Tag></Items></Tags>",
              ),
          ),
          Match.orElse(() => new Response(null, { status: 403 })),
        );

        return Effect.succeed(HttpClientResponse.fromWeb(request, reply));
      });
      const client = yield* makeCloudFrontClient.pipe(
        Effect.provide(
          Layer.provide(awsClientLayer, [
            previewConfiguration,
            Layer.succeed(HttpClient.HttpClient, http),
          ]),
        ),
      );

      const result = yield* client.listTagsForResource({
        Resource: distributionArn,
      });
      expect(result.Tags.Items).toContainEqual({
        Key: "Owner",
        Value: "Reports",
      });
    }).pipe(
      Effect.provideService(
        ConfigProvider.ConfigProvider,
        ConfigProvider.fromUnknown({}),
      ),
    ),
);

it.effect(
  "An EC2 operator can read the desired capacity of a named Auto Scaling group",
  () =>
    Effect.gen(function* () {
      const groupName = "reports-workers";
      const http = HttpClient.make((request, url) => {
        const form = Match.value(request.body).pipe(
          Match.tag(
            "Uint8Array",
            ({ body }) => new URLSearchParams(new TextDecoder().decode(body)),
          ),
          Match.orElse(() => new URLSearchParams()),
        );
        const accepted =
          url.origin === "https://autoscaling.us-west-2.amazonaws.com" &&
          form.get("Action") === "DescribeAutoScalingGroups" &&
          form.get("AutoScalingGroupNames.member.1") === groupName &&
          request.headers.authorization?.includes(
            "/us-west-2/autoscaling/aws4_request",
          );
        const reply = Match.value(Boolean(accepted)).pipe(
          Match.when(
            true,
            () =>
              new Response(
                `<DescribeAutoScalingGroupsResponse><DescribeAutoScalingGroupsResult><AutoScalingGroups><member><AutoScalingGroupName>${groupName}</AutoScalingGroupName><MinSize>1</MinSize><MaxSize>5</MaxSize><DesiredCapacity>3</DesiredCapacity><DefaultCooldown>300</DefaultCooldown><AvailabilityZones><member>us-west-2a</member></AvailabilityZones><HealthCheckType>EC2</HealthCheckType><CreatedTime>2026-01-01T00:00:00Z</CreatedTime></member></AutoScalingGroups></DescribeAutoScalingGroupsResult></DescribeAutoScalingGroupsResponse>`,
              ),
          ),
          Match.orElse(() => new Response(null, { status: 403 })),
        );

        return Effect.succeed(HttpClientResponse.fromWeb(request, reply));
      });
      const client = yield* makeAutoScalingClient.pipe(
        Effect.provide(
          Layer.provide(awsClientLayer, [
            previewConfiguration,
            Layer.succeed(HttpClient.HttpClient, http),
          ]),
        ),
      );

      const result = yield* client.describeAutoScalingGroups({
        AutoScalingGroupNames: [groupName],
      });
      expect(result.AutoScalingGroups).toMatchObject([
        { AutoScalingGroupName: groupName, DesiredCapacity: 3 },
      ]);
    }).pipe(
      Effect.provideService(
        ConfigProvider.ConfigProvider,
        ConfigProvider.fromUnknown({}),
      ),
    ),
);

const bucketName = "reports-provisioning";
const bucketUrl = `https://${bucketName}.s3.us-west-2.amazonaws.com/`;
const bucketLocation = `/${bucketName}`;

const bucketLifecycleLayer = Layer.provide(awsClientLayer, [
  previewConfiguration,
  Layer.effect(
    HttpClient.HttpClient,
    Effect.gen(function* () {
      const exists = yield* Ref.make(false);

      return HttpClient.make((request, url) =>
        Effect.gen(function* () {
          const knownBucket =
            url.href === bucketUrl &&
            request.headers.authorization?.includes(
              "/us-west-2/s3/aws4_request",
            );
          const present = yield* Ref.get(exists);
          const result = Match.value({
            knownBucket,
            method: request.method,
            present,
          }).pipe(
            Match.when({ knownBucket: true, method: "PUT" }, () => ({
              present: true,
              reply: new Response(null, {
                headers: { location: bucketLocation },
              }),
            })),
            Match.when(
              { knownBucket: true, method: "HEAD", present: true },
              () => ({
                present,
                reply: new Response(null, {
                  headers: { "x-amz-bucket-region": "us-west-2" },
                }),
              }),
            ),
            Match.when({ knownBucket: true, method: "HEAD" }, () => ({
              present,
              reply: new Response(null, { status: 404 }),
            })),
            Match.when({ knownBucket: true, method: "DELETE" }, () => ({
              present: false,
              reply: new Response(null, { status: 204 }),
            })),
            Match.orElse(() => ({
              present,
              reply: new Response(null, { status: 403 }),
            })),
          );
          yield* Ref.set(exists, result.present);

          return HttpClientResponse.fromWeb(request, result.reply);
        }),
      );
    }),
  ),
]);

it.effect(
  "A provisioned report bucket can be found and its removal confirmed",
  () =>
    Effect.gen(function* () {
      const client = yield* makeS3Client;
      const identity = { Bucket: bucketName };

      const created = yield* client.createBucket({
        ...identity,
        CreateBucketConfiguration: { LocationConstraint: "us-west-2" },
      });
      expect(created.Location).toBe(bucketLocation);
      expect((yield* client.headBucket(identity)).BucketRegion).toBe(
        "us-west-2",
      );

      yield* client.deleteBucket(identity);
      const missing = yield* client.headBucket(identity).pipe(Effect.flip);
      expect(missing).toMatchObject({ statusCode: 404 });
    }).pipe(Effect.provide(bucketLifecycleLayer)),
);

const inventoryKey = { Bucket: "reports", Key: "inventory.csv" };
const originalReport = "sku,count\nSKU-001,3\n";
const revisedReport = "sku,count\nSKU-001,4\n";

it.effect(
  "A report reader can open an S3 object through an access point or Outposts ARN and forbid reads in another region",
  () =>
    Effect.scoped(
      Effect.gen(function* () {
        const accessPoint =
          "arn:aws:s3:us-east-1:123456789012:accesspoint:reports";
        const outpost =
          "arn:aws:s3-outposts:us-west-2:123456789012:outpost/op-01234567890123456/accesspoint/reports";
        const reports: Readonly<
          Record<string, { scope: string; body: string }>
        > = {
          "https://reports-123456789012.s3-accesspoint.us-east-1.amazonaws.com/inventory.csv":
            {
              scope: "/us-east-1/s3/aws4_request",
              body: originalReport,
            },
          "https://reports-123456789012.op-01234567890123456.s3-outposts.us-west-2.amazonaws.com/inventory.csv":
            {
              scope: "/s3-outposts/aws4_request",
              body: revisedReport,
            },
        };
        const requests = yield* Ref.make(0);
        const http = HttpClient.make((request, url) =>
          Effect.gen(function* () {
            yield* Ref.update(requests, (count) => count + 1);

            const authorization = request.headers.authorization ?? "";
            const reply = Record.get(reports, url.origin + url.pathname).pipe(
              Option.filter(({ scope }) => authorization.includes(scope)),
              Option.match({
                onSome: ({ body }) => new Response(body),
                onNone: () => new Response(null, { status: 403 }),
              }),
            );
            return HttpClientResponse.fromWeb(request, reply);
          }),
        );
        const client = yield* makeS3Client.pipe(
          Effect.provide(
            awsClientLayer.pipe(
              Layer.provide([
                previewConfiguration,
                Layer.succeed(HttpClient.HttpClient, http),
              ]),
            ),
          ),
        );
        const read = (bucket: string) =>
          client.getObject({ Bucket: bucket, Key: "inventory.csv" }).pipe(
            Effect.flatMap(({ Body }) =>
              Body.pipe(
                Stream.decodeText(),
                Stream.runFold(
                  () => "",
                  (text, part) => text + part,
                ),
              ),
            ),
          );

        expect(yield* read(accessPoint)).toBe(originalReport);
        expect(yield* read(outpost)).toBe(revisedReport);

        const failure = yield* read(accessPoint).pipe(
          Effect.provideService(
            ConfigProvider.ConfigProvider,
            ConfigProvider.fromUnknown({ AWS_S3_USE_ARN_REGION: "false" }),
          ),
          Effect.flip,
        );
        expect(failure).toMatchObject({ _tag: "AwsRequestError" });
        expect(yield* Ref.get(requests)).toBe(2);
      }).pipe(
        Effect.provideService(
          ConfigProvider.ConfigProvider,
          ConfigProvider.fromUnknown({}),
        ),
      ),
    ),
);

const readReport = (published: Ref.Ref<string>) =>
  Ref.get(published).pipe(Effect.map((content) => new Response(content)));

const readPublishedInventory = Effect.fnUntraced(function* () {
  const { getObject } = yield* makeS3Client;
  const { Body } = yield* getObject(inventoryKey);

  return yield* Body.pipe(
    Stream.decodeText(),
    Stream.runFold(
      () => "",
      (text, part) => text + part,
    ),
  );
}, Effect.scoped);

const reportRetryLayer = Layer.provide(awsClientLayer, [
  previewConfiguration,
  Layer.effect(
    HttpClient.HttpClient,
    Effect.gen(function* () {
      const pending = yield* Ref.make(originalReport);
      const published = yield* Ref.make("");
      const writeReport = Effect.fnUntraced(function* (
        request: HttpClientRequest.HttpClientRequest,
      ) {
        const content = Match.value(request.body).pipe(
          Match.tag("Uint8Array", ({ body }) => new TextDecoder().decode(body)),
          Match.orElse(() => ""),
        );
        const previous = yield* Ref.getAndSet(published, content);
        const first = previous === "";

        // S3 stored the first report, but the response failed. The next
        // source revision must wait for a new publication.
        yield* Ref.set(pending, revisedReport).pipe(
          Effect.when(Effect.succeed(first)),
        );

        const status = Match.value(first).pipe(
          Match.when(true, () => 503),
          Match.orElse(() => 200),
        );

        return new Response(null, { status });
      });
      const prepareReport = (request: HttpClientRequest.HttpClientRequest) =>
        Ref.get(pending).pipe(
          Effect.map((content) =>
            HttpClientRequest.bodyText(request, content, "text/csv"),
          ),
        );

      return HttpClient.make((request) =>
        Match.value(request.method).pipe(
          Match.when("PUT", () => writeReport(request)),
          Match.when("GET", () => readReport(published)),
          Match.orElse(() => Effect.die("Unexpected S3 operation")),
          Effect.map((reply) => HttpClientResponse.fromWeb(request, reply)),
        ),
      ).pipe(
        HttpClient.mapRequestEffect((request) =>
          Match.value(request.method).pipe(
            Match.when("PUT", () => prepareReport(request)),
            Match.orElse(() => Effect.succeed(request)),
          ),
        ),
      );
    }),
  ),
]);

layer(reportRetryLayer, { excludeTestServices: true })(
  "Inventory publication retries",
  (it) => {
    it.effect(
      "An inventory retry publishes the original report after the source changes",
      () =>
        Effect.gen(function* () {
          const { putObject } = yield* makeS3Client;

          yield* putObject(
            Struct.assign(inventoryKey, {
              Body: new TextEncoder().encode(originalReport),
            }),
          );

          expect(yield* readPublishedInventory()).toBe(originalReport);
        }),
    );
  },
);

const rejectedUploadLayer = Layer.provide(awsClientLayer, [
  adaptiveConfiguration,
  Layer.effect(
    HttpClient.HttpClient,
    Effect.gen(function* () {
      const consumed = yield* Ref.make(false);
      const published = yield* Ref.make(originalReport);
      const writeReport = Effect.fnUntraced(function* (
        request: HttpClientRequest.HttpClientRequest,
      ) {
        const content = yield* Match.value(request.body).pipe(
          Match.tag("Stream", ({ stream }) =>
            stream.pipe(
              Stream.orDie,
              Stream.decodeText(),
              Stream.runFold(
                () => "",
                (text, part) => text + part,
              ),
            ),
          ),
          Match.orElse(() => Effect.die("Expected a streaming upload")),
        );
        const previous = yield* Ref.getAndSet(consumed, true);

        // S3 consumed the replacement before rejecting it. An automatic
        // replay could overwrite the report that inventory readers use.
        yield* Ref.set(published, content).pipe(
          Effect.when(Effect.succeed(previous)),
        );

        return Match.value(previous).pipe(
          Match.when(true, () => new Response()),
          Match.orElse(
            () =>
              new Response("<Error><Code>ServiceUnavailable</Code></Error>", {
                status: 503,
                headers: {
                  "content-type": "application/xml",
                  "x-amz-request-id": "inventory-upload-failed",
                },
              }),
          ),
        );
      });

      return HttpClient.make((request) =>
        Match.value(request.method).pipe(
          Match.when("PUT", () => writeReport(request)),
          Match.when("GET", () => readReport(published)),
          Match.orElse(() => Effect.die("Unexpected S3 operation")),
          Effect.map((reply) => HttpClientResponse.fromWeb(request, reply)),
        ),
      );
    }),
  ),
]);

layer(rejectedUploadLayer, { excludeTestServices: true })(
  "Streamed inventory publication",
  (it) => {
    it.effect(
      "A rejected replacement leaves the previous inventory report available",
      () =>
        Effect.gen(function* () {
          const { putObject } = yield* makeS3Client;
          const bytes = new TextEncoder().encode(revisedReport);

          const failure = yield* putObject(
            Struct.assign(inventoryKey, {
              Body: Stream.make(bytes),
              ContentLength: bytes.byteLength,
            }),
          ).pipe(Effect.flip);

          expect(failure).toMatchObject({
            _tag: "AwsServiceError",
            requestId: "inventory-upload-failed",
          });
          expect(yield* readPublishedInventory()).toBe(originalReport);
        }),
    );
  },
);

const reportMetadataTransportLayer = Layer.effect(
  HttpClient.HttpClient,
  Effect.gen(function* () {
    const stored = yield* Ref.make(Headers.empty);

    // The reader can verify where the figures came from before downloading
    // them only if the producer's metadata survives in the object headers.
    const writeReport = (headers: Headers.Headers) => {
      const objectHeaders = Record.filter<string, string>(
        headers,
        (_, name) =>
          name === "content-type" || Str.startsWith("x-amz-meta-")(name),
      );

      return Ref.set(stored, Headers.fromInput(objectHeaders)).pipe(
        Effect.map(() => new Response()),
      );
    };

    const readReport = () =>
      Ref.get(stored).pipe(
        Effect.map((headers) => new Response(null, { headers })),
      );

    return HttpClient.make((request) =>
      Match.value(request.method).pipe(
        Match.when("PUT", () => writeReport(request.headers)),
        Match.when("HEAD", readReport),
        Match.orElse(() => Effect.succeed(new Response(null, { status: 405 }))),
        Effect.map((reply) => HttpClientResponse.fromWeb(request, reply)),
      ),
    );
  }),
);

const reportMetadataClientLayer = Layer.provide(awsClientLayer, [
  previewConfiguration,
  reportMetadataTransportLayer,
]);

it.effect(
  "An inventory reader identifies the report's producer without downloading the CSV",
  () =>
    Effect.gen(function* () {
      const { putObject, headObject } = yield* makeS3Client;
      const report = { Bucket: "reports", Key: "inventory.csv" };

      yield* putObject(
        Struct.assign(report, {
          Body: new TextEncoder().encode("sku,count\n"),
          ContentType: "text/csv",
          Metadata: { source: "inventory", "content-type": "internal" },
        }),
      );

      const { ContentType, Metadata } = yield* headObject(report);
      const origin = Option.fromUndefinedOr(Metadata?.source).pipe(
        Option.filter(() => ContentType === "text/csv"),
      );

      expect(origin).toEqual(Option.some("inventory"));
    }).pipe(Effect.provide(reportMetadataClientLayer)),
);

const previewInventory = Effect.fnUntraced(function* (Key: string) {
  const { getObject } = yield* makeS3Client;
  const { ContentType, Body } = yield* getObject({ Bucket: "reports", Key });

  return yield* Body.pipe(
    Stream.when(Effect.succeed(ContentType === "text/csv")),
    Stream.decodeText(),
    Stream.splitLines,
    Stream.runHead,
  );
}, Effect.scoped);

it.effect(
  "A regional API import keeps the explicit warning setting when the options map conflicts",
  () => {
    const definition = new TextEncoder().encode(
      '{"openapi":"3.0.1","info":{"title":"Reports","version":"1"},"paths":{}}',
    );

    // The caller's explicit warning setting must survive a conflicting entry
    // in the options map when the import also requests a regional API.
    const http = HttpClient.make((request, url) =>
      Effect.sync(() => {
        const isRegionalImport =
          request.method === "POST" &&
          url.pathname === "/restapis" &&
          url.searchParams.get("mode") === "import" &&
          url.searchParams.get("endpointConfigurationTypes") === "REGIONAL";

        const rejectsWarnings =
          url.searchParams.getAll("failonwarnings").join(",") === "true";

        const response = Match.value(isRegionalImport && rejectsWarnings).pipe(
          Match.when(true, () =>
            Response.json(
              { id: "reports", endpointConfiguration: { types: ["REGIONAL"] } },
              { status: 201 },
            ),
          ),
          Match.orElse(() =>
            Response.json(
              { message: "The import did not receive the requested settings" },
              { status: 400 },
            ),
          ),
        );

        return HttpClientResponse.fromWeb(request, response);
      }),
    );

    return Effect.gen(function* () {
      const api = yield* makeAPIGatewayClient;

      const result = yield* api.importRestApi({
        body: definition,
        failOnWarnings: true,
        parameters: {
          endpointConfigurationTypes: "REGIONAL",
          failonwarnings: "false",
        },
      });

      expect(result).toMatchObject({
        id: "reports",
        endpointConfiguration: { types: ["REGIONAL"] },
      });
    }).pipe(
      Effect.provide(
        Layer.provide(awsClientLayer, [
          previewConfiguration,
          Layer.succeed(HttpClient.HttpClient, http),
        ]),
      ),
    );
  },
);

it.effect(
  "An inventory preview reads the CSV header and releases both CSV and skipped downloads",
  () =>
    Effect.gen(function* () {
      const requests = yield* Ref.make<ReadonlyArray<AbortSignal>>([]);

      const http = HttpClient.make((request, url, signal) =>
        Effect.gen(function* () {
          yield* Ref.update(requests, (signals) => [...signals, signal]);

          const response = Match.value(url.pathname.endsWith(".csv")).pipe(
            Match.when(
              true,
              () =>
                new Response("sku,count\nSKU-001,1\n", {
                  headers: { "content-type": "text/csv" },
                }),
            ),
            Match.orElse(
              () =>
                new Response(
                  new ReadableStream<Uint8Array>(
                    {
                      pull: (controller) =>
                        controller.error(
                          new Error("The preview must skip this body"),
                        ),
                    },
                    { highWaterMark: 0 },
                  ),
                  { headers: { "content-type": "text/plain" } },
                ),
            ),
          );

          return HttpClientResponse.fromWeb(request, response);
        }),
      );

      const previews = yield* Effect.all([
        previewInventory("inventory.csv"),
        previewInventory("summary.txt"),
      ]).pipe(
        Effect.provide(
          Layer.provide(awsClientLayer, [
            previewConfiguration,
            Layer.succeed(HttpClient.HttpClient, http),
          ]),
        ),
      );

      expect(previews).toEqual([Option.some("sku,count"), Option.none()]);
      expect(
        (yield* Ref.get(requests)).map((signal) => signal.aborted),
      ).toEqual([true, true]);
    }),
);

it.effect(
  "An AppSync introspection result distinguishes a required list from its scalar item type",
  () => {
    // AppSync can leave the names of List and NonNull wrappers unset. A
    // schema importer still needs the named scalar at the end of the chain.
    const http = HttpClient.make((request) =>
      Effect.succeed(
        HttpClientResponse.fromWeb(
          request,
          Response.json({
            introspectionId: "reports-introspection",
            introspectionStatus: "SUCCESS",
            introspectionResult: {
              models: [
                {
                  name: "reports",
                  fields: [
                    {
                      name: "labels",
                      length: 0,
                      type: {
                        kind: "NonNull",
                        name: null,
                        type: {
                          kind: "List",
                          name: null,
                          type: { kind: "Scalar", name: "String", type: null },
                        },
                      },
                    },
                  ],
                },
              ],
            },
          }),
        ),
      ),
    );

    return Effect.gen(function* () {
      const { getDataSourceIntrospection } = yield* makeAppSyncClient;

      const result = yield* getDataSourceIntrospection({
        introspectionId: "reports-introspection",
      });

      const field = result.introspectionResult?.models?.[0]?.fields?.[0];

      expect(field?.type).toStrictEqual({
        kind: "NonNull",
        type: {
          kind: "List",
          type: { kind: "Scalar", name: "String" },
        },
      });
    }).pipe(
      Effect.provide(
        Layer.provide(awsClientLayer, [
          previewConfiguration,
          Layer.succeed(HttpClient.HttpClient, http),
        ]),
      ),
    );
  },
);

it.effect(
  "AppSync introspection returns the model's GraphQL definition when requested",
  () => {
    const sdl = "type Report { labels: [String]! }";
    const http = HttpClient.make((request, url) => {
      const requestedSdl = Match.value(
        url.searchParams.get("includeModelsSDL"),
      ).pipe(
        Match.when("true", () => sdl),
        Match.orElse(() => null),
      );

      const response = Response.json({
        introspectionId: "reports-introspection",
        introspectionStatus: "SUCCESS",
        introspectionResult: {
          models: [{ name: "Report", sdl: requestedSdl }],
        },
      });

      return Effect.succeed(HttpClientResponse.fromWeb(request, response));
    });

    return Effect.gen(function* () {
      const { getDataSourceIntrospection } = yield* makeAppSyncClient;

      const result = yield* getDataSourceIntrospection({
        introspectionId: "reports-introspection",
        includeModelsSDL: true,
      });

      expect(result.introspectionResult?.models?.[0]?.sdl).toBe(sdl);
    }).pipe(
      Effect.provide(
        Layer.provide(awsClientLayer, [
          previewConfiguration,
          Layer.succeed(HttpClient.HttpClient, http),
        ]),
      ),
    );
  },
);

it.effect(
  "An AppSync inventory identifies the CloudFormation stack that created a GraphQL API",
  () => {
    const apiId = "abcdefghijklmnopqrstuvwxyz";
    const resourceArn = `arn:aws:appsync:us-west-2:123456789012:apis/${apiId}`;
    const stackIdTag = "aws:cloudformation:stack-id";
    const stackId =
      "arn:aws:cloudformation:us-west-2:123456789012:stack/reports/8af03500-4a09-11ef-8f04-02abcd123456";
    const tags = { [stackIdTag]: stackId, owner: "reporting" };
    const tagsPath = `/v1/tags/${encodeURIComponent(resourceArn)}`;

    const http = HttpClient.make((request, url) =>
      Match.value(url.pathname).pipe(
        Match.when("/v1/apis", () =>
          Response.json({ graphqlApis: [{ apiId, arn: resourceArn, tags }] }),
        ),
        Match.when(tagsPath, () => Response.json({ tags })),
        Match.orElse(() => new Response(null, { status: 404 })),
        (response) =>
          Effect.succeed(HttpClientResponse.fromWeb(request, response)),
      ),
    );

    return Effect.gen(function* () {
      const { listGraphqlApis, listTagsForResource } = yield* makeAppSyncClient;

      const apis = yield* listGraphqlApis({});
      const listedTags = yield* listTagsForResource({ resourceArn });

      expect(apis.graphqlApis?.[0]?.tags?.[stackIdTag]).toBe(stackId);
      expect(listedTags.tags?.[stackIdTag]).toBe(stackId);
    }).pipe(
      Effect.provide(
        Layer.provide(awsClientLayer, [
          previewConfiguration,
          Layer.succeed(HttpClient.HttpClient, http),
        ]),
      ),
    );
  },
);
