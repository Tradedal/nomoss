// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[A-Z0-9]{1,32}$", "u"),
);

const ResourceInputProperties = Schema.Struct({
  HostedZoneId: Schema.String.annotate({
    description: "The unique string (ID) used to identify a hosted zone.",
  }).check(resourcePattern_1),
});

export type AWSDNSSECProps = typeof AWSDNSSECPropsSchema.Type;

export const AWSDNSSECResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "route53",
  resource: "dnssec",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["HostedZoneId"]],
  },
  primaryIdentifier: ["/properties/HostedZoneId"],
});

export const AWSDNSSECPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDNSSECResourceSchema,
);

export type AWSDNSSECOutputs = typeof AWSDNSSECOutputsSchema.Type;

export const AWSDNSSECOutputsSchema = Schema.Struct({
  HostedZoneId: Schema.String.annotate({
    description: "The unique string (ID) used to identify a hosted zone.",
  }).check(resourcePattern_1),
});

export type AWSDNSSECRequest = typeof AWSDNSSECRequestSchema.Type;

export const AWSDNSSECRequestSchema = ResourceInputProperties;

/**
 * The AWSDNSSECResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDNSSECResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("route53"),
  resource: Schema.tag("dnssec"),
});

/**
 * The AWSDNSSECResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDNSSECResource<
  Props = AWSDNSSECProps,
> extends ResourceDeclaration<typeof AWSDNSSECResourceTypeSchema.Type, Props> {
  /**
   * The HostedZoneId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get HostedZoneId() {
    return this.readOutput(
      "HostedZoneId",
      AWSDNSSECOutputsSchema.fields.HostedZoneId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDNSSECOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDNSSECOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDNSSECDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDNSSECDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSDNSSECResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDNSSECResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDNSSECResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDNSSECResource(fields);
}

/**
 * The AWSDNSSEC function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDNSSEC = Effect.fn("AWSDNSSEC")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDNSSECProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDNSSECPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDNSSECResourceTypeSchema,
    {
      propsSchema: AWSDNSSECPropsSchema,
      requestSchema: AWSDNSSECRequestSchema,
      outputsSchema: AWSDNSSECOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDNSSECResource = createAWSDNSSECDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
