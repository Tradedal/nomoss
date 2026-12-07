import { isIPv4 } from "node:net";
import {
  AwsClientConfigurationError,
  AwsCredentials,
  AwsRegion,
  AwsSessionToken,
} from "@nomoss/aws/config";
import { GetRoleRequest } from "@nomoss/aws/iam/schemas";
import { AwsArn } from "@nomoss/aws/model";
import { makeSTSClient } from "@nomoss/aws/sts";
import { AssumeRoleWithWebIdentityRequest } from "@nomoss/aws/sts/schemas";
import {
  Clock,
  Config,
  Context,
  Effect,
  FileSystem,
  Function as Fn,
  Layer,
  Match,
  Option,
  Schema,
} from "effect";
import { FetchHttpClient, HttpClient, HttpClientRequest } from "effect/http";
import { AwsSessionCredentials } from "../client-core/awsCredentialSession.js";
import {
  awsCredentialExchangeClientLayer,
  awsCredentialExchangeRegion,
} from "./awsCredentialExchange.js";

const optional = (name: string) => Config.option(Config.NonEmptyString(name));
const ecsOrigin = "http://169.254.170.2";
const imdsRolePath = "/latest/meta-data/iam/security-credentials/";

/**
 * The metadataSession schema requires the token and expiration the signer
 * needs to use and renew a workload session.
 *
 * @see ../../../../refs/smithy-typescript/packages/credential-provider-imds/src/remoteProvider/ImdsCredentials.ts (ImdsCredentials)
 */
const metadataSession = AwsCredentials.mapFields((fields) => ({
  ...fields,
  sessionToken: AwsSessionToken,
  expiration: Schema.DateFromString,
})).pipe(
  Schema.encodeKeys({
    accessKeyId: "AccessKeyId",
    secretAccessKey: "SecretAccessKey",
    sessionToken: "Token",
    expiration: "Expiration",
  }),
);

/**
 * The containerUrl schema permits cleartext requests only to loopback or
 * the AWS container credential addresses, where the workload's agent accepts
 * the authorization token. A configured HTTPS URL uses TLS.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-http/src/fromHttp/checkUrl.ts (checkUrl)
 */
const containerUrl = Schema.URLFromString.check(
  Schema.makeFilter(
    (url) =>
      url.username === "" &&
      url.password === "" &&
      url.hash === "" &&
      (url.protocol === "https:" ||
        (url.protocol === "http:" &&
          ([
            "localhost",
            "[::1]",
            "169.254.170.2",
            "169.254.170.23",
            "[fd00:ec2::23]",
          ].includes(url.hostname) ||
            (isIPv4(url.hostname) && url.hostname.startsWith("127."))))),
  ),
);

/** The headerToken schema requires a single line so a token cannot add HTTP headers. */
const headerToken = Schema.NonEmptyString.check(
  Schema.makeFilter((token) => !token.includes("\r") && !token.includes("\n")),
);

/**
 * The containerRelativePath schema keeps a relative URI on the fixed task
 * credential address. A network path such as "//example.com/task" is invalid.
 *
 * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-http/src/fromHttp/fromHttp.ts (DEFAULT_LINK_LOCAL_HOST)
 */
const containerRelativePath = Schema.NonEmptyString.check(
  Schema.makeFilter((path) => path.startsWith("/") && !path.startsWith("//")),
);

/**
 * The AwsWorkloadCredentials service acquires temporary sessions for AWS
 * workloads. The default provider caches them using their expiration.
 * Every new exchange reads the current token file or metadata response.
 */
