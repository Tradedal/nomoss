// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const BridgeNetworkOutput = Schema.Struct({
  Protocol: Schema.Literals(["rtp-fec", "rtp", "udp"]).annotate({
    description: "The network output protocol.",
  }),
  IpAddress: Schema.String.annotate({
    description: "The network output IP Address.",
  }),
  Port: Schema.Number.annotate({
    description: "The network output port.",
  }).check(Schema.isInt()),
  NetworkName: Schema.String.annotate({
    description: "The network output's gateway network name.",
  }),
  Ttl: Schema.Number.annotate({ description: "The network output TTL." }).check(
    Schema.isInt(),
  ),
}).annotate({
  description:
    "The output of the bridge. A network output is delivered to your premises.",
  identifier: "BridgeNetworkOutput",
});

const ResourceInputProperties = Schema.Struct({
  BridgeArn: Schema.String.annotate({
    description: "The Amazon Resource Number (ARN) of the bridge.",
  }),
  NetworkOutput: BridgeNetworkOutput,
  Name: Schema.String.annotate({ description: "The network output name." }),
});

export type AWSBridgeOutputProps = typeof AWSBridgeOutputPropsSchema.Type;

export const AWSBridgeOutputResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mediaconnect",
    resource: "bridgeoutput",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["BridgeArn"], ["Name"]],
    },
    primaryIdentifier: ["/properties/BridgeArn", "/properties/Name"],
  });

export const AWSBridgeOutputPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSBridgeOutputResourceSchema,
);

export type AWSBridgeOutputOutputs = typeof AWSBridgeOutputOutputsSchema.Type;

export const AWSBridgeOutputOutputsSchema = Schema.Struct({
  BridgeArn: Schema.String.annotate({
    description: "The Amazon Resource Number (ARN) of the bridge.",
  }),
  Name: Schema.String.annotate({ description: "The network output name." }),
});

export type AWSBridgeOutputRequest = typeof AWSBridgeOutputRequestSchema.Type;

export const AWSBridgeOutputRequestSchema = ResourceInputProperties;

/**
 * The AWSBridgeOutputResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSBridgeOutputResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediaconnect"),
  resource: Schema.tag("bridgeoutput"),
});

/**
 * The AWSBridgeOutputResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSBridgeOutputResource<
  Props = AWSBridgeOutputProps,
> extends ResourceDeclaration<
  typeof AWSBridgeOutputResourceTypeSchema.Type,
  Props
> {
  /**
   * The BridgeArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get BridgeArn() {
    return this.readOutput(
      "BridgeArn",
      AWSBridgeOutputOutputsSchema.fields.BridgeArn,
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput("Name", AWSBridgeOutputOutputsSchema.fields.Name);
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSBridgeOutputOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSBridgeOutputOutputsSchema.fields, name);
  }
}

/**
 * The createAWSBridgeOutputDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSBridgeOutputDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSBridgeOutputResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSBridgeOutputResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSBridgeOutputResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSBridgeOutputResource(fields);
}

/**
 * The AWSBridgeOutput function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSBridgeOutput = Effect.fn("AWSBridgeOutput")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSBridgeOutputProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSBridgeOutputPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSBridgeOutputResourceTypeSchema,
    {
      propsSchema: AWSBridgeOutputPropsSchema,
      requestSchema: AWSBridgeOutputRequestSchema,
      outputsSchema: AWSBridgeOutputOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSBridgeOutputResource = createAWSBridgeOutputDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
