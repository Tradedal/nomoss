import { GetLayerVersionByArnRequest } from "@nomoss/aws-sdk/lambda/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import { Effect, Schema, String as Str } from "effect";
import { Digest } from "effect/crypto";
import {
  type ResourceNode,
  resourceGeneration,
} from "nomoss/core/resource/model";
import { ResourceCommandStackName } from "nomoss/core/resource/resourceCommandPolicy";

/**
 * The LambdaLayerVersionArn schema identifies the published version that a
 * function or a grant uses. Multiple versions of a layer can exist at once.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (LayerVersionArn)
 */
export const LambdaLayerVersionArn =
  GetLayerVersionByArnRequest.fields.Arn.pipe(
    Schema.brand("AwsLambdaLayerVersionArn"),
  );

const layerLocation = Schema.TemplateLiteralParser([
  AwsArn,
  ":",
  Schema.FiniteFromString.check(Schema.isInt(), Schema.isGreaterThan(0)),
]);

/**
 * The lambdaLayerLocation operation retains the ARN's account and region when
 * a Lambda operation requires the layer name and version separately.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (DeleteLayerVersionRequest and AddLayerVersionPermissionRequest)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (TemplateLiteralParser)
 */
export const lambdaLayerLocation = (arn: typeof LambdaLayerVersionArn.Type) =>
  Schema.decodeUnknownEffect(layerLocation)(arn).pipe(
    Effect.map(([LayerName, , VersionNumber]) => ({
      LayerName,
      VersionNumber,
    })),
  );

const nameSeed = Schema.fromJsonString(
  Schema.Tuple([Schema.String, Schema.String, Schema.Int]),
);

/**
 * The makeLambdaResourceName effect supplies a name that a stack can derive
 * again after an interrupted apply. Replacements get a different name so the
 * old generation can remain in place until the new generation is ready.
 *
 * @see ../../../../src/core/resource/model.ts (resourceGeneration)
 * @see ../../../../refs/effect/packages/effect/src/crypto/Digest.ts (digestHex)
 */
export const makeLambdaResourceName = Effect.map(Digest.Digest, (digest) =>
  Effect.fn("LambdaResourceName.generate")(function* (node: ResourceNode) {
    const stack = yield* ResourceCommandStackName.pipe(
      Effect.flatMap(Effect.fromOption),
    );
    const input = yield* Schema.encodeEffect(nameSeed)([
      stack,
      node.key.logicalId,
      resourceGeneration(node),
    ]);

    const hash = yield* digest.digestHex(
      Digest.sha256,
      new TextEncoder().encode(input),
    );

    return `nomoss-${Str.takeLeft(48)(hash)}`;
  }),
);