export class AwsWorkloadCredentials extends Context.Service<AwsWorkloadCredentials>()(
  "@nomoss/aws/sdk/credentials/awsWorkloadCredentials",
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const sts = yield* makeSTSClient;
      const http = yield* HttpClient.HttpClient;

      const metadata = HttpClient.withScope(HttpClient.filterStatusOk(http));

      /**
       * Apply finishMetadataRead after selecting the response body. The HTTP
       * scope keeps the response open until the body is read, and the deadline
       * covers both steps. The Fetch transport rejects redirects so it cannot
       * forward a workload token to another address.
       *
       * @see ../../../../refs/effect/packages/effect/src/http/HttpClient.ts (withScope and filterStatusOk)
       * @see ../../../../refs/effect/packages/effect/src/Effect.ts (scoped and timeout)
       */
      const finishMetadataRead = Fn.flow(
        Effect.scoped,
        Effect.timeout("1 second"),
        Effect.provideService(FetchHttpClient.RequestInit, {
          redirect: "error",
        }),
        Effect.withTracerEnabled(false),
      );

      /**
       * The resolveWebIdentity method gives STS the token currently in the
       * file. The generated operation sends the token without a source
       * signature. Its failure omits the token and provider response.
       *
       * @see ../../../../refs/aws-sdk-js-v3/packages/credential-providers/README.md (fromTokenFile)
       * @see ../../../../refs/aws-api-models/models/sts/service/2011-06-15/sts-2011-06-15.json (AssumeRoleWithWebIdentity)
       */
      const resolveWebIdentity = Effect.fn(
        "AwsWorkloadCredentials.resolveWebIdentity",
      )(
        function* (settings: {
          readonly tokenFile: string;
          readonly roleArn: Option.Option<string>;
          readonly sessionName: Option.Option<string>;
          readonly region: Option.Option<string>;
        }) {
          const region = yield* Schema.decodeUnknownEffect(
            awsCredentialExchangeRegion,
          )(Option.getOrUndefined(settings.region));

          const RoleArn = yield* Schema.decodeUnknownEffect(AwsArn)(
            Option.getOrUndefined(settings.roleArn),
          );
          const now = yield* Clock.currentTimeMillis;
          const RoleSessionName = yield* Schema.decodeEffect(
            AssumeRoleWithWebIdentityRequest.fields.RoleSessionName,
          )(Option.getOrElse(settings.sessionName, () => `nomoss-${now}`));

          const WebIdentityToken = yield* fs
            .readFileString(settings.tokenFile)
            .pipe(
              Effect.flatMap(
                Schema.decodeEffect(
                  AssumeRoleWithWebIdentityRequest.fields.WebIdentityToken,
                ),
              ),
            );

          const response = yield* sts
            .assumeRoleWithWebIdentity({
              RoleArn,
              RoleSessionName,
              WebIdentityToken,
            })
            .pipe(
              Effect.provideService(AwsRegion, Option.some(region)),
              Effect.provideService(FetchHttpClient.RequestInit, {
                redirect: "error",
              }),
              Effect.withTracerEnabled(false),
            );

          return yield* Schema.decodeUnknownEffect(AwsSessionCredentials)(
            response.Credentials,
          );
        },
        Effect.mapError(
          () =>
            new AwsClientConfigurationError({
              message:
                "AWS web identity credentials are unavailable. Check the role ARN, region, token file, and role trust policy.",
            }),
        ),
      );

      /**
       * The resolveContainer method returns absence only when no task
       * credential URL is configured. A configured URL takes priority over
       * instance metadata even if the task credential request fails.
       *
       * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-http/src/fromHttp/fromHttp.ts (URI and token file precedence)
       */
      const resolveContainer = Effect.fn(
        "AwsWorkloadCredentials.resolveContainer",
      )(
        function* () {
          const urls = yield* Config.all({
            relative: optional("AWS_CONTAINER_CREDENTIALS_RELATIVE_URI"),
            full: optional("AWS_CONTAINER_CREDENTIALS_FULL_URI"),
          });

          const relative = yield* Option.map(
            urls.relative,
            Schema.decodeEffect(containerRelativePath),
          ).pipe(Effect.transposeOption);
          const target = relative.pipe(
            Option.map((path) => `${ecsOrigin}${path}`),
            Option.orElse(() => urls.full),
          );

          return yield* Option.map(target, (target) =>
            Effect.gen(function* () {
              const url = yield* Schema.decodeEffect(containerUrl)(target);

              const auth = yield* Config.all({
                file: optional("AWS_CONTAINER_AUTHORIZATION_TOKEN_FILE"),
                token: optional("AWS_CONTAINER_AUTHORIZATION_TOKEN"),
              });
              const token = yield* Option.match(auth.file, {
                onNone: () => Effect.succeed(auth.token),
                onSome: (file) => fs.readFileString(file).pipe(Effect.asSome),
              });
              const authorization = yield* Option.map(
                token,
                Schema.decodeEffect(headerToken),
              ).pipe(Effect.transposeOption);

              const request = Option.match(authorization, {
                onNone: () => HttpClientRequest.get(url),
                onSome: (value) =>
                  HttpClientRequest.get(url, {
                    headers: { authorization: value },
                  }),
              });

              return yield* metadata.execute(request).pipe(
                Effect.flatMap((response) => response.json),
                finishMetadataRead,
                Effect.flatMap(Schema.decodeUnknownEffect(metadataSession)),
              );
            }),
          ).pipe(Effect.transposeOption);
        },
        Effect.mapError(
          () =>
            new AwsClientConfigurationError({
              message:
                "AWS container credentials are unavailable. Check the task credential URL and authorization token.",
            }),
        ),
      );

      /**
       * The resolveInstance method uses an IMDSv2 token for both metadata
       * reads. Disabling metadata prevents all three requests.
       *
       * @see ../../../../refs/smithy-typescript/packages/credential-provider-imds/src/fromInstanceMetadata.ts (getMetadataToken, getProfile, and getCredentialsFromProfile)
       * @see ../../../../refs/smithy-typescript/packages/credential-provider-imds/src/config/Endpoint.ts (IPv4 and IPv6 addresses)
       */
      const resolveInstance = Effect.fn(
        "AwsWorkloadCredentials.resolveInstance",
      )(
        function* () {
          const disabled = yield* Config.option(
            Config.Boolean("AWS_EC2_METADATA_DISABLED"),
          );
          yield* Effect.fail(
            new AwsClientConfigurationError({
              message:
                "EC2 instance metadata is disabled by AWS_EC2_METADATA_DISABLED.",
            }),
          ).pipe(Effect.when(Effect.succeed(Option.contains(true)(disabled))));

          const mode = yield* Config.schema(
            Schema.Literals(["IPv4", "IPv6"]),
            "AWS_EC2_METADATA_SERVICE_ENDPOINT_MODE",
          ).pipe(Config.withDefault("IPv4"));
          const origin = Match.value(mode).pipe(
            Match.when("IPv4", () => "http://169.254.169.254"),
            Match.when("IPv6", () => "http://[fd00:ec2::254]"),
            Match.exhaustive,
          );

          const token = yield* metadata
            .execute(
              HttpClientRequest.put(`${origin}/latest/api/token`, {
                headers: { "x-aws-ec2-metadata-token-ttl-seconds": "21600" },
              }),
            )
            .pipe(
              Effect.flatMap((response) => response.text),
              finishMetadataRead,
              Effect.flatMap(Schema.decodeEffect(headerToken)),
            );

          const headers = { "x-aws-ec2-metadata-token": token };
          const role = yield* metadata
            .execute(
              HttpClientRequest.get(`${origin}${imdsRolePath}`, { headers }),
            )
            .pipe(
              Effect.flatMap((response) => response.text),
              finishMetadataRead,
              Effect.flatMap(
                Schema.decodeEffect(
                  Schema.Trim.pipe(
                    Schema.decodeTo(GetRoleRequest.fields.RoleName),
                  ),
                ),
              ),
            );

          return yield* metadata
            .execute(
              HttpClientRequest.get(
                `${origin}${imdsRolePath}${encodeURIComponent(role)}`,
                { headers },
              ),
            )
            .pipe(
              Effect.flatMap((response) => response.json),
              finishMetadataRead,
              Effect.flatMap(Schema.decodeUnknownEffect(metadataSession)),
            );
        },
        Effect.mapError((error) =>
          Match.value(error).pipe(
            Match.tag("AwsClientConfigurationError", (error) => error),
            Match.orElse(
              () =>
                new AwsClientConfigurationError({
                  message:
                    "AWS instance credentials are unavailable. Check the instance role and IMDSv2 access.",
                }),
            ),
          ),
        ),
      );

      /**
       * The resolveMetadata method uses the configured container agent when
       * one is present. Only workloads without an agent URL use IMDS.
       *
       * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-node/src/remoteProvider.ts (container URI selection)
       */
      const resolveMetadata = Effect.fn(
        "AwsWorkloadCredentials.resolveMetadata",
      )(() =>
        resolveContainer().pipe(
          Effect.flatMap(
            Option.match({
              onSome: Effect.succeed,
              onNone: resolveInstance,
            }),
          ),
        ),
      );

      return {
        resolveWebIdentity,
        resolveContainer,
        resolveInstance,
        resolveMetadata,
      };
    }),
  },
) {
  static readonly layer = Layer.effect(
    AwsWorkloadCredentials,
    AwsWorkloadCredentials.make,
  ).pipe(Layer.provide(awsCredentialExchangeClientLayer));
}
