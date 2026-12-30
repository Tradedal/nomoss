import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { makeProductsClient } from "@nomoss/stripe-sdk/products";
import { Effect, FileSystem, Layer, Option, Redacted, Schema } from "effect";
import { AWSVPC } from "../../../../providers/aws/generated/resources/ec2/vpc.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { StripeBillingConfigurationExportDocumentSchema } from "../../../../src/providers/stripe/generated/resourceInputs/StripeBillingConfigurationExportDocumentSchema.js";
import { StripeResources } from "../../../../src/providers/stripe/management/resources.js";
import { providers as stripeProviders } from "../../../../src/providers/stripe/runtime.js";
import { awsResourceTestLayer } from "../../../support/awsResourceTestLayer.js";
import { deploymentPolicy } from "../../../support/resourcePolicy.js";
import {
  StripeBillingFixture,
  stripeBillingFixtureLayer,
} from "../../../support/stripeBillingFixture.js";
import {
  makeStripeBillingHttpClient,
  stripeBillingWebhookId,
} from "../../../support/stripeBillingHttpFixture.js";

const initialVpc = "10.78.0.0/16";
const mixedStackName = "mixed-provider-stack";

const declareMixedStack = Effect.fnUntraced(function* (outputPath: string) {
  const billing = yield* StripeBillingFixture;
  const vpc = yield* AWSVPC({
    logicalId: "Network",
    props: { CidrBlock: initialVpc },
  });

  const catalog = yield* billing.exportedCatalog(
    mixedStackName,
    100,
    outputPath,
  );
  const webhook = Option.getOrThrow(catalog.webhook);
  const document = Option.getOrThrow(catalog.configuration);

  return () => ({
    vpcId: vpc.VpcId,
    webhookId: webhook.WebhookEndpointId,
    documentPath: document.OutputPath,
  });
});

const stripeBillingProviders = Layer.unwrap(
  makeStripeBillingHttpClient(
    `https://example.test/stripe/${mixedStackName}`,
    "checkout.session.completed",
  ).pipe(
    Effect.map((httpClient) =>
      stripeProviders({
        clientConfig: { apiKey: Redacted.make("sk_test_mixed") },
        httpClient,
      }).pipe(Layer.provide(NodeServices.layer)),
    ),
  ),
);

const mixedRuntime = stripeBillingFixtureLayer.pipe(
  Layer.provideMerge(
    awsResourceTestLayer.pipe(Layer.provideMerge(stripeBillingProviders)),
  ),
);

it.effect(
  "A stack provisions its network and publishes the Stripe webhook ID in its billing document",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const fs = yield* FileSystem.FileSystem;
      const ec2 = yield* makeEC2Client;

      yield* fs.makeDirectory(".nomoss", { recursive: true });
      const directory = yield* fs.makeTempDirectoryScoped({
        directory: ".nomoss",
        prefix: "mixed-stack-",
      });

      const outputPath = `${directory}/billing.json`;
      const stack = yield* stacks.Stack(
        mixedStackName,
        declareMixedStack(outputPath),
      );

      const { outputs } = yield* stacks.apply(stack);

      assert.isDefined(outputs.vpcId);

      const { Vpcs } = yield* ec2.describeVpcs({ VpcIds: [outputs.vpcId] });

      const contents = yield* fs.readFileString(outputPath);
      const document = yield* Schema.decodeEffect(
        Schema.fromJsonString(StripeBillingConfigurationExportDocumentSchema),
      )(contents);

      assert.strictEqual(outputs.webhookId, stripeBillingWebhookId);
      assert.strictEqual(outputs.documentPath, outputPath);
      assert.deepEqual(
        Vpcs?.map(({ VpcId, CidrBlock }) => ({ VpcId, CidrBlock })),
        [{ VpcId: outputs.vpcId, CidrBlock: initialVpc }],
      );
      assert.strictEqual(document.webhookEndpoint.id, outputs.webhookId);
    }).pipe(Effect.provide(mixedRuntime)),
);

it.effect(
  "A protected Stripe product stays active when production tries to retire it through a stack or SDK update",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const stripe = yield* StripeResources;
      const products = yield* makeProductsClient;
      const deployment = yield* stacks.Stack(
        "catalog",
        stripe
          .Product({
            logicalId: "Plan",
            lifecycle: { protected: true },
            props: { name: "Plan" },
          })
          .pipe(Effect.map((product) => () => ({ id: product.ProductId }))),
      );
      const { outputs } = yield* stacks.apply(deployment);

      assert.match(
        String(yield* Effect.flip(stacks.destroy(deployment))),
        /preventDestroy/,
      );
      assert.match(
        String(
          yield* Effect.flip(
            products.PostProductsId({ ...outputs, active: false }),
          ),
        ),
        /preventDestroy/,
      );
      assert.strictEqual((yield* products.GetProductsId(outputs)).active, true);
    }).pipe(
      Effect.provide(
        deploymentPolicy("prod").pipe(Layer.provideMerge(mixedRuntime)),
      ),
    ),
);
