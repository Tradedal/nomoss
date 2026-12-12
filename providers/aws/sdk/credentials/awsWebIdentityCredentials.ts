import { makeAssumeRoleWithWebIdentity } from "@nomoss/aws-sdk/sts";
import { AssumeRoleWithWebIdentityRequest } from "@nomoss/aws-sdk/sts/schemas";
import {
  AwsClientConfigurationError,
  type AwsCredentials,
  AwsRegion,
} from "@nomoss/aws-sdk-core/config";
import { AwsSessionCredentials } from "@nomoss/aws-sdk-core/credential-session";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import * as Clock from "effect/Clock";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as FileSystem from "effect/FileSystem";
import * as FetchHttpClient from "effect/http/FetchHttpClient";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";
import {
  awsCredentialExchangeClientLayer,
  awsCredentialExchangeRegion,
} from "./awsCredentialExchange.js";

export type AwsWebIdentitySettings = {
  readonly tokenFile: string;
  readonly roleArn: Option.Option<string>;
  readonly sessionName: Option.Option<string>;
  readonly region: Option.Option<string>;
};

export class AwsWebIdentityCredentials extends Context.Service<AwsWebIdentityCredentials>()(
  "@nomoss/aws-credentials/awsWebIdentityCredentials",
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const assumeRoleWithWebIdentity = yield* makeAssumeRoleWithWebIdentity();

      /**
       * Each exchange reads the current token from disk so the workload can
       * renew after rotation. The token authenticates the request to STS.
       * A failure omits the token and provider response.
       *
       * @see ../../../../refs/aws-sdk-js-v3/packages/credential-providers/README.md (fromTokenFile)
       * @see ../../../../refs/aws-api-models/models/sts/service/2011-06-15/sts-2011-06-15.json (AssumeRoleWithWebIdentity)
       */
      const resolveWebIdentity = Effect.fn(
        "AwsWebIdentityCredentials.resolveWebIdentity",
      )(
        function* (settings: AwsWebIdentitySettings) {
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

          const response = yield* assumeRoleWithWebIdentity({
            RoleArn,
            RoleSessionName,
            WebIdentityToken,
          }).pipe(
            Effect.provideService(AwsRegion, Option.some(region)),
            Effect.provideService(FetchHttpClient.RequestInit, {
              redirect: "error",
            }),
            Effect.withTracerEnabled(false),
          );

          const credentials: AwsCredentials = yield* Schema.decodeUnknownEffect(
            AwsSessionCredentials,
          )(response.Credentials);

          return credentials;
        },
        Effect.mapError(
          () =>
            new AwsClientConfigurationError({
              message:
                "AWS web identity credentials are unavailable. Check the role ARN, region, token file, and role trust policy.",
            }),
        ),
      );

      return { resolveWebIdentity };
    }),
  },
) {
  static readonly layer = Layer.effect(
    AwsWebIdentityCredentials,
    AwsWebIdentityCredentials.make,
  ).pipe(Layer.provide(awsCredentialExchangeClientLayer));
}
