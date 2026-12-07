import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws/ec2";
import { Effect, FileSystem, Layer, Option, Redacted, Schema } from "effect";
import { AWSSubnet } from "../../providers/aws/generated/resources/ec2/subnet.js";
import { AWSVPC } from "../../providers/aws/generated/resources/ec2/vpc.js";
import { ResourceStackOperations } from "../../src/core/stack/resourceStackOperations.js";
import { StripeBillingConfigurationExportDocumentSchema } from "../../src/providers/stripe/client/generated/resourceInputs/StripeBillingConfigurationExportDocumentSchema.js";
import { providers as stripeProviders } from "../../src/providers/stripe/runtime.js";
import {
  AwsResponseFixture,
  awsResourceTestLayer,
} from "../support/awsResourceTestLayer.js";
import {
  StripeBillingFixture,
  stripeBillingFixtureLayer,
} from "../support/stripeBillingFixture.js";
import {
  makeStripeBillingHttpClient,
  stripeBillingWebhookId,
} from "../support/stripeBillingHttpFixture.js";

const initialVpc = "10.78.0.0/16";
const initialSubnet = "10.78.1.0/24";
const overlappingSubnet = "10.78.1.0/25";

/** The network declaration passes the VPC resource to the subnet so the stack resolves the provider ID. */
const declareNetwork = Effect.fn("Ec2Replacement.declareNetwork")(function* (
  vpcCidr: string,
  subnetCidr: string,
) {
  const vpc = yield* AWSVPC({
    logicalId: "Network",
    props: { CidrBlock: vpcCidr },
  });

  const subnet = yield* AWSSubnet({
    logicalId: "Subnet",
    props: { VpcId: vpc, CidrBlock: subnetCidr },
  });

  return () => ({ vpcId: vpc.VpcId, subnetId: subnet.SubnetId });
});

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

const checkNetworkReplacement = Effect.fnUntraced(function* (
  original: {
    readonly vpcId?: string | undefined;
    readonly subnetId?: string | undefined;
  },
  successor: {
    readonly vpcId?: string | undefined;
    readonly subnetId?: string | undefined;
  },
) {
  const ec2 = yield* makeEC2Client;

  assert.isDefined(original.vpcId);
  assert.isDefined(original.subnetId);
  assert.isDefined(successor.vpcId);
  assert.isDefined(successor.subnetId);

  const { Vpcs } = yield* ec2.describeVpcs({ VpcIds: [successor.vpcId] });
  const { Subnets } = yield* ec2.describeSubnets({
    SubnetIds: [successor.subnetId],
  });
  const previousVpc = yield* ec2
    .describeVpcs({ VpcIds: [original.vpcId] })
    .pipe(Effect.flip);
  const previousSubnet = yield* ec2
    .describeSubnets({ SubnetIds: [original.subnetId] })
    .pipe(Effect.flip);

  assert.deepStrictEqual(
    Vpcs?.map(({ VpcId }) => VpcId),
    [successor.vpcId],
  );
  assert.deepStrictEqual(
    Subnets?.map(({ SubnetId, VpcId }) => ({ SubnetId, VpcId })),
    [{ SubnetId: successor.subnetId, VpcId: successor.vpcId }],
  );
  assert.propertyVal(previousVpc, "code", "InvalidVpcID.NotFound");
  assert.propertyVal(previousSubnet, "code", "InvalidSubnetID.NotFound");
});

it.effect(
  "A network revision moves its subnet before removing the previous VPC",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const name = "replace-network";
      const initial = yield* stacks.Stack(
        name,
        declareNetwork(initialVpc, initialSubnet),
      );

      const { outputs: original } = yield* stacks.apply(initial);

      const revised = yield* stacks.Stack(
        name,
        declareNetwork("10.79.0.0/16", "10.79.1.0/24"),
      );

      const { outputs: successor } = yield* stacks.apply(revised);

      yield* checkNetworkReplacement(original, successor);
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

/**
 * The replacement regression case covers a subnet whose only changed input is
 * the new ID of its VPC. The subnet must move before the stack retires the
 * old VPC.
 *
 * @see ../../docs/application/resource-operations.md (Replace a resource)
 */
it.effect(
  "An unchanged subnet moves when its VPC reference resolves to a successor",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const name = "replace-vpc-reference";
      const initial = yield* stacks.Stack(
        name,
        declareNetwork(initialVpc, initialSubnet),
      );

      const { outputs: original } = yield* stacks.apply(initial);

      const revised = yield* stacks.Stack(
        name,
        declareNetwork("10.78.0.0/17", initialSubnet),
      );

      const { outputs: successor } = yield* stacks.apply(revised);

      yield* checkNetworkReplacement(original, successor);
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

it.effect(
  "A corrected revision can replace a subnet after a definitive rejection",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const ec2 = yield* makeEC2Client;
      const aws = yield* AwsResponseFixture;

      const name = "correct-subnet-range";
      const initial = yield* stacks.Stack(
        name,
        declareNetwork(initialVpc, initialSubnet),
      );

      const { outputs: original } = yield* stacks.apply(initial);
      assert.isDefined(original.vpcId);
      assert.isDefined(original.subnetId);

      yield* aws.rejectSubnetCidr(original.vpcId, overlappingSubnet);

      const conflict = yield* stacks.Stack(
        name,
        declareNetwork(initialVpc, overlappingSubnet),
      );

      const failure = yield* stacks.apply(conflict).pipe(Effect.flip);

      const afterRejection = yield* ec2.describeSubnets({
        SubnetIds: [original.subnetId],
      });

      assert.nestedPropertyVal(failure, "cause.code", "InvalidSubnet.Conflict");
      assert.deepStrictEqual(
        afterRejection.Subnets?.map(({ SubnetId }) => SubnetId),
        [original.subnetId],
      );

      const correctedCidr = "10.78.2.0/24";
      const corrected = yield* stacks.Stack(
        name,
        declareNetwork(initialVpc, correctedCidr),
      );

      const { outputs: replacement } = yield* stacks.apply(corrected);
      assert.isDefined(replacement.subnetId);

      const { Subnets } = yield* ec2.describeSubnets({
        SubnetIds: [replacement.subnetId],
      });
      const previousSubnet = yield* ec2
        .describeSubnets({ SubnetIds: [original.subnetId] })
        .pipe(Effect.flip);

      assert.notStrictEqual(replacement.subnetId, original.subnetId);
      assert.propertyVal(previousSubnet, "code", "InvalidSubnetID.NotFound");
      assert.deepStrictEqual(
        Subnets?.map(({ SubnetId, CidrBlock }) => ({ SubnetId, CidrBlock })),
        [{ SubnetId: replacement.subnetId, CidrBlock: correctedCidr }],
      );
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
