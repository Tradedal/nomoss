import * as Lambda from "@nomoss/aws-sdk/lambda/schemas";
import type { CodeConfig } from "@nomoss/aws-sdk/lambda-web/schemas";
import { AwsClient } from "@nomoss/aws-sdk-core";
import {
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Schema,
  String as Str,
} from "effect";
import { Digest } from "effect/crypto";
import { Base64 } from "effect/encoding";
import { zipSync } from "fflate";
import { type Asset, AssetSchema, Assets, assetsLayer } from "nomoss/core";
import { AwsBootstrapQualifier } from "../../awsBootstrap.js";
import { AwsEnvironment } from "../../awsEnvironment.js";
import type { AWSFunctionRequest } from "../../generated/resources/lambda/function.js";
import { publishAwsLambdaAsset } from "./publishDirectory.js";

/** The InvalidLambdaFunctionConfiguration error identifies a declaration that must be corrected before Lambda can accept it. */
export class InvalidLambdaFunctionConfiguration extends Data.TaggedError(
  "InvalidLambdaFunctionConfiguration",
)<{ readonly message: string }> {}

/**
 * When a declaration includes source code, the LambdaFunctionCode service
 * packages it as a ZIP for Lambda. A retry produces the same archive and
 * digest from the same source.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-lambda-function.json (Code.ZipFile)
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (FunctionCode)
 */
