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

const ResourceInputProperties = Schema.Struct({
  IpamPoolId: Schema.String.annotate({ description: "Id of the IPAM Pool." }),
  Cidr: Schema.optionalKey(
    Schema.String.annotate({
      description: "Represents a single IPv4 or IPv6 CIDR",
    }),
  ),
  NetmaskLength: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The desired netmask length of the provision. If set, IPAM will choose a block of free space with this size and return the CIDR representing it.",
    }).check(Schema.isInt()),
  ),
});

export type AWSIPAMPoolCidrProps = typeof AWSIPAMPoolCidrPropsSchema.Type;

export const AWSIPAMPoolCidrResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "ipampoolcidr",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["IpamPoolId"], ["Cidr"], ["NetmaskLength"]],
    },
    primaryIdentifier: ["/properties/IpamPoolId", "/properties/IpamPoolCidrId"],
  });

export const AWSIPAMPoolCidrPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIPAMPoolCidrResourceSchema,
);

export type AWSIPAMPoolCidrOutputs = typeof AWSIPAMPoolCidrOutputsSchema.Type;

export const AWSIPAMPoolCidrOutputsSchema = Schema.Struct({
  IpamPoolCidrId: Schema.optionalKey(
    Schema.String.annotate({ description: "Id of the IPAM Pool Cidr." }),
  ),
  State: Schema.optionalKey(
    Schema.String.annotate({ description: "Provisioned state of the cidr." }),
  ),
  IpamPoolId: Schema.String.annotate({ description: "Id of the IPAM Pool." }),
});

export type AWSIPAMPoolCidrRequest = typeof AWSIPAMPoolCidrRequestSchema.Type;

export const AWSIPAMPoolCidrRequestSchema = ResourceInputProperties;

/**
 * The AWSIPAMPoolCidrResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIPAMPoolCidrResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("ipampoolcidr"),
});

/**
 * The AWSIPAMPoolCidrResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIPAMPoolCidrResource<
  Props = AWSIPAMPoolCidrProps,
> extends ResourceDeclaration<
  typeof AWSIPAMPoolCidrResourceTypeSchema.Type,
  Props
> {
  /**
   * The IpamPoolCidrId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamPoolCidrId() {
    return this.readOutput(
      "IpamPoolCidrId",
      Schema.requiredKey(AWSIPAMPoolCidrOutputsSchema.fields.IpamPoolCidrId),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSIPAMPoolCidrOutputsSchema.fields.State),
    );
  }
  /**
   * The IpamPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get IpamPoolId() {
    return this.readOutput(
      "IpamPoolId",
      AWSIPAMPoolCidrOutputsSchema.fields.IpamPoolId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIPAMPoolCidrOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIPAMPoolCidrOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIPAMPoolCidrDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIPAMPoolCidrDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIPAMPoolCidrResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIPAMPoolCidrResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIPAMPoolCidrResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIPAMPoolCidrResource(fields);
}

/**
 * The AWSIPAMPoolCidr function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIPAMPoolCidr = Effect.fn("AWSIPAMPoolCidr")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIPAMPoolCidrProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIPAMPoolCidrPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIPAMPoolCidrResourceTypeSchema,
    {
      propsSchema: AWSIPAMPoolCidrPropsSchema,
      requestSchema: AWSIPAMPoolCidrRequestSchema,
      outputsSchema: AWSIPAMPoolCidrOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIPAMPoolCidrResource = createAWSIPAMPoolCidrDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
