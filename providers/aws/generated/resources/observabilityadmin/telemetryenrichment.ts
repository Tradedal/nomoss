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

const Scope = Schema.Literal("ACCOUNT").annotate({
  description: "Scope of the Telemetry Enrichment",
  identifier: "Scope",
});

const ResourceInputProperties = Schema.Struct({ Scope: Scope });

const Status = Schema.Literals(["RUNNING", "STOPPED", "IMPAIRED"]).annotate({
  description:
    "Current status of the resource tags for telemetry feature (Running, Stopped, or Impaired).",
  identifier: "Status",
});

export type AWSTelemetryEnrichmentProps =
  typeof AWSTelemetryEnrichmentPropsSchema.Type;

export const AWSTelemetryEnrichmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "observabilityadmin",
    resource: "telemetryenrichment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Scope"]],
    },
    primaryIdentifier: ["/properties/Scope"],
  });

export const AWSTelemetryEnrichmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTelemetryEnrichmentResourceSchema,
);

export type AWSTelemetryEnrichmentOutputs =
  typeof AWSTelemetryEnrichmentOutputsSchema.Type;

export const AWSTelemetryEnrichmentOutputsSchema = Schema.Struct({
  Status: Schema.optionalKey(Status),
  Scope: Scope,
});

export type AWSTelemetryEnrichmentRequest =
  typeof AWSTelemetryEnrichmentRequestSchema.Type;

export const AWSTelemetryEnrichmentRequestSchema = ResourceInputProperties;

/**
 * The AWSTelemetryEnrichmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTelemetryEnrichmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("observabilityadmin"),
  resource: Schema.tag("telemetryenrichment"),
});

/**
 * The AWSTelemetryEnrichmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTelemetryEnrichmentResource<
  Props = AWSTelemetryEnrichmentProps,
> extends ResourceDeclaration<
  typeof AWSTelemetryEnrichmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSTelemetryEnrichmentOutputsSchema.fields.Status),
    );
  }
  /**
   * The Scope getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Scope() {
    return this.readOutput(
      "Scope",
      AWSTelemetryEnrichmentOutputsSchema.fields.Scope,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTelemetryEnrichmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSTelemetryEnrichmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSTelemetryEnrichmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTelemetryEnrichmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTelemetryEnrichmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTelemetryEnrichmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTelemetryEnrichmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTelemetryEnrichmentResource(fields);
}

/**
 * The AWSTelemetryEnrichment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTelemetryEnrichment = Effect.fn("AWSTelemetryEnrichment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTelemetryEnrichmentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSTelemetryEnrichmentPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTelemetryEnrichmentResourceTypeSchema,
      {
        propsSchema: AWSTelemetryEnrichmentPropsSchema,
        requestSchema: AWSTelemetryEnrichmentRequestSchema,
        outputsSchema: AWSTelemetryEnrichmentOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTelemetryEnrichmentResource =
      createAWSTelemetryEnrichmentDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