export class LambdaFunctionCode extends Context.Service<LambdaFunctionCode>()(
  "@nomoss/aws-provider/management/lambda/functionCode/LambdaFunctionCode",
  {
    make: Effect.gen(function* () {
      const digest = yield* Digest.Digest;
      const assets = yield* Assets;
      const client = yield* AwsClient;
      const environment = yield* AwsEnvironment;
      const qualifier = yield* AwsBootstrapQualifier;

      const decode = Schema.decodeEffect(Schema.toType(Lambda.FunctionCode));

      const archiveInline = Effect.fn("LambdaFunctionCode.archiveInline")(
        function* (
          source: string,
          Runtime: string | undefined,
          Handler: string | undefined,
        ) {
          const name = yield* Match.value({ Runtime, Handler }).pipe(
            Match.when(
              {
                Runtime: Str.startsWith("nodejs"),
                Handler: Str.startsWith("index."),
              },
              () => Effect.succeed("index.js"),
            ),
            Match.when(
              {
                Runtime: Str.startsWith("python"),
                Handler: Str.startsWith("index."),
              },
              () => Effect.succeed("index.py"),
            ),
            Match.orElse(() =>
              Effect.fail(
                new InvalidLambdaFunctionConfiguration({
                  message:
                    "Inline Lambda source requires a Node.js or Python runtime and an index handler.",
                }),
              ),
            ),
          );

          const bytes = yield* Effect.try({
            try: () =>
              zipSync(
                { [name]: new TextEncoder().encode(source) },
                { mtime: "1980-01-01T00:00:00", level: 6 },
              ),
            catch: () =>
              new InvalidLambdaFunctionConfiguration({
                message:
                  "Could not package the inline Lambda source as a ZIP archive.",
              }),
          });

          yield* Effect.fail(
            new InvalidLambdaFunctionConfiguration({
              message: "An inline Lambda ZIP must fit within 4 MiB.",
            }),
          ).pipe(
            Effect.when(Effect.succeed(bytes.byteLength > 4 * 1024 * 1024)),
          );

          const hash = Base64.encode(
            yield* digest.digest(Digest.sha256, bytes),
          );

          return { bytes, hash };
        },
      );

      const prepareProviderCode = Effect.fn(
        "LambdaFunctionCode.prepareProviderCode",
      )(function* ({
        code: Code,
        Handler,
        Runtime,
        PackageType,
      }: Pick<AWSFunctionRequest, "Handler" | "Runtime"> & {
        readonly code: Exclude<
          AWSFunctionRequest["Code"],
          { readonly _tag: "Asset" }
        >;
        readonly PackageType: "Zip" | "Image";
      }) {
        const {
          ZipFile,
          ImageUri,
          S3Bucket,
          S3Key,
          S3ObjectVersion,
          S3ObjectStorageMode,
          SourceKMSKeyArn,
        } = Code;

        const s3 =
          S3Bucket !== undefined ||
          S3Key !== undefined ||
          S3ObjectVersion !== undefined ||
          S3ObjectStorageMode !== undefined;

        const valid = Match.value(PackageType).pipe(
          Match.when(
            "Zip",
            () =>
              Runtime !== undefined &&
              Handler !== undefined &&
              ImageUri === undefined &&
              ((ZipFile !== undefined && !s3) ||
                (ZipFile === undefined &&
                  S3Bucket !== undefined &&
                  S3Key !== undefined)),
          ),
          Match.when(
            "Image",
            () =>
              ImageUri !== undefined &&
              ZipFile === undefined &&
              !s3 &&
              SourceKMSKeyArn === undefined &&
              Runtime === undefined &&
              Handler === undefined,
          ),
          Match.exhaustive,
        );

        yield* Effect.fail(
          new InvalidLambdaFunctionConfiguration({
            message:
              "A Lambda ZIP needs inline source or an S3 bucket and key, plus a runtime and handler. An Image function needs an ECR image URI.",
          }),
        ).pipe(Effect.when(Effect.succeed(!valid)));

        const archive = yield* Option.fromUndefinedOr(ZipFile).pipe(
          Option.map((source) => archiveInline(source, Runtime, Handler)),
          Effect.transposeOption,
        );

        const code = yield* decode(
          Option.match(archive, {
            onNone: () => Code,
            onSome: ({ bytes }) => ({ ...Code, ZipFile: Base64.encode(bytes) }),
          }),
        );

        const hash = Option.getOrUndefined(
          Option.map(archive, ({ hash }) => hash),
        );

        return { code, hash };
      });

      /**
       * The publish method obtains the bucket in the function's
       * region from bootstrap. S3 receives the retained ZIP from the same
       * Assets instance that prepared the plan.
       *
       * @see ../../../../src/core/asset.ts (Assets.bytes)
       */
      const publish = Effect.fn("LambdaFunctionCode.publish")(
        (asset: Asset, web = false) =>
          environment.resolve().pipe(
            Effect.flatMap((target) =>
              publishAwsLambdaAsset(asset, { ...target, qualifier }, web),
            ),
            Effect.provideService(Assets, assets),
            Effect.provideService(AwsClient, client),
          ),
      );

      const prepareLocalAsset = (asset: Asset) =>
        publish(asset).pipe(
          Effect.flatMap(decode),
          Effect.map((code) => ({ code, hash: asset.digest })),
        );

      /**
       * The prepare service method uses the retained bytes from the plan when
       * code comes from a local asset. It uploads those bytes before Lambda can
       * use the S3 location. The returned hash lets the caller confirm that
       * Lambda deployed the requested archive.
       *
       * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (CreateFunction and FunctionConfiguration.CodeSha256)
       * @see ../../../../node_modules/fflate/README.md (multi-file ZIP archives)
       */
      const prepare = Effect.fn("LambdaFunctionCode.prepare")(function* ({
        Code,
        Handler,
        Runtime,
        PackageType = "Zip",
      }: AWSFunctionRequest) {
        const invalidLocalCode =
          Schema.is(AssetSchema)(Code) &&
          (PackageType !== "Zip" ||
            Handler === undefined ||
            Runtime === undefined);

        yield* Effect.fail(
          new InvalidLambdaFunctionConfiguration({
            message:
              "For a local Lambda ZIP, select the Zip package type, a runtime, and a handler.",
          }),
        ).pipe(Effect.when(Effect.succeed(invalidLocalCode)));

        return yield* Match.value(Code).pipe(
          Match.when({ _tag: "Asset" }, prepareLocalAsset),
          Match.orElse((code) =>
            prepareProviderCode({ code, Handler, Runtime, PackageType }),
          ),
        );
      });

      const upload = (asset: Asset) =>
        publish(asset, true).pipe(
          Effect.map((object) =>
            Match.value(object).pipe(
              Match.when({ S3ObjectVersion: Match.string }, (version) => ({
                s3Object: {
                  bucket: version.S3Bucket,
                  key: version.S3Key,
                  versionId: version.S3ObjectVersion,
                },
              })),
              Match.orElse(({ S3Bucket, S3Key }) => ({
                s3Object: { bucket: S3Bucket, key: S3Key },
              })),
            ),
          ),
        );

      const webCode = (config: CodeConfig | Asset) =>
        Match.value(config).pipe(
          Match.when({ _tag: "Asset" }, upload),
          Match.orElse((location) => Effect.succeed(location)),
        );

      return { prepare, webCode };
    }),
  },
) {
  static readonly layer = Layer.effect(
    LambdaFunctionCode,
    LambdaFunctionCode.make,
  ).pipe(Layer.provide(assetsLayer));
}
