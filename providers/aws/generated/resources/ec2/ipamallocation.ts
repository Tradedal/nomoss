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

const Cidr = Schema.String.annotate({
  description:
    "Represents an IPAM custom allocation of a single IPv4 or IPv6 CIDR",
  identifier: "Cidr",
});

const ResourceInputProperties = Schema.Struct({
  IpamPoolId: Schema.String.annotate({ description: "Id of the IPAM Pool." }),
  Cidr: Schema.optionalKey(Cidr),
  NetmaskLength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The desired netmask length of the allocation. If set, IPAM will choose a block of free space with this size and return the CIDR representing it.",
    }).check(Schema.isInt()),
  ),
  Description: Schema.optionalKey(Schema.String),
});

export type AWSIPAMAllocationProps = typeof AWSIPAMAllocationPropsSchema.Type;

export const AWSIPAMAllocationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "ipamallocation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["IpamPoolId"],
        ["Cidr"],
        ["Description"],
        ["NetmaskLength"],
      ],
    },
    primaryIdentifier: [
      "/properties/IpamPoolId",
      "/properties/IpamPoolAllocationId",
      "/properties/Cidr",
    ],
  });

export const AWSIPAMAllocationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIPAMAllocationResourceSchema,
);

export type AWSIPAMAllocationOutputs =
  typeof AWSIPAMAllocationOutputsSchema.Type;

export const AWSIPAMAllocationOutputsSchema = Schema.Struct({
  IpamPoolAllocationId: Schema.optionalKey(
    Schema.String.annotate({ description: "Id of the allocation." }),
  ),
  IpamPoolId: Schema.String.annotate({ description: "Id of the IPAM Pool." }),
  Cidr: Schema.optionalKey(Cidr),
});

export type AWSIPAMAllocationRequest =
  typeof AWSIPAMAllocationRequestSchema.Type;

export const AWSIPAMAllocationRequestSchema = ResourceInputProperties;

/**
 * The AWSIPAMAllocationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIPAMAllocationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("ipamallocation"),
});

/**
 * The AWSIPAMAllocationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIPAMAllocationResource<
  Props = AWSIPAMAllocationProps,
> extends ResourceDeclaration<
  typeof AWSIPAMAllocationResourceTypeSchema.Type,
  Props
> {
  /**
   * The IpamPoolAllocationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamPoolAllocationId() {
    return this.readOutput(
      "IpamPoolAllocationId",
      Schema.requiredKey(
        AWSIPAMAllocationOutputsSchema.fields.IpamPoolAllocationId,
      ),
    );
  }
  /**
   * The IpamPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamPoolId() {
    return this.readOutput(
      "IpamPoolId",
      AWSIPAMAllocationOutputsSchema.fields.IpamPoolId,
    );
  }
  /**
   * The Cidr getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Cidr() {
    return this.readOutput(
      "Cidr",
      Schema.requiredKey(AWSIPAMAllocationOutputsSchema.fields.Cidr),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIPAMAllocationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIPAMAllocationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIPAMAllocationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIPAMAllocationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIPAMAllocationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIPAMAllocationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIPAMAllocationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIPAMAllocationResource(fields);
}

/**
 * The AWSIPAMAllocation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIPAMAllocation = Effect.fn("AWSIPAMAllocation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSIPAMAllocationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSIPAMAllocationPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSIPAMAllocationResourceTypeSchema,
      {
        propsSchema: AWSIPAMAllocationPropsSchema,
        requestSchema: AWSIPAMAllocationRequestSchema,
        outputsSchema: AWSIPAMAllocationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSIPAMAllocationResource =
      createAWSIPAMAllocationDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
