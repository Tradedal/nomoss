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

const ResourceInputProperties = Schema.Record(Schema.String, Schema.Never);

const Status = Schema.Literals(["RUNNING", "STOPPED"]).annotate({
  description: "Current status of OTel enrichment (RUNNING or STOPPED).",
  identifier: "Status",
});

export type AWSOTelEnrichmentProps = typeof AWSOTelEnrichmentPropsSchema.Type;

export const AWSOTelEnrichmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cloudwatch",
    resource: "otelenrichment",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AccountId"],
  });

export const AWSOTelEnrichmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSOTelEnrichmentResourceSchema,
);

export type AWSOTelEnrichmentOutputs =
  typeof AWSOTelEnrichmentOutputsSchema.Type;

export const AWSOTelEnrichmentOutputsSchema = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS account ID. This is the primary identifier for this singleton resource.",
    }),
  ),
  Status: Schema.optionalKey(Status),
});

export type AWSOTelEnrichmentRequest =
  typeof AWSOTelEnrichmentRequestSchema.Type;

export const AWSOTelEnrichmentRequestSchema = ResourceInputProperties;

/**
 * The AWSOTelEnrichmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOTelEnrichmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudwatch"),
  resource: Schema.tag("otelenrichment"),
});

/**
 * The AWSOTelEnrichmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOTelEnrichmentResource<
  Props = AWSOTelEnrichmentProps,
> extends ResourceDeclaration<
  typeof AWSOTelEnrichmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(AWSOTelEnrichmentOutputsSchema.fields.AccountId),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSOTelEnrichmentOutputsSchema.fields.Status),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSOTelEnrichmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSOTelEnrichmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSOTelEnrichmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOTelEnrichmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSOTelEnrichmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOTelEnrichmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOTelEnrichmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOTelEnrichmentResource(fields);
}

/**
 * The AWSOTelEnrichment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOTelEnrichment = Effect.fn("AWSOTelEnrichment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSOTelEnrichmentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSOTelEnrichmentPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSOTelEnrichmentResourceTypeSchema,
      {
        propsSchema: AWSOTelEnrichmentPropsSchema,
        requestSchema: AWSOTelEnrichmentRequestSchema,
        outputsSchema: AWSOTelEnrichmentOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSOTelEnrichmentResource =
      createAWSOTelEnrichmentDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
