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

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  AutoPlacement: Schema.optionalKey(
    Schema.Literals(["on", "off"]).annotate({
      description:
        "Indicates whether the host accepts any untargeted instance launches that match its instance type configuration, or if it only accepts Host tenancy instance launches that specify its unique host ID.",
    }),
  ),
  AvailabilityZone: Schema.String.annotate({
    description:
      "The Availability Zone in which to allocate the Dedicated Host.",
  }),
  HostRecovery: Schema.optionalKey(
    Schema.Literals(["on", "off"]).annotate({
      description:
        "Indicates whether to enable or disable host recovery for the Dedicated Host. Host recovery is disabled by default.",
    }),
  ),
  InstanceType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the instance type to be supported by the Dedicated Hosts. If you specify an instance type, the Dedicated Hosts support instances of the specified instance type only.",
    }),
  ),
  InstanceFamily: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the instance family to be supported by the Dedicated Hosts. If you specify an instance family, the Dedicated Hosts support multiple instance types within that instance family.",
    }),
  ),
  OutpostArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the Amazon Web Services Outpost on which to allocate the Dedicated Host.",
    }),
  ),
  HostMaintenance: Schema.optionalKey(
    Schema.Literals(["on", "off"]).annotate({
      description:
        "Automatically allocates a new dedicated host and moves your instances on to it if a degradation is detected on your current host.",
    }),
  ),
  AssetId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the Outpost hardware asset.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "Any tags assigned to the Host.",
    }),
  ),
});

export type AWSHostProps = typeof AWSHostPropsSchema.Type;

export const AWSHostResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "host",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["AvailabilityZone"],
      ["InstanceType"],
      ["InstanceFamily"],
      ["OutpostArn"],
      ["AssetId"],
    ],
  },
  primaryIdentifier: ["/properties/HostId"],
});

export const AWSHostPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSHostResourceSchema,
);

export type AWSHostOutputs = typeof AWSHostOutputsSchema.Type;

export const AWSHostOutputsSchema = Schema.Struct({
  HostId: Schema.optionalKey(
    Schema.String.annotate({ description: "ID of the host created." }),
  ),
});

export type AWSHostRequest = typeof AWSHostRequestSchema.Type;

export const AWSHostRequestSchema = ResourceInputProperties;

/**
 * The AWSHostResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSHostResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("host"),
});

/**
 * The AWSHostResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSHostResource<Props = AWSHostProps> extends ResourceDeclaration<
  typeof AWSHostResourceTypeSchema.Type,
  Props
> {
  /**
   * The HostId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HostId() {
    return this.readOutput(
      "HostId",
      Schema.requiredKey(AWSHostOutputsSchema.fields.HostId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSHostOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSHostOutputsSchema.fields, name);
  }
}

/**
 * The createAWSHostDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSHostDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSHostResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSHostResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSHostResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSHostResource(fields);
}

/**
 * The AWSHost function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSHost = Effect.fn("AWSHost")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSHostProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSHostPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSHostResourceTypeSchema, {
    propsSchema: AWSHostPropsSchema,
    requestSchema: AWSHostRequestSchema,
    outputsSchema: AWSHostOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSHostResource = createAWSHostDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
