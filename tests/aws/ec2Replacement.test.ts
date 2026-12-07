import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import {
  AwsCredentials,
  AwsRegion,
  awsClientConfigLayerFromProvider,
  awsCredentialProviderLayer,
} from "@nomoss/aws/config";
import { makeEC2Client } from "@nomoss/aws/ec2";
import { AwsRegionName } from "@nomoss/aws/model";
import {
  Array as Arr,
  Effect,
  FileSystem,
  Layer,
  Match,
  Option,
  Redacted,
  Ref,
  Schema,
  Struct,
} from "effect";
import { SecureRandom } from "effect/crypto";
import { HttpClient, HttpClientResponse } from "effect/http";
import { KeyValueStore } from "effect/persistence";
import { AWSSubnet } from "../../providers/aws/generated/resources/ec2/subnet.js";
import { AWSVPC } from "../../providers/aws/generated/resources/ec2/vpc.js";
import { awsNativeStackLayer } from "../../providers/aws/runtime.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../src/core/state/stateSecretService.js";
import { StripeBillingConfigurationExportDocumentSchema } from "../../src/providers/stripe/client/generated/resourceInputs/StripeBillingConfigurationExportDocumentSchema.js";
import { providers as stripeProviders } from "../../src/providers/stripe/runtime.js";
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

interface NetworkState {
  readonly vpcs: ReadonlyArray<{ readonly id: string; readonly cidr: string }>;
  readonly subnets: ReadonlyArray<{
    readonly id: string;
    readonly vpcId: string;
    readonly cidr: string;
  }>;
}

const vpcXml = ({ id, cidr }: NetworkState["vpcs"][number]) =>
  `<vpcId>${id}</vpcId><cidrBlock>${cidr}</cidrBlock><state>available</state><instanceTenancy>default</instanceTenancy>`;

const subnetXml = ({ id, vpcId, cidr }: NetworkState["subnets"][number]) =>
  `<subnetId>${id}</subnetId><vpcId>${vpcId}</vpcId><cidrBlock>${cidr}</cidrBlock><state>available</state>`;

/**
 * The network transport enforces the provider constraints the stack must
 * handle: a VPC with a subnet cannot be removed, and an overlapping subnet
 * fails before EC2 assigns an ID. See the live cases in native/ec2/vpc.integration.test.ts.
 */
const transport = Layer.effect(
  HttpClient.HttpClient,
  Effect.gen(function* () {
    const network = yield* Ref.make<NetworkState>({ vpcs: [], subnets: [] });

    return HttpClient.make((request) =>
      Ref.modify(network, (state) => {
        const body = Match.value(request.body).pipe(
          Match.tag("Uint8Array", ({ body }) => new TextDecoder().decode(body)),
          Match.orElse(() => ""),
        );
        const form = new URLSearchParams(body);
        const action = form.get("Action") ?? "";
        const cidr = form.get("CidrBlock") ?? "";
        const vpcId = form.get("VpcId") ?? "";
        const subnetId = form.get("SubnetId") ?? "";
        const reply = (xml = "", current = state) =>
          [
            new Response(`<${action}Response>${xml}</${action}Response>`),
            current,
          ] as const;
        const reject = (code: string) =>
          [
            new Response(
              `<Response><Errors><Error><Code>${code}</Code><Message>${code}</Message></Error></Errors></Response>`,
              { status: 400 },
            ),
            state,
          ] as const;

        return Match.value(action).pipe(
          Match.when("CreateVpc", () => {
            const vpc = { id: `vpc-${cidr}`, cidr };

            return reply(
              `<vpc>${vpcXml(vpc)}</vpc>`,
              Struct.assign(state, {
                vpcs: Arr.append(state.vpcs, vpc),
              }),
            );
          }),
          Match.when("CreateSubnet", () => {
            const subnet = { id: `subnet-${vpcId}-${cidr}`, cidr, vpcId };

            const conflict =
              cidr === overlappingSubnet &&
              Arr.some(
                state.subnets,
                (current) =>
                  current.vpcId === vpcId && current.cidr === initialSubnet,
              );

            return Match.value(conflict).pipe(
              Match.when(true, () => reject("InvalidSubnet.Conflict")),
              Match.orElse(() =>
                reply(
                  `<subnet>${subnetXml(subnet)}</subnet>`,
                  Struct.assign(state, {
                    subnets: Arr.append(state.subnets, subnet),
                  }),
                ),
              ),
            );
          }),
          Match.when("DescribeVpcs", () => {
            const id = form.get("VpcId.1");
            const selected = Arr.filter(
              state.vpcs,
              (vpc) => id === null || id === vpc.id,
            );

            return reply(
              `<vpcSet>${selected.map((vpc) => `<item>${vpcXml(vpc)}</item>`).join("")}</vpcSet>`,
            );
          }),
          Match.when("DescribeSubnets", () => {
            const id = form.get("SubnetId.1");
            const selected = Arr.filter(
              state.subnets,
              (subnet) => id === null || id === subnet.id,
            );

            return reply(
              `<subnetSet>${selected.map((subnet) => `<item>${subnetXml(subnet)}</item>`).join("")}</subnetSet>`,
            );
          }),
          Match.when("DeleteSubnet", () =>
            reply(
              "",
              Struct.assign(state, {
                subnets: Arr.filter(
                  state.subnets,
                  (subnet) => subnet.id !== subnetId,
                ),
              }),
            ),
          ),
          Match.when("DeleteVpc", () =>
            Match.value(
              Arr.some(state.subnets, (subnet) => subnet.vpcId === vpcId),
            ).pipe(
              Match.when(true, () => reject("DependencyViolation")),
              Match.orElse(() =>
                reply(
                  "",
                  Struct.assign(state, {
                    vpcs: Arr.filter(state.vpcs, (vpc) => vpc.id !== vpcId),
                  }),
                ),
              ),
            ),
          ),
          Match.when(
            Match.is("DescribeNetworkAcls", "DescribeSecurityGroups"),
            () => reply(),
          ),
          Match.orElse(() => reject("UnsupportedOperation")),
        );
      }).pipe(
        Effect.map((response) => HttpClientResponse.fromWeb(request, response)),
      ),
    );
  }),
);

