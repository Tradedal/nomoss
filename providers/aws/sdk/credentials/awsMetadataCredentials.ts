import { isIPv4 } from "node:net";
import { GetRoleRequest } from "@nomoss/aws-sdk/iam/schemas";
import {
  AwsClientConfigurationError,
  AwsCredentials,
  AwsSessionToken,
} from "@nomoss/aws-sdk-core/config";
import * as Config from "effect/Config";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as Fn from "effect/Function";
import * as FetchHttpClient from "effect/http/FetchHttpClient";
import * as HttpClient from "effect/http/HttpClient";
import * as HttpClientRequest from "effect/http/HttpClientRequest";
import * as Layer from "effect/Layer";
import * as Match from "effect/Match";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";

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
 * A configured ECS agent can issue credentials even on an EC2 host. When
 * there is no agent URL, the workload can use its instance role through
 * IMDSv2. Expiration comes from the selected metadata service.
 */
export class AwsMetadataCredentials extends Context.Service<AwsMetadataCredentials>()(
  "@nomoss/aws-credentials/awsMetadataCredentials",
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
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
       * Absence means no task credential URL is configured. A failed request
       * to a configured agent ends discovery without using the instance role.
       *
       * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-http/src/fromHttp/fromHttp.ts (URI and token file precedence)
       */
      const resolveContainer = Effect.fn(
        "AwsMetadataCredentials.resolveContainer",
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

          const credentials: Option.Option<AwsCredentials> = yield* Option.map(
            target,
            (target) =>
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

                const credentials: AwsCredentials = yield* metadata
                  .execute(request)
                  .pipe(
                    Effect.flatMap((response) => response.json),
                    finishMetadataRead,
                    Effect.flatMap(Schema.decodeUnknownEffect(metadataSession)),
                  );

                return credentials;
              }),
          ).pipe(Effect.transposeOption);

          return credentials;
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
       * IMDSv2 uses one token to read the instance role and its credentials.
       * Disabling metadata also prevents the token request.
       *
       * @see ../../../../refs/smithy-typescript/packages/credential-provider-imds/src/fromInstanceMetadata.ts (getMetadataToken, getProfile, and getCredentialsFromProfile)
       * @see ../../../../refs/smithy-typescript/packages/credential-provider-imds/src/config/Endpoint.ts (IPv4 and IPv6 addresses)
       */
      const resolveInstance = Effect.fn(
        "AwsMetadataCredentials.resolveInstance",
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

          const credentials: AwsCredentials = yield* metadata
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

          return credentials;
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
       * A container agent can issue a task role on a host that also has an
       * instance role. Use IMDS only when the workload has no agent URL.
       *
       * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-node/src/remoteProvider.ts (container URI selection)
       */
      const resolveMetadata = Effect.fn(
        "AwsMetadataCredentials.resolveMetadata",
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

      return { resolveContainer, resolveInstance, resolveMetadata };
    }),
  },
) {
  static readonly layer = Layer.effect(
    AwsMetadataCredentials,
    AwsMetadataCredentials.make,
  );
}
