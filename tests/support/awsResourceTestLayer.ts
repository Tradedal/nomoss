import { NodeServices } from "@effect/platform-node";
import { awsClientConfigLayerFromProvider } from "@nomoss/aws-credentials";
import { GetSecretValueRequest } from "@nomoss/aws-sdk/secrets-manager/schemas";
import {
  AwsCredentials,
  AwsRegion,
  awsCredentialProviderLayer,
} from "@nomoss/aws-sdk-core/config";
import { AwsRegionName } from "@nomoss/aws-sdk-core/model";
import {
  Boolean as Bool,
  Context,
  Deferred,
  Effect,
  HashMap,
  HashSet,
  Layer,
  Match,
  Option,
  Ref,
  Schema,
} from "effect";
import { Digest, SecureRandom } from "effect/crypto";
import { HttpClient, HttpClientResponse } from "effect/http";
import { KeyValueStore } from "effect/persistence";
import { TestClock } from "effect/testing";
import {
  awsNativeStackLayer,
  awsServiceResourceCommandLayer,
} from "../../providers/aws/runtime.js";
import { resourceStackOperationsLayer } from "../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../src/core/state/stateSecretService.js";
import { makeAwsAcmResponseFixture } from "./awsAcmResponseFixture.js";
import { makeAwsAmplifyResponseFixture } from "./awsAmplifyResponseFixture.js";
import { makeAwsApiGatewayResponseFixture } from "./awsApiGatewayResponseFixture.js";
import { makeAwsAppSyncResponseFixture } from "./awsAppSyncResponseFixture.js";
import { makeAwsBootstrapAssetFixture } from "./awsBootstrapAssetFixture.js";
import { makeAwsCloudFrontResponseFixture } from "./awsCloudFrontResponseFixture.js";
import { makeAwsEc2ResponseFixture } from "./awsEc2ResponseFixture.js";
import { makeAwsEcrResponseFixture } from "./awsEcrResponseFixture.js";
import { makeAwsEfsResponseFixture } from "./awsEfsResponseFixture.js";
import { makeAwsIamResponseFixture } from "./awsIamResponseFixture.js";
import { makeAwsLambdaResponseFixture } from "./awsLambdaResponseFixture.js";
import { makeAwsOrganizationsResponseFixture } from "./awsOrganizationsResponseFixture.js";
import { makeAwsRdsResponseFixture } from "./awsRdsResponseFixture.js";
import { makeAwsRoute53DomainResponseFixture } from "./awsRoute53DomainResponseFixture.js";
import { makeAwsSqsResponseFixture } from "./awsSqsResponseFixture.js";
import { makeIdentityCenterFixture } from "./identityCenterFixture.js";
import { keychainFixture } from "./keychainFixture.js";

const account = "123456789012";

const region = AwsRegionName.make("us-east-1");
const acmOrigin = `https://acm.${region}.amazonaws.com`;
const amplifyOrigin = `https://amplify.${region}.amazonaws.com`;
const gatewayOrigin = `https://apigateway.${region}.amazonaws.com`;
const ec2Origin = `https://ec2.${region}.amazonaws.com`;
const lambdaOrigin = `https://lambda.${region}.amazonaws.com`;
const sqsOrigin = `https://sqs.${region}.amazonaws.com`;
const snsOrigin = `https://sns.${region}.amazonaws.com`;
const stsOrigin = `https://sts.${region}.amazonaws.com`;
const ecrOrigin = `https://api.ecr.${region}.amazonaws.com`;

/**
 * Drive retry backoff while the fixture's request signing finishes on the host
 * clock. Race this Effect against the stack operation so the clock stops when
 * that operation returns.
 * @see ../../refs/effect/packages/effect/src/testing/TestClock.ts (withLive and adjust)
 */
export const advanceAwsFixtureClock = TestClock.withLive(
  Effect.sleep("1 millis"),
).pipe(Effect.andThen(TestClock.adjust("1 second")), Effect.forever);

/**
 * Fixture requests use the generated client's method and resource identity.
 * Requests outside the configured scenarios fail the test before the stack
 * can interpret them as provider rejections.
 *
 * @see ../../refs/effect/packages/effect/src/http/HttpClient.ts (make)
 * @see ../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (GetFunctionConfiguration and ResourceNotFoundException)
 */
