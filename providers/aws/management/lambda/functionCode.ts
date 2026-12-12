import * as Lambda from "@nomoss/aws-sdk/lambda/schemas";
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
import type { AWSFunctionRequest } from "../../generated/resources/lambda/function.js";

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

      /**
       * The prepare service method checks that the code matches the package
       * type. If the stack supplies source, the caller can use the returned
       * hash to check that Lambda deployed the archive it sent.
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

      return { prepare };
    }),
  },
) {
  static readonly layer = Layer.effect(
    LambdaFunctionCode,
    LambdaFunctionCode.make,
  );
}
