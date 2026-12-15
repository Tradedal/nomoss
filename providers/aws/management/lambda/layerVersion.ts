import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { PublishLayerVersionRequest } from "@nomoss/aws-sdk/lambda/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Option, Schema, Struct } from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { AWSLayerVersionRequestSchema } from "../../generated/resources/lambda/layerversion.js";
import {
  LambdaLayerVersionArn,
  lambdaLayerLocation,
  makeLambdaResourceName,
} from "./identifiers.js";
import { makeLambdaPublication } from "./publication.js";

const identity = Schema.Struct({ LayerVersionArn: LambdaLayerVersionArn });
const missing = AwsServiceError.hasCode("ResourceNotFoundException");
const publishRejected = AwsServiceError.hasCode(
  "CodeStorageExceededException",
  "InvalidParameterValueException",
  "ResourceNotFoundException",
  "TooManyRequestsException",
);
const request = Schema.toType(PublishLayerVersionRequest);
const encode = Schema.encodeEffect(Schema.fromJsonString(request));

/**
 * The LambdaLayerVersionPolicy service publishes an immutable version of a
 * layer from S3. Changes publish a new version, so a function that uses the
 * old ARN can stay on it until the new version is available.
 *
 * @see ../../../../refs/aws-api-models/models/lambda/service/2015-03-31/lambda-2015-03-31.json (PublishLayerVersion and GetLayerVersionByArn)
 */
export class LambdaLayerVersionPolicy extends Context.Service<LambdaLayerVersionPolicy>()(
  "@nomoss/aws-provider/management/lambda/layerVersion/LambdaLayerVersionPolicy",
  {
    make: Effect.gen(function* () {
      const lambda = yield* makeLambdaClient;
      const model = yield* ResourceModel;
      const resourceLifecycle = yield* ResourceLifecycle;
      const name = yield* makeLambdaResourceName;
      const publish = yield* makeLambdaPublication;

      const decodeIdentity = Schema.decodeUnknownEffect(identity);
      const lifecycle = resourceLifecycle.forResource(
        {
          identity,
          lookup: ({ LayerVersionArn }) =>
            lambda.getLayerVersionByArn({ Arn: LayerVersionArn }).pipe(
              Effect.flatMap(decodeIdentity),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          ownership: {
            matches: (saved, observed) =>
              saved.LayerVersionArn === observed.LayerVersionArn,
            onMismatch: ({ LayerVersionArn }) =>
              new ResourceIdentityMismatch({
                property: "LayerVersionArn",
                expected: LayerVersionArn,
                actual: null,
              }),
          },
        },
        "2 minutes",
      );

      /**
       * The create operation returns the version ARN only after Lambda can
       * read it. A retry with a saved ARN resumes that confirmation instead of
       * publishing another version.
       *
       * @see ../../../../src/core/resource/resourceLifecycle.ts (create)
       */
      const create = Effect.fn("LambdaLayerVersionPolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const props = yield* model.decodeProps(
          node,
          AWSLayerVersionRequestSchema,
        );
        const LayerName = yield* Option.match(
          Option.fromUndefinedOr(props.LayerName),
          {
            onNone: () => name(node),
            onSome: Effect.succeed,
          },
        );

        const desired = yield* Schema.decodeEffect(request)(
          Struct.assign(props, { LayerName }),
        );
        const { observed } = yield* lifecycle.create(
          node,
          publish(
            desired.LayerName,
            encode(desired),
            lambda.publishLayerVersion(desired),
          ).pipe(Effect.flatMap(decodeIdentity)),
          { checkpoint: identity, definitiveRejection: publishRejected },
        );

        return lifecycle.created(observed);
      });

      const destroy = lifecycle.remove(({ identity }) =>
        lambdaLayerLocation(identity.LayerVersionArn).pipe(
          Effect.flatMap(lambda.deleteLayerVersion),
          Effect.asVoid,
          Effect.catchIf(missing, () => Effect.void),
        ),
      );

      const execute = Effect.fn("LambdaLayerVersionPolicy.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: ResourceLifecycle.unsupported,
            Destroy: destroy,
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    LambdaLayerVersionPolicy,
    LambdaLayerVersionPolicy.make,
  );
}
