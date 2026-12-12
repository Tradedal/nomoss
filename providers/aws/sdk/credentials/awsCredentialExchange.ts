import { makeAwsClientLayer } from "@nomoss/aws-sdk-core";
import {
  AwsClientConfig,
  type AwsClientConfiguration,
  AwsClientConfigurationError,
  AwsCredentialProvider,
  AwsRegion,
} from "@nomoss/aws-sdk-core/config";
import { AwsRegionName } from "@nomoss/aws-sdk-core/model";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Option from "effect/Option";
import * as Schema from "effect/Schema";

/**
 * The regionLabel pattern accepts "us-east-1" as a single host label.
 * A value such as "example.com/" could change where a token is sent.
 */
const regionLabel = /^[a-z][a-z0-9-]{0,61}[a-z0-9]$/;

/**
 * Credential exchanges accept a single DNS label as the region. A value
 * containing a slash could send a token to an address outside the AWS rule.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/additional-specs/rules-engine/specification.rst (Endpoint rule)
 */
export const awsCredentialExchangeRegion = AwsRegionName.check(
  Schema.isPattern(regionLabel),
);

/**
 * A service URL override cannot redirect a credential exchange. Each call
 * creates distinct client and transport layers for the exchange's trusted
 * AWS address and request settings. Effect can still share the response
 * decoder and the signing key cache within the runtime.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (MemoMap and provide)
 */
export const makeAwsCredentialExchangeClientLayer = () =>
  makeAwsClientLayer().pipe(
    Layer.provide(
      Layer.effect(
        AwsClientConfig,
        Effect.sync(() => {
          /**
           * The resolveConfiguration service method selects the region for
           * this exchange. A missing or invalid region fails before the
           * client sends source credentials or a sign-in token.
           */
          const resolveConfiguration = Effect.fn(
            "AwsCredentialExchange.resolveConfiguration",
          )(
            function* () {
              const region = yield* AwsRegion;
              const Region = yield* Schema.decodeUnknownEffect(
                awsCredentialExchangeRegion,
              )(Option.getOrUndefined(region));

              const configuration: AwsClientConfiguration = {
                Region,
                UseFIPS: false,
                UseDualStack: false,
                Endpoint: undefined,
                maxAttempts: 3,
              };

              return configuration;
            },
            Effect.mapError(
              () =>
                new AwsClientConfigurationError({
                  message:
                    "A valid AWS region is required for credential exchange.",
                }),
            ),
          );

          /**
           * The resolveCredentials service method requires a source provider
           * from the calling STS operation. IAM Identity Center operations
           * carry their own authorization and skip AWS request signing.
           *
           * @see ../../../../refs/effect/packages/effect/src/Effect.ts (serviceOption)
           */
          const resolveCredentials = Effect.fn(
            "AwsCredentialExchange.resolveCredentials",
          )(() =>
            Effect.serviceOption(AwsCredentialProvider).pipe(
              Effect.flatMap(
                Option.match({
                  onSome: (source) => source.resolveCredentials(),
                  onNone: () =>
                    Effect.fail(
                      new AwsClientConfigurationError({
                        message:
                          "Signed AWS credential exchanges require source credentials.",
                      }),
                    ),
                }),
              ),
            ),
          );

          return { resolveConfiguration, resolveCredentials };
        }),
      ),
    ),
  );

export const awsCredentialExchangeClientLayer =
  makeAwsCredentialExchangeClientLayer();
