import { GetLayerVersionByArnRequest } from "@nomoss/aws-sdk/lambda/schemas";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import { Effect, Schema } from "effect";

export { makeAwsResourceName as makeLambdaResourceName } from "../resourceName.js";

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
