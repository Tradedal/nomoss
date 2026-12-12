import { makeApiGatewayV2Client } from "@nomoss/aws-sdk/apigatewayv2";
import {
  type CreatePortalRequest,
  GetPortalProductResponseContent,
  GetPortalResponseContent,
  GetProductPageResponseContent,
  UpdatePortalProductRequest,
  UpdatePortalRequest,
  UpdateProductPageRequest,
} from "@nomoss/aws-sdk/apigatewayv2/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Data,
  Effect,
  Equal,
  HashSet,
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
import { AWSPortalOutputsSchema } from "../../generated/resources/apigatewayv2/portal.js";
import { AWSPortalProductOutputsSchema } from "../../generated/resources/apigatewayv2/portalproduct.js";
import { AWSProductPageOutputsSchema } from "../../generated/resources/apigatewayv2/productpage.js";
import { resourceResponse } from "../resourceRequest.js";
import {
  portalProductWithDescription,
  portalRequests,
} from "./portalRequests.js";
import { GatewayTags } from "./tags.js";

const missing = AwsServiceError.hasCode("NotFoundException");
const Timeout = "3 minutes";

const portalIdentity = Schema.Struct({
  PortalId: AWSPortalOutputsSchema.fields.PortalId.pipe(
    Schema.requiredKey,
    Schema.brand("AwsApiGatewayV2PortalId"),
  ),
});
const portalOutputs = AWSPortalOutputsSchema.pipe(
  Schema.fieldsAssign(portalIdentity.fields),
);
const portalObservation = portalOutputs.pipe(
  Schema.fieldsAssign({
    portal: Schema.optionalKey(Schema.toType(GetPortalResponseContent)),
  }),
);
const decodePortalResponse = resourceResponse(
  GetPortalResponseContent,
  portalObservation,
);
const observePortal = (portal: GetPortalResponseContent) =>
  decodePortalResponse(portal, { portal });
const decodePortal = Schema.decodeUnknownEffect(portalRequests.portal);
const preparePortal = (node: ResourceNode) => decodePortal(node.props);

// GetPortal puts the domain and certificate into an expanded configuration
// and adds the upload time to the theme. Compare the fields controlled by
// the declaration and use the upload time to confirm a change of logo.
// See refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (EndpointConfigurationRequest, EndpointConfigurationResponse and PortalTheme).
const portalSettingsMatch = (
  desired: CreatePortalRequest,
  { portal }: typeof portalObservation.Type,
) => {
  const address = portal?.endpointConfiguration;
  const addressMatches = Option.fromUndefinedOr(
    desired.endpointConfiguration.acmManaged,
  ).pipe(
    Option.match({
      onNone: () =>
        address?.portalDefaultDomainName !== undefined &&
        address.certificateArn === undefined,
      onSome: (custom) =>
        address?.domainName === custom.domainName &&
        address.certificateArn === custom.certificateArn,
    }),
  );
  const content = portal?.portalContent;

  return (
    addressMatches &&
    Equal.equals(desired.authorization, portal?.authorization) &&
    Equal.equals(
      HashSet.fromIterable(desired.includedPortalProductArns ?? []),
      HashSet.fromIterable(portal?.includedPortalProductArns ?? []),
    ) &&
    (desired.rumAppMonitorName ?? "") === (portal?.rumAppMonitorName ?? "") &&
    content?.displayName === desired.portalContent.displayName &&
    (content.description ?? "") === (desired.portalContent.description ?? "") &&
    Equal.equals(
      content.theme.customColors,
      desired.portalContent.theme.customColors,
    )
  );
};

class GatewayPortalLogoRemovalUnconfirmed extends Data.TaggedError(
  "GatewayPortalLogoRemovalUnconfirmed",
)<{
  readonly message: string;
}> {}

/**
 * A stack can prepare portal content and the products to include without
 * making them visible to visitors. API Gateway publishes those changes
 * through its separate PublishPortal operation.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (UpdatePortal and PublishPortal)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (filter and filterEffect)
 */