export class AwsResponseFixture extends Context.Service<AwsResponseFixture>()(
  "nomoss/tests/support/awsResourceTestLayer/AwsResponseFixture",
  {
    make: Effect.gen(function* () {
      const acm = yield* makeAwsAcmResponseFixture;
      const amplify = yield* makeAwsAmplifyResponseFixture;
      const appSync = yield* makeAwsAppSyncResponseFixture(account, region);
      const gateway = yield* makeAwsApiGatewayResponseFixture;
      const cloudFront = yield* makeAwsCloudFrontResponseFixture(account);
      const ec2 = yield* makeAwsEc2ResponseFixture;
      const assets = yield* makeAwsBootstrapAssetFixture(account, region);
      const lambda = yield* makeAwsLambdaResponseFixture(region, assets);
      const organizations = yield* makeAwsOrganizationsResponseFixture;
      const identityCenter = yield* makeIdentityCenterFixture;
      const rds = yield* makeAwsRdsResponseFixture(account, region);
      const sqs = yield* makeAwsSqsResponseFixture(sqsOrigin, account);
      const ecr = yield* makeAwsEcrResponseFixture(account, region);
      const efs = yield* makeAwsEfsResponseFixture(account, region);
      const iam = yield* makeAwsIamResponseFixture;
      const route53Domains = yield* makeAwsRoute53DomainResponseFixture;
      const secrets = yield* Ref.make(HashMap.empty<string, string>());
      const getSecret = Effect.fnUntraced(function* (bytes: Uint8Array) {
        const { SecretId } = yield* Schema.decodeEffect(
          Schema.fromJsonString(GetSecretValueRequest),
        )(new TextDecoder().decode(bytes)).pipe(Effect.orDie);
        const values = yield* Ref.get(secrets);

        return Option.match(HashMap.get(values, SecretId), {
          onNone: () =>
            Response.json(
              { __type: "ResourceNotFoundException" },
              { status: 400 },
            ),
          onSome: (SecretString) =>
            Response.json({ ARN: SecretId, SecretString }),
        });
      });

      const topics = yield* Ref.make(HashSet.empty<string>());
      const policies = yield* Ref.make(
        HashMap.empty<string, { xml: string; revision: string }>(),
      );

      const getTopicAttributes = Effect.fnUntraced(function* (arn: string) {
        const current = yield* Ref.get(topics);
        return Bool.match(HashSet.has(current, arn), {
          onTrue: () =>
            new Response(`<GetTopicAttributesResponse><GetTopicAttributesResult>
            <Attributes><entry><key>TopicArn</key><value>${arn}</value></entry></Attributes>
          </GetTopicAttributesResult></GetTopicAttributesResponse>`),
          onFalse: () =>
            new Response(
              "<ErrorResponse><Error><Code>NotFound</Code></Error></ErrorResponse>",
              { status: 404 },
            ),
        });
      });

      const queueDeletes = yield* Ref.make(0);
      const failDelete = yield* Ref.make(false);
      const rejectedDelete = yield* Deferred.make<void>();

      const deleteQueue = (request: Parameters<typeof sqs.respond>[0]) =>
        Ref.update(queueDeletes, (count) => count + 1).pipe(
          Effect.andThen(Ref.getAndSet(failDelete, false)),
          Effect.flatMap((failed) =>
            Bool.match(failed, {
              onTrue: () =>
                Deferred.succeed(rejectedDelete, undefined).pipe(
                  Effect.map(() =>
                    Response.json(
                      { __type: "ServiceUnavailable" },
                      { status: 503, headers: { "retry-after": "1" } },
                    ),
                  ),
                ),
              onFalse: () => sqs.respond(request),
            }),
          ),
        );

      // The STS and SNS query operations share the signed form format.
      // GetCallerIdentity identifies the fixture account. GetTopicAttributes
      // confirms only topics that the scenario has made available.
      // See ../../refs/aws-api-models/models/sns/service/2010-03-31/sns-2010-03-31.json (GetTopicAttributes).
      const query = (origin: string, body: Uint8Array) => {
        const form = new URLSearchParams(new TextDecoder().decode(body));
        const arn = form.get("TopicArn") ?? "";

        return Match.value({ origin, action: form.get("Action") }).pipe(
          Match.when({ origin: stsOrigin, action: "GetCallerIdentity" }, () =>
            Effect.succeed(
              new Response(`
              <GetCallerIdentityResponse><GetCallerIdentityResult>
                <Arn>arn:aws:iam::${account}:user/unit</Arn>
                <Account>${account}</Account><UserId>unit</UserId>
              </GetCallerIdentityResult></GetCallerIdentityResponse>`),
            ),
          ),
          Match.when({ origin: snsOrigin, action: "GetTopicAttributes" }, () =>
            getTopicAttributes(arn),
          ),
          Match.orElse(({ action }) =>
            Effect.die(new Error(`Unexpected query: ${origin} ${action}`)),
          ),
        );
      };

      const sendEc2Query = Effect.fnUntraced(function* (
        body: Uint8Array,
        requestLine: string,
      ) {
        const form = new URLSearchParams(new TextDecoder().decode(body));

        const response = yield* ec2.request(form);

        return yield* Option.match(Option.fromUndefinedOr(response), {
          onSome: Effect.succeed,
          onNone: () =>
            Effect.die(
              new Error(
                `Unexpected AWS fixture request: ${requestLine} (${form.toString()})`,
              ),
            ),
        });
      });

      const http = HttpClient.make((request, url) => {
        const requestLine = `${request.method} ${url.href}`;

        const ec2Query =
          url.origin === ec2Origin &&
          url.pathname === "/" &&
          !url.search &&
          request.method === "POST";

        return Match.value({
          ec2Query,
          method: request.method,
          target: request.headers["x-amz-target"],
          origin: url.origin,
          path: url.pathname,
          body: request.body,
        }).pipe(
          Match.when(
            {
              origin: "https://cloudfront.amazonaws.com",
              path: (path: string) =>
                /^\/2020-05-31\/(function|distributions?|public-key|key-group|key-value-store|continuous-deployment-policy|origin-access-identity|(?:get-|delete-)?realtime-log-config|anycast-ip-list|vpc-origin|trust-store|connection-function|connection-group|distribution-tenant|field-level-encryption(?:-profile)?)(\/|$)/.test(
                  path,
                ),
            },
            ({ method, body }) =>
              cloudFront(
                method,
                url,
                request.headers["if-match"],
                Match.value(body).pipe(
                  Match.tag("Uint8Array", ({ body }) =>
                    new TextDecoder().decode(body),
                  ),
                  Match.orElse(() => ""),
                ),
              ),
          ),
          Match.when(
            { origin: "https://cloudfront.amazonaws.com" },
            ({ method, path, body }) => {
              const [, , collection, id] = path.split("/");
              const kind = Match.value(collection).pipe(
                Match.when("cache-policy", () => "CachePolicy"),
                Match.when(
                  "origin-request-policy",
                  () => "OriginRequestPolicy",
                ),
                Match.when(
                  "response-headers-policy",
                  () => "ResponseHeadersPolicy",
                ),
                Match.orElseAbsurd,
              );
              const key = id ?? `new-${collection}`;
              const reply = (xml: string, revision: string, status: number) =>
                new Response(
                  `<${kind}><Id>${key}</Id><LastModifiedTime>2026-01-01T00:00:00Z</LastModifiedTime>${xml}</${kind}>`,
                  {
                    status,
                    headers: {
                      etag: revision,
                      "content-type": "application/xml",
                    },
                  },
                );

              return Ref.modify(policies, (entries) => {
                const current = HashMap.get(entries, key);
                const stale = Option.exists(
                  current,
                  (entry) => entry.revision !== request.headers["if-match"],
                );

                return Match.value({ method, body, current, stale }).pipe(
                  Match.when(
                    { method: "POST", body: { _tag: "Uint8Array" } },
                    ({ body }) => {
                      const xml = new TextDecoder().decode(body.body);
                      return [
                        reply(xml, "first", 201),
                        HashMap.set(entries, key, { xml, revision: "first" }),
                      ] as const;
                    },
                  ),
                  Match.when(
                    { current: { _tag: "None" } },
                    () =>
                      [
                        new Response(
                          `<ErrorResponse><Error><Code>NoSuch${kind}</Code></Error></ErrorResponse>`,
                          { status: 404 },
                        ),
                        entries,
                      ] as const,
                  ),
                  Match.when(
                    { method: "GET", current: { _tag: "Some" } },
                    ({ current: { value } }) =>
                      [reply(value.xml, value.revision, 200), entries] as const,
                  ),
                  Match.when(
                    { stale: true },
                    () =>
                      [new Response(null, { status: 412 }), entries] as const,
                  ),
                  Match.when(
                    { method: "PUT", body: { _tag: "Uint8Array" } },
                    ({ body }) => {
                      const xml = new TextDecoder().decode(body.body);
                      return [
                        reply(xml, "second", 200),
                        HashMap.set(entries, key, {
                          xml,
                          revision: "second",
                        }),
                      ] as const;
                    },
                  ),
                  Match.when(
                    { method: "DELETE" },
                    () =>
                      [
                        new Response(null, { status: 204 }),
                        HashMap.remove(entries, key),
                      ] as const,
                  ),
                  Match.orElseAbsurd,
                );
              });
            },
          ),
          Match.when(
            { ec2Query: true, body: { _tag: "Uint8Array" } },
            ({ body }) => sendEc2Query(body.body, requestLine),
          ),
          Match.when(
            {
              origin: Match.is(stsOrigin, snsOrigin),
              method: "POST",
              path: "/",
              body: { _tag: "Uint8Array" },
            },
            ({ body }) => query(url.origin, body.body),
          ),
          Match.when(
            {
              origin: "https://iam.amazonaws.com",
              method: "POST",
              path: "/",
              body: { _tag: "Uint8Array" },
            },
            ({ body }) => iam.respond(body.body),
          ),
          Match.when(
            {
              origin: ecrOrigin,
              method: "POST",
              path: "/",
              body: { _tag: "Uint8Array" },
            },
            ({ body, target }) => ecr.respond(target, body.body),
          ),
          Match.when(
            {
              origin: Match.is(
                `https://secretsmanager.${region}.amazonaws.com`,
                "https://sso.us-east-1.amazonaws.com",
                "https://organizations.us-east-1.amazonaws.com",
              ),
              method: "POST",
              path: "/",
              body: { _tag: "Uint8Array" },
            },
            ({ origin, body, target }) =>
              Match.value({ origin, target }).pipe(
                Match.when(
                  {
                    origin: `https://secretsmanager.${region}.amazonaws.com`,
                    target: "secretsmanager.GetSecretValue",
                  },
                  () => getSecret(body.body),
                ),
                Match.when(
                  { origin: "https://sso.us-east-1.amazonaws.com" },
                  () => identityCenter.respond(target, body.body),
                ),
                Match.when(
                  { origin: "https://organizations.us-east-1.amazonaws.com" },
                  () => organizations(target, body.body),
                ),
                Match.orElse(() =>
                  Effect.die(new Error("Unexpected Secrets Manager request")),
                ),
              ),
          ),
          Match.when(
            { origin: `https://elasticfilesystem.${region}.amazonaws.com` },
            ({ method }) => efs.request(method, url),
          ),
          Match.when(
            {
              origin: `https://rds.${region}.amazonaws.com`,
              method: "POST",
              path: "/",
              body: { _tag: "Uint8Array" },
            },
            ({ body }) =>
              rds.request(
                new URLSearchParams(new TextDecoder().decode(body.body)),
              ),
          ),
          Match.when({ origin: sqsOrigin, method: "POST" }, ({ target }) =>
            Bool.match(target === "AmazonSQS.DeleteQueue", {
              onTrue: () => deleteQueue(request),
              onFalse: () => sqs.respond(request),
            }),
          ),
          Match.when(
            {
              origin: `https://ssm.${region}.amazonaws.com`,
              target: "AmazonSSM.GetParameter",
              body: { _tag: "Uint8Array" },
            },
            ({ body }) => assets.parameter(body.body),
          ),
          Match.when(
            { origin: `https://${assets.bucket}.s3.${region}.amazonaws.com` },
            () => assets.respond(request, url),
          ),
          Match.when({ origin: lambdaOrigin }, () =>
            lambda.respond(request, url),
          ),
          Match.when({ origin: gatewayOrigin }, () =>
            gateway.respond(request, url),
          ),
          Match.when({ origin: amplifyOrigin }, () =>
            amplify.respond(request, url),
          ),
          Match.when(
            { origin: `https://appsync.${region}.amazonaws.com` },
            () => appSync(request, url),
          ),
          Match.when({ origin: acmOrigin, path: "/" }, () =>
            acm.respond(request),
          ),
          Match.when(
            {
              origin: Match.is(
                "https://route53.amazonaws.com",
                `https://route53domains.${region}.amazonaws.com`,
              ),
            },
            () => route53Domains.respond(request, url),
          ),
          Match.orElse(() =>
            Effect.die(
              new Error(`Unexpected AWS fixture request: ${requestLine}`),
            ),
          ),
          Effect.map((response) =>
            HttpClientResponse.fromWeb(request, response),
          ),
        );
      });

      return {
        http,
        putSecret: (arn: string, value: string) =>
          Ref.update(secrets, HashMap.set(arn, value)),
        bootstrapAssets: assets,
        route53Domains,
        identityCenter,
        efs,
        rds,
        rejectNextModelRead: gateway.rejectNextModelRead,
        failNextVpcLink: gateway.failNextVpcLink,
        rejectNextJobRead: amplify.rejectNextJobRead,
        seedQueue: sqs.seed,
        queueDeletes,
        failNextDelete: Ref.set(failDelete, true),
        rejectedDelete: Deferred.await(rejectedDelete),
        seedRepository: ecr.seed,
        seedTopic: (arn: string) => Ref.update(topics, HashSet.add(arn)),
        associateCertificate: acm.associate,
        setLambdaConfiguration: lambda.setConfiguration,
        setLambdaReadinessReads: lambda.setReadinessReads,
        rejectLambdaCreate: lambda.rejectCreate,
        rejectNextLambdaTagWrite: lambda.rejectNextTagWrite,
        rejectSubnetCidr: ec2.rejectSubnetCidr,
        setLambdaInterface: ec2.setLambdaInterface,
      };
    }),
  },
) {}

