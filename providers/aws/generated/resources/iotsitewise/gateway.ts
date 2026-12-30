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

const GreengrassV2 = Schema.Struct({
  CoreDeviceThingName: Schema.String.annotate({
    description: "The name of the CoreDevice in GreenGrass V2.",
  }),
  CoreDeviceOperatingSystem: Schema.optionalKey(
    Schema.Literals(["LINUX_AARCH64", "LINUX_AMD64", "WINDOWS_AMD64"]).annotate(
      {
        description:
          "The operating system of the core device in AWS IoT Greengrass V2.",
      },
    ),
  ),
}).annotate({
  description:
    "Contains the CoreDeviceThingName of AWS IoT Greengrass Group V2 that the gateway runs on.",
  identifier: "GreengrassV2",
});

const SiemensIE = Schema.Struct({
  IotCoreThingName: Schema.String.annotate({
    description: "The name of the IoT Core Thing.",
  }),
}).annotate({
  description:
    "Contains the IotCoreThingName of AWS IoT Thing that the gateway runs on.",
  identifier: "SiemensIE",
});

const GatewayPlatform = Schema.Union(
  [
    Schema.Struct({
      GreengrassV2: GreengrassV2,
      SiemensIE: Schema.optionalKey(SiemensIE),
    }).annotate({ description: "Contains a gateway's platform information." }),
    Schema.Struct({
      GreengrassV2: Schema.optionalKey(GreengrassV2),
      SiemensIE: SiemensIE,
    }).annotate({ description: "Contains a gateway's platform information." }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "GatewayPlatform" });

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({
  description:
    "To add or update tag, provide both key and value. To delete tag, provide only tag key to be deleted",
  identifier: "Tag",
});

const CapabilityNamespace = Schema.String.annotate({
  description: "The namespace of the capability configuration.",
  identifier: "CapabilityNamespace",
});

const CapabilityConfiguration = Schema.String.annotate({
  description:
    "The JSON document that defines the gateway capability's configuration.",
  identifier: "CapabilityConfiguration",
});

const GatewayCapabilitySummary = Schema.Struct({
  CapabilityNamespace: CapabilityNamespace,
  CapabilityConfiguration: Schema.optionalKey(CapabilityConfiguration),
}).annotate({
  description: "Contains a summary of a gateway capability configuration.",
  identifier: "GatewayCapabilitySummary",
});

const ResourceInputProperties = Schema.Struct({
  GatewayName: Schema.String.annotate({
    description: "A unique, friendly name for the gateway.",
  }),
  GatewayPlatform: GatewayPlatform,
  GatewayVersion: Schema.optionalKey(
    Schema.String.annotate({
      description: "The version of the gateway you want to create.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description:
        "A list of key-value pairs that contain metadata for the gateway.",
    }),
  ),
  GatewayCapabilitySummaries: Schema.optionalKey(
    Schema.Array(GatewayCapabilitySummary)
      .annotate({
        description:
          "A list of gateway capability summaries that each contain a namespace and status.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSGatewayProps = typeof AWSGatewayPropsSchema.Type;

export const AWSGatewayResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iotsitewise",
  resource: "gateway",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["GatewayPlatform"], ["GatewayVersion"]],
  },
  primaryIdentifier: ["/properties/GatewayId"],
});

export const AWSGatewayPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSGatewayResourceSchema,
);

export type AWSGatewayOutputs = typeof AWSGatewayOutputsSchema.Type;

export const AWSGatewayOutputsSchema = Schema.Struct({
  GatewayId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the gateway device." }),
  ),
});

export type AWSGatewayRequest = typeof AWSGatewayRequestSchema.Type;

export const AWSGatewayRequestSchema = ResourceInputProperties;

/**
 * The AWSGatewayResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSGatewayResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iotsitewise"),
  resource: Schema.tag("gateway"),
});

/**
 * The AWSGatewayResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSGatewayResource<
  Props = AWSGatewayProps,
> extends ResourceDeclaration<typeof AWSGatewayResourceTypeSchema.Type, Props> {
  /**
   * The GatewayId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GatewayId() {
    return this.readOutput(
      "GatewayId",
      Schema.requiredKey(AWSGatewayOutputsSchema.fields.GatewayId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSGatewayOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSGatewayOutputsSchema.fields, name);
  }
}

/**
 * The createAWSGatewayDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSGatewayDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSGatewayResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSGatewayResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSGatewayResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSGatewayResource(fields);
}

/**
 * The AWSGateway function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSGateway = Effect.fn("AWSGateway")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSGatewayProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSGatewayPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSGatewayResourceTypeSchema,
    {
      propsSchema: AWSGatewayPropsSchema,
      requestSchema: AWSGatewayRequestSchema,
      outputsSchema: AWSGatewayOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSGatewayResource = createAWSGatewayDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
