import { assert, it } from "@effect/vitest";
import { AWSPortal } from "@nomoss/aws-provider/resources/apigatewayv2/portal";
import { AWSPortalProduct } from "@nomoss/aws-provider/resources/apigatewayv2/portalproduct";
import { AWSProductPage } from "@nomoss/aws-provider/resources/apigatewayv2/productpage";
import {
  AWSProductRestEndpointPage,
  type AWSProductRestEndpointPageProps,
} from "@nomoss/aws-provider/resources/apigatewayv2/productrestendpointpage";
import { makeApiGatewayV2Client } from "@nomoss/aws-sdk/apigatewayv2";
import { AwsArn } from "@nomoss/aws-sdk-core/model";
import { Effect, Option, Schema } from "effect";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import {
  advanceAwsFixtureClock,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

const productWithPage = Effect.fn("productWithPage")(function* (
  body: string,
  tags?: Readonly<Record<string, string>>,
) {
  const DisplayName = "Shipping API";
  const props = Option.match(Option.fromUndefinedOr(tags), {
    onNone: () => ({ DisplayName }),
    onSome: (Tags) => ({ DisplayName, Tags }),
  });
  const product = yield* AWSPortalProduct({
    logicalId: "Shipping",
    props,
  });
  const page = yield* AWSProductPage({
    logicalId: "GettingStarted",
    props: {
      PortalProductId: product,
      DisplayContent: { title: "Getting started", body },
    },
  });

  return () => ({
    PortalProductId: product.PortalProductId,
    ProductPageId: page.ProductPageId,
  });
});

/**
 * A stack author can revise a product's getting started guide without
 * changing its page ID. Removing a stack tag keeps an independently
 * assigned audit tag. Removing the declarations then removes both objects.
 *
 * @see ../../../../docs/application/resource-operations.md (Update a resource and Remove a resource)
 */
it.effect(
  "A stack revises a product guide, withdraws its own tag and removes the product and page",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const gateway = yield* makeApiGatewayV2Client;
      const stack = "shipping-portal";
      const draft = yield* stacks.Stack(
        stack,
        productWithPage("Draft", { owner: "Shipping" }),
      );
      const { outputs: identity } = yield* stacks.apply(draft);
      assert.strictEqual(
        (yield* gateway.getProductPage(identity)).displayContent?.body,
        "Draft",
      );
      const product = yield* gateway.getPortalProduct(identity);
      const ResourceArn = yield* Schema.decodeUnknownEffect(AwsArn)(
        product.portalProductArn,
      );
      yield* gateway.tagResource({ ResourceArn, tags: { audit: "current" } });
      assert.deepStrictEqual((yield* gateway.getTags({ ResourceArn })).tags, {
        owner: "Shipping",
        audit: "current",
      });

      const revised = yield* stacks.Stack(
        stack,
        productWithPage("Create a shipping label"),
      );
      const changed = yield* stacks
        .apply(revised)
        .pipe(Effect.raceFirst(advanceAwsFixtureClock));

      assert.deepStrictEqual(changed.outputs, identity);
      assert.strictEqual(
        (yield* gateway.getProductPage(identity)).displayContent?.body,
        "Create a shipping label",
      );
      assert.deepStrictEqual((yield* gateway.getTags({ ResourceArn })).tags, {
        audit: "current",
      });

      const empty = yield* stacks.Stack(
        stack,
        Effect.succeed(() => ({})),
      );
      yield* stacks.apply(empty);

      assert.propertyVal(
        yield* gateway.getProductPage(identity).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
      assert.propertyVal(
        yield* gateway.getPortalProduct(identity).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

const orderOperation = {
  identifierParts: {
    restApiId: "orders",
    stage: "production",
    path: "/orders",
    method: "GET",
  },
};
const theme = {
  customColors: {
    accentColor: "#393",
    backgroundColor: "#fff",
    errorValidationColor: "#933",
    headerColor: "#333",
    navigationColor: "#333",
    textColor: "#000",
  },
};
const ordersPortal = Effect.fn("ordersPortal")(function* (
  displayName: string,
  display?: AWSProductRestEndpointPageProps["DisplayContent"],
) {
  const product = yield* AWSPortalProduct({
    logicalId: "Orders",
    props: { DisplayName: "Orders API" },
  });
  const pageProps = Option.match(Option.fromUndefinedOr(display), {
    onSome: (DisplayContent) => ({
      RestEndpointIdentifier: orderOperation,
      PortalProductId: product,
      DisplayContent,
    }),
    onNone: () => ({
      RestEndpointIdentifier: orderOperation,
      PortalProductId: product,
    }),
  });
  const reference = yield* AWSProductRestEndpointPage({
    logicalId: "OrdersReference",
    props: pageProps,
  });
  const portal = yield* AWSPortal({
    logicalId: "DeveloperDocs",
    props: {
      Authorization: { none: {} },
      EndpointConfiguration: { none: {} },
      PortalContent: { displayName, theme },
      IncludedPortalProductArns: [product],
    },
  });

  return () => ({
    PortalId: portal.PortalId,
    PortalProductId: product.PortalProductId,
    ProductRestEndpointPageId: reference.ProductRestEndpointPageId,
  });
});

/**
 * A portal author can revise the portal's name and withdraw a custom
 * operation label. The same page then uses the label rendered from the API.
 *
 * @see ../../../../docs/application/aws-resource-coverage.md (API Gateway V2)
 */
it.effect(
  "A portal revision keeps its REST reference page and restores the API's default label",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const gateway = yield* makeApiGatewayV2Client;
      const stack = "orders-developer-docs";
      const initial = yield* stacks.Stack(
        stack,
        ordersPortal("Orders Developer Portal", {
          overrides: { operationName: "Find my orders" },
        }),
      );
      const { outputs: address } = yield* stacks.apply(initial);
      const firstPage = yield* gateway.getProductRestEndpointPage(address);
      assert.strictEqual(
        firstPage.displayContent?.operationName,
        "Find my orders",
      );

      const revision = yield* stacks.Stack(
        stack,
        ordersPortal("Orders API Reference"),
      );
      const applied = yield* stacks.apply(revision);
      const portal = yield* gateway.getPortal(address);
      const page = yield* gateway.getProductRestEndpointPage(address);
      const product = yield* gateway.getPortalProduct(address);
      const productArn = yield* Schema.decodeUnknownEffect(AwsArn)(
        product.portalProductArn,
      );

      assert.deepStrictEqual(applied.outputs, address);
      assert.strictEqual(
        portal.portalContent?.displayName,
        "Orders API Reference",
      );
      assert.deepStrictEqual(portal.includedPortalProductArns, [productArn]);
      assert.strictEqual(page.displayContent?.operationName, "List orders");

      yield* stacks.destroy(revision);
      assert.propertyVal(
        yield* gateway.getProductRestEndpointPage(address).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
      assert.propertyVal(
        yield* gateway.getPortal(address).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
