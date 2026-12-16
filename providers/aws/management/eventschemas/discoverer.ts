import { makeSchemasClient } from "@nomoss/aws-sdk/schemas";
import {
  CreateDiscovererRequest,
  DescribeDiscovererResponseContent,
} from "@nomoss/aws-sdk/schemas/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Context, Effect, Layer, Option, Schema, Struct } from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AWSDiscovererRequestSchema } from "../../generated/resources/eventschemas/discoverer.js";
import { makeEventSchemaTags, observedTags } from "./tags.js";

const missing = AwsServiceError.hasCode("NotFoundException");

const identity = Schema.Struct({
  DiscovererArn: AwsArn.pipe(Schema.brand("AwsSchemaDiscovererArn")),
  DiscovererId:
    DescribeDiscovererResponseContent.fields.DiscovererId.schema.pipe(
      Schema.brand("AwsSchemaDiscovererId"),
    ),
});

const details = observedTags.mapFields((fields) => ({
  ...fields,
  Description: CreateDiscovererRequest.fields.Description.schema.pipe(
    Schema.withDecodingDefaultTypeKey(Effect.succeed("")),
  ),
  CrossAccount: CreateDiscovererRequest.fields.CrossAccount.schema.pipe(
    Schema.withDecodingDefaultTypeKey(Effect.succeed(true)),
  ),
}));

const observation = identity.pipe(
  Schema.fieldsAssign({
    State: DescribeDiscovererResponseContent.fields.State,
    Details: Schema.optionalKey(details),
  }),
);

/**
 * The discoverer keeps its ID when its description or cross-account
 * setting changes. Teardown stops event discovery before deleting it.
 *
 * @see ../../../../refs/aws-api-models/models/schemas/service/2019-12-02/schemas-2019-12-02.json (UpdateDiscoverer, StopDiscoverer and DeleteDiscoverer)
 */
export class DiscovererPolicy extends Context.Service<DiscovererPolicy>()(
  "@nomoss/aws-provider/management/eventschemas/discoverer/DiscovererPolicy",
  {
    make: Effect.gen(function* () {
      const sdk = yield* makeSchemasClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;
      const tags = yield* makeEventSchemaTags();

      const lifecycle = resources.forResource(
        {
          identity,

          lookup: ({ DiscovererId }) =>
            sdk.describeDiscoverer({ DiscovererId }).pipe(
              Effect.flatMap((discoverer) =>
                Schema.decodeUnknownEffect(observation)({
                  ...discoverer,
                  Details: discoverer,
                }),
              ),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),

          projectOutputs: (found) =>
            Struct.pick(found, ["DiscovererArn", "DiscovererId", "State"]),

          ownership: {
            matches: (saved, found) =>
              saved.DiscovererArn === found.DiscovererArn,
            onMismatch: (saved) =>
              new ResourceIdentityMismatch({
                property: "DiscovererArn",
                expected: saved.DiscovererArn,
                actual: null,
              }),
          },
        },
        "2 minutes",
      );

      return lifecycle.direct({
        checkpoint: identity,

        prepare: (node, changed) =>
          Effect.gen(function* () {
            const props = yield* model.decodeProps(
              node,
              AWSDiscovererRequestSchema,
            );

            const previous = yield* changed.pipe(
              Option.map(({ current }) =>
                model.decodeProps(current, AWSDiscovererRequestSchema),
              ),
              Effect.transposeOption,
            );

            const tagPlan = yield* tags.prepare(props, previous);

            const request = yield* Schema.decodeEffect(CreateDiscovererRequest)(
              {
                ...props,
                ...tagPlan.request,
              },
            );

            const CrossAccount = request.CrossAccount ?? true;

            return { request, CrossAccount, tagPlan };
          }),

        create: ({ request }) =>
          sdk
            .createDiscoverer(request)
            .pipe(Effect.flatMap(Schema.decodeUnknownEffect(observation))),

        update: ({ request, CrossAccount, tagPlan }, found) =>
          Effect.gen(function* () {
            const current = yield* Effect.fromNullishOr(found.Details);

            const { DiscovererId } = found;
            const Description = request.Description ?? "";

            const changed =
              Description !== current.Description ||
              CrossAccount !== current.CrossAccount;

            yield* sdk
              .updateDiscoverer({ DiscovererId, Description, CrossAccount })
              .pipe(Effect.when(Effect.succeed(changed)));

            yield* tagPlan.apply(found.DiscovererArn, current.tags);
          }),

        matches: ({ request, CrossAccount, tagPlan }, { State, Details }) =>
          State !== undefined &&
          Details !== undefined &&
          CrossAccount === Details.CrossAccount &&
          (request.Description ?? "") === Details.Description &&
          tagPlan.matches(Details.tags),

        destroy: ({ DiscovererId }, found) =>
          Effect.gen(function* () {
            yield* sdk
              .stopDiscoverer({ DiscovererId })
              .pipe(Effect.when(Effect.succeed(found.State === "STARTED")));

            yield* sdk
              .describeDiscoverer({ DiscovererId })
              .pipe(
                Effect.map(
                  Option.liftPredicate(({ State }) => State === "STOPPED"),
                ),
                stabilization.waitForPresence("2 minutes"),
              );

            yield* sdk.deleteDiscoverer({ DiscovererId });
          }).pipe(Effect.catchIf(missing, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(DiscovererPolicy, DiscovererPolicy.make);
}