export class GatewayPortalPolicy extends Context.Service<GatewayPortalPolicy>()(
  "@nomoss/aws-provider/management/apigatewayv2/portal/GatewayPortalPolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const resources = yield* ResourceLifecycle;
      const tags = yield* GatewayTags;

      const lifecycle = resources.forResource(
        {
          identity: portalIdentity,
          lookup: (identity) =>
            gateway.getPortal(identity).pipe(
              Effect.flatMap(observePortal),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (seen) =>
            Struct.pick(seen, Struct.keys(portalOutputs.fields)),
          ownership: {
            matches: (saved, seen) => saved.PortalId === seen.PortalId,
            onMismatch: ({ PortalId }) =>
              new ResourceIdentityMismatch({
                property: "PortalId",
                expected: PortalId,
                actual: null,
              }),
          },
        },
        Timeout,
      );

      const create = Effect.fn("GatewayPortal.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* preparePortal(node);
        const tagging = yield* tags.plan(desired.tags);

        const { observed } = yield* lifecycle.create(
          node,
          gateway.createPortal(desired).pipe(Effect.flatMap(observePortal)),
          {
            checkpoint: portalObservation,
            matches: (_, seen) =>
              portalSettingsMatch(desired, seen) &&
              (!desired.logoUri ||
                seen.portal?.portalContent?.theme.logoLastUploaded !==
                  undefined) &&
              tagging.matches(seen.portal?.tags),
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("GatewayPortal.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous } = yield* Effect.all({
          desired: preparePortal(node),
          previous: preparePortal(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const live = yield* lifecycle.readForUpdate(current);
        const { PortalId, PortalArn } = live;
        const priorUpload = live.portal?.portalContent?.theme.logoLastUploaded;
        const logoChanged = desired.logoUri !== previous.logoUri;

        yield* new ResourceUpdateRejected({
          cause: new GatewayPortalLogoRemovalUnconfirmed({
            message:
              "Remove the portal logo through API Gateway before withdrawing its LogoUri from this stack.",
          }),
        }).pipe(
          Effect.when(
            Effect.succeed(
              logoChanged && !desired.logoUri && priorUpload !== undefined,
            ),
          ),
        );

        const { logoUri, ...request } = desired;
        const upload = Option.fromUndefinedOr(logoUri).pipe(
          Option.filter((uri) => logoChanged && uri.length > 0),
          Option.match({
            onSome: (logoUri) => ({ logoUri }),
            onNone: () => ({}),
          }),
        );
        yield* Schema.decodeEffect(UpdatePortalRequest)(
          Struct.assign(request, {
            ...upload,
            PortalId,
            includedPortalProductArns: desired.includedPortalProductArns ?? [],
            rumAppMonitorName: desired.rumAppMonitorName ?? "",
            portalContent: Struct.assign(desired.portalContent, {
              description: desired.portalContent.description ?? "",
            }),
          }),
        ).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
          Effect.flatMap(gateway.updatePortal),
          Effect.when(
            Effect.succeed(logoChanged || !portalSettingsMatch(desired, live)),
          ),
        );

        const { confirm } = yield* tags.reconcile(
          PortalArn,
          desired.tags,
          previous.tags,
        );
        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filter(({ outputs }) => {
            const uploaded =
              outputs.portal?.portalContent?.theme.logoLastUploaded;

            return (
              portalSettingsMatch(desired, outputs) &&
              (!logoChanged ||
                !logoUri ||
                (uploaded !== undefined && uploaded !== priorUpload))
            );
          }),
          Stream.filterEffect(confirm),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity }) =>
        gateway
          .deletePortal(identity)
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
    GatewayPortalPolicy,
    GatewayPortalPolicy.make,
  ).pipe(Layer.provide(GatewayTags.layer));
}
const portalProductId =
  AWSPortalProductOutputsSchema.fields.PortalProductId.pipe(
    Schema.requiredKey,
    Schema.brand("AwsApiGatewayV2PortalProductId"),
  );
const productIdentity = Schema.Struct({ PortalProductId: portalProductId });
const productOutputs = AWSPortalProductOutputsSchema.pipe(
  Schema.fieldsAssign(productIdentity.fields),
);
const productObservation = productOutputs.pipe(
  Schema.fieldsAssign({
    product: Schema.optionalKey(Schema.toType(GetPortalProductResponseContent)),
  }),
);
const decodeProductResponse = resourceResponse(
  GetPortalProductResponseContent,
  productObservation,
);
const observeProduct = (product: GetPortalProductResponseContent) =>
  decodeProductResponse(product, { product });

const productSettingsMatch = (
  desired: typeof portalProductWithDescription.Type,
  { product }: typeof productObservation.Type,
) =>
  product?.displayName === desired.displayName &&
  (product.description ?? "") === desired.description;

/**
 * A published product keeps its ID when its name or description changes.
 * Tag removal applies only to keys owned by the last confirmed declaration.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (UpdatePortalProduct and UntagResource)
 * @see ../../../../refs/effect/packages/effect/src/Stream.ts (filterEffect)
 */
export class GatewayPortalProductPolicy extends Context.Service<GatewayPortalProductPolicy>()(
  "@nomoss/aws-provider/management/apigatewayv2/portal/GatewayPortalProductPolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const resources = yield* ResourceLifecycle;
      const tags = yield* GatewayTags;
      const decode = Schema.decodeUnknownEffect(portalProductWithDescription);
      const prepare = (node: ResourceNode) => decode(node.props);

      const lifecycle = resources.forResource(
        {
          identity: productIdentity,
          lookup: (identity) =>
            gateway.getPortalProduct(identity).pipe(
              Effect.flatMap(observeProduct),
              Effect.asSome,
              Effect.catchIf(missing, () => Effect.succeedNone),
            ),
          projectOutputs: (outputs) =>
            Struct.pick(outputs, Struct.keys(productOutputs.fields)),
          ownership: {
            matches: (saved, actual) =>
              saved.PortalProductId === actual.PortalProductId,
            onMismatch: ({ PortalProductId }) =>
              new ResourceIdentityMismatch({
                property: "PortalProductId",
                expected: PortalProductId,
                actual: null,
              }),
          },
        },
        Timeout,
      );

      const create = Effect.fn("GatewayPortalProduct.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const tagging = yield* tags.plan(desired.tags);
        const { observed } = yield* lifecycle.create(
          node,
          gateway
            .createPortalProduct(desired)
            .pipe(Effect.flatMap(observeProduct)),
          {
            checkpoint: productObservation,
            matches: (_, actual) =>
              productSettingsMatch(desired, actual) &&
              tagging.matches(actual.product?.tags),
          },
        );

        return lifecycle.created(observed);
      });

      const update = Effect.fn("GatewayPortalProduct.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const live = yield* lifecycle.readForUpdate(current);
        const { PortalProductId, PortalProductArn } = live;

        yield* Schema.decodeEffect(UpdatePortalProductRequest)(
          Struct.assign(desired, { PortalProductId }),
        ).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
          Effect.flatMap(gateway.updatePortalProduct),
          Effect.when(Effect.succeed(!productSettingsMatch(desired, live))),
        );

        const { confirm } = yield* tags.reconcile(
          PortalProductArn,
          desired.tags,
          previous.tags,
        );
        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filter(({ outputs }) =>
            productSettingsMatch(desired, outputs),
          ),
          Stream.filterEffect(confirm),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity }) =>
        gateway
          .deletePortalProduct(identity)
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
    GatewayPortalProductPolicy,
    GatewayPortalProductPolicy.make,
  ).pipe(Layer.provide(GatewayTags.layer));
}

