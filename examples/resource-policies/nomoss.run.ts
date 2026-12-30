import { fileURLToPath } from "node:url";
import { AwsProviderLive } from "@nomoss/aws-provider";
import { awsClientConfigurationLayerLive } from "@nomoss/aws-provider/client-configuration";
import { AWSVPC } from "@nomoss/aws-provider/resources/ec2/vpc";
import { AwsProfile } from "@nomoss/aws-sdk-core/config";
import { Effect, Layer, Option, Schema } from "effect";
import { cedarPolicyLayer, resourcePolicyLayer } from "nomoss/cedar";
import { defineStack, stackCommandRuntimeLayer } from "nomoss/cli";
import { localState } from "nomoss/core";

const policies = cedarPolicyLayer({
  schema: fileURLToPath(
    new URL("../../policies/resource.cedarschema", import.meta.url),
  ),
  policies: {
    preventDestroy: fileURLToPath(
      new URL("./prevent-destroy.cedar", import.meta.url),
    ),
  },
});

const aws = awsClientConfigurationLayerLive.pipe(
  Layer.provide(Layer.succeed(AwsProfile, Option.some("sandbox"))),
);

const runtime = stackCommandRuntimeLayer.pipe(
  Layer.provideMerge(AwsProviderLive),
  Layer.provide([aws, localState()]),
);

export default defineStack({
  name: "resource-policies",
  resources: AWSVPC({
    logicalId: "DemoNetwork",
    lifecycle: { protected: true },
    props: { CidrBlock: "10.78.0.0/16" },
  }).pipe(Effect.map((network) => () => ({ vpcId: network.VpcId }))),
  runtime: (target = "prod") =>
    Layer.unwrap(
      Schema.decodeUnknownEffect(Schema.Literals(["prod", "dev"]))(target).pipe(
        Effect.map(resourcePolicyLayer),
      ),
    ).pipe(Layer.provide(policies), Layer.provideMerge(runtime)),
});
