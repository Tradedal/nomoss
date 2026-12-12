import {
  AwsClientConfigurationError,
  AwsCredentialProvider,
  type AwsCredentials,
  AwsRegion,
} from "@nomoss/aws-sdk-core/config";
import { cacheCredentialSession } from "@nomoss/aws-sdk-core/credential-session";
import * as Config from "effect/Config";
import * as Context from "effect/Context";
import { flatMap, fn, gen, map, mapError } from "effect/Effect";
import { FileSystem } from "effect/FileSystem";
import { HttpClient } from "effect/http/HttpClient";
import {
  buildWithMemoMap,
  effect,
  fromBuildMemo,
  type MemoMap,
  merge,
  provide,
  succeed,
} from "effect/Layer";
import * as Option from "effect/Option";
import type { Scope } from "effect/Scope";
import { loadCredentialProvider } from "./awsCredentialModule.js";
import type { AwsWebIdentitySettings } from "./awsWebIdentityCredentials.js";

const optional = (name: string) => Config.option(Config.NonEmptyString(name));

const makeAwsWorkloadCredentials = (memoMap: MemoMap, scope: Scope) =>
  gen(function* () {
    const fs = yield* FileSystem;
    const http = yield* HttpClient;

    const dependencies = merge(
      succeed(FileSystem, fs),
      succeed(HttpClient, http),
    );
    const build = buildWithMemoMap(memoMap, scope);

    const webIdentity = yield* loadCredentialProvider(
      // biome-ignore lint/plugin/prevent-dynamic-imports: Only web identity credentials need the token exchange provider.
      () => import("./awsWebIdentityCredentials.js"),
      ({ AwsWebIdentityCredentials }) =>
        AwsWebIdentityCredentials.layer.pipe(
          provide(dependencies),
          build,
          map(Context.get(AwsWebIdentityCredentials)),
        ),
    );

    const metadata = yield* loadCredentialProvider(
      // biome-ignore lint/plugin/prevent-dynamic-imports: Only metadata credentials need the metadata provider.
      () => import("./awsMetadataCredentials.js"),
      ({ AwsMetadataCredentials }) =>
        AwsMetadataCredentials.layer.pipe(
          provide(dependencies),
          build,
          map(Context.get(AwsMetadataCredentials)),
        ),
    );

    const resolveWebIdentity = (settings: AwsWebIdentitySettings) =>
      webIdentity.pipe(
        flatMap((service) => service.resolveWebIdentity(settings)),
      );

    const resolveContainer = () =>
      metadata.pipe(flatMap((service) => service.resolveContainer()));

    const resolveInstance = () =>
      metadata.pipe(flatMap((service) => service.resolveInstance()));

    /**
     * The resolveWorkload method selects web identity when the environment
     * names a token file. A failed exchange fails discovery. Without a token
     * file, the method checks the configured metadata source.
     *
     * @see ../../../../refs/aws-sdk-js-v3/packages-internal/credential-provider-node/src/defaultProvider.ts (provider order)
     * @see ../../../../refs/effect/packages/effect/src/Config.ts (all)
     */
    const resolveWorkload = fn("AwsWorkloadCredentials.resolveWorkload")(
      function* (region: Option.Option<string>) {
        const settings = yield* Config.all({
          tokenFile: optional("AWS_WEB_IDENTITY_TOKEN_FILE"),
          roleArn: optional("AWS_ROLE_ARN"),
          sessionName: optional("AWS_ROLE_SESSION_NAME"),
        }).pipe(
          mapError(
            () =>
              new AwsClientConfigurationError({
                message: "Check the AWS web identity environment settings.",
              }),
          ),
        );

        const credentials: AwsCredentials = yield* Option.match(
          settings.tokenFile,
          {
            onSome: (tokenFile) =>
              resolveWebIdentity({
                tokenFile,
                roleArn: settings.roleArn,
                sessionName: settings.sessionName,
                region,
              }),
            onNone: () =>
              metadata.pipe(flatMap((service) => service.resolveMetadata())),
          },
        );

        return credentials;
      },
    );

    return {
      resolveWebIdentity,
      resolveContainer,
      resolveInstance,
      resolveWorkload,
    };
  });

/**
 * The AwsWorkloadCredentials service uses STS to exchange a web identity
 * token. ECS and EC2 metadata already return signing credentials, so those
 * sources do not load STS.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (fromBuildMemo and buildWithMemoMap)
 */
export class AwsWorkloadCredentials extends Context.Service<AwsWorkloadCredentials>()(
  "@nomoss/aws-credentials/awsWorkloadCredentials",
  { make: makeAwsWorkloadCredentials },
) {
  static readonly layer = fromBuildMemo((memoMap, scope) =>
    AwsWorkloadCredentials.make(memoMap, scope).pipe(
      map((service) => Context.make(AwsWorkloadCredentials, service)),
    ),
  );
}

/**
 * The awsWorkloadCredentialProviderLayer Layer signs with the role assigned
 * through web identity, ECS, or EC2. It needs the platform's HTTP and
 * filesystem services. Signing waits for renewal when the session expires.
 *
 * @see ../../../../refs/effect/packages/effect/src/Layer.ts (effect and provide)
 */
export const awsWorkloadCredentialProviderLayer = effect(
  AwsCredentialProvider,
  gen(function* () {
    const configuredRegion = yield* AwsRegion;
    const { resolveWorkload } = yield* AwsWorkloadCredentials;

    const session = yield* cacheCredentialSession(
      optional("AWS_REGION").pipe(
        mapError(
          () =>
            new AwsClientConfigurationError({
              message: "Check the AWS workload region setting.",
            }),
        ),
        flatMap((region) =>
          resolveWorkload(Option.orElse(configuredRegion, () => region)),
        ),
      ),
    );

    return { resolveCredentials: () => session };
  }),
).pipe(provide(AwsWorkloadCredentials.layer));
