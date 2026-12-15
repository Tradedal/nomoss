import type * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import { Effect, Equal, Option, Struct } from "effect";
import { Base64 } from "effect/encoding";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import type { AWSFunctionRequest } from "../../generated/resources/cloudfront/function.js";

type FunctionVersion = Pick<
  CloudFront.UpdateFunctionRequest,
  "FunctionCode" | "FunctionConfig"
>;

/**
 * The XML writes for viewer and connection functions both take base64 for
 * the code. The same form can be compared with the raw bytes returned by
 * their read operations.
 *
 * @see ../../../../refs/smithy/docs/source-2.0/aws/protocols/aws-restxml-protocol.rst (Shape serialization)
 */
export const functionCode = (source: string) =>
  Base64.encode(new TextEncoder().encode(source));

/**
 * CloudFront expects a count beside the supplied stores. A zero count lets an
 * update withdraw the previous association.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (FunctionConfig and KeyValueStoreAssociations)
 */
export const functionConfig = (props: AWSFunctionRequest["FunctionConfig"]) => {
  const Items = props.KeyValueStoreAssociations ?? [];

  return Struct.assign(props, {
    KeyValueStoreAssociations: { Quantity: Items.length, Items },
  });
};

/**
 * Some CloudFront reads omit the empty list of stores. Treat that response
 * the same as an empty list when checking the staged code and settings.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (FunctionConfig and GetFunction)
 */
export const sameFunctionVersion = (
  desired: FunctionVersion,
  actual: FunctionVersion | undefined,
) =>
  actual !== undefined &&
  desired.FunctionCode === actual.FunctionCode &&
  desired.FunctionConfig.Comment === actual.FunctionConfig.Comment &&
  desired.FunctionConfig.Runtime === actual.FunctionConfig.Runtime &&
  Equal.equals(
    desired.FunctionConfig.KeyValueStoreAssociations?.Items ?? [],
    actual.FunctionConfig.KeyValueStoreAssociations?.Items ?? [],
  );

/**
 * Publication must use the revision of the desired DEVELOPMENT copy. The
 * helper waits until that copy is readable and supplies its revision to
 * the caller's publish operation.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (PublishFunctionRequest and PublishConnectionFunctionRequest)
 */
export const waitForFunctionVersion = Effect.gen(function* () {
  const stabilization = yield* ResourceStabilization;

  return <A, E, R>(
    read: Effect.Effect<Option.Option<A>, E, R>,
    matches: (actual: A) => boolean,
  ) =>
    read.pipe(
      Effect.map(Option.filter(matches)),
      stabilization.waitForPresence("2 minutes"),
    );
});