const pageIdentity = productIdentity.pipe(
  Schema.fieldsAssign({
    ProductPageId: AWSProductPageOutputsSchema.fields.ProductPageId.pipe(
      Schema.requiredKey,
      Schema.brand("AwsApiGatewayV2ProductPageId"),
    ),
  }),
);
const pageOutputs = AWSProductPageOutputsSchema.pipe(
  Schema.fieldsAssign(pageIdentity.fields),
);
const pageObservation = pageOutputs.pipe(
  Schema.fieldsAssign({
    DisplayContent: GetProductPageResponseContent.fields.displayContent,
  }),
);
const decodePage = resourceResponse(
  GetProductPageResponseContent,
  pageObservation,
);
const observePage =
  ({ PortalProductId }: { readonly PortalProductId: string }) =>
  (reply: GetProductPageResponseContent) =>
    decodePage(reply, { PortalProductId });
const preparePage = Schema.decodeUnknownEffect(portalRequests.page);
const updatePage = Schema.decodeUnknownEffect(UpdateProductPageRequest);

/**
 * Product page content can change in place. The stack saves both IDs
 * because API Gateway reads and removes a page through its own product.
 *
 * @see ../../../../refs/aws-api-models/models/apigatewayv2/service/2018-11-29/apigatewayv2-2018-11-29.json (GetProductPage and UpdateProductPage)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (encodeKeys and decodeUnknownEffect)
 */
export class GatewayProductPagePolicy extends Context.Service<GatewayProductPagePolicy>()(
  "@nomoss/aws-provider/management/apigatewayv2/portal/GatewayProductPagePolicy",
  {
    make: Effect.gen(function* () {
      const gateway = yield* makeApiGatewayV2Client;
      const resources = yield* ResourceLifecycle;

      return resources
        .forResource(
          {
            identity: pageIdentity,
            lookup: (identity) =>
              gateway.getProductPage(identity).pipe(
                Effect.flatMap(observePage(identity)),
                Effect.asSome,
                Effect.catchIf(missing, () => Effect.succeedNone),
              ),
            projectOutputs: (outputs) =>
              Struct.pick(outputs, Struct.keys(pageOutputs.fields)),
            ownership: {
              matches: (saved, actual) =>
                saved.ProductPageId === actual.ProductPageId,
              onMismatch: ({ ProductPageId }) =>
                new ResourceIdentityMismatch({
                  property: "ProductPageId",
                  expected: ProductPageId,
                  actual: null,
                }),
            },
          },
          Timeout,
        )
        .direct({
          checkpoint: pageObservation,
          prepare: (node) => preparePage(node.props),
          create: (desired) =>
            gateway
              .createProductPage(desired)
              .pipe(Effect.flatMap(observePage(desired))),
          update: (desired, saved) =>
            updatePage(
              Struct.assign(
                desired,
                Struct.pick(saved, Struct.keys(pageIdentity.fields)),
              ),
            ).pipe(Effect.flatMap(gateway.updateProductPage)),
          matches: ({ displayContent }, { DisplayContent }) =>
            Equal.equals(displayContent, DisplayContent),
          destroy: (identity) =>
            gateway
              .deleteProductPage(identity)
              .pipe(Effect.catchIf(missing, () => Effect.void)),
        });
    }),
  },
) {
  static readonly layer = Layer.effect(
    GatewayProductPagePolicy,
    GatewayProductPagePolicy.make,
  );
}
