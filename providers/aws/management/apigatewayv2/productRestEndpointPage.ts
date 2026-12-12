import { makeApiGatewayV2Client } from "@nomoss/aws-sdk/apigatewayv2";
import {
  type CreateProductRestEndpointPageRequest,
  GetProductRestEndpointPageResponseContent,
  UpdateProductRestEndpointPageRequest,
} from "@nomoss/aws-sdk/apigatewayv2/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Boolean as Bool,
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Option,
  Schema,
  Stream,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSPortalProductOutputsSchema } from "../../generated/resources/apigatewayv2/portalproduct.js";
import { AWSProductRestEndpointPageOutputsSchema } from "../../generated/resources/apigatewayv2/productrestendpointpage.js";
import { resourceResponse } from "../resourceRequest.js";
import { portalRequests } from "./portalRequests.js";

const missing = AwsServiceError.hasCode("NotFoundException");
const identity = Schema.Struct({
  PortalProductId: AWSPortalProductOutputsSchema.fields.PortalProductId.pipe(
    Schema.requiredKey,
    Schema.brand("AwsApiGatewayV2PortalProductId"),
  ),
  ProductRestEndpointPageId:
    AWSProductRestEndpointPageOutputsSchema.fields.ProductRestEndpointPageId.pipe(
      Schema.requiredKey,
      Schema.brand("AwsApiGatewayV2ProductRestEndpointPageId"),
    ),
});
const outputs = AWSProductRestEndpointPageOutputsSchema.pipe(
  Schema.fieldsAssign(identity.fields),
);
const observation = outputs.pipe(
  Schema.fieldsAssign({
    page: Schema.optionalKey(
      Schema.toType(GetProductRestEndpointPageResponseContent),
    ),
  }),
);
const decodePage = resourceResponse(
  GetProductRestEndpointPageResponseContent,
  observation,
);
const observe =
  (PortalProductId: string) =>
  (page: GetProductRestEndpointPageResponseContent) =>
    decodePage(page, { PortalProductId, page });
const decodeRequest = Schema.decodeUnknownEffect(portalRequests.restPage);
const prepare = (node: ResourceNode) => decodeRequest(node.props);

// GetProductRestEndpointPage describes the rendered page. An omitted
// override lets AWS supply content from the REST operation, so compare
// only the parts of the rendered page that the declaration controls.
// See refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (DisplayContentOverrides and EndpointDisplayContentResponse).
const matches = (
  {
    restEndpointIdentifier,
    displayContent,
    tryItState,
  }: CreateProductRestEndpointPageRequest,
  { page }: typeof observation.Type,
) => {
  const overrides = displayContent?.overrides ?? {};
  const expectedTryIt = tryItState ?? "DISABLED";

  return (
    page?.status === "AVAILABLE" &&
    Equal.equals(restEndpointIdentifier, page.restEndpointIdentifier) &&
    expectedTryIt === (page.tryItState ?? "DISABLED") &&
    Struct.keys(overrides).every((key) =>
      Equal.equals(overrides[key], page.displayContent?.[key]),
    )
  );
};

class GatewayProductRestPageFailed extends Data.TaggedError(
  "GatewayProductRestPageFailed",
)<{
  readonly message: string;
}> {}

/**
 * Changing the REST operation creates a new page. For an in-place edit,
 * API Gateway reports the documentation it rendered, including defaults
 * supplied by the operation when the stack clears an override.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (UpdateProductRestEndpointPage and GetProductRestEndpointPage)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (filter)
 */
export class GatewayProductRestEndpointPagePolicy extends Context.Service<GatewayProductRestEndpointPagePolicy>()(
  "@nomoss/aws-provider/management/apigatewayv2/productRestEndpointPage/GatewayProductRestEndpointPagePolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const resources = yield* ResourceLifecycle;

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (saved) =>
            gateway.getProductRestEndpointPage(saved).pipe(
              Effect.flatMap(observe(saved.PortalProductId)),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) =>
            Struct.pick(seen, Struct.keys(outputs.fields)),
          ownership: {
            matches: (saved, seen) =>
              saved.ProductRestEndpointPageId ===
              seen.ProductRestEndpointPageId,
            onMismatch: ({ ProductRestEndpointPageId }) =>
              new ResourceIdentityMismatch({
                property: "ProductRestEndpointPageId",
                expected: ProductRestEndpointPageId,
                actual: null,
              }),
          },
          confirmationFailure: ({ ProductRestEndpointPageId, page }) =>
            Option.liftPredicate(
              page,
              (page) => page?.status === "FAILED",
            ).pipe(
              Option.map(
                (failed) =>
                  new GatewayProductRestPageFailed({
                    message: `Product REST page ${ProductRestEndpointPageId} failed: ${failed?.statusException?.message ?? "AWS supplied no details"}`,
                  }),
              ),
            ),
        },
        "3 minutes",
      );

      const create = Effect.fn("GatewayProductRestEndpointPage.create")(
        function* ({ node }: { readonly node: ResourceNode }) {
          const desired = yield* prepare(node);
          const { observed } = yield* lifecycle.create(
            node,
            gateway
              .createProductRestEndpointPage(desired)
              .pipe(Effect.flatMap(observe(desired.PortalProductId))),
            {
              checkpoint: observation,
              matches: (_, seen) => matches(desired, seen),
            },
          );

          return lifecycle.created(observed);
        },
      );

      const update = Effect.fn("GatewayProductRestEndpointPage.update")(
        function* ({ node, current }: ResourceUpdate) {
          const { desired, previous } = yield* Effect.all({
            desired: prepare(node),
            previous: prepare(current),
          }).pipe(
            Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
          );
          const live = yield* lifecycle.readForUpdate(current);
          const displayChanged = !Equal.equals(
            desired.displayContent,
            previous.displayContent,
          );
          const clearsOverride = Struct.keys(
            previous.displayContent?.overrides ?? {},
          ).some(
            (field) => desired.displayContent?.overrides?.[field] === undefined,
          );
          const display = Bool.match(
            displayChanged && desired.displayContent === undefined,
            {
              onTrue: () => ({ displayContent: { none: {} } }),
              onFalse: () => ({}),
            },
          );
          const address = Struct.pick(live, Struct.keys(identity.fields));
          const request = yield* Schema.decodeEffect(
            UpdateProductRestEndpointPageRequest,
          )(
            Struct.assign(Struct.assign(desired, address), {
              ...display,
              tryItState: desired.tryItState ?? "DISABLED",
            }),
          ).pipe(
            Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
          );
          const changed = yield* gateway.updateProductRestEndpointPage(request);
          const observations = yield* lifecycle.observeUpdate(
            node,
            current.outputs,
          );

          return yield* observations.pipe(
            Stream.filter(({ outputs }) => {
              const observedRevision = outputs.page?.lastModified;
              const writeVisible =
                changed.lastModified === undefined ||
                changed.lastModified === observedRevision;
              const resetVisible =
                !clearsOverride ||
                (observedRevision !== undefined &&
                  observedRevision !== live.page?.lastModified);

              return matches(desired, outputs) && writeVisible && resetVisible;
            }),
            lifecycle.confirmUpdate,
          );
        },
      );

      const destroy = lifecycle.remove(({ identity }) =>
        gateway
          .deleteProductRestEndpointPage(identity)
          .pipe(Effect.catchIf(missing, () => Effect.void)),
      );
      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    GatewayProductRestEndpointPagePolicy,
    GatewayProductRestEndpointPagePolicy.make,
  );
}