const runtime = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(awsNativeStackLayer),
  Layer.provide([
    transport,
    awsClientConfigLayerFromProvider.pipe(
      Layer.provide([
        awsCredentialProviderLayer(() =>
          Effect.succeed(
            Schema.decodeSync(AwsCredentials)({
              accessKeyId: "AKIDNETWORK",
              secretAccessKey: "network-fixture-secret",
            }),
          ),
        ),
        Layer.succeed(AwsRegion, Option.some(AwsRegionName.make("us-east-1"))),
      ]),
    ),
    KeyValueStore.layerMemory,
    StateSecretServiceDefaultLayer,
  ]),
  Layer.provideMerge([NodeServices.layer, SecureRandom.layerWebCrypto]),
);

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
  Layer.provideMerge(runtime.pipe(Layer.provideMerge(stripeBillingProviders))),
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

      const { Vpcs } = yield* ec2.describeVpcs({});
      const contents = yield* fs.readFileString(outputPath);
      const document = yield* Schema.decodeEffect(
        Schema.fromJsonString(StripeBillingConfigurationExportDocumentSchema),
      )(contents);

      assert.deepEqual(outputs, {
        vpcId: `vpc-${initialVpc}`,
        webhookId: stripeBillingWebhookId,
        documentPath: outputPath,
      });
      assert.deepEqual(
        Vpcs?.map(({ VpcId }) => VpcId),
        [outputs.vpcId],
      );
      assert.strictEqual(document.webhookEndpoint.id, outputs.webhookId);
    }).pipe(Effect.provide(mixedRuntime)),
);

it.effect(
  "A network revision moves its subnet before removing the previous VPC",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const ec2 = yield* makeEC2Client;

      const name = "replace-network";
      const initial = yield* stacks.Stack(
        name,
        declareNetwork(initialVpc, initialSubnet),
      );

      yield* stacks.apply(initial);

      const revised = yield* stacks.Stack(
        name,
        declareNetwork("10.79.0.0/16", "10.79.1.0/24"),
      );

      const { outputs } = yield* stacks.apply(revised);

      const { Vpcs } = yield* ec2.describeVpcs({});
      const { Subnets } = yield* ec2.describeSubnets({});

      assert.deepStrictEqual(
        Vpcs?.map(({ VpcId }) => VpcId),
        [outputs.vpcId],
      );
      assert.deepStrictEqual(
        Subnets?.map(({ SubnetId, VpcId }) => ({ SubnetId, VpcId })),
        [{ SubnetId: outputs.subnetId, VpcId: outputs.vpcId }],
      );
    }).pipe(Effect.provide(runtime)),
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
      const ec2 = yield* makeEC2Client;

      const name = "replace-vpc-reference";
      const initial = yield* stacks.Stack(
        name,
        declareNetwork(initialVpc, initialSubnet),
      );

      yield* stacks.apply(initial);

      const revised = yield* stacks.Stack(
        name,
        declareNetwork("10.78.0.0/17", initialSubnet),
      );

      const { outputs } = yield* stacks.apply(revised);

      const { Vpcs } = yield* ec2.describeVpcs({});
      const { Subnets } = yield* ec2.describeSubnets({});

      assert.deepStrictEqual(
        Vpcs?.map(({ VpcId }) => VpcId),
        [outputs.vpcId],
      );
      assert.deepStrictEqual(
        Subnets?.map(({ SubnetId, VpcId }) => ({ SubnetId, VpcId })),
        [{ SubnetId: outputs.subnetId, VpcId: outputs.vpcId }],
      );
    }).pipe(Effect.provide(runtime)),
);

it.effect(
  "A corrected revision can replace a subnet after a definitive rejection",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const ec2 = yield* makeEC2Client;

      const name = "correct-subnet-range";
      const initial = yield* stacks.Stack(
        name,
        declareNetwork(initialVpc, initialSubnet),
      );

      const { outputs: original } = yield* stacks.apply(initial);

      const conflict = yield* stacks.Stack(
        name,
        declareNetwork(initialVpc, overlappingSubnet),
      );

      const failure = yield* stacks.apply(conflict).pipe(Effect.flip);

      const afterRejection = yield* ec2.describeSubnets({});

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

      const { Subnets } = yield* ec2.describeSubnets({});

      assert.notStrictEqual(replacement.subnetId, original.subnetId);
      assert.deepStrictEqual(
        Subnets?.map(({ SubnetId, CidrBlock }) => ({ SubnetId, CidrBlock })),
        [{ SubnetId: replacement.subnetId, CidrBlock: correctedCidr }],
      );
    }).pipe(Effect.provide(runtime)),
);