const awsResourceTestDependencies = Layer.mergeAll(
  Layer.effect(HttpClient.HttpClient)(
    Effect.map(AwsResponseFixture, ({ http }) => http),
  ).pipe(
    Layer.provideMerge(
      Layer.effect(AwsResponseFixture, AwsResponseFixture.make),
    ),
    Layer.provide([Digest.layerWebCrypto, SecureRandom.layerWebCrypto]),
  ),
  awsClientConfigLayerFromProvider.pipe(
    Layer.provide([
      awsCredentialProviderLayer(() =>
        Effect.succeed(
          Schema.decodeSync(AwsCredentials)({
            accessKeyId: "AKIDFIXTURE",
            secretAccessKey: "fixture-only",
          }),
        ),
      ),
      Layer.succeed(AwsRegion, Option.some(region)),
    ]),
  ),
  KeyValueStore.layerMemory,
  StateSecretServiceDefaultLayer,
  NodeServices.layer,
  SecureRandom.layerWebCrypto,
);

/**
 * The awsResourceTestLayer Layer lets a test use the production AWS policy
 * resolver with fixture responses and fresh stack state.
 *
 * @see ../../refs/effect/packages/effect/src/Layer.ts (provideMerge)
 */
export const awsResourceTestLayer = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(awsNativeStackLayer),
  Layer.provideMerge(awsResourceTestDependencies),
);

/**
 * The awsKeychainTestLayer fixture lets a stack reopen protected state
 * without access to the operator's login Keychain.
 *
 * @see ../../refs/effect/packages/effect/src/Layer.ts (unwrap)
 */
export const awsKeychainTestLayer = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(awsNativeStackLayer),
  Layer.provideMerge(
    Layer.merge(awsResourceTestDependencies, Layer.unwrap(keychainFixture())),
  ),
);

/**
 * Run standalone AWS service operations with fixture transport. Unlike a
 * stack runtime, this Layer permits testing an explicitly acquired domain.
 *
 * @see ../../providers/aws/management/route53/domainAcquisition.ts (DomainAcquisition.acquire)
 */
export const awsServiceTestLayer = awsServiceResourceCommandLayer.pipe(
  Layer.provideMerge(awsResourceTestDependencies),
);

/**
 * The awsLambdaResourceTestLayer Layer lets a test seed Function responses
 * and verify what the stack retains through the production Lambda policy.
 *
 * @see ../../refs/effect/packages/effect/src/Layer.ts (provideMerge)
 */
export const awsLambdaResourceTestLayer = awsResourceTestLayer;
